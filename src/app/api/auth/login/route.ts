import conectionDB from "@/lib/database";
import User from "@/database/models/User";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    // Conectamos a la base de datos
    await conectionDB();

    // Obtenemos las credenciales enviadas
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Debes proveer correo y contraseña" },
        { status: 400 }
      );
    }

    // Buscamos al usuario por correo electrónico
    const user = await User.findOne({ email });

    // Si el usuario no existe o la contraseña no coincide
    if (!user || user.password !== password) {
      return NextResponse.json(
        { error: "Credenciales incorrectas" },
        { status: 401 }
      );
    }

    // Si todo está correcto, respondemos con la información del usuario (nombre, correo y su rol)
    return NextResponse.json(
      {
        message: "Inicio de sesión exitoso",
        user: {
          name: user.name,
          email: user.email,
          role: user.role
        }
      },
      { status: 200 }
    );

  } catch (error: any) {
    console.error("Error en login:", error);
    return NextResponse.json(
      { error: "Error interno del servidor al iniciar sesión: " + error.message },
      { status: 500 }
    );
  }
}
