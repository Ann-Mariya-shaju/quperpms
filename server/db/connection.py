# server/db/connection.py
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker
from sqlalchemy.exc import OperationalError

DATABASE_URL = "postgresql://postgres:A%21n22ANN@127.0.0.1:5434/dental"

# Create engine
engine = create_engine(DATABASE_URL, echo=False)

# Session factory
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Dependency for FastAPI
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Test connection on import
try:
    with engine.connect() as conn:
        result = conn.execute(text("SELECT current_database();"))
        db_name = result.scalar()
    print(f"Connected to PostgreSQL → {db_name} (port 5434)")
except OperationalError as e:
    print(f"DB Connection Failed: {e}")
    print("Check: PostgreSQL running? Password correct? DB 'dental' exists?")