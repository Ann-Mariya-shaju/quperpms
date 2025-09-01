import React, { useState } from "react";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { WelcomeSection } from "./sections/WelcomeSection";

interface Patient {
  id: number;
  patient_id: string;
  name: string;
  date: string;
  gender: string;
  age: number;
  phone_number: string;
}

const patientsData: Patient[] = [
  { id: 1, patient_id: "P-123456", name: "James Watson", date: "02-02-2025", gender: "Male", age: 38, phone_number: "+1234567890" },
  { id: 2, patient_id: "P-123456", name: "James Watson", date: "02-02-2025", gender: "Male", age: 38, phone_number: "+1234567890" },
  { id: 3, patient_id: "P-123456", name: "James Watson", date: "02-02-2025", gender: "Male", age: 38, phone_number: "+1234567890" },
  { id: 4, patient_id: "P-123456", name: "James Watson", date: "02-02-2025", gender: "Male", age: 38, phone_number: "+1234567890" },
  { id: 5, patient_id: "P-123456", name: "James Watson", date: "02-02-2025", gender: "Male", age: 38, phone_number: "+1234567890" },
  { id: 6, patient_id: "P-123456", name: "James Watson", date: "02-02-2025", gender: "Male", age: 38, phone_number: "+1234567890" },
  { id: 7, patient_id: "P-123456", name: "James Watson", date: "02-02-2025", gender: "Male", age: 38, phone_number: "+1234567890" },
  { id: 8, patient_id: "P-123456", name: "James Watson", date: "02-02-2025", gender: "Male", age: 38, phone_number: "+1234567890" },
  { id: 9, patient_id: "P-123456", name: "James Watson", date: "02-02-2025", gender: "Male", age: 38, phone_number: "+1234567890" },
  { id: 10, patient_id: "P-123456", name: "James Watson", date: "02-02-2025", gender: "Male", age: 38, phone_number: "+1234567890" },
];

export const PatientsList = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const [searchFilter, setSearchFilter] = useState("");

  const handleRowClick = (patientId: number) => {
    setLocation(`/patients/${patientId}`);
  };

  return (
    <div className="flex h-screen bg-[#f1f3f4]">
      <WelcomeSection />

      <main className="flex-1 p-6 md:p-8 overflow-y-auto min-w-0 bg-white">
        <div className="flex justify-between items-start mb-8">
          <div className="flex flex-col items-start gap-2">
            <h1 className="font-semibold text-[#000000] text-2xl md:text-3xl tracking-tight leading-tight font-inter">
              Patient Management
            </h1>
            <p className="text-[#6b7280] font-normal text-sm md:text-base tracking-normal leading-relaxed font-inter">
              Manage patient details, history, and appointments.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="p-6 border-b border-[#f3f4f6]">
            <div className="flex justify-between items-center">
              <h2 className="font-semibold text-[#000000] text-xl tracking-tight font-inter">
                Patients
              </h2>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#9ca3af] w-4 h-4" />
                  <Input
                    placeholder="Search"
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    className="pl-10 w-48 text-sm border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6]"
                    data-testid="input-search-patients"
                  />
                </div>
                <Button variant="outline" size="sm" data-testid="button-filter" className="ml-auto border-none bg-[#f8f9fa] hover:bg-[#e9ecef] text-[#6b7280]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-2">
                    <path d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" stroke="currentColor" strokeWidth="2" fill="none"/>
                  </svg>
                  Filter
                </Button>
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-[#f8f9fa]">
                  <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter">
                    Sl No.
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter">
                    Patient ID
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter">
                    Name
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter">
                    Date
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter">
                    Gender
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter">
                    Age
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter">
                    Phone Number
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {patientsData.map((patient: Patient, index: number) => (
                  <TableRow
                    key={`patient-${patient.id}`}
                    className="bg-white hover:bg-[#f8f9fa] transition-colors cursor-pointer border-b border-[#f1f3f4]"
                    onClick={() => handleRowClick(patient.id)}
                    data-testid={`row-patient-${patient.id}`}
                  >
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter" data-testid={`text-sl-no-${patient.id}`}>
                      {index + 1}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter" data-testid={`text-patient-id-${patient.id}`}>
                      {patient.patient_id}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter" data-testid={`text-patient-name-${patient.id}`}>
                      {patient.name}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter" data-testid={`text-date-${patient.id}`}>
                      {patient.date}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter" data-testid={`text-gender-${patient.id}`}>
                      {patient.gender}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter" data-testid={`text-age-${patient.id}`}>
                      {patient.age}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter" data-testid={`text-phone-${patient.id}`}>
                      {patient.phone_number}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="flex items-center justify-between p-6 border-t border-[#f3f4f6]">
            <span className="text-sm text-[#6b7280] font-inter">
              Page 1 of 10
            </span>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled data-testid="button-prev-page">
                &lt;
              </Button>
              <Button className="bg-[#3b82f6] text-white w-8 h-8 text-sm" data-testid="button-page-1">
                1
              </Button>
              <Button variant="outline" size="sm" data-testid="button-page-2">
                2
              </Button>
              <Button variant="outline" size="sm" data-testid="button-page-3">
                3
              </Button>
              <span className="text-sm text-[#6b7280]">...</span>
              <Button variant="outline" size="sm" data-testid="button-page-10">
                10
              </Button>
              <Button variant="outline" size="sm" data-testid="button-next-page">
                &gt;
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};