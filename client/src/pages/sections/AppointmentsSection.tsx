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
        <header className="w-full h-16 bg-app-secondary rounded-[4px_4px_0px_0px] overflow-hidden border-t border-r border-l border-solid border-[#2e2e2e26] flex items-center px-5">
          <h2 className="[font-family:'Inter',Helvetica] font-semibold text-text text-2xl tracking-[-0.96px] leading-[normal]">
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
        <header className="w-full h-16 bg-app-secondary rounded-[4px_4px_0px_0px] overflow-hidden border-t border-r border-l border-solid border-[#2e2e2e26] flex items-center px-5">
          <h2 className="[font-family:'Inter',Helvetica] font-semibold text-text text-2xl tracking-[-0.96px] leading-[normal]">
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
      <header className="w-full h-16 bg-app-secondary rounded-[4px_4px_0px_0px] overflow-hidden border-t border-r border-l border-solid border-[#2e2e2e26] flex items-center px-5">
        <h2 className="[font-family:'Inter',Helvetica] font-semibold text-text text-2xl tracking-[-0.96px] leading-[normal]">
          Today&apos;s Appointments
        </h2>
      </header>

      <div className="w-full">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#eeeeee] border-t border-b border-l border-solid border-[#2e2e2e26]">
              <TableHead className="w-[69px] h-14 p-[19px] opacity-65 [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal] border-r border-solid border-[#2e2e2e26]">
                Sl No:
              </TableHead>
              <TableHead className="w-[129px] h-14 p-[19px] opacity-65 [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal] border-r border-solid border-[#2e2e2e26]">
                Patient ID
              </TableHead>
              <TableHead className="w-[152px] h-14 p-[19px] opacity-65 [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal] border-r border-solid border-[#2e2e2e26]">
                Patient
              </TableHead>
              <TableHead className="w-[152px] h-14 p-[19px] opacity-65 [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal] border-r border-solid border-[#2e2e2e26]">
                Date
              </TableHead>
              <TableHead className="w-[120px] h-14 p-[19px] opacity-65 [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal] border-r border-solid border-[#2e2e2e26]">
                Time
              </TableHead>
              <TableHead className="w-44 h-14 p-[19px] opacity-65 [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal] border-r border-solid border-[#2e2e2e26]">
                Attending Dentist
              </TableHead>
              <TableHead className="w-40 h-14 p-[19px] opacity-65 [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal] border-r border-solid border-[#2e2e2e26]">
                Purpose of visit
              </TableHead>
              <TableHead className="w-[138px] h-14 p-[19px] opacity-65 [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal] border-r border-solid border-[#2e2e2e26]">
                Status
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {appointments.map((appointment: Appointment, index: number) => (
              <TableRow
                key={`appointment-${appointment.id}`}
                className="bg-white border-b border-l border-solid border-[#2e2e2e26]"
              >
                <TableCell className="w-[69px] h-14 p-[19px] text-center [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal] border-r border-solid border-[#2e2e2e26]">
                  {index + 1}
                </TableCell>
                <TableCell className="w-[130px] h-14 p-[19px] [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal] border-r border-solid border-[#2e2e2e26]">
                  {appointment.patient_id}
                </TableCell>
                <TableCell className="w-[152px] h-14 p-[19px] [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal] border-r border-solid border-[#2e2e2e26]">
                  {appointment.patient_name}
                </TableCell>
                <TableCell className="w-[150px] h-14 p-[19px] [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal] border-r border-solid border-[#2e2e2e26]">
                  {appointment.date}
                </TableCell>
                <TableCell className="w-[121px] h-14 p-[19px] [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal] border-r border-solid border-[#2e2e2e26]">
                  {appointment.time}
                </TableCell>
                <TableCell className="w-[175px] h-14 p-[19px] [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal] border-r border-solid border-[#2e2e2e26]">
                  {appointment.attending_dentist}
                </TableCell>
                <TableCell className="w-[162px] h-14 p-[19px] [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal] border-r border-solid border-[#2e2e2e26]">
                  {appointment.purpose_of_visit}
                </TableCell>
                <TableCell className="w-[137px] h-14 p-[19px] border-r border-solid border-[#2e2e2e26]">
                  <Badge className={`h-8 border-[0.5px] border-solid border-[#2e2e2e26] [font-family:'Inter',Helvetica] font-medium text-sm tracking-[-0.56px] leading-[normal] ${
                    appointment.status === "Scheduled" 
                      ? "bg-[#daf3ff] text-[#10a4e5] hover:bg-[#daf3ff]"
                      : appointment.status === "Confirmed"
                      ? "bg-[#d4edda] text-[#155724] hover:bg-[#d4edda]"
                      : "bg-[#f8f9fa] text-[#6c757d] hover:bg-[#f8f9fa]"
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
