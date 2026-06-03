"use client"

import { createContext } from "react";

// Definimos la estructura del usuario
export interface UserType {
  name: string;
  email: string;
  role: string;
}

// Definimos la estructura de nuestro contexto global
interface ContextProps {
  user: UserType | null;
  login: (user: UserType) => void;
  logout: () => void;
}

// Creamos el contexto. Lo inicializamos vacío pero indicando su tipo.
export const ContextGlobal = createContext<ContextProps>({} as ContextProps);
