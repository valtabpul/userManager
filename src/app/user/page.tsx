"use client";

import React, { useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ContextGlobal } from "@/context/Context";
import { Chip } from "@heroui/react";
import { CustomCard } from "@/components/CustomCard";
import { CustomButton } from "@/components/CustomButton";

export default function UserPage() {
  const { user, logout } = useContext(ContextGlobal);
  const router = useRouter();

  // Si no hay usuario en sesión, lo enviamos de vuelta al Login
  useEffect(() => {
    const savedUser = localStorage.getItem("app_user");
    if (!user && !savedUser) {
      router.push("/");
    }
  }, [user, router]);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-tr from-[#FCDDD3] via-[#FDF4F0] to-[#FCE3DA] p-4 font-sans">
      <CustomCard 
        title={`¡Hola, ${user ? user.name : "Usuario"}!`}
        subtitle="Sesión iniciada correctamente"
        className="text-center"
      >
        <div className="flex flex-col items-center gap-6 mt-2">
          
          <Chip color="success" variant="soft" size="sm" className="font-semibold text-emerald-600 bg-emerald-50 border border-emerald-250 rounded-full px-3 py-1">
            Perfil de Usuario
          </Chip>
          
          <p className="text-slate-600 text-sm leading-relaxed">
            Has iniciado sesión de forma exitosa como usuario regular en la plataforma. Aquí puedes ver tu información básica:
          </p>

          <div className="w-full bg-[#FDF8F6] border border-[#FCDDD3]/60 rounded-[20px] p-5 flex flex-col gap-3.5 text-left shadow-sm">
            <div className="flex justify-between border-b border-dashed border-slate-200 pb-2">
              <span className="text-xs font-bold text-[#E26D5C]">Tu Correo</span>
              <span className="text-sm font-semibold text-slate-700">{user?.email}</span>
            </div>
            <div className="flex justify-between pb-1">
              <span className="text-xs font-bold text-[#E26D5C]">Rol Asignado</span>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-100 rounded-full px-2.5 py-0.5 border border-slate-200">{user?.role}</span>
            </div>
          </div>

          <CustomButton
            onPress={handleLogout}
            className="mt-2"
          >
            Cerrar Sesión
          </CustomButton>
        </div>
      </CustomCard>
    </div>
  );
}
