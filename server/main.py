from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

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
    allow_origins=["*"],  # In production, specify your domain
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

# FastAPI backend - API only, no frontend serving

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)