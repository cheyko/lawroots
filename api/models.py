from . import db

from werkzeug.security import generate_password_hash
from api.sqlal_mutable_array import MutableList
from sqlalchemy.dialects.postgresql import ARRAY
from datetime import datetime

class Accesses(db.Model):
    __tablename__ = 'lr_access_types'

    access_id = db.Column(db.Integer, db.Sequence('lr_access_types_access_id_seq'), primary_key=True)
    access_name = db.Column(db.String(80))

    def __init__(self,access_name):
        self.access_name = access_name
        
class User(db.Model):

    __tablename__ = 'lr_users'

    user_id = db.Column(db.Integer, db.Sequence('lr_users_user_id_seq'), primary_key=True)
    fullname = db.Column(db.String(255))
    email = db.Column(db.String(255), unique=True)
    password = db.Column(db.String(255))
    phonenumber = db.Column(db.String(80))
    accessType = db.Column(db.Integer, db.ForeignKey('lr_access_types.access_id'), nullable=False)
    dateAdded = db.Column(db.DateTime, default=datetime.utcnow)
    last_login = db.Column(db.DateTime, default=datetime.utcnow)
    is_active = db.Column(db.Boolean)
    is_online = db.Column(db.Boolean)

    
    def __init__(self, fullname, email, password, phonenumber, accessType):
        self.fullname = fullname
        self.email = email
        self.password = generate_password_hash(password, method = 'pbkdf2:sha256')
        self.phonenumber = phonenumber
        self.accessType = accessType

    def is_authenticated(self):
        return True
    
    def is_active(self):
        return True
    
    def is_anonymous(self):
        return False
    
    def get_id(self):
        try:
            return unicode(self.id)
        except NameError:
            return str(self.id)
    
    def __repr__(self):
        return '<User %s %s %s>' % (self.firstname, self.lastname, self.email)

class Cases(db.Model):
    __tablename__ = 'lr_cases'

    case_id = db.Column(db.Integer, db.Sequence('lr_cases_case_id_seq'), primary_key=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    case_name = db.Column(db.String(255))
    court = db.Column(db.String(255))
    claim_number = db.Column(db.String(80))
    neutral_citation = db.Column(db.String(80))
    judge = db.Column(db.String(80))
    enddate = db.Column(db.String(80))
    keywords = db.Column(db.String(255))
    original_file_s3_path = db.Column(db.String(255))
    summary_s3_path = db.Column(db.String(255), nullable=True)

    def __init__(self, case_name, court, claim_number, neutral_citation, judge, enddate, keywords):
        self.case_name = case_name
        self.court = court
        self.claim_number = claim_number
        self.neutral_citation = neutral_citation
        self.judge = judge
        self.enddate = enddate
        self.keywords = keywords
