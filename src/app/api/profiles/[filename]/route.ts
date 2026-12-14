import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ filename: string }> }
) {
  try {
    const { filename } = await params;

    // Validate filename
    if (!/^[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/i.test(filename)) {
      return NextResponse.json(
        { message: "Invalid filename" },
        { status: 400 }
      );
    }

    // Image directory
    const imagePath = path.join(
      process.cwd(),
      "storage",
      "profiles",
      filename
    );

    // Read image
    const imageBuffer = await fs.readFile(imagePath);

    const extension = path.extname(filename).toLowerCase();

    const contentType =
      extension === ".png"
        ? "image/png"
        : extension === ".webp"
        ? "image/webp"
        : "image/jpeg";

    return new NextResponse(imageBuffer, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "private, max-age=3600",
      },
    });

  } catch (error) {
    return NextResponse.json(
      { message: "Profile image not found" },
      { status: 404 }
    );
  }
}