"use client"
import { ReactNode, useState, useEffect } from "react";
import { ContextGlobal, UserType } from "./Context";

interface ProviderProps {
  children: ReactNode;
}

export const Provider = ({ children }: ProviderProps) => {
  const [user, setUser] = useState<UserType | null>(null);

  // Al cargar el sitio, verificamos si ya había una sesión guardada en el navegador
  useEffect(() => {
    const savedUser = localStorage.getItem("app_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error("Error al cargar sesión:", error);
      }
    }
  }, []);

  // Función para iniciar sesión
  const login = (userData: UserType) => {
    setUser(userData);
    localStorage.setItem("app_user", JSON.stringify(userData));
  };

  // Función para cerrar sesión
  const logout = () => {
    setUser(null);
    localStorage.removeItem("app_user");
  };

  return (
    <ContextGlobal.Provider value={{ user, login, logout }}>
      {children}
    </ContextGlobal.Provider>
  );
};