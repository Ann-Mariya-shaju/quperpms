"""Dashboard routes - HTTP layer for dashboard statistics"""

from fastapi import APIRouter
from ..services.dashboard_service import DashboardService

router = APIRouter(tags=["dashboard"])
dashboard_service = DashboardService()

@router.get("/api/dashboard/stats")
async def get_dashboard_stats():
    """Get dashboard statistics"""
    return dashboard_service.get_dashboard_stats()