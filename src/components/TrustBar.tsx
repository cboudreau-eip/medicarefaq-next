"use client";

import { Star, MapPin, Users, FileCheck } from "lucide-react";

const trustItems = [
  { icon: Star, label: "BBB a+ Rated", sublabel: "Since 2015" },
  { icon: MapPin, label: "Licensed in All 50 States", sublabel: "Full National Coverage" },
  { icon: Users, label: "1,000,000+ Clients Helped", sublabel: "Medicare Guidance" },
  { icon: FileCheck, label: "Editorially Reviewed", sublabel: "By Medicare Professionals" },

];

export default function TrustBar() {
  return (
    <section className="bg-white border-b border-[#E5E7EB]">
      <div className="container py-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#F5F7FA] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#1B2A4A]" />
                </div>
                <div>
                  <span className="font-bold text-[#1B2A4A] text-sm block leading-tight">
                    {item.label}
                  </span>
                  <span className="text-xs text-[#6B7280] block">{item.sublabel}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
