from datetime import date
from sqlalchemy import create_engine, Column, Integer, String, Date, Enum, ForeignKey
from sqlalchemy.orm import sessionmaker
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

class PaymentStatus(Enum):
    PENDING = 'pending'
    COMPLETED = 'completed'
    FAILED = 'failed'

class Booking(Base):
    __tablename__ = 'bookings'

    id = Column(Integer, primary_key=True)
    accommodationId = Column(String, nullable=False)
    checkInDate = Column(Date, nullable=False)
    checkOutDate = Column(Date, nullable=False)
    userId = Column(String, nullable=False)  # Assuming user ID is a string for simplicity.  Link to User module if available.
    paymentStatus = Column(Enum(PaymentStatus), default=PaymentStatus.PENDING)

    def __repr__(self):
        return f"<Booking(id={self.id}, accommodationId='{self.accommodationId}', checkInDate='{self.checkInDate}', checkOutDate='{self.checkOutDate}')>"

# Database setup (replace with your actual database URL)
engine = create_engine('sqlite:///:memory:')  # In-memory SQLite for testing. Replace with a real DB URL in production.
Base.metadata.create_all(engine)
Session = sessionmaker(bind=engine)

def create_booking(accommodation_id, check_in_date, check_out_date, user_id):
    """Creates a new booking."""
    session = Session()
    try:
        new_booking = Booking(
            accommodationId=accommodation_id,
            checkInDate=check_in_date,
            checkOutDate=check_out_date,
            userId=user_id
        )
        session.add(new_booking)
        session.commit()
        return new_booking.id
    except Exception as e:
        session.rollback()  # Rollback in case of any error during booking creation
        raise e  # Re-raise the exception to be handled by the controller

def get_booking(booking_id):
    """Retrieves a booking by ID."""
    session = Session()
    booking = session.query(Booking).filter_by(id=booking_id).first()
    return booking

def update_payment_status(booking_id, status):
  """Updates the payment status of a booking."""
  session = Session()
  booking = session.query(Booking).filter_by(id=booking_id).first()
  if booking:
      try:
          booking.paymentStatus = status
          session.commit()
      except Exception as e:
          session.rollback()
          raise e
  return booking