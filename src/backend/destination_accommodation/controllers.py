from flask import Flask, request, jsonify

app = Flask(__name__)

# Mock data for destinations and accommodations (replace with database interaction)
destinations = [
    {"id": "1", "name": "Paris"},
    {"id": "2", "name": "Rome"},
    {"id": "3", "name": "London"}
]

accommodations = [
    {"id": "101", "destinationId": "1", "name": "Hotel A", "price": 100.0, "availability": True},
    {"id": "102", "destinationId": "1", "name": "Hotel B", "price": 150.0, "availability": False},
    {"id": "103", "destinationId": "2", "name": "Hotel C", "price": 80.0, "availability": True},
    {"id": "104", "destinationId": "3", "name": "Hotel D", "price": 200.0, "availability": True}
]


@app.route("/destinations", methods=["GET"])
def get_destinations():
    query = request.args.get("query")
    if query:
        # Filter destinations based on the query (case-insensitive)
        filtered_destinations = [
            d for d in destinations if query.lower() in d["name"].lower()
        ]
    else:
        filtered_destinations = destinations

    return jsonify(filtered_destinations), 200


@app.route("/accommodations", methods=["GET"])
def get_accommodations():
    check_in_date = request.args.get("checkInDate")
    check_out_date = request.args.get("checkOutDate")
    destination_id = request.args.get("destinationId")

    if not destination_id:
        return jsonify({"error": "Destination ID is required"}), 400

    # Basic validation of dates (add more robust validation if needed)
    try:
        # Attempt to parse the dates; raises ValueError if invalid format
        # Example date parsing, replace with appropriate logic for your requirements.
        pass # Placeholder - actual date handling would be implemented here.
    except ValueError:
        return jsonify({"error": "Invalid date format"}), 400

    filtered_accommodations = [
        a for a in accommodations
        if a["destinationId"] == destination_id and a["availability"]
    ]
    
    return jsonify(filtered_accommodations), 200


if __name__ == "__main__":
    app.run(debug=True)