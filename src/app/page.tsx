"use client";

import React, { useState, useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ContextGlobal } from "@/context/Context";
import { CustomCard } from "@/components/CustomCard";
import { CustomInput } from "@/components/CustomInput";
import { CustomButton } from "@/components/CustomButton";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const { user, login } = useContext(ContextGlobal);
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Si ya hay un usuario logueado, redirigimos automáticamente a su vista
  useEffect(() => {
    if (user) {
      if (user.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/user");
      }
    }
  }, [user, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Error al iniciar sesión");
      }

      // Guardamos el usuario en el contexto global (y localStorage)
      login(data.user);

      // Redirigimos según el rol
      if (data.user.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/user");
      }

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-tr from-[#FCDDD3] via-[#FDF4F0] to-[#FCE3DA] p-4 font-sans">
      <CustomCard 
        title="Iniciar Sesión" 
        subtitle="Bienvenido de nuevo, ingresa tus datos"
      >
        <form onSubmit={handleLogin} className="flex flex-col gap-5 mt-4">
          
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
            placeholder="Tu contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-600 text-xs p-3.5 rounded-2xl text-center font-medium">
              {error}
            </div>
          )}

          <CustomButton
            type="submit"
            isDisabled={loading}
            className="mt-2"
          >
            {loading ? "Iniciando sesión..." : "Ingresar"}
          </CustomButton>

          <div className="text-center text-sm text-slate-500 mt-2 font-medium">
            ¿No tienes una cuenta?{" "}
            <Link href="/auth/register" className="text-[#E26D5C] hover:underline font-bold">
              Regístrate aquí
            </Link>
          </div>
        </form>
      </CustomCard>
    </div>
  );
}
