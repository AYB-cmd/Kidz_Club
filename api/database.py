from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# -------------------------------
# Database URL (SQLite example)
# -------------------------------
SQLALCHEMY_DATABASE_URL = "sqlite:///./kids_club.db"
# For PostgreSQL or MySQL, use the proper URL:
# "postgresql://user:password@localhost/dbname"

# -------------------------------
# SQLAlchemy engine
# -------------------------------
engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False}  # Only for SQLite
)

# -------------------------------
# Session local
# -------------------------------
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# -------------------------------
# Base class for models
# -------------------------------
Base = declarative_base()

# -------------------------------
# Dependency for FastAPI routes
# -------------------------------
def get_db():
    """
    Provide a database session to FastAPI endpoints.
    """
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
