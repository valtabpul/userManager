"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { CustomCard } from "@/components/CustomCard";
import { CustomInput } from "@/components/CustomInput";
import { CustomSelect } from "@/components/CustomSelect";
import { CustomButton } from "@/components/CustomButton";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password, role }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Algo salió mal");
      }

      setSuccess("¡Usuario registrado con éxito! Redirigiendo al login...");
      
      setName("");
      setEmail("");
      setPassword("");
      
      setTimeout(() => {
        router.push("/");
      }, 2000);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-tr from-[#FCDDD3] via-[#FDF4F0] to-[#FCE3DA] p-4 font-sans">
      <CustomCard 
        title="Crear Cuenta" 
        subtitle="Registra tus datos para empezar"
      >
        <form onSubmit={handleRegister} className="flex flex-col gap-4.5 mt-4">
          
          <CustomInput
            type="text"
            label="Nombre Completo"
            placeholder="Ingresa tu nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <CustomInput
            type="email"
            label="Correo Electrónico"
            placeholder="correo@ejemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <CustomInput
            type="password"
            label="Contraseña"
            placeholder="Crea tu contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <CustomSelect
            label="Rol"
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
            {loading ? "Registrando..." : "Registrarse"}
          </CustomButton>

          <div className="text-center text-sm text-slate-500 mt-2 font-medium">
            ¿Ya tienes cuenta?{" "}
            <Link href="/" className="text-[#E26D5C] hover:underline font-bold">
              Inicia sesión aquí
            </Link>
          </div>
        </form>
      </CustomCard>
    </div>
  );
}
