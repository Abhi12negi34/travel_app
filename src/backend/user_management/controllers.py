from flask import Flask, request, jsonify
import bcrypt
import jwt
import datetime
# Assuming you have a database setup and models defined in models.py
from src.backend.user_management.models import User

app = Flask(__name__)  # Replace with your actual app instance if needed

def generate_token(user_id):
    """Generates an authentication token."""
    payload = {
        'user_id': user_id,
        'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=1)  # Token expires in 1 hour
    }
    token = jwt.encode(payload, 'your-secret-key', algorithm='HS256')  # Replace with your secret key
    return token

@app.route('/users/register', methods=['POST'])
def register():
    """Registers a new user."""
    data = request.get_json()
    if not data:
        return jsonify({'error': 'Invalid request'}), 400

    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({'error': 'Email and password are required'}), 400

    # Input Validation (Prevent injection attacks)
    if not isinstance(email, str) or not isinstance(password, str):
         return jsonify({"error": "Invalid input types"}), 400

    # Check for duplicate email
    existing_user = User.query.filter_by(email=email).first()
    if existing_user:
        return jsonify({'error': 'Email already exists'}), 409

    # Hash the password
    hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt(cost=12))

    try:
        new_user = User(email=email, password=hashed_password)
        # Assuming you have a database session object 'db'
        User.save(new_user)  # Use your model save method (e.g., db.session.add and db.session.commit)
    except Exception as e:
        return jsonify({'error': f"Database error: {str(e)}"}), 500


    # Generate token
    token = generate_token(new_user.id)

    return jsonify({'id': new_user.id, 'token': token}), 201

@app.route('/auth/login', methods=['POST'])
def login():
    """Authenticates a user and returns a token."""
    data = request.get_json()
    if not data:
        return jsonify({'error': 'Invalid request'}), 400

    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({'error': 'Email and password are required'}), 400

    # Input Validation (Prevent injection attacks)
    if not isinstance(email, str) or not isinstance(password, str):
         return jsonify({"error": "Invalid input types"}), 400

    user = User.query.filter_by(email=email).first()
    if not user:
        return jsonify({'error': 'Invalid credentials'}), 401

    # Verify the password
    if bcrypt.checkpw(password.encode('utf-8'), user.password):
        token = generate_token(user.id)
        return jsonify({'token': token}), 200
    else:
        return jsonify({'error': 'Invalid credentials'}), 401

@app.route('/users/<string:userId>/profile', methods=['GET'])
def get_profile(userId):
    """Retrieves a user's profile."""
    try:
        user = User.query.get(userId)
        if not user:
            return jsonify({'error': 'User not found'}), 404
        return jsonify({'id': user.id, 'email': user.email}), 200
    except Exception as e:
       return jsonify({'error': f"Database error: {str(e)}"}), 500

@app.route('/users/<string:userId>/profile', methods=['PUT'])
def update_profile(userId):
    """Updates a user's profile."""
    data = request.get_json()
    if not data:
        return jsonify({'error': 'Invalid request'}), 400

    email = data.get('email')

    # Input Validation (Prevent injection attacks)
    if not isinstance(email, str):
         return jsonify({"error": "Invalid input types"}), 400


    try:
        user = User.query.get(userId)
        if not user:
            return jsonify({'error': 'User not found'}), 404

        user.email = email
        User.save(user) # Use model save method
        return jsonify({'id': user.id, 'email': user.email}), 200
    except Exception as e:
        return jsonify({'error': f"Database error: {str(e)}"}), 500