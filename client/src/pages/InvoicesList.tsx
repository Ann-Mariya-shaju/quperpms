import React, { useState } from "react";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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

interface Invoice {
  id: number;
  invoice_id: string;
  patient_name: string;
  patient_id: string;
  date: string;
  amount: string;
  status: string;
}

const invoicesData: Invoice[] = [
  { id: 1, invoice_id: "INV-742851", patient_name: "James Watson", patient_id: "P-100236", date: "15-02-2025", amount: "$250", status: "Pending" },
  { id: 2, invoice_id: "INV-742851", patient_name: "James Watson", patient_id: "P-100236", date: "15-02-2025", amount: "$250", status: "Completed" },
  { id: 3, invoice_id: "INV-742851", patient_name: "James Watson", patient_id: "P-100236", date: "15-02-2025", amount: "$250", status: "Completed" },
  { id: 4, invoice_id: "INV-742851", patient_name: "James Watson", patient_id: "P-100236", date: "15-02-2025", amount: "$250", status: "Pending" },
  { id: 5, invoice_id: "INV-742851", patient_name: "James Watson", patient_id: "P-100236", date: "15-02-2025", amount: "$250", status: "Pending" },
  { id: 6, invoice_id: "INV-742851", patient_name: "James Watson", patient_id: "P-100236", date: "15-02-2025", amount: "$250", status: "Pending" },
  { id: 7, invoice_id: "INV-742851", patient_name: "James Watson", patient_id: "P-100236", date: "15-02-2025", amount: "$250", status: "Pending" },
  { id: 8, invoice_id: "INV-742851", patient_name: "James Watson", patient_id: "P-100236", date: "15-02-2025", amount: "$250", status: "Pending" },
  { id: 9, invoice_id: "INV-742851", patient_name: "James Watson", patient_id: "P-100236", date: "15-02-2025", amount: "$250", status: "Pending" },
  { id: 10, invoice_id: "INV-742851", patient_name: "James Watson", patient_id: "P-100236", date: "15-02-2025", amount: "$250", status: "Pending" },
];

export const InvoicesList = (): JSX.Element => {
  const [searchFilter, setSearchFilter] = useState("");

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-[#fef3c7] text-[#d97706] hover:bg-[#fde68a]";
      case "Completed":
        return "bg-[#dcfce7] text-[#166534] hover:bg-[#bbf7d0]";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="flex h-screen bg-[#f1f3f4]">
      <WelcomeSection />

      <main className="flex-1 p-6 md:p-8 overflow-y-auto min-w-0 bg-white">
        <div className="flex justify-between items-start mb-8">
          <div className="flex flex-col items-start gap-2">
            <h1 className="font-semibold text-[#000000] text-2xl md:text-3xl tracking-tight leading-tight font-inter">
              Invoice Management
            </h1>
            <p className="text-[#6b7280] font-normal text-sm md:text-base tracking-normal leading-relaxed font-inter">
              View, create, and manage patient invoices
            </p>
          </div>
          <Link href="/invoices/new">
            <Button 
              className="bg-[#3b82f6] hover:bg-[#2563eb] text-white px-6 py-2 rounded-lg font-medium text-sm"
              data-testid="button-new-invoice"
            >
              + New Invoice
            </Button>
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="p-6 border-b border-[#f3f4f6]">
            <div className="flex justify-between items-center">
              <h2 className="font-semibold text-[#000000] text-xl tracking-tight font-inter">
                Invoices
              </h2>
              <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#9ca3af] w-4 h-4" />
                  <Input
                    placeholder="Search"
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    className="pl-10 w-48 text-sm border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6]"
                    data-testid="input-search-invoices"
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
                  <TableHead className="h-12 px-4 py-3 text-left font-semibold text-[#374151] text-sm font-inter bg-[#f8f9fa]">
                    Sl No.
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-semibold text-[#374151] text-sm font-inter bg-[#f8f9fa]">
                    Invoice ID
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-semibold text-[#374151] text-sm font-inter bg-[#f8f9fa]">
                    Patient Name
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-semibold text-[#374151] text-sm font-inter bg-[#f8f9fa]">
                    Patient ID
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-semibold text-[#374151] text-sm font-inter bg-[#f8f9fa]">
                    Date
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-semibold text-[#374151] text-sm font-inter bg-[#f8f9fa]">
                    Amount
                  </TableHead>
                  <TableHead className="h-12 px-4 py-3 text-left font-semibold text-[#374151] text-sm font-inter bg-[#f8f9fa]">
                    Status
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoicesData.map((invoice: Invoice, index: number) => (
                  <TableRow
                    key={`invoice-${invoice.id}`}
                    className="bg-white hover:bg-[#f8f9fa] transition-colors border-b border-[#f1f3f4]"
                    data-testid={`row-invoice-${invoice.id}`}
                  >
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter" data-testid={`text-sl-no-${invoice.id}`}>
                      {index + 1}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter" data-testid={`text-invoice-id-${invoice.id}`}>
                      {invoice.invoice_id}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter" data-testid={`text-patient-name-${invoice.id}`}>
                      {invoice.patient_name}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter" data-testid={`text-patient-id-${invoice.id}`}>
                      {invoice.patient_id}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter" data-testid={`text-date-${invoice.id}`}>
                      {invoice.date}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left font-normal text-[#374151] text-sm font-inter" data-testid={`text-amount-${invoice.id}`}>
                      {invoice.amount}
                    </TableCell>
                    <TableCell className="h-14 px-4 py-3 text-left" data-testid={`badge-status-${invoice.id}`}>
                      <Badge className={`h-6 px-3 py-1 rounded-md font-medium text-xs font-inter whitespace-nowrap ${getStatusBadge(invoice.status)}`}>
                        {invoice.status}
                      </Badge>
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