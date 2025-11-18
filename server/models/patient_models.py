# server/models/patient_models.py
from pydantic import BaseModel
from typing import Optional
from datetime import date
from uuid import UUID

class PatientBase(BaseModel):
    patient_id: str
    name: str
    phone: Optional[str] = None
    email: Optional[str] = None
    date_of_birth: Optional[date] = None
    address: Optional[str] = None
    emergency_contact: Optional[str] = None

class PatientCreate(PatientBase):
    pass

class PatientUpdate(PatientBase):
    pass

class PatientResponse(PatientBase):
    id: UUID

    class Config:
        from_attributes = True  # Required for SQLAlchemy → Pydantic