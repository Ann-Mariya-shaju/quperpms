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
    <aside className="w-[280px] h-full bg-white shadow-[0px_4px_16px_#0000000d] flex flex-col">
      <header className="flex w-full items-center gap-2 px-4 py-8">
        <img className="w-8 h-8" alt="Logo" src="/figmaAssets/logo.svg" />
        <h1 className="[font-family:'Plus_Jakarta_Sans',Helvetica] font-semibold text-[#1d1d1d] text-2xl tracking-[-1.92px] leading-[normal]">
          ToothClub
        </h1>
      </header>

      <nav className="flex flex-col items-start gap-4 px-4 flex-1">
        <h2 className="opacity-65 [font-family:'Inter',Helvetica] font-medium text-text text-base tracking-[-0.64px] leading-[normal]">
          Menu
        </h2>

        <div className="flex flex-col items-start gap-2 w-full">
          {menuItems.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              className={`px-3 py-2.5 h-auto flex items-center gap-2 w-full justify-start ${
                item.isActive ? "bg-[#157bf91a]" : ""
              }`}
            >
              <img className="w-6 h-6" alt={item.label} src={item.icon} />
              <span
                className={`[font-family:'Inter',Helvetica] font-medium text-base tracking-[-0.64px] leading-[normal] ${item.textColor}`}
              >
                {item.label}
              </span>
            </Button>
          ))}
        </div>
      </nav>

      <footer className="flex flex-col items-start gap-2 px-4 py-8">
        <Button
          variant="ghost"
          className="px-3 py-2 h-auto flex items-center gap-2 w-full justify-start"
        >
          <img
            className="w-6 h-6"
            alt="Log out"
            src="/figmaAssets/group-5.png"
          />
          <span className="[font-family:'Inter',Helvetica] font-medium text-[#e3164f] text-base tracking-[-0.64px] leading-[normal]">
            Log out
          </span>
        </Button>
      </footer>
    </aside>
  );
};
