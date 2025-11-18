# server/models/appointment_models.py
from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from uuid import UUID

class AppointmentBase(BaseModel):
    patient_id: UUID
    date: datetime
    time: Optional[str] = None
    attending_dentist: Optional[str] = None
    purpose_of_visit: Optional[str] = None
    status: Optional[str] = "scheduled"

class AppointmentCreate(AppointmentBase):
    pass

class AppointmentUpdate(BaseModel):
    date: Optional[datetime] = None
    time: Optional[str] = None
    attending_dentist: Optional[str] = None
    purpose_of_visit: Optional[str] = None
    status: Optional[str] = None

class AppointmentResponse(AppointmentBase):
    id: UUID
    patient_name: str

    class Config:
        from_attributes = True