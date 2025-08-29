"""Invoice routes - HTTP layer for invoice management"""

from fastapi import APIRouter
from typing import List
from ..models.invoice_models import Invoice, InvoiceCreate
from ..services.invoice_service import InvoiceService

router = APIRouter(tags=["invoices"])
invoice_service = InvoiceService()

@router.get("/api/invoices", response_model=List[Invoice])
async def get_invoices():
    """Get all invoices"""
    return invoice_service.get_all_invoices()

@router.post("/api/invoices", response_model=Invoice)
async def create_invoice(invoice: InvoiceCreate):
    """Create a new invoice"""
    return invoice_service.create_invoice(invoice)

@router.get("/api/invoices/{invoice_id}", response_model=Invoice)
async def get_invoice(invoice_id: int):
    """Get a specific invoice"""
    return invoice_service.get_invoice_by_id(invoice_id)