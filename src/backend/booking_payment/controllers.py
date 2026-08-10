from flask import Flask, request, jsonify
import uuid
# Assuming MOD-009 provides database interaction and validation
from src.backend.booking_payment.models import Booking, Payment  # Import models from the same module

app = Flask(__name__)

@app.route('/bookings', methods=['POST'])
def create_booking():
    """
    Creates a new booking.
    """
    try:
        data = request.get_json()

        # Validate input data
        if not all(key in data for key in ['checkInDate', 'checkOutDate', 'numberOfGuests', 'accommodationId']):
            return jsonify({'error': 'Missing required fields'}), 400
        
        #Basic validation to prevent malicious inputs (example) - more robust validation should be implemented
        if not isinstance(data['checkInDate'], str) or not isinstance(data['checkOutDate'],str):
            return jsonify({"error": "Invalid date format"}), 400

        try:
            #SQL injection prevention. Use parameterized queries (or an ORM) in a real application. This is placeholder for demonstration.
            accommodation_id = data['accommodationId'] #Example of where to apply sanitization if not using ORM
           
            # Check if accommodation exists (Placeholder - replace with actual DB query from MOD-009)
            if not check_accommodation_exists(accommodation_id):  #Use MOD-009's functionality here.
                return jsonify({'error': 'Accommodation not found'}), 404

        except Exception as e:
             print(f"Error during accommodation validation: {e}") #Log the error for debugging.
             return jsonify({'error': 'Invalid Accommodation ID'}), 400



        # Create a new booking object
        booking_id = str(uuid.uuid4())
        new_booking = Booking(bookingId=booking_id, checkInDate=data['checkInDate'], checkOutDate=data['checkOutDate'], numberOfGuests=data['numberOfGuests'], accommodationId=data['accommodationId'])

        # Save the booking (Placeholder - replace with actual DB save from MOD-009)
        save_booking(new_booking) #Use Mod-009's functions here.

        return jsonify({'bookingId': booking_id}), 201

    except Exception as e:
        print(f"Error creating booking: {e}")  #Log errors for debugging
        return jsonify({'error': 'Failed to create booking'}), 500 #General error if anything goes wrong.


@app.route('/payments', methods=['POST'])
def process_payment():
    """
    Processes a payment for a given booking.
    """
    try:
        data = request.get_json()

        # Validate input data
        if not all(key in data for key in ['bookingId', 'paymentDetails']):
            return jsonify({'error': 'Missing required fields'}), 400

        booking_id = data['bookingId']
        payment_details = data['paymentDetails']

        #Validate Payment Details - add detailed validation based on the payment provider's requirements.
        if not is_valid_payment_details(payment_details): #Custom function for checking validity.
            return jsonify({'error': 'Invalid payment details'}), 400

        # Process payment (Placeholder - replace with actual payment gateway integration from MOD-009)
        try:
            process_payment_gateway(booking_id, payment_details) #Use Mod-009 functions here.
            new_payment = Payment(bookingId=booking_id, amount=calculate_amount(booking_id))
            save_payment(new_payment)  # Use Mod-009 function for saving
        except Exception as e:
            print (f"Payment processing failed {e}") #Log error

            #Handle edge cases - insufficient funds, expired card etc. based on payment provider's response.
            if "insufficient funds" in str(e).lower():
                return jsonify({'error': 'Insufficient funds'}), 400
            elif "expired card" in str(e).lower():
                return jsonify({"error": "Payment method expired."}), 400
            else:
                 return jsonify({'error': 'Payment processing failed'}), 500

        return jsonify({'message': 'Payment processed successfully'}), 200

    except Exception as e:
        print(f"Error processing payment: {e}") #Log error for debugging.
        return jsonify({'error': 'Failed to process payment'}), 500




# Placeholder functions - Replace with actual implementation from MOD-009 or other modules.
def check_accommodation_exists(accommodation_id):
    """Placeholder to check if accommodation exists in the database."""
    # In a real application, this would query the database using MOD-009's interface.
    return True # Assume it always exists for now

def save_booking(booking):
    """Placeholder to save booking information to the database."""
    print (f"Saving Booking {booking}")

def is_valid_payment_details(payment_details):
      #Add more detailed validation checks, depending on your payment provider.
      return True

def process_payment_gateway(booking_id, payment_details):
     """Placeholder to integrate with a payment gateway."""
     print (f"Processing Payment for {booking_id}")

def save_payment(payment):
    print (f"Saving Payment: {payment}")

def calculate_amount(booking_id):
    #Logic to determine the amount based on booking details (e.g., number of nights, guests, accommodation type)
    return 100 #Example Amount - Replace with actual calculation


if __name__ == '__main__':
    app.run(debug=True)