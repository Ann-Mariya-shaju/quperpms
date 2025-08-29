"""Patient repository with hardcoded data and CRUD operations"""

from typing import List, Optional, Dict, Any

class PatientRepository:
    def __init__(self):
        # Hardcoded patients data
        self._patients: List[Dict[str, Any]] = [
            {
                "id": 1,
                "patient_id": "P-001",
                "name": "Sofia Paul",
                "phone": "+1234567890",
                "email": "sofia.paul@email.com",
                "date_of_birth": "1990-05-15",
                "address": "123 Main St, City",
                "emergency_contact": "+0987654321",
            },
            {
                "id": 2,
                "patient_id": "P-002",
                "name": "John Smith",
                "phone": "+1234567891",
                "email": "john.smith@email.com",
                "date_of_birth": "1985-08-22",
                "address": "456 Oak Ave, City",
                "emergency_contact": "+0987654322",
            },
        ]

    def get_all(self) -> List[Dict[str, Any]]:
        """Get all patients"""
        return self._patients

    def get_by_id(self, patient_id: int) -> Optional[Dict[str, Any]]:
        """Get patient by ID"""
        return next((p for p in self._patients if p["id"] == patient_id), None)

    def create(self, patient_data: Dict[str, Any]) -> Dict[str, Any]:
        """Create new patient"""
        new_id = max([p["id"] for p in self._patients], default=0) + 1
        patient_data["id"] = new_id
        self._patients.append(patient_data)
        return patient_data

    def update(self, patient_id: int, patient_data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Update patient"""
        index = next((i for i, p in enumerate(self._patients) if p["id"] == patient_id), None)
        if index is None:
            return None
        
        patient_data["id"] = patient_id
        self._patients[index] = patient_data
        return patient_data

    def count_total(self) -> int:
        """Count total patients"""
        return len(self._patients)