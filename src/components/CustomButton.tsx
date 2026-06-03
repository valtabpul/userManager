"use client";

import React, { ReactNode } from "react";
import { Button } from "@heroui/react";

interface CustomButtonProps {
  children: ReactNode;
  type?: "button" | "submit" | "reset";
  isDisabled?: boolean;
  onPress?: () => void;
  className?: string;
}

export const CustomButton = ({ children, type = "button", isDisabled = false, onPress, className = "" }: CustomButtonProps) => {
  return (
    <Button
      type={type}
      isDisabled={isDisabled}
      onPress={onPress}
      className={`w-full bg-[#E26D5C] hover:bg-[#d05d4d] text-white font-bold rounded-full py-4.5 px-6 shadow-[0_6px_20px_rgba(226,109,92,0.25)] hover:shadow-[0_8px_25px_rgba(226,109,92,0.35)] active:scale-[0.98] transition-all duration-200 text-sm ${className}`}
    >
      {children}
    </Button>
  );
};
