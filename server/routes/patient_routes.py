"""Patient routes - HTTP layer for patient management"""

from fastapi import APIRouter
from typing import List
from ..models.patient_models import Patient, PatientCreate, PatientUpdate
from ..services.patient_service import PatientService

router = APIRouter(tags=["patients"])
patient_service = PatientService()

@router.get("/api/patients", response_model=List[Patient])
async def get_patients():
    """Get all patients"""
    return patient_service.get_all_patients()

@router.post("/api/patients", response_model=Patient)
async def create_patient(patient: PatientCreate):
    """Create a new patient"""
    return patient_service.create_patient(patient)

@router.get("/api/patients/{patient_id}", response_model=Patient)
async def get_patient(patient_id: int):
    """Get a specific patient"""
    return patient_service.get_patient_by_id(patient_id)

@router.put("/api/patients/{patient_id}", response_model=Patient)
async def update_patient(patient_id: int, patient: PatientUpdate):
    """Update a patient"""
    return patient_service.update_patient(patient_id, patient)