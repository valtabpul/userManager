import conectionDB from "@/lib/database";
import User from "@/database/models/User";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    // Conectamos a la base de datos
    await conectionDB();

    // Obtenemos los datos enviados desde el formulario frontend
    const { name, email, password, role } = await request.json();

    // Validación básica de campos
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Todos los campos son obligatorios" },
        { status: 400 }
      );
    }

    // Buscamos si ya existe un usuario registrado con ese correo
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: "El correo electrónico ya está registrado" },
        { status: 400 }
      );
    }

    // Creamos y guardamos el nuevo usuario
    // Nota: Por motivos de aprendizaje sencillo, guardamos la contraseña tal cual (en producción se encriptaría con bcrypt)
    const newUser = new User({
      name,
      email,
      password,
      role: role || "user"
    });

    await newUser.save();

    return NextResponse.json(
      { 
        message: "Usuario registrado con éxito",
        user: {
          name: newUser.name,
          email: newUser.email,
          role: newUser.role
        }
      },
      { status: 201 }
    );

  } catch (error: any) {
    console.error("Error en registro:", error);
    return NextResponse.json(
      { error: "Error interno del servidor al registrar usuario: " + error.message },
      { status: 500 }
    );
  }
}
