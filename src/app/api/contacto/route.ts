import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(5),
  message: z.string().min(20),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = schema.parse(body);
    console.log("[Contacto]", data);
    return NextResponse.json({ success: true, message: "Mensaje recibido correctamente" });
  } catch {
    return NextResponse.json({ success: false, message: "Datos inválidos" }, { status: 400 });
  }
}
