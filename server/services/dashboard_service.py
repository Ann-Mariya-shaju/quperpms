"""Dashboard business logic service"""

from typing import Dict, Any
from ..repositories.appointment_repository import AppointmentRepository
from ..repositories.patient_repository import PatientRepository
from ..repositories.invoice_repository import InvoiceRepository

class DashboardService:
    def __init__(self):
        self.appointment_repo = AppointmentRepository()
        self.patient_repo = PatientRepository()
        self.invoice_repo = InvoiceRepository()

    def get_dashboard_stats(self) -> Dict[str, Any]:
        """Get dashboard statistics"""
        total_appointments = self.appointment_repo.count_total()
        total_patients = self.patient_repo.count_total()
        total_invoices = self.invoice_repo.count_total()
        pending_invoices = self.invoice_repo.count_by_status("Pending")
        today_appointments = self.appointment_repo.count_by_date("05-03-2025")

        return {
            "total_appointments": total_appointments,
            "total_patients": total_patients,
            "total_invoices": total_invoices,
            "pending_invoices": pending_invoices,
            "today_appointments": today_appointments,
        }                                                               