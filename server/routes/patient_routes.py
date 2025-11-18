# server/routes/patient_routes.py
from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from uuid import UUID
from sqlalchemy.orm import Session
from ..db.connection import get_db
from ..services.patient_service import PatientService
from ..models.patient_models import PatientCreate, PatientUpdate, PatientResponse

router = APIRouter(tags=["patients"])
service = PatientService()

# Note: paths are relative because main.py mounts this router with prefix="/api/patients"
@router.get("/", response_model=List[PatientResponse])
async def get_patients(db: Session = Depends(get_db)):
    return service.get_all_patients(db)

@router.post("/", response_model=PatientResponse, status_code=status.HTTP_201_CREATED)
async def create_patient(patient: PatientCreate, db: Session = Depends(get_db)):
    return service.create_patient(db, patient)

@router.get("/{patient_id}", response_model=PatientResponse)
async def get_patient(patient_id: UUID, db: Session = Depends(get_db)):
    return service.get_patient_by_id(db, patient_id)

@router.put("/{patient_id}", response_model=PatientResponse)
async def update_patient(patient_id: UUID, patient: PatientUpdate, db: Session = Depends(get_db)):
    return service.update_patient(db, patient_id, patient)
