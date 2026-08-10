from datetime import date
from typing import Optional, Dict

from sqlalchemy import create_engine, Column, Integer, String, Date, Float, Boolean
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import os
import secrets


# Database setup (using SQLite for simplicity)
DATABASE_URL = os.environ.get("DATABASE_URL", "sqlite:///./bookings.db")  # Use environment variable if available
engine = create_engine(DATABASE_URL)
Base = declarative_base()



class Booking(Base):
    __tablename__ = "bookings"

    booking_id = Column(String(36), primary_key=True, default=lambda: secrets.token_urlsafe(12))
    check_in_date = Column(Date, nullable=False)
    check_out_date = Column(Date, nullable=False)
    number_of_guests = Column(Integer, nullable=False)
    accommodation_id = Column(String(36), nullable=False)  # Assuming accommodation has an ID
    payment_status = Column(Boolean, default=False) #indicates payment successful or not

class Payment(Base):
    __tablename__ = "payments"

    payment_id = Column(Integer, primary_key=True)
    booking_id = Column(String(36), nullable=False)
    amount = Column(Float, nullable=False)
    payment_date = Column(Date, nullable=False)
    payment_method = Column(String(50), nullable=False) #e.g., credit card type.
    transaction_id = Column(String(36), nullable=True)

    # Add foreign key constraint if needed:
    # booking_id = Column(String(36), ForeignKey('bookings.booking_id'), nullable=False)


Base.metadata.create_all(engine)  # Create tables if they don't exist



class DatabaseSession:
    def __init__(self, db_url=DATABASE_URL):
        self.engine = create_engine(db_url)
        self.Session = sessionmaker(bind=self.engine)
        self.session = self.Session()

    def get_session(self):
        return self.session

    def close_session(self):
        self.session.close()



# Example Usage (for testing/development - not strictly part of the model, but good to have)
if __name__ == "__main__":
    db_session = DatabaseSession()
    session = db_session.get_session()

    # Create a sample booking
    try:
        sample_booking = Booking(
            check_in_date=date(2024, 12, 25),
            check_out_date=date(2024, 12, 30),
            number_of_guests=2,
            accommodation_id="acc_001"
        )

        session.add(sample_booking)
        session.commit()
        print("Booking created successfully with ID:", sample_booking.booking_id)

    except Exception as e:
        session.rollback()
        print("Error creating booking:", e)

    finally:
        db_session.close_session()