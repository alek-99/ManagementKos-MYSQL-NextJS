import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

import pool from "@/lib/db";
import { createSession } from "@/lib/auth";

export async function POST(request) {
  try {
    const body = await request.json();
    const { email, password } = body;
    if (!email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Email dan password wajib diisi.",
        },
        { status: 400 }
      );
    }

    const [users] = await pool.execute(
      `SELECT id, nama, email, password, role, status
       FROM users
       WHERE email = ?
       LIMIT 1`,
      [email.trim()]
    );

    if (users.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Email atau password salah.",
        },
        { status: 401 }
      );
    }

    const user = users[0];

    if (user.status !== "aktif") {
      return NextResponse.json(
        {
          success: false,
          message: "Akun Anda sedang dinonaktifkan.",
        },
        { status: 403 }
      );
    }

    const passwordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordValid) {
      return NextResponse.json(
        {
          success: false,
          message: "Email atau password salah.",
        },
        { status: 401 }
      );
    }

    await createSession({
      id: user.id,
      nama: user.nama,
      email: user.email,
      role: user.role,
    });

    return NextResponse.json({
      success: true,
      message: "Login berhasil.",
      redirect:
        user.role === "admin"
          ? "/admin/dashboard"
          : "/user/dashboard",
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan pada server.",
      },
      { status: 500 }
    );
  }
}