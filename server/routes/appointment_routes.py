# server/routes/appointment_routes.py
from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from uuid import UUID
from sqlalchemy.orm import Session

from ..db.connection import get_db
from ..services.appointment_service import AppointmentService
from ..models.appointment_models import AppointmentCreate, AppointmentUpdate, AppointmentResponse

router = APIRouter(tags=["appointments"])
service = AppointmentService()


@router.get("/api/appointments", response_model=List[AppointmentResponse])
async def get_appointments(db: Session = Depends(get_db)):
    return service.get_all_appointments(db)


@router.post("/api/appointments", response_model=AppointmentResponse, status_code=status.HTTP_201_CREATED)
async def create_appointment(appointment: AppointmentCreate, db: Session = Depends(get_db)):
    return service.create_appointment(db, appointment)


@router.get("/api/appointments/{appointment_id}", response_model=AppointmentResponse)
async def get_appointment(appointment_id: UUID, db: Session = Depends(get_db)):
    appt = service.get_appointment_by_id(db, appointment_id)
    if not appt:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return appt


@router.put("/api/appointments/{appointment_id}", response_model=AppointmentResponse)
async def update_appointment(
    appointment_id: UUID,
    appointment: AppointmentUpdate,
    db: Session = Depends(get_db)
):
    updated = service.update_appointment(db, appointment_id, appointment)
    if not updated:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return updated


@router.delete("/api/appointments/{appointment_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_appointment(appointment_id: UUID, db: Session = Depends(get_db)):
    success = service.delete_appointment(db, appointment_id)
    if not success:
        raise HTTPException(status_code=404, detail="Appointment not found")
    return None