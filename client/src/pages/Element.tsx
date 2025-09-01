import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { AppointmentsSection } from "./sections/AppointmentsSection";
import { WelcomeSection } from "./sections/WelcomeSection";

export const Element = (): JSX.Element => {
  return (
    <div className="flex h-screen bg-[#f8f9fa]">
      <WelcomeSection />

      <main className="flex-1 p-4 md:p-8 overflow-y-auto min-w-0">
        <div className="flex flex-col items-start gap-3 mb-6 md:mb-8">
          <h1 className="font-semibold text-[#1d1d1d] text-2xl md:text-3xl tracking-tight leading-tight font-inter">
            Welcome Back, Jack!
          </h1>

          <p className="opacity-70 font-normal text-[#1d1d1d] text-sm md:text-base tracking-normal leading-relaxed font-inter">
            Check your latest activity below.
          </p>
        </div>

        <Card className="w-full max-w-72 h-32 mb-6 md:mb-8 bg-white rounded-lg shadow-sm border border-gray-100">
          <CardContent className="p-6 h-full flex flex-col justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#157bf9] rounded flex items-center justify-center flex-shrink-0">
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
              <span className="opacity-70 font-medium text-[#1d1d1d] text-sm md:text-base font-inter">
                Today&apos;s Appointments
              </span>
            </div>

            <div className="text-left">
              <span className="font-bold text-3xl md:text-4xl text-[#1d1d1d] tracking-tight font-inter">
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
