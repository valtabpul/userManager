"use client";

import React, { SelectHTMLAttributes } from "react";

interface CustomSelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: { value: string; label: string }[];
}

export const CustomSelect = ({ label, options, value, onChange, ...props }: CustomSelectProps) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-xs font-bold text-[#E26D5C] ml-2 tracking-wide uppercase">{label}</label>
      <select
        value={value}
        onChange={onChange}
        className="w-full bg-[#FDF8F6] border border-[#FCDDD3] rounded-full px-5 py-3 text-[#2D2D2D] focus:outline-none focus:ring-2 focus:ring-[#E26D5C] focus:bg-white text-sm transition-all duration-200 shadow-sm appearance-none cursor-pointer"
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-white text-slate-800">
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};
