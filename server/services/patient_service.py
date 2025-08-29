"""Patient business logic service"""

from typing import List, Dict, Any
from fastapi import HTTPException
from ..repositories.patient_repository import PatientRepository
from ..models.patient_models import Patient, PatientCreate, PatientUpdate

class PatientService:
    def __init__(self):
        self.repository = PatientRepository()

    def get_all_patients(self) -> List[Dict[str, Any]]:
        """Get all patients"""
        return self.repository.get_all()

    def get_patient_by_id(self, patient_id: int) -> Dict[str, Any]:
        """Get patient by ID"""
        patient = self.repository.get_by_id(patient_id)
        if not patient:
            raise HTTPException(status_code=404, detail="Patient not found")
        return patient

    def create_patient(self, patient: PatientCreate) -> Dict[str, Any]:
        """Create new patient"""
        patient_dict = patient.dict()
        return self.repository.create(patient_dict)

    def update_patient(self, patient_id: int, patient: PatientUpdate) -> Dict[str, Any]:
        """Update patient"""
        patient_dict = patient.dict()
        updated_patient = self.repository.update(patient_id, patient_dict)
        if not updated_patient:
            raise HTTPException(status_code=404, detail="Patient not found")
        return updated_patient