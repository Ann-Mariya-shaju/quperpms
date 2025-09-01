import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Appointment {
  id: number;
  patient_id: string;
  patient_name: string;
  date: string;
  time: string;
  attending_dentist: string;
  purpose_of_visit: string;
  status: string;
}

// Dummy data matching the Figma design exactly
const dummyAppointments: Appointment[] = [
  { id: 1, patient_id: "P-001", patient_name: "Sofia Paul", date: "05-03-2025", time: "10:30 am", attending_dentist: "Dr. Clara", purpose_of_visit: "General Checkup", status: "Scheduled" },
  { id: 2, patient_id: "P-002", patient_name: "Sofia Paul", date: "05-03-2025", time: "10:30 am", attending_dentist: "Dr. Clara", purpose_of_visit: "General Checkup", status: "Scheduled" },
  { id: 3, patient_id: "P-003", patient_name: "Sofia Paul", date: "05-03-2025", time: "10:30 am", attending_dentist: "Dr. Clara", purpose_of_visit: "General Checkup", status: "Scheduled" },
  { id: 4, patient_id: "P-004", patient_name: "Sofia Paul", date: "05-03-2025", time: "10:30 am", attending_dentist: "Dr. Clara", purpose_of_visit: "General Checkup", status: "Scheduled" },
  { id: 5, patient_id: "P-005", patient_name: "Sofia Paul", date: "05-03-2025", time: "10:30 am", attending_dentist: "Dr. Clara", purpose_of_visit: "General Checkup", status: "Scheduled" },
  { id: 6, patient_id: "P-006", patient_name: "Sofia Paul", date: "05-03-2025", time: "10:30 am", attending_dentist: "Dr. Clara", purpose_of_visit: "General Checkup", status: "Scheduled" },
  { id: 7, patient_id: "P-007", patient_name: "Sofia Paul", date: "05-03-2025", time: "10:30 am", attending_dentist: "Dr. Clara", purpose_of_visit: "General Checkup", status: "Scheduled" },
  { id: 8, patient_id: "P-008", patient_name: "Sofia Paul", date: "05-03-2025", time: "10:30 am", attending_dentist: "Dr. Clara", purpose_of_visit: "General Checkup", status: "Scheduled" },
];

