"use client";

import React, { ReactNode } from "react";
import { Card, CardHeader, CardContent } from "@heroui/react";

interface CustomCardProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  className?: string;
}

export const CustomCard = ({ children, title, subtitle, className = "" }: CustomCardProps) => {
  return (
    <Card className={`w-full max-w-md bg-white/95 backdrop-blur-md border border-[#FCDDD3]/60 shadow-[0_15px_40px_rgba(226,109,92,0.08)] rounded-[28px] p-6 text-[#2D2D2D] ${className}`}>
      <CardHeader className="flex flex-col gap-1 items-center pb-6">
        <h1 className="text-3xl font-extrabold text-[#E26D5C] tracking-tight">
          {title}
        </h1>
        {subtitle && <p className="text-slate-500 text-sm font-medium">{subtitle}</p>}
      </CardHeader>
      <CardContent className="p-0">
        {children}
      </CardContent>
    </Card>
  );
};
