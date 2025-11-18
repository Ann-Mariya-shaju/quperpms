# server/db/models.py
from sqlalchemy import Column, ForeignKey, String, Text, Date, Numeric
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import DeclarativeBase, relationship
import uuid

# Declarative base
class Base(DeclarativeBase):
    pass

# USER
class User(Base):
    __tablename__ = "users"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    username = Column(String(100), unique=True, nullable=False)
    password_hash = Column(String(255), nullable=False)

# PATIENT
class Patient(Base):
    __tablename__ = "patients"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    patient_id = Column(String(50), unique=True, nullable=True)
    name = Column(String(100), nullable=False)
    phone = Column(String(20))
    email = Column(String(255), unique=True) 
    date_of_birth = Column(Date)
    address = Column(String(255))
    emergency_contact = Column(String(20))

    appointments = relationship("Appointment", back_populates="patient")
    invoices = relationship("Invoice", back_populates="patient")


# APPOINTMENT
class Appointment(Base):
    __tablename__ = "appointments"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    patient_id = Column(UUID(as_uuid=True), ForeignKey("patients.id"), nullable=False)
    patient_name = Column(String(100))
    date = Column(Date, nullable=False)
    time = Column(String(10))
    attending_dentist = Column(String(100))
    purpose_of_visit = Column(Text)
    status = Column(String(50), default="scheduled")

    patient = relationship("Patient", back_populates="appointments")
    invoices = relationship("Invoice", back_populates="appointment")

# INVOICE
class Invoice(Base):
    __tablename__ = "invoices"
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    invoice_number = Column(String(50), unique=True, nullable=False)
    patient_id = Column(UUID(as_uuid=True), ForeignKey("patients.id"), nullable=False)
    appointment_id = Column(UUID(as_uuid=True), ForeignKey("appointments.id"))
    patient_name = Column(String(100))
    date = Column(Date, nullable=False)
    amount = Column(Numeric(10, 2), nullable=False)
    status = Column(String(50), default="pending")
    services = Column(Text)

    patient = relationship("Patient", back_populates="invoices")
    appointment = relationship("Appointment", back_populates="invoices")
