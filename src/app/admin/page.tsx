"use client";

import React, { useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ContextGlobal } from "@/context/Context";
import { Chip } from "@heroui/react";
import { CustomCard } from "@/components/CustomCard";
import { CustomInput } from "@/components/CustomInput";
import { CustomSelect } from "@/components/CustomSelect";
import { CustomButton } from "@/components/CustomButton";

export default function AdminPage() {
  const { user, logout } = useContext(ContextGlobal);
  const router = useRouter();

  // Estados para el formulario de creación de usuario
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Protección de ruta: Solo admins
  useEffect(() => {
    const savedUser = localStorage.getItem("app_user");
    if (!user && !savedUser) {
      router.push("/");
      return;
    }

    const currentUser = user || (savedUser ? JSON.parse(savedUser) : null);
    if (currentUser && currentUser.role !== "admin") {
      router.push("/user");
    }
  }, [user, router]);

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await fetch("/api/admin/create-user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password, role }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Error al crear el usuario");
      }

      setSuccess("¡Usuario creado con éxito! Se le ha enviado un correo con sus credenciales.");
      
      setName("");
      setEmail("");
      setPassword("");
      setRole("user");

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-tr from-[#FCDDD3] via-[#FDF4F0] to-[#FCE3DA] p-6 font-sans text-slate-800">
      
      {/* Barra de Navegación del Panel */}
      <header className="flex justify-between items-center w-full max-w-5xl mx-auto border-b border-[#FCDDD3] pb-4 mb-8">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-[#E26D5C] to-[#d05d4d]">
            Panel de Administración
          </h1>
          <Chip color="accent" variant="soft" size="sm" className="font-bold text-[#E26D5C] bg-[#FDF1ED] border border-[#F8D8CE] rounded-full px-2.5">
            Admin
          </Chip>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-slate-600 text-sm hidden md:inline">Bienvenido, <strong>{user?.name}</strong></span>
          <button 
            onClick={handleLogout}
            className="bg-[#E26D5C]/10 hover:bg-[#E26D5C]/20 text-[#E26D5C] font-bold text-xs py-2.5 px-5 rounded-full transition-all duration-200"
          >
            Cerrar Sesión
          </button>
        </div>
      </header>

      {/* Contenido Principal */}
      <main className="flex-1 flex flex-col items-center justify-center">
        <CustomCard
          title="Crear Nuevo Usuario"
          subtitle="Registra un usuario y automáticamente le enviaremos sus credenciales por correo."
          className="max-w-lg"
        >
          <form onSubmit={handleCreateUser} className="flex flex-col gap-4.5 mt-4">
            
            <CustomInput
              type="text"
              label="Nombre del Usuario"
              placeholder="Juan Pérez"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <CustomInput
              type="email"
              label="Correo Electrónico"
              placeholder="juan@ejemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <CustomInput
              type="password"
              label="Contraseña Temporal"
              placeholder="Ingresa clave temporal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <CustomSelect
              label="Seleccionar Rol"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              options={[
                { value: "user", label: "Usuario Común (user)" },
                { value: "admin", label: "Administrador (admin)" }
              ]}
            />

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-600 text-xs p-3.5 rounded-2xl text-center font-medium">
                {error}
              </div>
            )}

            {success && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 text-xs p-3.5 rounded-2xl text-center font-medium">
                {success}
              </div>
            )}

            <CustomButton
              type="submit"
              isDisabled={loading}
              className="mt-2"
            >
              {loading ? "Creando y enviando correo..." : "Crear Perfil y Enviar Correo"}
            </CustomButton>
          </form>
        </CustomCard>
      </main>
    </div>
  );
}
