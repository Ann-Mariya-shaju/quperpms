import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { AppointmentsSection } from "./sections/AppointmentsSection";
import { WelcomeSection } from "./sections/WelcomeSection";

export const Element = (): JSX.Element => {
  return (
    <div className="flex h-screen bg-[#f1f3f4]">
      <WelcomeSection />

      <main className="flex-1 p-6 md:p-8 overflow-y-auto min-w-0 bg-white">
        <div className="flex flex-col items-start gap-2 mb-8">
          <h1 className="font-semibold text-[#000000] text-2xl md:text-3xl tracking-tight leading-tight font-inter">
            Welcome Back, Jack!
          </h1>

          <p className="text-[#6b7280] font-normal text-sm md:text-base tracking-normal leading-relaxed font-inter">
            Check your latest activity below.
          </p>
        </div>

        <Card className="w-full max-w-80 h-36 mb-8 bg-white rounded-lg border border-[#e5e7eb]">
          <CardContent className="p-6 h-full flex flex-col justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#3b82f6] rounded-md flex items-center justify-center flex-shrink-0">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"
                    fill="white"
                  />
                </svg>
              </div>
              <span className="text-[#6b7280] font-medium text-sm font-inter">
                Today&apos;s Appointments
              </span>
            </div>

            <div className="text-left mt-4">
              <span className="font-bold text-4xl text-[#000000] tracking-tight font-inter">
                8
              </span>
            </div>
          </CardContent>
        </Card>

        <div className="w-full">
          <AppointmentsSection />
        </div>
      </main>
    </div>
  );
};
