from datetime import date
from flask import Flask, request, jsonify
import uuid
# Assuming MOD-017 is a database module
import src.backend.booking_payment.models as models

app = Flask(__name__)

def validate_dates(check_in_date, check_out_date):
    """Validates that the check-in date is before the check-out date."""
    if not isinstance(check_in_date, date) or not isinstance(check_out_date, date):
        return False, "Invalid date format. Dates must be in YYYY-MM-DD."
    if check_in_date >= check_out_date:
        return False, "Check-in date must be before check-out date."
    return True, None

@app.route('/bookings', methods=['POST'])
def create_booking():
    """Creates a new booking."""
    try:
        data = request.get_json()
        check_in_date = date.fromisoformat(data['checkInDate'])
        check_out_date = date.fromisoformat(data['checkOutDate'])
        accommodation_id = data['accommodationId']

        # Input validation
        if not isinstance(accommodation_id, str):
            return jsonify({"error": "Accommodation ID must be a string"}), 400
        
        is_valid, error_message = validate_dates(check_in_date, check_out_date)
        if not is_valid:
            return jsonify({"error": error_message}), 400

        # Check for accommodation availability (placeholder - integrate with MOD-017 if needed)
        if models.is_accommodation_unavailable(accommodation_id, check_in_date, check_out_date):
            return jsonify({"error": "Accommodation unavailable"}), 409  # Conflict

        # Create booking record (using SQL Injection protection - parameterized query)
        booking_id = str(uuid.uuid4())
        models.create_booking(booking_id, accommodation_id, check_in_date, check_out_date)

        return jsonify({"id": booking_id}), 201  # Created

    except (KeyError, ValueError) as e:
        return jsonify({"error": str(e)}), 400
    except Exception as e:
        print(f"An unexpected error occurred: {e}") # Log the full exception for debugging.
        return jsonify({"error": "Internal server error"}), 500

@app.route('/bookings/<booking_id>', methods=['GET'])
def get_booking(booking_id):
    """Retrieves a booking by ID."""
    try:
        # Retrieve booking (using SQL Injection protection)
        booking = models.get_booking(booking_id)

        if booking is None:
            return jsonify({"error": "Booking not found"}), 404  # Not Found

        return jsonify(booking), 200  # OK

    except Exception as e:
        print(f"An unexpected error occurred: {e}")
        return jsonify({"error": "Internal server error"}), 500

@app.route('/payments', methods=['POST'])
def process_payment():
    """Processes a payment for a booking."""
    try:
        data = request.get_json()
        booking_id = data['bookingId']
        payment_details = data['paymentDetails']  # Assuming this contains necessary details

        # Validate input
        if not isinstance(booking_id, str):
            return jsonify({"error": "Booking ID must be a string"}), 400

        # Process payment (placeholder - integrate with payment gateway)
        try:
            models.process_payment(booking_id, payment_details)  # Update payment status in the database.
        except Exception as e:
            # Rollback booking if payment fails. Implement proper transaction handling.
            print(f"Payment failed for booking {booking_id}: {e}")
            return jsonify({"error": "Payment failed"}), 400  # Bad Request

        return jsonify({"status": "success"}), 200 # OK


    except (KeyError, ValueError) as e:
        return jsonify({"error": str(e)}), 400
    except Exception as e:
        print(f"An unexpected error occurred: {e}")  # Log the error.
        return jsonify({"error": "Internal server error"}), 500

if __name__ == '__main__':
    app.run(debug=True)