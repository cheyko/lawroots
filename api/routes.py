from flask import jsonify

def register_routes(app):
    @app.route('/api/greet', methods=['GET'])
    def greet():
        return jsonify({'message': 'Hello from backend'})