# server/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy import text
import os

from server.routes.patient_routes import router as patient_router
from server.routes.appointment_routes import router as appointment_router
from server.routes.invoice_routes import router as invoice_router
from server.routes.health_routes import router as health_router
from server.routes.dashboard_routes import router as dashboard_router


from server.db.models import Base
from server.db.connection import engine

# Create database tables
Base.metadata.create_all(bind=engine)

# Initialize FastAPI app
app = FastAPI(
    title="ToothClub API",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5002", "http://0.0.0.0:5002"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include all routers
app.include_router(health_router, prefix="/api/health", tags=["health"])
app.include_router(patient_router, prefix="/api/patients", tags=["patients"])
app.include_router(appointment_router, prefix="/api/appointments", tags=["appointments"])
app.include_router(invoice_router, prefix="/api/invoices", tags=["invoices"])
app.include_router(dashboard_router, prefix="/api/dashboard", tags=["dashboard"])

# Serve frontend (Vite/React build)
if os.path.exists("../client/dist/public"):
    app.mount("/", StaticFiles(directory="../client/dist/public", html=True), name="static")
elif os.path.exists("dist/public"):
    app.mount("/", StaticFiles(directory="dist/public", html=True), name="static")


@app.on_event("startup")
async def startup():
    try:
        with engine.connect() as conn:
            conn.execute(text("SELECT 1"))
        print("Database connection successful!")
    except Exception as e:
        print(f"Database connection failed: {e}")

@app.get("/")
async def root():
    return {"message": "QuperPMS API is running!", "docs": "/docs"}

