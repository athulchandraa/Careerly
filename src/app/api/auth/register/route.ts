import pool from "@/lib/db";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    // 1. Get form data
    const formData = await req.formData();

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const dateOfBirth = formData.get("dateOfBirth") as string;
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirmPassword") as string;
    const profileImage = formData.get("profileImage");

    // 2. Validate required fields
    if (!name || !email || !phone || !dateOfBirth || !password) {
      return NextResponse.json(
        { message: "All required fields must be filled" },
        { status: 400 }
      );
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        { message: "Passwords do not match" },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { message: "Password must contain at least 8 characters" },
        { status: 400 }
      );
    }

    // 3. Check existing email
    const [existingUser]: any = await pool.execute(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );

    if (existingUser.length > 0) {
      return NextResponse.json(
        { message: "Email already registered" },
        { status: 409 }
      );
    }

    // 4. Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // 5. Handle profile image
    let imagePath: string | null = null;

    if (profileImage instanceof File && profileImage.size > 0) {
      const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

      if (!allowedTypes.includes(profileImage.type)) {
        return NextResponse.json(
          { message: "Only JPG, PNG and WEBP images are allowed" },
          { status: 400 }
        );
      }

      if (profileImage.size > 2 * 1024 * 1024) {
        return NextResponse.json(
          { message: "Image size must be less than 2MB" },
          { status: 400 }
        );
      }

      const uploadDirectory = path.join(
        process.cwd(),
        "storage",
        "profiles"
      );

      await fs.mkdir(uploadDirectory, { recursive: true });

      const extension =
        profileImage.type === "image/jpeg"
          ? ".jpg"
          : profileImage.type === "image/png"
          ? ".png"
          : ".webp";

      const fileName = `${randomUUID()}${extension}`;

      const fileBuffer = Buffer.from(await profileImage.arrayBuffer());

      await fs.writeFile(
        path.join(uploadDirectory, fileName),
        fileBuffer
      );

      imagePath = fileName;
    }

    // 6. Insert user into database
    const [result]: any = await pool.execute(
      `INSERT INTO users
      (name, email, phone, date_of_birth, password, profile_image)
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        name,
        email,
        phone,
        dateOfBirth,
        hashedPassword,
        imagePath,
      ]
    );

    // 7. Success response
    return NextResponse.json(
      {
        message: "Account created successfully",
        data: result,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Registration error:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}