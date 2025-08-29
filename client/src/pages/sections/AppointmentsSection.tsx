import React from "react";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const appointmentsData = [
  {
    slNo: 1,
    patientId: "P-001",
    patient: "Sofia Paul",
    date: "05-03-2025",
    time: "10:30 am",
    attendingDentist: "Dr. Clara",
    purposeOfVisit: "General Checkup",
    status: "Scheduled",
  },
  {
    slNo: 2,
    patientId: "P-002",
    patient: "Sofia Paul",
    date: "05-03-2025",
    time: "10:30 am",
    attendingDentist: "Dr. Clara",
    purposeOfVisit: "General Checkup",
    status: "Scheduled",
  },
  {
    slNo: 3,
    patientId: "P-003",
    patient: "Sofia Paul",
    date: "05-03-2025",
    time: "10:30 am",
    attendingDentist: "Dr. Clara",
    purposeOfVisit: "General Checkup",
    status: "Scheduled",
  },
  {
    slNo: 4,
    patientId: "P-004",
    patient: "Sofia Paul",
    date: "05-03-2025",
    time: "10:30 am",
    attendingDentist: "Dr. Clara",
    purposeOfVisit: "General Checkup",
    status: "Scheduled",
  },
  {
    slNo: 5,
    patientId: "P-005",
    patient: "Sofia Paul",
    date: "05-03-2025",
    time: "10:30 am",
    attendingDentist: "Dr. Clara",
    purposeOfVisit: "General Checkup",
    status: "Scheduled",
  },
  {
    slNo: 6,
    patientId: "P-006",
    patient: "Sofia Paul",
    date: "05-03-2025",
    time: "10:30 am",
    attendingDentist: "Dr. Clara",
    purposeOfVisit: "General Checkup",
    status: "Scheduled",
  },
  {
    slNo: 7,
    patientId: "P-007",
    patient: "Sofia Paul",
    date: "05-03-2025",
    time: "10:30 am",
    attendingDentist: "Dr. Clara",
    purposeOfVisit: "General Checkup",
    status: "Scheduled",
  },
  {
    slNo: 8,
    patientId: "P-008",
    patient: "Sofia Paul",
    date: "05-03-2025",
    time: "10:30 am",
    attendingDentist: "Dr. Clara",
    purposeOfVisit: "General Checkup",
    status: "Scheduled",
  },
];

export const AppointmentsSection = (): JSX.Element => {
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
            {appointmentsData.map((appointment, index) => (
              <TableRow
                key={`appointment-${index}`}
                className="bg-white border-b border-l border-solid border-[#2e2e2e26]"
              >
                <TableCell className="w-[69px] h-14 p-[19px] text-center [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal] border-r border-solid border-[#2e2e2e26]">
                  {appointment.slNo}
                </TableCell>
                <TableCell className="w-[130px] h-14 p-[19px] [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal] border-r border-solid border-[#2e2e2e26]">
                  {appointment.patientId}
                </TableCell>
                <TableCell className="w-[152px] h-14 p-[19px] [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal] border-r border-solid border-[#2e2e2e26]">
                  {appointment.patient}
                </TableCell>
                <TableCell className="w-[150px] h-14 p-[19px] [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal] border-r border-solid border-[#2e2e2e26]">
                  {appointment.date}
                </TableCell>
                <TableCell className="w-[121px] h-14 p-[19px] [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal] border-r border-solid border-[#2e2e2e26]">
                  {appointment.time}
                </TableCell>
                <TableCell className="w-[175px] h-14 p-[19px] [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal] border-r border-solid border-[#2e2e2e26]">
                  {appointment.attendingDentist}
                </TableCell>
                <TableCell className="w-[162px] h-14 p-[19px] [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal] border-r border-solid border-[#2e2e2e26]">
                  {appointment.purposeOfVisit}
                </TableCell>
                <TableCell className="w-[137px] h-14 p-[19px] border-r border-solid border-[#2e2e2e26]">
                  <Badge className="h-8 bg-[#daf3ff] text-[#10a4e5] border-[0.5px] border-solid border-[#2e2e2e26] [font-family:'Inter',Helvetica] font-medium text-sm tracking-[-0.56px] leading-[normal] hover:bg-[#daf3ff]">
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
