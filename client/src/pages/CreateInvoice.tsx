import { useState } from "react";
import { Link } from "wouter";
import { ChevronLeft, Search, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { WelcomeSection } from "./sections/WelcomeSection";

export default function CreateInvoice() {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [partialPayment, setPartialPayment] = useState("0.00");

  return (
    <div className="flex h-screen bg-[#f1f3f4]">
      <WelcomeSection />

      <main className="flex-1 p-6 md:p-8 overflow-y-auto min-w-0 bg-white">
        {/* Header with Back Button */}
        <div className="flex items-center gap-3 mb-6">
          <Link href="/invoices">
            <Button
              variant="ghost"
              size="sm"
              className="flex items-center gap-2 text-[#6b7280] hover:text-[#374151]"
              data-testid="button-back-invoices"
            >
              <ChevronLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="font-semibold text-[#000000] text-2xl md:text-3xl tracking-tight leading-tight font-inter">
              Create a new invoice
            </h1>
            <p className="text-[#6b7280] text-sm mt-1">
              Fill in the patient and payment details to generate an invoice.
            </p>
          </div>

          {/* Patient Details Section */}
          <div className="bg-white rounded-lg border border-[#e5e7eb] p-6">
            <h2 className="text-lg font-semibold text-[#111827] mb-4">Patient Details</h2>
            
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#9ca3af] w-4 h-4" />
                <Input
                  placeholder="Search by name, phone or ID"
                  className="pl-10 border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6]"
                  data-testid="input-search-patient"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-1">
                    Patient ID
                  </label>
                  <Input
                    placeholder=""
                    className="border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6]"
                    data-testid="input-patient-id"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-1">
                    Patient Name
                  </label>
                  <Input
                    placeholder=""
                    className="border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6]"
                    data-testid="input-patient-name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-1">
                    Phone Number
                  </label>
                  <Input
                    placeholder=""
                    className="border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6]"
                    data-testid="input-patient-phone"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-1">
                    Address
                  </label>
                  <Input
                    placeholder=""
                    className="border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6]"
                    data-testid="input-patient-address"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Invoice Items Section */}
          <div className="bg-white rounded-lg border border-[#e5e7eb] p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-[#111827]">Invoice Items</h2>
              <Button
                className="bg-[#3b82f6] hover:bg-[#2563eb] text-white text-sm flex items-center gap-2"
                data-testid="button-add-item"
              >
                <Plus className="w-4 h-4" />
                Add Item
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">
                  Description
                </label>
                <Input
                  placeholder=""
                  className="border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6]"
                  data-testid="input-description"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">
                  Procedure
                </label>
                <Input
                  placeholder=""
                  className="border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6]"
                  data-testid="input-procedure"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-1">
                  Amount
                </label>
                <Input
                  placeholder=""
                  className="border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6]"
                  data-testid="input-amount"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#374151] mb-1">
                Notes
              </label>
              <Textarea
                placeholder=""
                className="border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6] min-h-[100px]"
                data-testid="textarea-notes"
              />
            </div>
          </div>

          {/* Payment Via Section */}
          <div className="bg-white rounded-lg border border-[#e5e7eb] p-6">
            <h2 className="text-lg font-semibold text-[#111827] mb-4">Payment Via</h2>
            
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="card" id="card" />
                <Label htmlFor="card" className="text-sm font-medium text-[#374151]">
                  💳 Card
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="cash" id="cash" />
                <Label htmlFor="cash" className="text-sm font-medium text-[#374151]">
                  💵 Cash
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="upi" id="upi" />
                <Label htmlFor="upi" className="text-sm font-medium text-[#374151]">
                  📱 UPI
                </Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="partial" id="partial" />
                <Label htmlFor="partial" className="text-sm font-medium text-[#374151]">
                  💰 Partially Pay
                </Label>
              </div>
            </RadioGroup>

            {paymentMethod === "partial" && (
              <div className="mt-4">
                <label className="block text-sm font-medium text-[#374151] mb-1">
                  Part payment amt.
                </label>
                <Input
                  value={partialPayment}
                  onChange={(e) => setPartialPayment(e.target.value)}
                  placeholder="$0.00"
                  className="w-32 border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6]"
                  data-testid="input-partial-payment"
                />
              </div>
            )}
          </div>

          {/* Summary Section */}
          <div className="bg-white rounded-lg border border-[#e5e7eb] p-6">
            <h2 className="text-lg font-semibold text-[#111827] mb-4">Summary</h2>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-[#6b7280]">Subtotal</span>
                <span className="text-[#374151]">$0.00</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#6b7280]">Tax (0.0%)</span>
                <span className="text-[#374151]">$0.00</span>
              </div>
              <div className="border-t border-[#e5e7eb] pt-2">
                <div className="flex justify-between font-semibold">
                  <span className="text-[#111827]">Total:</span>
                  <span className="text-[#111827] text-lg">$0.00</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3">
            <Link href="/invoices">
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
              data-testid="button-print-invoice"
            >
              Print Invoice
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}