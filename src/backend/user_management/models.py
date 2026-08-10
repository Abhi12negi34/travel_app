from sqlalchemy import create_engine, Column, Integer, String
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
import bcrypt

Base = declarative_base()

class User(Base):
    __tablename__ = 'users'

    id = Column(Integer, primary_key=True)
    email = Column(String, unique=True, nullable=False)
    password = Column(String, nullable=False)

    def __init__(self, email, password):
        self.email = email
        self.password = self.hash_password(password)  # Hash the password during creation

    def hash_password(self, password):
        """Hashes the password using bcrypt with a cost factor of 12."""
        cost = 12
        hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt(cost))
        return hashed_password.decode('utf-8')

    def check_password(self, password):
        """Checks if the provided password matches the stored hash."""
        return bcrypt.checkpw(password.encode('utf-8'), self.password.encode('utf-8'))


class DatabaseManager:
    def __init__(self, database_url):
        self.engine = create_engine(database_url)
        Base.metadata.create_all(self.engine)  # Create tables if they don't exist
        self.Session = sessionmaker(bind=self.engine)

    def get_session(self):
        """Returns a new database session."""
        return self.Session()