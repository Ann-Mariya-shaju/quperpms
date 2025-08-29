"""FastAPI routers - HTTP layer that delegates to services"""

from .appointment_routes import router as appointment_router
from .patient_routes import router as patient_router
from .invoice_routes import router as invoice_router
from .dashboard_routes import router as dashboard_router
from .health_routes import router as health_router

__all__ = [
    "appointment_router",
    "patient_router", 
    "invoice_router",
    "dashboard_router",
    "health_router",
]