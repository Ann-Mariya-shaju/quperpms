from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime, date, time
import os
from pathlib import Path

app = FastAPI(title="ToothClub API", version="1.0.0")

# CORS middleware to allow requests from the frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for request/response
class User(BaseModel):
    id: int
    username: str

class UserCreate(BaseModel):
    username: str
    password: str

class Appointment(BaseModel):
    id: Optional[int] = None
    patient_id: str
    patient_name: str
    date: str
    time: str
    attending_dentist: str
    purpose_of_visit: str
    status: str

class Patient(BaseModel):
    id: Optional[int] = None
    patient_id: str
    name: str
    phone: str
    email: str
    date_of_birth: str
    address: str
    emergency_contact: str

class Invoice(BaseModel):
    id: Optional[int] = None
    invoice_number: str
    patient_id: str
    patient_name: str
    date: str
    amount: float
    status: str
    services: List[str]

# In-memory storage (replace with database in production)
appointments_db = [
    {
        "id": 1,
        "patient_id": "P-001",
        "patient_name": "Sofia Paul",
        "date": "05-03-2025",
        "time": "10:30 am",
        "attending_dentist": "Dr. Clara",
        "purpose_of_visit": "General Checkup",
        "status": "Scheduled",
    },
    {
        "id": 2,
        "patient_id": "P-002",
        "patient_name": "John Smith",
        "date": "05-03-2025",
        "time": "11:00 am",
        "attending_dentist": "Dr. Mark",
        "purpose_of_visit": "Teeth Cleaning",
        "status": "Confirmed",
    },
    {
        "id": 3,
        "patient_id": "P-003",
        "patient_name": "Emma Wilson",
        "date": "05-03-2025",
        "time": "02:30 pm",
        "attending_dentist": "Dr. Clara",
        "purpose_of_visit": "Root Canal",
        "status": "Scheduled",
    },
]

patients_db = [
    {
        "id": 1,
        "patient_id": "P-001",
        "name": "Sofia Paul",
        "phone": "+1234567890",
        "email": "sofia.paul@email.com",
        "date_of_birth": "1990-05-15",
        "address": "123 Main St, City",
        "emergency_contact": "+0987654321",
    },
    {
        "id": 2,
        "patient_id": "P-002",
        "name": "John Smith",
        "phone": "+1234567891",
        "email": "john.smith@email.com",
        "date_of_birth": "1985-08-22",
        "address": "456 Oak Ave, City",
        "emergency_contact": "+0987654322",
    },
]

invoices_db = [
    {
        "id": 1,
        "invoice_number": "INV-001",
        "patient_id": "P-001",
        "patient_name": "Sofia Paul",
        "date": "2025-01-15",
        "amount": 250.00,
        "status": "Paid",
        "services": ["General Checkup", "X-Ray"],
    },
    {
        "id": 2,
        "invoice_number": "INV-002",
        "patient_id": "P-002",
        "patient_name": "John Smith",
        "date": "2025-01-14",
        "amount": 150.00,
        "status": "Pending",
        "services": ["Teeth Cleaning"],
    },
]

# API Routes
@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "ToothClub API"}

# Appointments endpoints
@app.get("/api/appointments", response_model=List[Appointment])
async def get_appointments():
    """Get all appointments"""
    return appointments_db

@app.post("/api/appointments", response_model=Appointment)
async def create_appointment(appointment: Appointment):
    """Create a new appointment"""
    new_id = max([a["id"] for a in appointments_db], default=0) + 1
    appointment_dict = appointment.dict()
    appointment_dict["id"] = new_id
    appointments_db.append(appointment_dict)
    return appointment_dict

@app.get("/api/appointments/{appointment_id}", response_model=Appointment)
async def get_appointment(appointment_id: int):
    """Get a specific appointment"""
    appointment = next((a for a in appointments_db if a["id"] == appointment_id), None)
    if not appointment:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return appointment

@app.put("/api/appointments/{appointment_id}", response_model=Appointment)
async def update_appointment(appointment_id: int, appointment: Appointment):
    """Update an appointment"""
    index = next((i for i, a in enumerate(appointments_db) if a["id"] == appointment_id), None)
    if index is None:
        raise HTTPException(status_code=404, detail="Appointment not found")
    
    appointment_dict = appointment.dict()
    appointment_dict["id"] = appointment_id
    appointments_db[index] = appointment_dict
    return appointment_dict

