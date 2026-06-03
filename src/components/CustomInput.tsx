"use client";

import React, { InputHTMLAttributes } from "react";

interface CustomInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const CustomInput = ({ label, type = "text", placeholder, value, onChange, required = false, ...props }: CustomInputProps) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-xs font-bold text-[#E26D5C] ml-2 tracking-wide uppercase">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full bg-[#FDF8F6] border border-[#FCDDD3] rounded-full px-5 py-3 text-[#2D2D2D] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E26D5C] focus:bg-white text-sm transition-all duration-200 shadow-sm"
        {...props}
      />
    </div>
  );
};
