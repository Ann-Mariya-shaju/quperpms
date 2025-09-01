import React, { useState } from "react";
import { useLocation, useParams } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { WelcomeSection } from "./sections/WelcomeSection";

interface AppointmentDetails {
  id: number;
  patient_name: string;
  patient_id: string;
  address: string;
  appointments: Array<{
    date: string;
    time: string;
    type: string;
    doctor: string;
    description: string;
    status: string;
  }>;
  medical_history: string[];
  invoices: Array<{
    id: string;
    date: string;
    treatment: string;
    amount: string;
    status: string;
  }>;
}

const appointmentDetailsData: AppointmentDetails = {
  id: 1,
  patient_name: "Anna Jacob",
  patient_id: "P-015",
  address: "123, Main Street, Anytown, USA",
  appointments: [
    {
      date: "Aug 26, 2025",
      time: "11:00 AM",
      type: "Filling",
      doctor: "Dr. Emily",
      description: "Composite filling - Upper left molar",
      status: "Scheduled"
    },
    {
      date: "Aug 25, 2025", 
      time: "11:00 AM",
      type: "Checkup",
      doctor: "Dr. Emily",
      description: "Routine checkup and cleaning",
      status: "Completed"
    }
  ],
  medical_history: ["Diabetes (Type II)", "Hypertension"],
  invoices: [
    { id: "INV-001", date: "22-08-2025", treatment: "Root Canal", amount: "$150", status: "Paid" },
    { id: "INV-002", date: "22-08-2025", treatment: "Root Canal", amount: "$150", status: "Pending" },
    { id: "INV-003", date: "22-08-2025", treatment: "Root Canal", amount: "$150", status: "Overdue" }
  ]
};

