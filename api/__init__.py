from flask import Flask
from flask_cors import CORS
from flask_restful import Api
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
import os

db = SQLAlchemy()
migrate = Migrate()

def create_app():
    app = Flask(__name__, static_url_path='', static_folder='../build')

    # App Config
    app.config['SECRET_KEY'] = 'some$3cretKey'
    app.config['SQLALCHEMY_DATABASE_URI'] = 'postgresql://lawrootsuser:New$StrongPass456@localhost/lawrootsdb'
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
    
    basedir = os.path.abspath(os.path.dirname(__file__))
    app.config['UPLOAD_FOLDER'] = os.path.join(basedir, "..", "public", "uploads")
    #app.config['UPLOAD_FOLDER'] = "../public/uploads/"
    # Initialize extensions
    
    db.init_app(app)
    migrate.init_app(app, db)
    api = Api(app)
    CORS(app)

    # Import and register routes
    from .routes import register_routes
    register_routes(app)

    # Import models for migration discovery
    from . import models  

    return app

# Expose app for Flask CLI
app = create_app()
