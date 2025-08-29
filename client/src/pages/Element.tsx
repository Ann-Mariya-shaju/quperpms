import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { AppointmentsSection } from "./sections/AppointmentsSection";
import { WelcomeSection } from "./sections/WelcomeSection";

export const Element = (): JSX.Element => {
  return (
    <div className="flex bg-app-background">
      <div className="w-[19%] flex-shrink-0">
        <WelcomeSection />
      </div>

      <main className="flex-1 p-8">
        <div className="flex flex-col max-w-md items-start gap-3 mb-8">
          <h1 className="font-semibold text-text text-3xl tracking-tight leading-tight font-inter">
            Welcome Back, Jack!
          </h1>

          <p className="opacity-70 font-normal text-text text-base tracking-normal leading-relaxed font-inter">
            Check your latest activity below.
          </p>
        </div>

        <Card className="w-64 h-40 mb-8 bg-white rounded-lg shadow-lg border border-gray-100">
          <CardContent className="p-6 h-full flex flex-col justify-between">
            <div className="flex items-center gap-3">
              <img
                className="w-8 h-8"
                alt="Calendar icon"
                src="/figmaAssets/frame-188.svg"
              />
              <span className="opacity-70 font-medium text-text text-base font-inter">
                Today&apos;s Appointments
              </span>
            </div>
            
            <div className="text-right">
              <span className="font-bold text-4xl text-text tracking-tight font-inter">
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