export const AppointmentDetail = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const params = useParams();
  const [activeTab, setActiveTab] = useState("appointments");

  const handleBack = () => {
    setLocation("/appointments");
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Scheduled":
        return "bg-[#dbeafe] text-[#1d4ed8] hover:bg-[#bfdbfe]";
      case "Completed":
        return "bg-[#dcfce7] text-[#166534] hover:bg-[#bbf7d0]";
      case "Paid":
        return "bg-[#dcfce7] text-[#166534] hover:bg-[#bbf7d0]";
      case "Pending":
        return "bg-[#fef3c7] text-[#d97706] hover:bg-[#fde68a]";
      case "Overdue":
        return "bg-[#fecaca] text-[#dc2626] hover:bg-[#fca5a5]";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="flex h-screen bg-[#f1f3f4]">
      <WelcomeSection />

      <main className="flex-1 p-6 md:p-8 overflow-y-auto min-w-0 bg-white">
        <div className="flex items-center gap-4 mb-8">
          <Button 
            variant="ghost" 
            onClick={handleBack}
            className="flex items-center gap-2 text-[#6b7280] hover:text-[#374151]"
            data-testid="button-back"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 12H5m0 0l7 7m-7-7l7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back
          </Button>
        </div>

        <h1 className="font-semibold text-[#000000] text-2xl md:text-3xl tracking-tight leading-tight font-inter mb-8">
          Appointment Detail
        </h1>

        <div className="border-b border-[#e5e7eb] mb-8">
          <nav className="flex gap-8">
            <button
              onClick={() => setActiveTab("appointments")}
              className={`pb-4 px-1 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "appointments"
                  ? "text-[#3b82f6] border-[#3b82f6]"
                  : "text-[#6b7280] border-transparent hover:text-[#374151]"
              }`}
              data-testid="tab-appointments"
            >
              Appointments
            </button>
            <button
              onClick={() => setActiveTab("diagnosis")}
              className={`pb-4 px-1 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "diagnosis"
                  ? "text-[#3b82f6] border-[#3b82f6]"
                  : "text-[#6b7280] border-transparent hover:text-[#374151]"
              }`}
              data-testid="tab-diagnosis"
            >
              Diagnosis
            </button>
            <button
              onClick={() => setActiveTab("invoices")}
              className={`pb-4 px-1 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "invoices"
                  ? "text-[#3b82f6] border-[#3b82f6]"
                  : "text-[#6b7280] border-transparent hover:text-[#374151]"
              }`}
              data-testid="tab-invoices"
            >
              Invoices
            </button>
          </nav>
        </div>

        {activeTab === "appointments" && (
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-[#f3f4f6] rounded-full flex items-center justify-center">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="12" cy="7" r="4" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="font-semibold text-[#000000] text-xl font-inter mb-1">
                  {appointmentDetailsData.patient_name}
                </h2>
                <p className="text-[#6b7280] text-sm font-inter mb-2">
                  Patient ID: {appointmentDetailsData.patient_id}
                </p>
                <div className="flex items-center gap-2">
                  <span className="text-[#6b7280] text-sm bg-[#f3f4f6] px-3 py-1 rounded-md font-inter">
                    {appointmentDetailsData.address}
                  </span>
                  <Button variant="ghost" size="sm" className="text-[#6b7280] hover:text-[#374151]" data-testid="button-edit-patient">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-1">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="m18.5 2.5 a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Edit
                  </Button>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="font-semibold text-[#000000] text-lg font-inter">
                Appointment Details
              </h3>
              
              <div className="space-y-4">
                {appointmentDetailsData.appointments.map((appointment, index) => (
                  <div key={index} className="bg-[#f9fafb] rounded-lg p-6 border border-[#e5e7eb]">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-4">
                          <div>
                            <p className="font-semibold text-[#000000] text-lg font-inter">
                              {appointment.date}
                            </p>
                            <p className="text-[#6b7280] text-sm font-inter">
                              {appointment.time}
                            </p>
                          </div>
                          <div>
                            <p className="font-medium text-[#000000] text-base font-inter">
                              {appointment.type}
                            </p>
                            <p className="text-[#6b7280] text-sm font-inter">
                              {appointment.doctor}
                            </p>
                            <p className="text-[#6b7280] text-sm font-inter mt-1">
                              {appointment.description}
                            </p>
                          </div>
                        </div>
                      </div>
                      <Badge className={`h-6 px-3 py-1 rounded-md font-medium text-xs font-inter ${getStatusBadge(appointment.status)}`}>
                        {appointment.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-[#000000] text-lg font-inter">
                  Medical History
                </h3>
                <Button variant="ghost" size="sm" className="text-[#6b7280] hover:text-[#374151]" data-testid="button-edit-history">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-1">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="m18.5 2.5 a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Edit
                </Button>
              </div>
              
              <div className="space-y-2">
                {appointmentDetailsData.medical_history.map((condition, index) => (
                  <p key={index} className="text-[#374151] text-sm font-inter">
                    {condition}
                  </p>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "diagnosis" && (
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-[#000000] text-lg font-inter">
                Diagnosis
              </h3>
              <Textarea 
                placeholder="Enter diagnosis notes..."
                className="min-h-[120px] resize-none"
                data-testid="textarea-diagnosis"
              />
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-[#000000] text-lg font-inter">
                Attachments
              </h3>
              <div className="border-2 border-dashed border-[#e5e7eb] rounded-lg p-8 text-center">
                <div className="w-12 h-12 mx-auto mb-4 text-[#6b7280]">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <polyline points="7,10 12,15 17,10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <line x1="12" y1="15" x2="12" y2="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <p className="text-[#6b7280] text-sm font-inter mb-1">
                  Attach files or images
                </p>
                <p className="text-[#9ca3af] text-xs font-inter mb-4">
                  (e.g. X-rays, lab reports)
                </p>
                <div className="flex gap-2 justify-center">
                  <Button variant="outline" size="sm" data-testid="button-cancel-upload">
                    Cancel
                  </Button>
                  <Button className="bg-[#3b82f6] hover:bg-[#2563eb] text-white" size="sm" data-testid="button-upload">
                    Upload
                  </Button>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-[#000000] text-lg font-inter">
                Treatment Plan
              </h3>
              <Textarea 
                placeholder="Enter treatment plan..."
                className="min-h-[120px] resize-none"
                data-testid="textarea-treatment-plan"
              />
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-[#000000] text-lg font-inter">
                Procedures
              </h3>
              <Textarea 
                placeholder="Enter procedures..."
                className="min-h-[120px] resize-none"
                data-testid="textarea-procedures"
              />
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-[#000000] text-lg font-inter">
                  Medicines
                </h3>
                <Button className="bg-[#3b82f6] hover:bg-[#2563eb] text-white" size="sm" data-testid="button-add-medicine">
                  Add Item
                </Button>
              </div>
              
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#f9fafb] border-b border-[#e5e7eb]">
                    <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter">
                      Item
                    </TableHead>
                    <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter">
                      Medicine Name
                    </TableHead>
                    <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter">
                      Time
                    </TableHead>
                    <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter">
                      Duration
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow className="border-b border-[#e5e7eb]">
                    <TableCell className="h-12 px-4 py-3 text-[#9ca3af] text-sm font-inter text-center" colSpan={4}>
                      No medicines added yet
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-[#000000] text-lg font-inter">
                Notes
              </h3>
              <Textarea 
                placeholder="Enter additional notes..."
                className="min-h-[120px] resize-none"
                data-testid="textarea-notes"
              />
            </div>
          </div>
        )}

        {activeTab === "invoices" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-[#000000] text-lg font-inter">
                Invoices
              </h3>
              <div className="flex gap-2">
                <Button className="bg-[#3b82f6] hover:bg-[#2563eb] text-white" data-testid="button-generate-invoice">
                  Generate Invoice
                </Button>
                <Button variant="outline" data-testid="button-schedule-followup">
                  Schedule Follow-up
                </Button>
              </div>
            </div>

            <Table>
              <TableHeader>
                <TableRow className="bg-[#f9fafb] border-b border-[#e5e7eb]">
                  <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter">
                    Sl No.
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter">
                    Invoice ID
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter">
                    Date
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter">
                    Treatment
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter">
                    Amount
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter">
                    Status
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {appointmentDetailsData.invoices.map((invoice, index) => (
                  <TableRow key={invoice.id} className="bg-white border-b border-[#e5e7eb] hover:bg-[#f9fafb] transition-colors">
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter">
                      {index + 1}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter">
                      {invoice.id}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter">
                      {invoice.date}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter">
                      {invoice.treatment}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter">
                      {invoice.amount}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left">
                      <Badge className={`h-6 px-3 py-1 rounded-md font-medium text-xs font-inter whitespace-nowrap ${getStatusBadge(invoice.status)}`}>
                        {invoice.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </main>
    </div>
  );
};