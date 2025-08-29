"""Appointment routes - HTTP layer for appointment management"""

from fastapi import APIRouter
from typing import List
from ..models.appointment_models import Appointment, AppointmentCreate, AppointmentUpdate
from ..services.appointment_service import AppointmentService

router = APIRouter(tags=["appointments"])
appointment_service = AppointmentService()

@router.get("/api/appointments", response_model=List[Appointment])
async def get_appointments():
    """Get all appointments"""
    return appointment_service.get_all_appointments()

@router.post("/api/appointments", response_model=Appointment)
async def create_appointment(appointment: AppointmentCreate):
    """Create a new appointment"""
    return appointment_service.create_appointment(appointment)

@router.get("/api/appointments/{appointment_id}", response_model=Appointment)
async def get_appointment(appointment_id: int):
    """Get a specific appointment"""
    return appointment_service.get_appointment_by_id(appointment_id)

@router.put("/api/appointments/{appointment_id}", response_model=Appointment)
async def update_appointment(appointment_id: int, appointment: AppointmentUpdate):
    """Update an appointment"""
    return appointment_service.update_appointment(appointment_id, appointment)

@router.delete("/api/appointments/{appointment_id}")
async def delete_appointment(appointment_id: int):
    """Delete an appointment"""
    return appointment_service.delete_appointment(appointment_id)