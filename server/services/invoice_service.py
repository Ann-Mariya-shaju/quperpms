"""Invoice business logic service"""

from typing import List, Dict, Any
from fastapi import HTTPException
from ..repositories.invoice_repository import InvoiceRepository
from ..models.invoice_models import Invoice, InvoiceCreate

class InvoiceService:
    def __init__(self):
        self.repository = InvoiceRepository()

    def get_all_invoices(self) -> List[Dict[str, Any]]:
        """Get all invoices"""
        return self.repository.get_all()

    def get_invoice_by_id(self, invoice_id: int) -> Dict[str, Any]:
        """Get invoice by ID"""
        invoice = self.repository.get_by_id(invoice_id)
        if not invoice:
            raise HTTPException(status_code=404, detail="Invoice not found")
        return invoice

    def create_invoice(self, invoice: InvoiceCreate) -> Dict[str, Any]:
        """Create new invoice"""
        invoice_dict = invoice.dict()
        return self.repository.create(invoice_dict)