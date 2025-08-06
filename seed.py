from api import app, db
from api.models import User

with app.app_context():
    user1 = User('Ariel Wilson', 'ariel.wilson.jc@gmail.com','password', '18768020030', '1')

    db.session.add(user1)
    db.session.commit()