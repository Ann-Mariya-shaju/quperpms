"""Appointment business logic service"""

from typing import List, Optional, Dict, Any
from fastapi import HTTPException
from ..repositories.appointment_repository import AppointmentRepository
from ..models.appointment_models import Appointment, AppointmentCreate, AppointmentUpdate

class AppointmentService:
    def __init__(self):
        self.repository = AppointmentRepository()

    def get_all_appointments(self) -> List[Dict[str, Any]]:
        """Get all appointments"""
        return self.repository.get_all()

    def get_appointment_by_id(self, appointment_id: int) -> Dict[str, Any]:
        """Get appointment by ID"""
        appointment = self.repository.get_by_id(appointment_id)
        if not appointment:
            raise HTTPException(status_code=404, detail="Appointment not found")
        return appointment

    def create_appointment(self, appointment: AppointmentCreate) -> Dict[str, Any]:
        """Create new appointment"""
        appointment_dict = appointment.dict()
        return self.repository.create(appointment_dict)

    def update_appointment(self, appointment_id: int, appointment: AppointmentUpdate) -> Dict[str, Any]:
        """Update appointment"""
        appointment_dict = appointment.dict()
        updated_appointment = self.repository.update(appointment_id, appointment_dict)
        if not updated_appointment:
            raise HTTPException(status_code=404, detail="Appointment not found")
        return updated_appointment

    def delete_appointment(self, appointment_id: int) -> Dict[str, Any]:
        """Delete appointment"""
        deleted_appointment = self.repository.delete(appointment_id)
        if not deleted_appointment:
            raise HTTPException(status_code=404, detail="Appointment not found")
        return {"message": "Appointment deleted successfully", "deleted": deleted_appointment}