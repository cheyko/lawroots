from flask import jsonify, request
from api.models import db, User
from werkzeug.security import check_password_hash
import time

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