"""Invoice repository with hardcoded data and CRUD operations"""

from typing import List, Optional, Dict, Any

class InvoiceRepository:
    def __init__(self):
        # Hardcoded invoices data
        self._invoices: List[Dict[str, Any]] = [
            {
                "id": 1,
                "invoice_number": "INV-001",
                "patient_id": "P-001",
                "patient_name": "Sofia Paul",
                "date": "2025-01-15",
                "amount": 250.00,
                "status": "Paid",
                "services": ["General Checkup", "X-Ray"],
            },
            {
                "id": 2,
                "invoice_number": "INV-002",
                "patient_id": "P-002",
                "patient_name": "John Smith",
                "date": "2025-01-14",
                "amount": 150.00,
                "status": "Pending",
                "services": ["Teeth Cleaning"],
            },
        ]

    def get_all(self) -> List[Dict[str, Any]]:
        """Get all invoices"""
        return self._invoices

    def get_by_id(self, invoice_id: int) -> Optional[Dict[str, Any]]:
        """Get invoice by ID"""
        return next((i for i in self._invoices if i["id"] == invoice_id), None)

    def create(self, invoice_data: Dict[str, Any]) -> Dict[str, Any]:
        """Create new invoice"""
        new_id = max([i["id"] for i in self._invoices], default=0) + 1
        invoice_data["id"] = new_id
        self._invoices.append(invoice_data)
        return invoice_data

    def count_total(self) -> int:
        """Count total invoices"""
        return len(self._invoices)

    def count_by_status(self, status: str) -> int:
        """Count invoices by status"""
        return len([i for i in self._invoices if i["status"] == status])