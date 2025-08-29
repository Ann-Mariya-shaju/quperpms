"""Patient-related Pydantic models"""

from pydantic import BaseModel
from typing import Optional

class PatientBase(BaseModel):
    patient_id: str
    name: str
    phone: str
    email: str
    date_of_birth: str
    address: str
    emergency_contact: str

class Patient(PatientBase):
    id: Optional[int] = None

class PatientCreate(PatientBase):
    pass

class PatientUpdate(PatientBase):
    pass