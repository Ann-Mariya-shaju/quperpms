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

export const AppointmentsSection = (): JSX.Element => {
  const { data: appointments = [], isLoading, error } = useQuery<Appointment[]>({
    queryKey: ["/api/appointments"],
    enabled: true,
  });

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
    <section className="flex flex-col w-full items-start shadow-[0px_4px_16px_#0000000d]">
      <header className="w-full h-16 bg-app-secondary rounded-t border border-b-0 border-gray-200 flex items-center px-6">
        <h2 className="font-semibold text-text text-2xl tracking-tight font-inter">
          Today&apos;s Appointments
        </h2>
      </header>

      <div className="w-full">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50 border-t border-l border-r border-gray-200">
              <TableHead className="w-16 h-14 px-4 py-3 text-center font-medium text-gray-600 text-sm font-inter border-r border-gray-200">
                Sl No:
              </TableHead>
              <TableHead className="w-32 h-14 px-4 py-3 font-medium text-gray-600 text-sm font-inter border-r border-gray-200">
                Patient ID
              </TableHead>
              <TableHead className="w-36 h-14 px-4 py-3 font-medium text-gray-600 text-sm font-inter border-r border-gray-200">
                Patient
              </TableHead>
              <TableHead className="w-32 h-14 px-4 py-3 font-medium text-gray-600 text-sm font-inter border-r border-gray-200">
                Date
              </TableHead>
              <TableHead className="w-28 h-14 px-4 py-3 font-medium text-gray-600 text-sm font-inter border-r border-gray-200">
                Time
              </TableHead>
              <TableHead className="w-40 h-14 px-4 py-3 font-medium text-gray-600 text-sm font-inter border-r border-gray-200">
                Attending Dentist
              </TableHead>
              <TableHead className="w-36 h-14 px-4 py-3 font-medium text-gray-600 text-sm font-inter border-r border-gray-200">
                Purpose of visit
              </TableHead>
              <TableHead className="w-32 h-14 px-4 py-3 font-medium text-gray-600 text-sm font-inter">
                Status
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {appointments.map((appointment: Appointment, index: number) => (
              <TableRow
                key={`appointment-${appointment.id}`}
                className="bg-white border-b border-l border-r border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <TableCell className="w-16 h-14 px-4 py-3 text-center font-medium text-text text-sm font-inter border-r border-gray-200">
                  {index + 1}
                </TableCell>
                <TableCell className="w-32 h-14 px-4 py-3 font-medium text-text text-sm font-inter border-r border-gray-200">
                  {appointment.patient_id}
                </TableCell>
                <TableCell className="w-36 h-14 px-4 py-3 font-medium text-text text-sm font-inter border-r border-gray-200">
                  {appointment.patient_name}
                </TableCell>
                <TableCell className="w-32 h-14 px-4 py-3 font-medium text-text text-sm font-inter border-r border-gray-200">
                  {appointment.date}
                </TableCell>
                <TableCell className="w-28 h-14 px-4 py-3 font-medium text-text text-sm font-inter border-r border-gray-200">
                  {appointment.time}
                </TableCell>
                <TableCell className="w-40 h-14 px-4 py-3 font-medium text-text text-sm font-inter border-r border-gray-200">
                  {appointment.attending_dentist}
                </TableCell>
                <TableCell className="w-36 h-14 px-4 py-3 font-medium text-text text-sm font-inter border-r border-gray-200">
                  {appointment.purpose_of_visit}
                </TableCell>
                <TableCell className="w-32 h-14 px-4 py-3">
                  <Badge className={`h-7 px-3 py-1 rounded-full border font-medium text-xs font-inter ${
                    appointment.status === "Scheduled" 
                      ? "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100"
                      : appointment.status === "Confirmed"
                      ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100"
                      : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                  }`}>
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
