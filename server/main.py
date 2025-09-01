from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os

# Import routers from the modular architecture
from .routes import (
    health_router,
    appointment_router,
    patient_router,
    invoice_router,
    dashboard_router,
)

app = FastAPI(title="ToothClub API", version="1.0.0")

# CORS middleware to allow requests from the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5002", "http://0.0.0.0:5002"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers from the modular architecture
app.include_router(health_router)
app.include_router(appointment_router)
app.include_router(patient_router)
app.include_router(invoice_router)
app.include_router(dashboard_router)

# Serve static files in production
if os.path.exists("dist/public"):
    app.mount("/", StaticFiles(directory="dist/public", html=True), name="static")

# FastAPI backend - API only, no frontend serving

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8080)