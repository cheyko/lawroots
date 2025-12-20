from flask import jsonify, request
from api.models import db, User, Cases
from werkzeug.security import check_password_hash
from werkzeug.utils import secure_filename
from pypdf import PdfReader
import google.generativeai as genai
import time
import os
import boto3
from io import BytesIO
from datetime import datetime
from dotenv import load_dotenv

genai.configure(api_key="AIzaSyCZpexMVGRBj2f9goTtdcbWO4ElWSSln2A")
ALLOWED_EXTENSIONS = {'pdf'}

load_dotenv()

s3 = boto3.client(
    's3',
    region_name=os.getenv("AWS_DEFAULT_REGION")
)

def register_routes(app):
    @app.route('/api/greet', methods=['GET'])
    def greet():
        return jsonify({'message': 'Hello from backend'})
    
    @app.route('/api/time')
    #@authenticate_token
    def get_current_time():
        return {'time': time.time()}
    
    @app.route('/api/login', methods=['POST'])
    #@authenticate_token
    def login():
        if request.method == 'POST':
            email = request.form["email"]
            password = request.form["password"]
            if not email:
                return jsonify({"msg": "Missing username parameter"}), 400
            if not password:
                return jsonify({"msg": "Missing password parameter"}), 400
            
            user = User.query.filter_by(email=email).first()
            if user is not None and check_password_hash(user.password,password):           
                return {
                    'id':user.user_id,
                    'displayname' : user.fullname
                }
            return jsonify({"msg": "Incorrect email or password"}), 400
        else:
            return jsonify({"msg": "There was an error"}), 400
    
    @app.route('/api/signup', methods=['POST'])
    def signup():
        if request.method == 'POST':     
            fullname = request.form["fullname"]
            phonenumber = request.form["phonenumber"]
            email = request.form["email"]
            password = request.form["password"]
            
            if not fullname:
                return jsonify({"msg": "Missing firstname parameter"}), 400
            if not email:
                return jsonify({"msg": "Missing username parameter"}), 400
            if not password:
                return jsonify({"msg": "Missing password parameter"}), 400
            if not phonenumber:
                return jsonify({"msg": "Missing contact parameter"}), 400

            theAccess = 2
            newuser = User(fullname=fullname, email=email, password=password, phonenumber=phonenumber, accessType=theAccess)
            db.session.add(newuser)
            db.session.flush()
            db.session.commit()
        return jsonify({"msg": "New User added", 'id':newuser.user_id, 'displayname' : newuser.fullname}), 200

    #api method to check if email registered
    @app.route('/api/check-email', methods=['GET','POST'])
    def check_email():
        if request.method == 'POST':
            email = request.json.get('email', None)
            result = User.query.filter_by(email=email).first()
            if result is None:
                return jsonify({"msg":"email is available registered"}), 200
            else:
                return jsonify({"msg":"email is already registered"}), 205
        return jsonify({"msg":"method not accepted"}), 400
    
    @app.route('/api/casedetails', methods=['POST'])
    def case_details():
        casename = request.form.get("casename")
        court = request.form.get("court")
        claimnum = request.form.get("claimnum")
        citation = request.form.get("citation")
        judge = request.form.get("judge")
        enddate = request.form.get("enddate")
        keywords = request.form.get("keywords")
        summary = request.form.get("summary")

        # -----------------------------
        # VALIDATION
        # -----------------------------
        required_fields = {
            "casename": casename,
            "court": court,
            "claimnum": claimnum,
            "citation": citation,
            "judge": judge,
            "enddate": enddate,
            "keywords": keywords,
            "summary": summary
        }

        for field, value in required_fields.items():
            if not value:
                return jsonify({"msg": f"Missing {field} parameter"}), 400

        if 'file' not in request.files:
            return jsonify({"error": "No file part in the request"}), 400

        uploaded_file = request.files['file']

        if uploaded_file.filename == '':
            return jsonify({"error": "No selected file"}), 400

        if not allowed_file(uploaded_file.filename):
            return jsonify({"error": "File type not allowed"}), 400

        # -----------------------------
        # CREATE DB RECORD
        # -----------------------------
        newcase = Cases(
            case_name=casename,
            court=court,
            claim_number=claimnum,
            neutral_citation=citation,
            judge=judge,
            enddate=enddate,
            keywords=keywords
        )

        db.session.add(newcase)
        db.session.flush()  # get case_id before commit

        timestamp = datetime.utcnow().strftime("%Y%m%d_%H%M%S")

        # -----------------------------
        # UPLOAD ORIGINAL FILE
        # -----------------------------
        original_filename = secure_filename(uploaded_file.filename)
        original_s3_key = f"case-files/case_{newcase.case_id}/{timestamp}_{original_filename}"

        try:
            s3.upload_fileobj(
                uploaded_file,
                "lawroots-summary",
                original_s3_key,
                ExtraArgs={"ContentType": uploaded_file.content_type}
            )
        except Exception as e:
            db.session.rollback()
            return jsonify({
                "msg": "Original file upload failed",
                "error": str(e)
            }), 500

        # -----------------------------
        # UPLOAD SUMMARY FILE
        # -----------------------------
        summary_filename = f"case_{newcase.case_id}_summary_{timestamp}.txt"
        summary_file_obj = BytesIO(summary.encode("utf-8"))
        summary_s3_key = f"case-summaries/{summary_filename}"

        try:
            s3.upload_fileobj(
                summary_file_obj,
                "lawroots-summary",
                summary_s3_key,
                ExtraArgs={"ContentType": "text/plain"}
            )
        except Exception as e:
            db.session.rollback()
            return jsonify({
                "msg": "Summary upload failed",
                "error": str(e)
            }), 500

        # -----------------------------
        # SAVE S3 PATHS
        # -----------------------------
        newcase.original_file_s3_path = original_s3_key
        newcase.summary_s3_path = summary_s3_key

        db.session.commit()

        return jsonify({
            "msg": "New Case added",
            "id": newcase.case_id,
            "case_name": newcase.case_name,
            "original_file": original_s3_key,
            "summary_file": summary_s3_key
        }), 200

    def allowed_file(filename):
        return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS
    
    def extract_text_from_pdf(pdf_file_path):
        text = ""
        try:
            reader = PdfReader(pdf_file_path)
            for page in reader.pages:
                text += page.extract_text() or ""
        except Exception as e:
            print(f"Error extracting text: {e}")
        return text
    
    @app.route('/api/summarize', methods=['GET','POST'])
    def summarize():
        if 'file' not in request.files:
            return jsonify({"error" : "No file part in the request"}), 400
        
        file = request.files['file']

        if file.filename == '':
            return jsonify({"error" : "No selected file"}), 400
        
        if file and allowed_file(file.filename):
            os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

            filepath = os.path.join(app.config['UPLOAD_FOLDER'], 'file1.pdf')
            file.save(filepath)

            document_text = extract_text_from_pdf(filepath)
            substring1 = document_text[1:20]
            print(f"Substring 1: {substring1}")
            #return jsonify({"summary":"True"}), 200
            if not document_text.strip():
                os.remove(filepath)
                return jsonify({"error" : "Could not extract text from the Pdf"}), 400
            
            prompt = "Summarize the following document. Make sure the summary is concise and highlights the main points. Here is the document text:\n\n" + document_text

            try:
                model = genai.GenerativeModel('gemini-2.5-flash')
                response = model.generate_content(prompt)

                os.remove(filepath) 
                return jsonify({"summary":response.text}), 200
            except Exception as e:
                os.remove(filepath)
                return jsonify({"error": str(e)}), 500
        else:
            return jsonify({"error": "Invalid file type. Only PDF is allowed" }), 400


    def read_text_from_s3(bucket, key):
        response = s3.get_object(Bucket=bucket, Key=key)
        return response['Body'].read().decode('utf-8')

    @app.route('/api/cases/latest', methods=['GET'])
    def get_latest_case():
        case = Cases.query.order_by(Cases.created_at.desc()).first()
        
        if not case:
            return jsonify({"msg": "No cases found"}), 404

        summary_text = None
        if case.summary_s3_path:
            try:
                summary_text = read_text_from_s3(
                    "lawroots-summary",
                    case.summary_s3_path
                )
            except Exception as e:
                summary_text = "Summary could not be loaded."

        file_url = s3.generate_presigned_url(
            'get_object',
            Params={
                'Bucket': 'lawroots-summary',
                'Key': case.original_file_s3_path
            },
            ExpiresIn=3600
        )

        return jsonify({
            "id": case.case_id,
            "case_name": case.case_name,
            "court": case.court,
            "claim_number": case.claim_number,
            "neutral_citation": case.neutral_citation,
            "judge": case.judge,
            "enddate": case.enddate,
            "keywords": case.keywords,
            "summary": summary_text,
            "file_url": file_url
        }), 200
