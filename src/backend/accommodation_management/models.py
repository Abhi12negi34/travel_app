from datetime import date

class Destination:
    def __init__(self, id: str, name: str):
        self.id = id
        self.name = name

    def to_dict(self):
        return {"id": self.id, "name": self.name}


class Accommodation:
    def __init__(self, id: str, name: str, price: float):
        self.id = id
        self.name = name
        self.price = price

    def to_dict(self):
        return {"id": self.id, "name": self.name, "price": self.price}


# In a real application, these would likely be database models using an ORM like SQLAlchemy or Django's ORM.
# For this example, we are keeping it simple with Python classes to represent the data.

def validate_date(date_string):
    try:
        return date.fromisoformat(date_string)
    except ValueError:
        return None # Or raise an exception, depending on desired error handling