"""Appointment repository with hardcoded data and CRUD operations"""

from typing import List, Optional, Dict, Any
from fastapi import HTTPException

class AppointmentRepository:
    def __init__(self):
        # Hardcoded appointments data
        self._appointments: List[Dict[str, Any]] = [
            {
                "id": 1,
                "patient_id": "P-001",
                "patient_name": "Sofia Paul",
                "date": "05-03-2025",
                "time": "10:30 am",
                "attending_dentist": "Dr. Clara",
                "purpose_of_visit": "General Checkup",
                "status": "Scheduled",
            },
            {
                "id": 2,
                "patient_id": "P-002",
                "patient_name": "John Smith",
                "date": "05-03-2025",
                "time": "11:00 am",
                "attending_dentist": "Dr. Mark",
                "purpose_of_visit": "Teeth Cleaning",
                "status": "Confirmed",
            },
            {
                "id": 3,
                "patient_id": "P-003",
                "patient_name": "Emma Wilson",
                "date": "05-03-2025",
                "time": "02:30 pm",
                "attending_dentist": "Dr. Clara",
                "purpose_of_visit": "Root Canal",
                "status": "Scheduled",
            },
        ]

    def get_all(self) -> List[Dict[str, Any]]:
        """Get all appointments"""
        return self._appointments

    def get_by_id(self, appointment_id: int) -> Optional[Dict[str, Any]]:
        """Get appointment by ID"""
        return next((a for a in self._appointments if a["id"] == appointment_id), None)

    def create(self, appointment_data: Dict[str, Any]) -> Dict[str, Any]:
        """Create new appointment"""
        new_id = max([a["id"] for a in self._appointments], default=0) + 1
        appointment_data["id"] = new_id
        self._appointments.append(appointment_data)
        return appointment_data

    def update(self, appointment_id: int, appointment_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Update appointment"""
        index = next((i for i, a in enumerate(self._appointments) if a["id"] == appointment_id), None)
        if index is None:
            return None
        
        appointment_data["id"] = appointment_id
        self._appointments[index] = appointment_data
        return appointment_data

    def delete(self, appointment_id: int) -> Optional[Dict[str, Any]]:
        """Delete appointment"""
        index = next((i for i, a in enumerate(self._appointments) if a["id"] == appointment_id), None)
        if index is None:
            return None
        
        return self._appointments.pop(index)

    def count_by_date(self, date: str) -> int:
        """Count appointments by date"""
        return len([a for a in self._appointments if a["date"] == date])

    def count_total(self) -> int:
        """Count total appointments"""
        return len(self._appointments)