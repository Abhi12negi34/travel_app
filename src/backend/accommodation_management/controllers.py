from flask import Flask, request, jsonify
# from models import Destination, Accommodation  # Assuming models are in the same directory

app = Flask(__name__)

@app.route('/destinations', methods=['GET'])
def get_destinations():
    """
    Retrieves a list of destinations based on a search query.
    """
    query = request.args.get('query')
    if not query:
        # Assuming an empty query should return all destinations (or handle it differently)
        # In a real app, you would interact with a database here.
        destinations = [
            {"id": "1", "name": "Paris"},
            {"id": "2", "name": "London"},
            {"id": "3", "name": "Tokyo"}
        ]
    else:
        # In a real app, this would perform a database query.  Here is just a stub.
        destinations = [
            {"id": "1", "name": "Paris"},
            {"id": "2", "name": "London"}
        ]

    if not destinations:
      return jsonify([]), 200 #Handle case with no results, return empty list instead of error.
    
    return jsonify(destinations), 200


@app.route('/accommodations', methods=['GET'])
def get_accommodations():
    """
    Retrieves a list of accommodations based on check-in date, check-out date, and destination ID.
    """
    check_in_date = request.args.get('checkInDate')
    check_out_date = request.args.get('checkOutDate')
    destination_id = request.args.get('destinationId')

    # Basic validation (more robust date parsing is recommended in a real application)
    if not check_in_date or not check_out_date or not destination_id:
        return jsonify({"error": "Missing required parameters"}), 400

    # In a real app, you would interact with a database here.
    accommodations = [
        {"id": "1", "name": "Hotel A", "price": 100},
        {"id": "2", "name": "Hostel B", "price": 50}
    ]

    #Filtering Logic example (replace with actual DB query)
    filtered_accommodations = [acc for acc in accommodations if acc['id'] == destination_id ] #Stub filter.
   

    return jsonify(filtered_accommodations), 200

if __name__ == '__main__':
    app.run(debug=True)