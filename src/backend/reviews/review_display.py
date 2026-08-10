from flask import Flask, jsonify, request
import logging
# Assuming MOD-014 handles accommodation data and MOD-015 handles user data.
# Replace with actual imports once those modules are available.
try:
    from src.backend.accommodations import get_accommodation  # MOD-014
    from src.backend.users import get_user_profile #MOD-015
except ImportError as e:
    logging.error(f"Failed to import dependencies: {e}")
    # Handle the case where dependencies are not available gracefully, perhaps with a placeholder implementation or by raising an exception.
    get_accommodation = None
    get_user_profile = None

app = Flask(__name__)
logger = logging.getLogger(__name__)

@app.route("/accommodations/<int:accommodationId>/reviews", methods=["GET"])
def get_accommodation_reviews(accommodationId):
    """
    Retrieves reviews for a given accommodation.
    """
    if not get_accommodation:
        return jsonify({"error": "Accommodation module not available"}), 500

    try:
        accommodation = get_accommodation(accommodationId)
        if accommodation is None:
            return jsonify({"error": "Accommodation not found"}), 404

        # In a real application, this would fetch reviews from a database.
        # For now, we'll return a hardcoded list of reviews as an example.
        reviews = get_reviews_from_db(accommodationId)  # Replace with actual database query

        return jsonify(reviews), 200

    except Exception as e:
        logger.exception("An error occurred while processing the request.")
        return jsonify({"error": "Internal Server Error"}), 500

def get_reviews_from_db(accommodationId):
    """
    Placeholder function to simulate fetching reviews from a database.
    Replace this with your actual database query logic.  Handles edge case of no reviews.
    """
    # Example data (replace with actual database query)
    if accommodationId == 1:
        reviews = [
            {"rating": 5, "userId": "user123", "comment": "Great place to stay!"},
            {"rating": 4, "userId": "user456", "comment": "Very comfortable and clean."},
        ]
    elif accommodationId == 2:
        reviews = [] #No reviews for this accommodation
    else :
         reviews = [{"rating":3,"userId":"user789","comment":"Okay stay."}]

    return reviews

if __name__ == "__main__":
    logging.basicConfig(level=logging.INFO)
    app.run(debug=True)