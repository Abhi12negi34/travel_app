from flask import Flask, request, jsonify, abort
import bcrypt
import jwt
import datetime
from functools import wraps

app = Flask(__name__)

# In-memory user storage (replace with database in production)
users = {}

def rate_limit(endpoint):
    """Simple rate limiting decorator."""
    request_counts = {}  # Store request counts per IP address

    def decorator(f):
        @wraps(f)
        def wrapper(*args, **kwargs):
            ip_address = request.remote_addr
            if ip_address not in request_counts:
                request_counts[ip_address] = 0
            
            if request_counts[ip_address] >= 5:  # Limit to 5 requests per minute
                abort(429, description="Too Many Requests")

            request_counts[ip_address] += 1
            return f(*args, **kwargs)
        return wrapper
    return decorator

def token_required(f):
    """Token required decorator for authentication."""
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        if not token:
            abort(401, "Token is missing")

        try:
            data = jwt.decode(token, app.config['SECRET_KEY'], algorithms=["HS256"])
            # You could add user lookup here based on data['user_id'] if you store it in the token.
        except jwt.ExpiredSignatureError:
            abort(401, "Token has expired")
        except jwt.InvalidTokenError:
            abort(401, "Invalid token")

        return f(*args, **kwargs)
    return decorated

# Configuration (move to a config file in production)
app.config['SECRET_KEY'] = 'your-secret-key'  # Replace with a strong secret key



@app.route('/users/register', methods=['POST'])
@rate_limit("register")
def register():
    """Registers a new user."""
    data = request.get_json()

    if not data or 'email' not in data or 'password' not in data:
        abort(400, "Email and password are required")

    email = data['email']
    password = data['password']

    # Input validation - basic example (improve as needed)
    if len(password) < 8:
        abort(400, "Password must be at least 8 characters long.")
    if "@" not in email or "." not in email :
         abort(400, "Invalid Email format")

    if email in users:
        abort(409, "Email already exists")

    try:
        hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt(cost=12))
    except Exception as e:
        print(f"Error hashing password: {e}")  # Log the error for debugging
        abort(500, "Failed to hash password")


    user = {'email': email, 'password': hashed_password}
    users[email] = user

    token = jwt.encode({'user_id': email}, app.config['SECRET_KEY'], algorithm="HS256")  # Using email as user id for simplicity. Store actual ID in DB.

    return jsonify({'id': email, 'token': token}), 201



@app.route('/auth/login', methods=['POST'])
@rate_limit("login")
def login():
    """Authenticates a user and returns a JWT."""
    data = request.get_json()

    if not data or 'email' not in data or 'password' not in data:
        abort(400, "Email and password are required")

    email = data['email']
    password = data['password']

    user = users.get(email)
    if user is None:
        abort(401, "Invalid credentials")

    if not bcrypt.checkpw(password.encode('utf-8'), user['password']):
        abort(401, "Invalid credentials")
    
    token = jwt.encode({'user_id': email}, app.config['SECRET_KEY'], algorithm="HS256")
    return jsonify({'token': token}), 200



@app.route('/users/<string:userId>/profile', methods=['GET'])
@token_required
def get_profile(userId):
    """Retrieves a user's profile."""
    if userId not in users:
        abort(404, "User not found")

    user = users[userId]
    return jsonify({'name': 'John Doe', 'email': user['email']}), 200



@app.route('/users/<string:userId>/profile', methods=['PUT'])
@token_required
def update_profile(userId):
    """Updates a user's profile."""
    data = request.get_json()

    if not data or 'name' not in data or 'email' not in data:
        abort(400, "Name and email are required")
    
    # Input validation (improve as needed)
    if "@" not in data['email'] or "." not in data['email']:
         abort(400, "Invalid Email format")

    if userId not in users:
        abort(404, "User not found")

    user = users[userId]
    user['email'] = data['email']  # Update email (add more fields as needed)

    return jsonify({'message': 'Profile updated'}), 200


@app.errorhandler(400)
def bad_request(e):
    """Handles 400 Bad Request errors."""
    return jsonify({"error": str(e)}), 400

@app.errorhandler(401)
def unauthorized(e):
    """Handles 401 Unauthorized errors."""
    return jsonify({"error": str(e)}), 401

@app.errorhandler(404)
def not_found(e):
    """Handles 404 Not Found errors."""
    return jsonify({"error": str(e)}), 404


@app.errorhandler(429)
def too_many_requests(e):
    """Handles 429 Too Many Requests errors."""
    return jsonify({"error": "Too many requests"}), 429

@app.errorhandler(500)
def internal_server_error(e):
    """Handles 500 Internal Server Error."""
    return jsonify({"error": "Internal server error"}), 500


if __name__ == '__main__':
    app.run(debug=True)