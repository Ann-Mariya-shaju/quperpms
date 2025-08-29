"""Invoice-related Pydantic models"""

from pydantic import BaseModel
from typing import List, Optional

class InvoiceBase(BaseModel):
    invoice_number: str
    patient_id: str
    patient_name: str
    date: str
    amount: float
    status: str
    services: List[str]

class Invoice(InvoiceBase):
    id: Optional[int] = None

class InvoiceCreate(InvoiceBase):
    pass

class InvoiceUpdate(InvoiceBase):
    pass