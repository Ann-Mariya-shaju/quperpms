import React, { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { WelcomeSection } from "./sections/WelcomeSection";

interface Appointment {
  id: number;
  patient_id: string;
  patient_name: string;
  date: string;
  time: string;
  purpose_of_visit: string;
  status: string;
}

const appointmentsData: Appointment[] = [
  { id: 1, patient_id: "P-015", patient_name: "Anna Jacob", date: "22-08-2025", time: "10:30 AM", purpose_of_visit: "Tooth Cleaning", status: "Scheduled" },
  { id: 2, patient_id: "P-015", patient_name: "Anna Jacob", date: "22-08-2025", time: "10:30 AM", purpose_of_visit: "Tooth Cleaning", status: "Scheduled" },
  { id: 3, patient_id: "P-015", patient_name: "Anna Jacob", date: "22-08-2025", time: "10:30 AM", purpose_of_visit: "Tooth Cleaning", status: "Scheduled" },
  { id: 4, patient_id: "P-015", patient_name: "Anna Jacob", date: "22-08-2025", time: "10:30 AM", purpose_of_visit: "Tooth Cleaning", status: "No Show" },
  { id: 5, patient_id: "P-015", patient_name: "Anna Jacob", date: "22-08-2025", time: "-", purpose_of_visit: "-", status: "Unscheduled" },
  { id: 6, patient_id: "P-015", patient_name: "Anna Jacob", date: "30-08-2025", time: "4:30 AM", purpose_of_visit: "Tooth Cleaning", status: "Upcoming" },
  { id: 7, patient_id: "P-015", patient_name: "Anna Jacob", date: "22-08-2025", time: "10:30 AM", purpose_of_visit: "Tooth Cleaning", status: "Scheduled" },
  { id: 8, patient_id: "P-015", patient_name: "Anna Jacob", date: "22-08-2025", time: "10:30 AM", purpose_of_visit: "Tooth Cleaning", status: "Completed" },
  { id: 9, patient_id: "P-015", patient_name: "Anna Jacob", date: "22-08-2025", time: "10:30 AM", purpose_of_visit: "Tooth Cleaning", status: "Completed" },
  { id: 10, patient_id: "P-015", patient_name: "Anna Jacob", date: "22-08-2025", time: "10:30 AM", purpose_of_visit: "Tooth Cleaning", status: "Completed" },
];

export const AppointmentsList = (): JSX.Element => {
  const [, setLocation] = useLocation();
  const [dateFilter, setDateFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Scheduled":
        return "bg-[#dbeafe] text-[#1d4ed8] hover:bg-[#bfdbfe]";
      case "Completed":
        return "bg-[#dcfce7] text-[#166534] hover:bg-[#bbf7d0]";
      case "No Show":
        return "bg-[#fecaca] text-[#dc2626] hover:bg-[#fca5a5]";
      case "Unscheduled":
        return "bg-[#fef3c7] text-[#d97706] hover:bg-[#fde68a]";
      case "Upcoming":
        return "bg-[#fef3c7] text-[#d97706] hover:bg-[#fde68a]";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleRowClick = (appointmentId: number) => {
    setLocation(`/appointments/${appointmentId}`);
  };

  return (
    <div className="flex h-screen bg-[#f1f3f4]">
      <WelcomeSection />

      <main className="flex-1 p-6 md:p-8 overflow-y-auto min-w-0 bg-white">
        <div className="flex justify-between items-start mb-8">
          <div className="flex flex-col items-start gap-2">
            <h1 className="font-semibold text-[#000000] text-2xl md:text-3xl tracking-tight leading-tight font-inter">
              Appointment Management
            </h1>
            <p className="text-[#6b7280] font-normal text-sm md:text-base tracking-normal leading-relaxed font-inter">
              View and manage patient appointments
            </p>
          </div>
          <Button 
            className="bg-[#3b82f6] hover:bg-[#2563eb] text-white px-6 py-2 rounded-lg font-medium text-sm"
            data-testid="button-new-appointment"
          >
            + New Appointment
          </Button>
        </div>

        <div className="bg-white rounded-lg border border-[#e5e7eb] mb-6">
          <div className="p-6 border-b border-[#e5e7eb]">
            <h2 className="font-semibold text-[#000000] text-xl tracking-tight font-inter mb-4">
              Appointments Lists
            </h2>
            
            <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                <Input
                  placeholder="dd-mm-yy"
                  value={dateFilter}
                  onChange={(e) => setDateFilter(e.target.value)}
                  className="w-32 text-sm"
                  data-testid="input-date-filter"
                />
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-40" data-testid="select-status-filter">
                    <SelectValue placeholder="All Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All Status">All Status</SelectItem>
                    <SelectItem value="Scheduled">Scheduled</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                    <SelectItem value="No Show">No Show</SelectItem>
                    <SelectItem value="Unscheduled">Unscheduled</SelectItem>
                    <SelectItem value="Upcoming">Upcoming</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <Button variant="outline" size="sm" data-testid="button-filter">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mr-2">
                  <path d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" stroke="currentColor" strokeWidth="2" fill="none"/>
                </svg>
                Filter
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table className="min-w-[800px]">
              <TableHeader>
                <TableRow className="bg-[#f9fafb] border-b border-[#e5e7eb]">
                  <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter min-w-[60px]">
                    Sl No.
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter min-w-[100px]">
                    Patient ID
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter min-w-[120px]">
                    Patient
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter min-w-[100px]">
                    Date
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter min-w-[80px]">
                    Time
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter min-w-[140px]">
                    Purpose of visit
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter min-w-[100px]">
                    Contact
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-medium text-[#6b7280] text-sm font-inter min-w-[100px]">
                    Status
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {appointmentsData.map((appointment: Appointment, index: number) => (
                  <TableRow
                    key={`appointment-${appointment.id}`}
                    className="bg-white border-b border-[#e5e7eb] hover:bg-[#f9fafb] transition-colors cursor-pointer"
                    onClick={() => handleRowClick(appointment.id)}
                    data-testid={`row-appointment-${appointment.id}`}
                  >
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter" data-testid={`text-sl-no-${appointment.id}`}>
                      {index + 1}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter" data-testid={`text-patient-id-${appointment.id}`}>
                      {appointment.patient_id}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter" data-testid={`text-patient-name-${appointment.id}`}>
                      {appointment.patient_name}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter" data-testid={`text-date-${appointment.id}`}>
                      {appointment.date}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter" data-testid={`text-time-${appointment.id}`}>
                      {appointment.time}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter" data-testid={`text-purpose-${appointment.id}`}>
                      {appointment.purpose_of_visit}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left" data-testid={`text-contact-${appointment.id}`}>
                      <Button 
                        variant="link" 
                        className="text-[#3b82f6] hover:text-[#2563eb] p-0 h-auto font-normal text-sm"
                        data-testid={`button-view-patient-${appointment.id}`}
                      >
                        View Patient
                      </Button>
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left" data-testid={`badge-status-${appointment.id}`}>
                      <Badge className={`h-6 px-3 py-1 rounded-md font-medium text-xs font-inter whitespace-nowrap ${getStatusBadge(appointment.status)}`}>
                        {appointment.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="flex items-center justify-between p-6 border-t border-[#e5e7eb]">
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