from flask import Flask, request, jsonify
import bcrypt
import sqlite3
import logging
from functools import wraps

app = Flask(__name__)

# Configure logging
logging.basicConfig(level=logging.INFO)

DATABASE = 'accommodation.db'  # Assuming database file is named accommodation.db

def get_db():
    """Connects to the database."""
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row  # Return rows as dictionaries
    return conn

def authenticated(f):
    """Decorator for authentication and authorization."""
    @wraps(f)
    def decorated(*args, **kwargs):
        auth_header = request.headers.get('Authorization')
        if not auth_header:
            return jsonify({'message': 'Authentication required'}), 401

        try:
            token_type, token = auth_header.split(" ", 1)
            if token_type != "Bearer":
                return jsonify({'message': 'Invalid token type'}), 401
            # Placeholder for actual token verification (MOD-014 dependency)
            user_id = verify_token(token)  
            if user_id is None:
                return jsonify({'message': 'Invalid token'}), 401

            request.user_id = user_id # Store user id for use in the route function
        except Exception as e:
            logging.error(f"Authentication error: {e}")
            return jsonify({'message': 'Authentication failed'}), 401
        return f(*args, **kwargs)
    return decorated

# Mock token verification - replace with actual implementation from MOD-014
def verify_token(token):
  """Verifies the JWT and returns user ID if valid, otherwise None."""
  # In a real application, you would use a library like PyJWT to decode 
  # and verify the token's signature.  This is just a placeholder for now.

  #For testing we simply return user_id = 1, but in production this would validate against JWT.
  if token == 'mock_token':
      return 1
  else:
    return None

@app.route('/reviews', methods=['POST'])
@authenticated
def submit_review():
    """Handles review submission."""
    try:
        data = request.get_json()
        rating = data.get('rating')
        comment = data.get('comment')
        accommodationId = data.get('accommodationId')

        # Input validation
        if not isinstance(rating, int) or not 1 <= rating <= 5:
            return jsonify({'message': 'Invalid rating. Must be an integer between 1 and 5.'}), 400
        if not isinstance(comment, str) or len(comment) > 280: # Limit comment length to prevent DOS attack/database overflow
            return jsonify({'message': 'Invalid comment.  Must be a string with maximum length 280 characters.'}), 400
        if not isinstance(accommodationId, int) or accommodationId <= 0:
             return jsonify({'message':'Invalid accommodation ID'}), 400

        user_id = request.user_id #access user id from authenticated decorator
        conn = get_db()
        cursor = conn.cursor()
        try:
            cursor.execute(
                "INSERT INTO reviews (accommodationId, userId, rating, comment) VALUES (?, ?, ?, ?)",
                (accommodationId, user_id, rating, comment)
            )
            conn.commit()
        except sqlite3.Error as e:
            logging.error(f"Database error: {e}")
            return jsonify({'message': 'Failed to submit review'}), 500

        return jsonify({'message': 'Review submitted successfully'}), 201

    except Exception as e:
        logging.exception("An unexpected error occurred")  # Log full traceback for debugging
        return jsonify({'message': 'Internal server error'}), 500

if __name__ == '__main__':
    app.run(debug=True)