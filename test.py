from api import app, db
from api.models import Accesses

with app.app_context():
    access1 = Accesses('admin')
    access2 = Accesses('client')
    access3 = Accesses('guest')

    db.session.add_all([access1, access2, access3])
    db.session.commit()
