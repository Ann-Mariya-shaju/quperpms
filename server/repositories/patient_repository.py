# server/repositories/patient_repository.py
from typing import List, Optional, Dict, Any
from sqlalchemy.orm import Session
from uuid import UUID, uuid4
from ..db.models import Patient  # Your SQLAlchemy model

class PatientRepository:
    def get_all(self, db: Session) -> List[Dict[str, Any]]:
        patients = db.query(Patient).all()
        return [self._to_dict(p) for p in patients]

    def get_by_id(self, db: Session, patient_id: UUID) -> Optional[Dict[str, Any]]:
        patient = db.query(Patient).filter(Patient.id == patient_id).first()
        return self._to_dict(patient) if patient else None

    def create(self, db: Session, patient_data: Dict[str, Any]) -> Dict[str, Any]:
        patient_data["id"] = uuid4()
        patient = Patient(**patient_data)
        db.add(patient)
        db.commit()
        db.refresh(patient)
        return self._to_dict(patient)

    def update(self, db: Session, patient_id: UUID, patient_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        patient = db.query(Patient).filter(Patient.id == patient_id).first()
        if not patient:
            return None
        for key, value in patient_data.items():
            if value is not None:
                setattr(patient, key, value)
        db.commit()
        db.refresh(patient)
        return self._to_dict(patient)

    def _to_dict(self, patient) -> Dict[str, Any]:
        if not patient:
            return None
        return {
            "id": patient.id,
            "patient_id": patient.patient_id,
            "name": patient.name,
            "phone": patient.phone,
            "email": patient.email,
            "date_of_birth": str(patient.date_of_birth) if patient.date_of_birth else None,
            "address": patient.address,
            "emergency_contact": patient.emergency_contact,
        }