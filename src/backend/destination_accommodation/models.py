from sqlalchemy import create_engine, Column, Integer, String, Float, Date
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

Base = declarative_base()

class Destination(Base):
    __tablename__ = 'destinations'

    id = Column(String, primary_key=True)
    name = Column(String, nullable=False)
    location = Column(String)  # Consider using a geospatial type if needed

    def __repr__(self):
        return f"<Destination(id='{self.id}', name='{self.name}')>"


class Accommodation(Base):
    __tablename__ = 'accommodations'

    id = Column(String, primary_key=True)
    destinationId = Column(String, nullable=False)
    name = Column(String, nullable=False)
    price = Column(Float, nullable=False)
    availability = Column(Integer, default=0)  # Number of available units

    def __repr__(self):
        return f"<Accommodation(id='{self.id}', name='{self.name}', price={self.price}, destinationId='{self.destinationId}')>"


# Database setup (example - replace with your actual configuration)
DATABASE_URL = "sqlite:///./database.db"  # Or PostgreSQL, MySQL etc.
engine = create_engine(DATABASE_URL)

Base.metadata.create_all(engine)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()