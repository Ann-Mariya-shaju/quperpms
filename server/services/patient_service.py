# server/services/patient_service.py
from typing import List, Dict, Any
from fastapi import HTTPException
from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError, IntegrityError
from ..repositories.patient_repository import PatientRepository
from ..models.patient_models import PatientCreate, PatientUpdate
from uuid import UUID
import uuid

class PatientService:
    def __init__(self):
        self.repository = PatientRepository()

    def get_all_patients(self, db: Session) -> List[Dict[str, Any]]:
        return self.repository.get_all(db)

    def get_patient_by_id(self, db: Session, patient_id: UUID) -> Dict[str, Any]:
        patient = self.repository.get_by_id(db, patient_id)
        if not patient:
            raise HTTPException(status_code=404, detail="Patient not found")
        return patient

    def create_patient(self, db: Session, patient: PatientCreate) -> Dict[str, Any]:
        pid = patient.patient_id or f"PT{uuid.uuid4().hex[:8].upper()}"
        
        payload = {
            "patient_id": pid,
            "name": patient.name,
            "phone": patient.phone,
            "email": patient.email,
            "date_of_birth": patient.date_of_birth,
            "address": patient.address,
            "emergency_contact": patient.emergency_contact,
        }

        try:
            created = self.repository.create(db, payload)
            return created

        except IntegrityError as ie:
            try:
                db.rollback()
            except Exception:
                pass
            print("=== INTEGRITY ERROR ===")
            print(repr(ie))
            try:
                print("orig:", ie.orig)
            except Exception:
                pass
          
            raise HTTPException(status_code=400, detail="Integrity error: duplicate value or constraint violation. See server logs.")

        except SQLAlchemyError as e:
            try:
                db.rollback()
            except Exception:
                pass
            print("=== SQLAlchemy ERROR ===")
            print(repr(e))
            try:
                print("orig:", getattr(e, "orig", None))
            except Exception:
                pass
            raise HTTPException(status_code=500, detail="Database error. See server logs for details.")

    def update_patient(self, db: Session, patient_id: UUID, patient: PatientUpdate) -> Dict[str, Any]:
        try:
            updated = self.repository.update(db, patient_id, patient.dict(exclude_unset=True))
            if not updated:
                raise HTTPException(status_code=404, detail="Patient not found")
            return updated
        except SQLAlchemyError as e:
            try:
                db.rollback()
            except Exception:
                pass
            print("SQLAlchemy ERROR (update)")
            print(repr(e))
            raise HTTPException(status_code=500, detail="Database error on update. See server logs.")
