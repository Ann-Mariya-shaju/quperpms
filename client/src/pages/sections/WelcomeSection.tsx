import React from "react";
import { Button } from "@/components/ui/button";

const menuItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: "/figmaAssets/group.png",
    isActive: true,
    textColor: "text-app-primary",
  },
  {
    id: "appointments",
    label: "Appointments",
    icon: "/figmaAssets/group-1.png",
    isActive: false,
    textColor: "text-text opacity-65",
  },
  {
    id: "patients",
    label: "Patients",
    icon: "/figmaAssets/group-2.png",
    isActive: false,
    textColor: "text-text opacity-65",
  },
  {
    id: "invoices",
    label: "Invoices",
    icon: "/figmaAssets/group-3.png",
    isActive: false,
    textColor: "text-text opacity-65",
  },
  {
    id: "settings",
    label: "Settings",
    icon: "/figmaAssets/group-4.png",
    isActive: false,
    textColor: "text-text opacity-65",
  },
];

export const WelcomeSection = (): JSX.Element => {
  return (
    <aside className="w-16 md:w-[280px] h-screen bg-[#157bf9] flex flex-col transition-all duration-300">
      <header className="flex w-full items-center gap-2 px-3 md:px-6 py-8">
        <div className="w-8 h-8 bg-white rounded flex items-center justify-center flex-shrink-0">
          <span className="text-[#157bf9] font-bold text-sm">TC</span>
        </div>
        <h1 className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-semibold text-white text-2xl tracking-[-1.92px] leading-[normal] hidden md:block">
          ToothClub
        </h1>
      </header>

      <nav className="flex flex-col items-start gap-4 px-3 md:px-6 flex-1">
        <h2 className="opacity-70 [font-family:'Inter',Helvetica] font-medium text-white text-base tracking-[-0.64px] leading-[normal] hidden md:block">
          Menu
        </h2>

        <div className="flex flex-col items-start gap-1 w-full">
          {menuItems.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              className={`px-2 md:px-3 py-2.5 h-auto flex items-center gap-3 w-full justify-center md:justify-start hover:bg-[#0066e6] ${
                item.isActive ? "bg-[#0066e6]" : ""
              }`}
              title={item.label}
            >
              <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                {item.id === "dashboard" && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" fill="currentColor"/>
                  </svg>
                )}
                {item.id === "appointments" && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" fill="currentColor"/>
                  </svg>
                )}
                {item.id === "patients" && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A2 2 0 0 0 18.06 7h-1.12A2 2 0 0 0 15.04 8.37L12.5 16H15v6h5z" fill="currentColor"/>
                  </svg>
                )}
                {item.id === "invoices" && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" fill="currentColor"/>
                  </svg>
                )}
                {item.id === "settings" && (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z" fill="currentColor"/>
                  </svg>
                )}
              </div>
              <span
                className={`[font-family:'Inter',Helvetica] font-medium text-base tracking-[-0.64px] leading-[normal] hidden md:block ${
                  item.isActive ? "text-white" : "text-white opacity-70"
                }`}
              >
                {item.label}
              </span>
            </Button>
          ))}
        </div>
      </nav>

      <footer className="flex flex-col items-start gap-2 px-3 md:px-6 py-8">
        <Button
          variant="ghost"
          className="px-2 md:px-3 py-2 h-auto flex items-center gap-3 w-full justify-center md:justify-start hover:bg-[#0066e6]"
          title="Log out"
        >
          <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.59L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" fill="currentColor"/>
            </svg>
          </div>
          <span className="[font-family:'Inter',Helvetica] font-medium text-[#e3164f] text-base tracking-[-0.64px] leading-[normal] hidden md:block">
            Log out
          </span>
        </Button>
      </footer>
    </aside>
  );
};
