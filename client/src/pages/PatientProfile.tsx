import { useState } from "react";
import { Link, useRoute } from "wouter";
import { ChevronLeft, User, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { WelcomeSection } from "./sections/WelcomeSection";

export default function PatientProfile() {
  const [, params] = useRoute("/patients/:id");
  const [activeTab, setActiveTab] = useState<"information" | "medical" | "appointments" | "invoices">("information");

  // Mock patient data
  const patient = {
    id: params?.id || "1",
    name: "James Watson",
    patient_id: "P-147852",
    registered_date: "12 July 2024",
    age: 28,
    gender: "Male",
    phone: "+1234567890",
    address: "123 street, House No. 16 Norwich, U.K"
  };

  const appointmentHistory = [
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
  ];

  const invoiceHistory = [
    {
      invoice_number: "#INV-004",
      date: "Aug 25, 2025",
      description: "Regular checkup, Lab tests",
      amount: "$100.00",
      status: "Paid"
    },
    {
      invoice_number: "#INV-004",
      date: "Aug 25, 2025", 
      description: "Regular checkup, Lab tests",
      amount: "$100.00",
      status: "Paid"
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Scheduled":
        return "bg-[#dbeafe] text-[#1d4ed8] hover:bg-[#bfdbfe]";
      case "Completed":
        return "bg-[#dcfce7] text-[#166534] hover:bg-[#bbf7d0]";
      case "Paid":
        return "bg-[#dcfce7] text-[#166534] hover:bg-[#bbf7d0]";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="flex h-screen bg-[#f1f3f4]">
      <WelcomeSection />

      <main className="flex-1 p-6 md:p-8 overflow-y-auto min-w-0 bg-white">
        {/* Header with Back Button */}
        <div className="flex items-center gap-3 mb-6">
          <Link href="/patients">
            <Button
              variant="ghost"
              size="sm"
              className="flex items-center gap-2 text-[#6b7280] hover:text-[#374151]"
              data-testid="button-back-patients"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>
        </div>

        <h1 className="font-semibold text-[#000000] text-2xl md:text-3xl tracking-tight leading-tight font-inter mb-6">
          Patient Profile
        </h1>

        {/* Patient Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[#e5e7eb] rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-[#6b7280]" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-[#111827]">{patient.name}</h2>
              <p className="text-sm text-[#6b7280]">Registered on {patient.registered_date}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
              data-testid="button-edit-patient"
            >
              <Edit className="w-4 h-4" />
              Edit
            </Button>
            <Button
              variant="destructive"
              size="sm"
              className="flex items-center gap-2"
              data-testid="button-delete-patient"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-[#e5e7eb] mb-6">
          <nav className="flex gap-8">
            <button
              onClick={() => setActiveTab("information")}
              className={`pb-3 px-0 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "information"
                  ? "text-[#3b82f6] border-[#3b82f6]"
                  : "text-[#6b7280] border-transparent hover:text-[#374151]"
              }`}
              data-testid="tab-patient-information"
            >
              Patient Information
            </button>
            <button
              onClick={() => setActiveTab("medical")}
              className={`pb-3 px-0 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "medical"
                  ? "text-[#3b82f6] border-[#3b82f6]"
                  : "text-[#6b7280] border-transparent hover:text-[#374151]"
              }`}
              data-testid="tab-medical-history"
            >
              Medical History
            </button>
            <button
              onClick={() => setActiveTab("appointments")}
              className={`pb-3 px-0 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "appointments"
                  ? "text-[#3b82f6] border-[#3b82f6]"
                  : "text-[#6b7280] border-transparent hover:text-[#374151]"
              }`}
              data-testid="tab-previous-appointments"
            >
              Previous Appointments
            </button>
            <button
              onClick={() => setActiveTab("invoices")}
              className={`pb-3 px-0 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "invoices"
                  ? "text-[#3b82f6] border-[#3b82f6]"
                  : "text-[#6b7280] border-transparent hover:text-[#374151]"
              }`}
              data-testid="tab-invoice-history"
            >
              Invoice History
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === "information" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-medium text-[#6b7280] mb-1">Patient ID</h3>
              <p className="text-[#111827] font-medium" data-testid="text-patient-id">{patient.patient_id}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-[#6b7280] mb-1">Age</h3>
              <p className="text-[#111827] font-medium" data-testid="text-patient-age">{patient.age}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-[#6b7280] mb-1">Gender</h3>
              <p className="text-[#111827] font-medium" data-testid="text-patient-gender">{patient.gender}</p>
            </div>
            <div>
              <h3 className="text-sm font-medium text-[#6b7280] mb-1">Phone Number</h3>
              <p className="text-[#111827] font-medium" data-testid="text-patient-phone">{patient.phone}</p>
            </div>
            <div className="md:col-span-2">
              <h3 className="text-sm font-medium text-[#6b7280] mb-1">Address</h3>
              <p className="text-[#111827] font-medium" data-testid="text-patient-address">{patient.address}</p>
            </div>
          </div>
        )}

        {activeTab === "medical" && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-[#111827] mb-4">General Medical Conditions</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-[#f8f9fa] rounded-lg">
                  <span className="text-[#374151]">Diabetes</span>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" data-testid="button-edit-diabetes">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" data-testid="button-delete-diabetes">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-[#f8f9fa] rounded-lg">
                  <span className="text-[#374151]">Diabetes</span>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" data-testid="button-edit-diabetes-2">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" data-testid="button-delete-diabetes-2">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-[#111827] mb-4">Allergies</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-[#f8f9fa] rounded-lg">
                  <span className="text-[#374151]">Penicillin</span>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" data-testid="button-edit-penicillin">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" data-testid="button-delete-penicillin">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-[#111827] mb-4">Medications</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-[#f8f9fa] rounded-lg">
                  <span className="text-[#374151]">Atenolol</span>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" data-testid="button-edit-atenolol">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" data-testid="button-delete-atenolol">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-[#111827] mb-4">Past Dental Treatments</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-[#f8f9fa] rounded-lg">
                  <span className="text-[#374151]">Gum Disease</span>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" data-testid="button-edit-gum-disease">
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm" data-testid="button-delete-gum-disease">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "appointments" && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-[#6b7280] rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">!</span>
              </div>
              <span className="text-[#374151] font-medium">Appointment History (2)</span>
            </div>
            
            {appointmentHistory.map((appointment, index) => (
              <div key={index} className="border border-[#e5e7eb] rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div className="space-y-2">
                    <div className="flex items-center gap-4">
                      <div className="text-[#111827] font-medium">
                        {appointment.date}
                      </div>
                      <div className="text-[#6b7280] text-sm">
                        {appointment.time}
                      </div>
                    </div>
                    <div>
                      <div className="font-medium text-[#111827]">{appointment.type}</div>
                      <div className="text-sm text-[#6b7280]">{appointment.doctor}</div>
                      <div className="text-sm text-[#6b7280]">{appointment.description}</div>
                    </div>
                  </div>
                  <Badge className={`h-6 px-3 py-1 rounded-md font-medium text-xs font-inter ${getStatusBadge(appointment.status)}`}>
                    {appointment.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "invoices" && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-[#6b7280] rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">!</span>
              </div>
              <span className="text-[#374151] font-medium">Invoice History (2)</span>
            </div>
            
            {invoiceHistory.map((invoice, index) => (
              <div key={index} className="border border-[#e5e7eb] rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <div className="space-y-1">
                    <div className="font-medium text-[#111827]">{invoice.invoice_number}</div>
                    <div className="text-sm text-[#6b7280]">{invoice.date}</div>
                  </div>
                  <div className="text-right space-y-1">
                    <div className="text-sm text-[#6b7280]">{invoice.description}</div>
                    <div className="font-medium text-[#111827]">{invoice.amount}</div>
                  </div>
                  <Badge className={`h-6 px-3 py-1 rounded-md font-medium text-xs font-inter ${getStatusBadge(invoice.status)}`}>
                    {invoice.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}