@app.delete("/api/appointments/{appointment_id}")
async def delete_appointment(appointment_id: int):
    """Delete an appointment"""
    index = next((i for i, a in enumerate(appointments_db) if a["id"] == appointment_id), None)
    if index is None:
        raise HTTPException(status_code=404, detail="Appointment not found")
    
    deleted_appointment = appointments_db.pop(index)
    return {"message": "Appointment deleted successfully", "deleted": deleted_appointment}

# Patients endpoints
@app.get("/api/patients", response_model=List[Patient])
async def get_patients():
    """Get all patients"""
    return patients_db

@app.post("/api/patients", response_model=Patient)
async def create_patient(patient: Patient):
    """Create a new patient"""
    new_id = max([p["id"] for p in patients_db], default=0) + 1
    patient_dict = patient.dict()
    patient_dict["id"] = new_id
    patients_db.append(patient_dict)
    return patient_dict

@app.get("/api/patients/{patient_id}", response_model=Patient)
async def get_patient(patient_id: int):
    """Get a specific patient"""
    patient = next((p for p in patients_db if p["id"] == patient_id), None)
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    return patient

@app.put("/api/patients/{patient_id}", response_model=Patient)
async def update_patient(patient_id: int, patient: Patient):
    """Update a patient"""
    index = next((i for i, p in enumerate(patients_db) if p["id"] == patient_id), None)
    if index is None:
        raise HTTPException(status_code=404, detail="Patient not found")
    
    patient_dict = patient.dict()
    patient_dict["id"] = patient_id
    patients_db[index] = patient_dict
    return patient_dict

# Invoices endpoints
@app.get("/api/invoices", response_model=List[Invoice])
async def get_invoices():
    """Get all invoices"""
    return invoices_db

@app.post("/api/invoices", response_model=Invoice)
async def create_invoice(invoice: Invoice):
    """Create a new invoice"""
    new_id = max([i["id"] for i in invoices_db], default=0) + 1
    invoice_dict = invoice.dict()
    invoice_dict["id"] = new_id
    invoices_db.append(invoice_dict)
    return invoice_dict

@app.get("/api/invoices/{invoice_id}", response_model=Invoice)
async def get_invoice(invoice_id: int):
    """Get a specific invoice"""
    invoice = next((i for i in invoices_db if i["id"] == invoice_id), None)
    if not invoice:
        raise HTTPException(status_code=404, detail="Invoice not found")
    return invoice

# Dashboard statistics endpoint
@app.get("/api/dashboard/stats")
async def get_dashboard_stats():
    """Get dashboard statistics"""
    total_appointments = len(appointments_db)
    total_patients = len(patients_db)
    total_invoices = len(invoices_db)
    pending_invoices = len([i for i in invoices_db if i["status"] == "Pending"])
    
    return {
        "total_appointments": total_appointments,
        "total_patients": total_patients,
        "total_invoices": total_invoices,
        "pending_invoices": pending_invoices,
        "today_appointments": len([a for a in appointments_db if a["date"] == "05-03-2025"]),
    }

# Static files and SPA fallback  
if os.getenv("NODE_ENV") == "development":
    # In development, we need to build and serve the frontend
    import subprocess
    
    # Build the frontend first
    try:
        print("Building frontend...")
        result = subprocess.run(
            ["npx", "vite", "build"],
            cwd="client", 
            capture_output=True,
            text=True,
            timeout=60
        )
        if result.returncode == 0:
            print("Frontend built successfully")
        else:
            print(f"Frontend build failed: {result.stderr}")
    except Exception as e:
        print(f"Failed to build frontend: {e}")
    
    # Serve the built files
    dist_dir = Path(__file__).parent.parent / "dist" / "public"
    if dist_dir.exists():
        app.mount("/", StaticFiles(directory=dist_dir, html=True), name="static")
        print(f"Serving frontend from {dist_dir}")
    else:
        print(f"Dist directory not found at {dist_dir}")
else:
    # In production, serve static files from the dist directory
    static_dir = Path(__file__).parent.parent / "dist"
    if static_dir.exists():
        app.mount("/static", StaticFiles(directory=static_dir), name="static")
        
        @app.get("/{full_path:path}")
        async def serve_spa(full_path: str):
            """Serve the SPA for all non-API routes"""
            if full_path.startswith("api/"):
                raise HTTPException(status_code=404, detail="API endpoint not found")
            
            index_file = static_dir / "index.html"
            if index_file.exists():
                return FileResponse(index_file)
            raise HTTPException(status_code=404, detail="File not found")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=5000)