import { useState } from "react";
import { Link } from "wouter";
import { ChevronLeft, Search, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function CreateAppointment() {
  const [patientType, setPatientType] = useState<"existing" | "new">("existing");

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <div className="flex flex-col lg:flex-row">
        {/* Sidebar - hidden on mobile, shown on larger screens */}
        <div className="hidden lg:block w-64 bg-[#157bf9] min-h-screen">
          <div className="p-6">
            <div className="flex items-center gap-2 text-white">
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <div className="w-4 h-4 bg-[#157bf9] rounded"></div>
              </div>
              <span className="font-semibold text-lg">ToothClub</span>
            </div>
            <nav className="mt-8 space-y-2">
              <Link href="/">
                <div className="flex items-center gap-3 px-3 py-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                  <span className="text-sm">🏠</span>
                  <span className="text-sm font-medium">Dashboard</span>
                </div>
              </Link>
              <Link href="/appointments">
                <div className="flex items-center gap-3 px-3 py-2 text-white bg-white/20 rounded-lg">
                  <span className="text-sm">📅</span>
                  <span className="text-sm font-medium">Appointments</span>
                </div>
              </Link>
              <div className="flex items-center gap-3 px-3 py-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                <span className="text-sm">👥</span>
                <span className="text-sm font-medium">Patients</span>
              </div>
              <div className="flex items-center gap-3 px-3 py-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                <span className="text-sm">💳</span>
                <span className="text-sm font-medium">Invoices</span>
              </div>
              <div className="flex items-center gap-3 px-3 py-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                <span className="text-sm">⚙️</span>
                <span className="text-sm font-medium">Settings</span>
              </div>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          <div className="max-w-4xl mx-auto">
            {/* Header with Back Button */}
            <div className="flex items-center gap-3 mb-6">
              <Link href="/appointments">
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex items-center gap-2 text-[#6b7280] hover:text-[#374151]"
                  data-testid="button-back-appointments"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back to Appointments
                </Button>
              </Link>
            </div>

            <div className="space-y-6">
              <div>
                <h1 className="font-semibold text-[#000000] text-2xl md:text-3xl tracking-tight leading-tight font-inter">
                  Create New Appointment
                </h1>
                <p className="text-[#6b7280] text-sm mt-1">
                  Easily schedule patient appointments.
                </p>
              </div>

              {/* Patient Information Section */}
              <div className="bg-white rounded-lg border border-[#e5e7eb] p-6">
                <h2 className="text-lg font-semibold text-[#111827] mb-4">Patient Information</h2>
                
                {/* Patient Type Toggle */}
                <div className="flex gap-0 mb-6">
                  <button
                    onClick={() => setPatientType("existing")}
                    className={`px-6 py-2 text-sm font-medium border border-r-0 rounded-l-md transition-colors ${
                      patientType === "existing"
                        ? "bg-[#dbeafe] text-[#1d4ed8] border-[#3b82f6]"
                        : "bg-white text-[#6b7280] border-[#d1d5db] hover:bg-[#f9fafb]"
                    }`}
                    data-testid="button-existing-patient"
                  >
                    Existing Patient
                  </button>
                  <button
                    onClick={() => setPatientType("new")}
                    className={`px-6 py-2 text-sm font-medium border border-l-0 rounded-r-md transition-colors ${
                      patientType === "new"
                        ? "bg-[#dbeafe] text-[#1d4ed8] border-[#3b82f6]"
                        : "bg-white text-[#6b7280] border-[#d1d5db] hover:bg-[#f9fafb]"
                    }`}
                    data-testid="button-new-patient"
                  >
                    New Patient
                  </button>
                </div>

                {/* Patient Form Fields */}
                {patientType === "existing" ? (
                  <div className="space-y-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#9ca3af] w-4 h-4" />
                      <Input
                        placeholder="Search by name, phone or ID"
                        className="pl-10 border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6]"
                        data-testid="input-search-patient"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-[#374151] mb-1">
                        Name
                      </label>
                      <Input
                        placeholder="Enter patient name"
                        className="border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6]"
                        data-testid="input-patient-name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#374151] mb-1">
                        Phone Number
                      </label>
                      <Input
                        placeholder="+1234567890"
                        className="border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6]"
                        data-testid="input-patient-phone"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#374151] mb-1">
                        Age
                      </label>
                      <Input
                        placeholder="Enter age"
                        className="border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6]"
                        data-testid="input-patient-age"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#374151] mb-1">
                        Medical History
                      </label>
                      <Textarea
                        placeholder="Any relevant medical history"
                        className="border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6] min-h-[100px]"
                        data-testid="textarea-medical-history"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Appointment Details Section */}
              <div className="bg-white rounded-lg border border-[#e5e7eb] p-6">
                <h2 className="text-lg font-semibold text-[#111827] mb-4">Appointment Details</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[#374151] mb-1">
                      Purpose
                    </label>
                    <Input
                      placeholder="e.g. Consultation, General Checkup"
                      className="border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6]"
                      data-testid="input-appointment-purpose"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-[#374151] mb-1">
                      Dentist
                    </label>
                    <Select>
                      <SelectTrigger className="border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6]" data-testid="select-dentist">
                        <SelectValue placeholder="Select dentist" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dr-smith">Dr. Smith</SelectItem>
                        <SelectItem value="dr-jones">Dr. Jones</SelectItem>
                        <SelectItem value="dr-wilson">Dr. Wilson</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#374151] mb-1">
                      Date
                    </label>
                    <div className="relative">
                      <Input
                        placeholder="dd-mm-yy"
                        className="border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6] pr-10"
                        data-testid="input-appointment-date"
                      />
                      <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#9ca3af] w-4 h-4" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#374151] mb-1">
                      Time
                    </label>
                    <Select>
                      <SelectTrigger className="border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6]" data-testid="select-time">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="09:00">09:00 AM</SelectItem>
                        <SelectItem value="09:30">09:30 AM</SelectItem>
                        <SelectItem value="10:00">10:00 AM</SelectItem>
                        <SelectItem value="10:30">10:30 AM</SelectItem>
                        <SelectItem value="11:00">11:00 AM</SelectItem>
                        <SelectItem value="11:30">11:30 AM</SelectItem>
                        <SelectItem value="14:00">02:00 PM</SelectItem>
                        <SelectItem value="14:30">02:30 PM</SelectItem>
                        <SelectItem value="15:00">03:00 PM</SelectItem>
                        <SelectItem value="15:30">03:30 PM</SelectItem>
                        <SelectItem value="16:00">04:00 PM</SelectItem>
                        <SelectItem value="16:30">04:30 PM</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#374151] mb-1">
                      Notes
                    </label>
                    <Textarea
                      placeholder="Any additional notes..."
                      className="border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6] min-h-[100px]"
                      data-testid="textarea-appointment-notes"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3">
                <Link href="/appointments">
                  <Button
                    variant="outline"
                    className="px-6 border-[#d1d5db] text-[#374151] hover:bg-[#f9fafb]"
                    data-testid="button-cancel"
                  >
                    Cancel
                  </Button>
                </Link>
                <Button
                  className="px-6 bg-[#3b82f6] hover:bg-[#2563eb] text-white"
                  data-testid="button-confirm-appointment"
                >
                  Confirm Appointment
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}