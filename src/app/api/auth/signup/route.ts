import { NextResponse } from "next/server";
import { signInSchema } from "@/lib/zod";
import { createUserInDb, getUserByEmail } from "@/utils/db";
import { saltAndHashPassword } from "@/utils/password";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    // Validate input (reuse signInSchema for email/password, add name check)
    if (!body.name || typeof body.name !== "string" || body.name.length < 1) {
      return NextResponse.json({ message: "Name is required" }, { status: 400 });
    }
    const { email, password } = signInSchema.parse(body);
    // Check if user already exists
    const existing = await getUserByEmail(email);
    if (existing) {
      return NextResponse.json({ message: "User already exists" }, { status: 400 });
    }
    // Hash password
    const hashedPassword = saltAndHashPassword(password);
    // Create user
    await createUserInDb({
      email,
      password: hashedPassword,
      name: body.name,
    });
    return NextResponse.json({ message: "User created successfully" }, { status: 201 });
  } catch (err: any) {
    return NextResponse.json({ message: err.message || "Internal server error" }, { status: 500 });
  }
}
