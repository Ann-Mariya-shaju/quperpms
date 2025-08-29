"""Appointment-related Pydantic models"""

from pydantic import BaseModel
from typing import Optional

class AppointmentBase(BaseModel):
    patient_id: str
    patient_name: str
    date: str
    time: str
    attending_dentist: str
    purpose_of_visit: str
    status: str

class Appointment(AppointmentBase):
    id: Optional[int] = None

class AppointmentCreate(AppointmentBase):
    pass

class AppointmentUpdate(AppointmentBase):
    pass