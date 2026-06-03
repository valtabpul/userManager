import conectionDB from "@/lib/database";
import User from "@/database/models/User";
import nodemailer from "nodemailer";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    await conectionDB();

    const { name, email, password, role } = await request.json();

    if (!name || !email || !password || !role) {
      return NextResponse.json(
        { error: "Todos los campos son obligatorios" },
        { status: 400 }
      );
    }

    // Comprobamos si ya existe el usuario
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: "El correo electrónico ya está registrado" },
        { status: 400 }
      );
    }

    // Registramos al nuevo usuario en la base de datos
    const newUser = new User({
      name,
      email,
      password,
      role
    });
    await newUser.save();

    // Intentamos enviar el correo electrónico de bienvenida
    const userMail = process.env.MAIL_USER;
    const passMail = process.env.MAIL_PASS;

    // Solo intentamos enviar el correo si están configuradas las variables de entorno
    if (userMail && passMail) {
      try {
        const transporter = nodemailer.createTransport({
          host: "smtp.gmail.com",
          port: 465,
          secure: true,
          auth: {
            user: userMail,
            pass: passMail,
          },
        });

        const htmlContent = `
          <!DOCTYPE html>
          <html lang="es">
            <head>
              <meta charset="UTF-8">
              <meta name="viewport" content="width=device-width, initial-scale=1.0">
              <title>Tu cuenta ha sido creada</title>
              <style>
                body {
                  font-family: 'Outfit', 'Inter', 'Segoe UI', sans-serif;
                  background-color: #FDF4F0;
                  margin: 0;
                  padding: 40px 20px;
                  color: #2D2D2D;
                }
                .container {
                  max-width: 550px;
                  margin: 0 auto;
                  background: #FFFFFF;
                  border-radius: 24px;
                  box-shadow: 0 10px 30px rgba(229, 138, 122, 0.08);
                  overflow: hidden;
                  border: 1px solid rgba(229, 138, 122, 0.15);
                }
                .header {
                  background-color: #FCDDD3;
                  padding: 40px 30px;
                  text-align: center;
                  position: relative;
                }
                .header h1 {
                  margin: 0;
                  font-size: 26px;
                  font-weight: 800;
                  color: #E26D5C;
                  letter-spacing: -0.5px;
                }
                .badge {
                  display: inline-block;
                  background: #FFFFFF;
                  color: #E26D5C;
                  padding: 6px 14px;
                  border-radius: 20px;
                  font-size: 11px;
                  font-weight: bold;
                  margin-top: 10px;
                  box-shadow: 0 4px 10px rgba(226, 109, 92, 0.06);
                }
                .content {
                  padding: 40px 35px;
                  line-height: 1.6;
                }
                .content p {
                  margin: 0 0 15px 0;
                  font-size: 15px;
                  color: #4A4A4A;
                }
                .welcome-text {
                  font-size: 18px;
                  font-weight: 700;
                  color: #2D2D2D;
                  margin-bottom: 20px;
                }
                .info-box {
                  background-color: #FDF1ED;
                  border: 1px dashed #F8D8CE;
                  padding: 22px;
                  margin: 25px 0;
                  border-radius: 20px;
                }
                .info-row {
                  display: flex;
                  justify-content: space-between;
                  padding: 10px 0;
                  border-bottom: 1px solid rgba(226, 109, 92, 0.08);
                }
                .info-row:last-child {
                  border-bottom: none;
                }
                .info-label {
                  font-weight: 600;
                  color: #E26D5C;
                  font-size: 13px;
                }
                .info-value {
                  font-weight: bold;
                  color: #2D2D2D;
                  font-size: 14px;
                  font-family: monospace;
                }
                .btn {
                  display: block;
                  text-align: center;
                  background-color: #E26D5C;
                  color: #FFFFFF !important;
                  text-decoration: none;
                  padding: 14px;
                  border-radius: 16px;
                  font-weight: 600;
                  font-size: 15px;
                  margin: 30px 0 15px 0;
                  box-shadow: 0 6px 15px rgba(226, 109, 92, 0.25);
                  transition: background-color 0.2s;
                }
                .footer {
                  background-color: #FDFBFB;
                  padding: 25px 30px;
                  text-align: center;
                  font-size: 12px;
                  color: #8C8C8C;
                  border-top: 1px solid #FAF5F3;
                }
              </style>
            </head>
            <body>
              <div class="container">
                <div class="header">
                  <h1>¡Tu cuenta está lista!</h1>
                  <span class="badge">NUEVO PERFIL</span>
                </div>
                <div class="content">
                  <div class="welcome-text">¡Hola, ${name}!</div>
                  <p>Un administrador ha creado un nuevo perfil de usuario para ti en nuestra plataforma.</p>
                  <p>A continuación se encuentran tus detalles de acceso temporales para que puedas iniciar sesión:</p>
                  
                  <div class="info-box">
                    <div class="info-row">
                      <span class="info-label">Usuario / Correo</span>
                      <span class="info-value">${email}</span>
                    </div>
                    <div class="info-row">
                      <span class="info-label">Contraseña Temporal</span>
                      <span class="info-value">${password}</span>
                    </div>
                    <div class="info-row">
                      <span class="info-label">Rol Asignado</span>
                      <span class="info-value" style="text-transform: uppercase;">${role}</span>
                    </div>
                  </div>
                  
                  <a href="http://localhost:3000" class="btn">Ingresar al Sistema</a>
                  
                  <p style="font-size: 12px; color: #8C8C8C; margin-top: 20px; text-align: center;">
                    * Por seguridad, te sugerimos cambiar tu contraseña después del primer ingreso.
                  </p>
                </div>
                <div class="footer">
                  Este es un mensaje automatizado enviado de forma segura.
                </div>
              </div>
            </body>
          </html>
        `;

        await transporter.sendMail({
          from: `"Administración de Cuentas" <${userMail}>`,
          to: email,
          subject: "Se ha creado tu perfil de usuario",
          html: htmlContent,
        });

        console.log("Correo de bienvenida enviado a:", email);
      } catch (mailError) {
        console.error("Error al enviar el correo con nodemailer:", mailError);
        // No fallamos la petición completa si solo falló el envío de correo, pero lo indicamos en la respuesta
        return NextResponse.json({
          message: "Usuario creado en base de datos, pero falló el envío del correo (verifica credenciales SMTP).",
          user: newUser
        }, { status: 201 });
      }
    } else {
      console.warn("Variables de correo MAIL_USER o MAIL_PASS no definidas en el servidor.");
    }

    return NextResponse.json({
      message: "Usuario creado exitosamente y notificación enviada por correo.",
      user: newUser
    }, { status: 201 });

  } catch (error: any) {
    console.error("Error en create-user:", error);
    return NextResponse.json(
      { error: "Error al crear usuario: " + error.message },
      { status: 500 }
    );
  }
}
