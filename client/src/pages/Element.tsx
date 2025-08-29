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
        <div className="flex flex-col w-[304px] items-start gap-2 mb-8">
          <h1 className="relative self-stretch [font-family:'Inter',Helvetica] font-semibold text-text text-[32px] tracking-[-1.28px] leading-[normal]">
            Welcome Back, Jack!
          </h1>

          <p className="relative self-stretch opacity-65 [font-family:'Inter',Helvetica] font-normal text-text text-base tracking-[-0.64px] leading-[normal]">
            Check your latest activity below.
          </p>
        </div>

        <Card className="w-[260px] h-40 mb-8 bg-white rounded overflow-hidden shadow-[0px_4px_16px_#0000000d]">
          <CardContent className="p-4 relative h-full">
            <img
              className="absolute w-8 h-8 top-[18px] left-4"
              alt="Frame"
              src="/figmaAssets/frame-188.svg"
            />

            <div className="absolute top-[65px] left-4 opacity-65 [font-family:'Inter',Helvetica] font-normal text-text text-base tracking-[-0.64px] leading-[normal] whitespace-nowrap">
              Today&apos;s Appointments
            </div>

            <div className="absolute top-[100px] left-4 font-semibold text-[32px] tracking-[-1.28px] [font-family:'Inter',Helvetica] text-text leading-[normal]">
              8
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
