import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Upload, Edit } from "lucide-react";
import { WelcomeSection } from "./sections/WelcomeSection";

export default function Settings() {
  const [clinicName, setClinicName] = useState("Toothclub Dental");
  const [address, setAddress] = useState("123 Dental st, UK");
  const [phoneNumber, setPhoneNumber] = useState("+1234567890");
  const [emailId, setEmailId] = useState("toothclubdental@gmail.com");

  const handleSaveChanges = () => {
    // Handle save logic here
    console.log("Saving changes...");
  };

  const handleCancel = () => {
    // Reset form or navigate away
    setClinicName("Toothclub Dental");
    setAddress("123 Dental st, UK");
    setPhoneNumber("+1234567890");
    setEmailId("toothclubdental@gmail.com");
  };

  return (
    <div className="flex h-screen bg-[#f1f3f4]">
      <WelcomeSection />

      <main className="flex-1 p-6 md:p-8 overflow-y-auto min-w-0 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="font-semibold text-[#000000] text-2xl md:text-3xl tracking-tight leading-tight font-inter">
              System settings
            </h1>
            <p className="text-[#6b7280] font-normal text-sm md:text-base tracking-normal leading-relaxed font-inter mt-1">
              Manage clinic information, users, and system configurations.
            </p>
          </div>

          {/* Clinic Information Section */}
          <div className="bg-white rounded-lg border border-[#e5e7eb] p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-[#111827]">Clinic Information</h2>
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-2 text-[#6b7280] hover:text-[#374151]"
                data-testid="button-edit-clinic"
              >
                <Edit className="w-4 h-4" />
                Edit
              </Button>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-2">
                    Clinic Name
                  </label>
                  <Input
                    value={clinicName}
                    onChange={(e) => setClinicName(e.target.value)}
                    className="border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6]"
                    data-testid="input-clinic-name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-2">
                    Address
                  </label>
                  <Input
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6]"
                    data-testid="input-address"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-2">
                    Phone Number
                  </label>
                  <Input
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6]"
                    data-testid="input-phone-number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-2">
                    Email ID
                  </label>
                  <Input
                    value={emailId}
                    onChange={(e) => setEmailId(e.target.value)}
                    className="border-[#d1d5db] focus:border-[#3b82f6] focus:ring-[#3b82f6]"
                    data-testid="input-email-id"
                  />
                </div>
              </div>

              {/* Logo Upload Section */}
              <div>
                <label className="block text-sm font-medium text-[#374151] mb-2">
                  Logo
                </label>
                <div className="border-2 border-dashed border-[#d1d5db] rounded-lg p-8 text-center">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-12 h-12 bg-[#f3f4f6] rounded-lg flex items-center justify-center">
                      <Upload className="w-6 h-6 text-[#9ca3af]" />
                    </div>
                    <div>
                      <p className="text-sm text-[#6b7280] mb-1">Upload your Clinic logo</p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-[#3b82f6] border-[#3b82f6] hover:bg-[#f0f9ff]"
                        data-testid="button-upload-logo"
                      >
                        Choose File
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={handleCancel}
                  className="px-6 border-[#d1d5db] text-[#374151] hover:bg-[#f9fafb]"
                  data-testid="button-cancel"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSaveChanges}
                  className="px-6 bg-[#3b82f6] hover:bg-[#2563eb] text-white"
                  data-testid="button-save-changes"
                >
                  Save Changes
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}