export const AppointmentsSection = (): JSX.Element => {
  // Use dummy data instead of API call for now
  const appointments = dummyAppointments;
  const isLoading = false;
  const error = false;

  if (isLoading) {
    return (
      <section className="flex flex-col w-full items-start shadow-[0px_4px_16px_#0000000d]">
        <header className="w-full h-16 bg-app-secondary rounded-t border border-b-0 border-gray-200 flex items-center px-6">
          <h2 className="font-semibold text-text text-2xl tracking-tight font-inter">
            Today&apos;s Appointments
          </h2>
        </header>
        <div className="w-full p-8 text-center">
          <p className="text-gray-500">Loading appointments...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="flex flex-col w-full items-start shadow-[0px_4px_16px_#0000000d]">
        <header className="w-full h-16 bg-app-secondary rounded-t border border-b-0 border-gray-200 flex items-center px-6">
          <h2 className="font-semibold text-text text-2xl tracking-tight font-inter">
            Today&apos;s Appointments
          </h2>
        </header>
        <div className="w-full p-8 text-center">
          <p className="text-red-500">Error loading appointments. Please try again.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="flex flex-col w-full items-start bg-white rounded-lg shadow-sm border border-gray-100">
      <header className="w-full h-16 bg-white rounded-t-lg border-b border-gray-200 flex items-center px-4 md:px-6">
        <h2 className="font-semibold text-[#1d1d1d] text-lg md:text-xl tracking-tight font-inter">
          Today&apos;s Appointments
        </h2>
      </header>

      <div className="w-full overflow-x-auto">
        <Table className="min-w-[800px]">
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead className="h-12 px-2 md:px-4 py-3 text-left font-medium text-gray-600 text-xs md:text-sm font-inter border-r border-gray-200 min-w-[60px]">
                Sl No.
              </TableHead>
              <TableHead className="h-12 px-2 md:px-4 py-3 text-left font-medium text-gray-600 text-xs md:text-sm font-inter border-r border-gray-200 min-w-[80px]">
                Patient ID
              </TableHead>
              <TableHead className="h-12 px-2 md:px-4 py-3 text-left font-medium text-gray-600 text-xs md:text-sm font-inter border-r border-gray-200 min-w-[100px]">
                Patient
              </TableHead>
              <TableHead className="h-12 px-2 md:px-4 py-3 text-left font-medium text-gray-600 text-xs md:text-sm font-inter border-r border-gray-200 min-w-[100px]">
                Date
              </TableHead>
              <TableHead className="h-12 px-2 md:px-4 py-3 text-left font-medium text-gray-600 text-xs md:text-sm font-inter border-r border-gray-200 min-w-[80px]">
                Time
              </TableHead>
              <TableHead className="h-12 px-2 md:px-4 py-3 text-left font-medium text-gray-600 text-xs md:text-sm font-inter border-r border-gray-200 min-w-[120px]">
                Attending Dentist
              </TableHead>
              <TableHead className="h-12 px-2 md:px-4 py-3 text-left font-medium text-gray-600 text-xs md:text-sm font-inter border-r border-gray-200 min-w-[120px]">
                Purpose of visit
              </TableHead>
              <TableHead className="h-12 px-2 md:px-4 py-3 text-left font-medium text-gray-600 text-xs md:text-sm font-inter min-w-[100px]">
                Status
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {appointments.map((appointment: Appointment, index: number) => (
              <TableRow
                key={`appointment-${appointment.id}`}
                className="bg-white border-b border-gray-200 hover:bg-gray-50 transition-colors"
                data-testid={`row-appointment-${appointment.id}`}
              >
                <TableCell className="h-12 px-2 md:px-4 py-3 text-left font-medium text-[#1d1d1d] text-xs md:text-sm font-inter border-r border-gray-200" data-testid={`text-sl-no-${appointment.id}`}>
                  {index + 1}
                </TableCell>
                <TableCell className="h-12 px-2 md:px-4 py-3 text-left font-medium text-[#1d1d1d] text-xs md:text-sm font-inter border-r border-gray-200" data-testid={`text-patient-id-${appointment.id}`}>
                  {appointment.patient_id}
                </TableCell>
                <TableCell className="h-12 px-2 md:px-4 py-3 text-left font-medium text-[#1d1d1d] text-xs md:text-sm font-inter border-r border-gray-200" data-testid={`text-patient-name-${appointment.id}`}>
                  {appointment.patient_name}
                </TableCell>
                <TableCell className="h-12 px-2 md:px-4 py-3 text-left font-medium text-[#1d1d1d] text-xs md:text-sm font-inter border-r border-gray-200" data-testid={`text-date-${appointment.id}`}>
                  {appointment.date}
                </TableCell>
                <TableCell className="h-12 px-2 md:px-4 py-3 text-left font-medium text-[#1d1d1d] text-xs md:text-sm font-inter border-r border-gray-200" data-testid={`text-time-${appointment.id}`}>
                  {appointment.time}
                </TableCell>
                <TableCell className="h-12 px-2 md:px-4 py-3 text-left font-medium text-[#1d1d1d] text-xs md:text-sm font-inter border-r border-gray-200" data-testid={`text-dentist-${appointment.id}`}>
                  {appointment.attending_dentist}
                </TableCell>
                <TableCell className="h-12 px-2 md:px-4 py-3 text-left font-medium text-[#1d1d1d] text-xs md:text-sm font-inter border-r border-gray-200" data-testid={`text-purpose-${appointment.id}`}>
                  {appointment.purpose_of_visit}
                </TableCell>
                <TableCell className="h-12 px-2 md:px-4 py-3 text-left" data-testid={`badge-status-${appointment.id}`}>
                  <Badge className="bg-[#e6f3ff] text-[#157bf9] border-[#157bf9] hover:bg-[#cce7ff] h-6 px-2 md:px-3 py-1 rounded-full border font-medium text-xs font-inter whitespace-nowrap">
                    {appointment.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  );
};
