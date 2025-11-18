# server/services/appointment_service.py
from sqlalchemy.orm import Session
from ..db.models import Appointment, Patient
from ..models.appointment_models import AppointmentCreate, AppointmentUpdate
from sqlalchemy.exc import IntegrityError
from uuid import UUID

class AppointmentService:
    def get_all_appointments(self, db: Session):
        return db.query(Appointment).all()

    def get_appointment_by_id(self, db: Session, appointment_id: UUID):
        return db.query(Appointment).filter(Appointment.id == appointment_id).first()

    def create_appointment(self, db: Session, appointment: AppointmentCreate):
        patient = db.query(Patient).filter(Patient.id == appointment.patient_id).first()
        if not patient:
            raise ValueError("Patient not found")

        db_appointment = Appointment(
            patient_id=appointment.patient_id,
            patient_name=patient.name,
            date=appointment.date,
            time=appointment.time,
            attending_dentist=appointment.attending_dentist,
            purpose_of_visit=appointment.purpose_of_visit,
            status=appointment.status or "scheduled"
        )
        db.add(db_appointment)
        db.commit()
        db.refresh(db_appointment)
        return db_appointment

    def update_appointment(self, db: Session, appointment_id: UUID, appointment: AppointmentUpdate):
        db_appointment = self.get_appointment_by_id(db, appointment_id)
        if not db_appointment:
            return None

        update_data = appointment.dict(exclude_unset=True)
        for key, value in update_data.items():
            setattr(db_appointment, key, value)

        db.commit()
        db.refresh(db_appointment)
        return db_appointment

    def delete_appointment(self, db: Session, appointment_id: UUID):
        db_appointment = self.get_appointment_by_id(db, appointment_id)
        if not db_appointment:
            return False
        db.delete(db_appointment)
        db.commit()
        return True