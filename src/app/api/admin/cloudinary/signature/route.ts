
import { NextRequest, NextResponse } from "next/server";

import { requireAdmin } from "@/lib/admin/authorization";
import { cloudinary } from "@/lib/cloudinary";

const UPLOAD_FOLDER = "quantum-developer/projects";

const ALLOWED_FORMATS = ["jpg", "jpeg", "png", "webp", "avif"];

export async function POST(request: NextRequest) {
  try {
    await requireAdmin();

    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      !("folder" in body) ||
      body.folder !== UPLOAD_FOLDER
    ) {
      return NextResponse.json(
        { message: "Invalid upload request." },
        { status: 400 },
      );
    }

    const timestamp = Math.floor(Date.now() / 1000);

    const uploadParams = {
      timestamp,
      folder: UPLOAD_FOLDER,
      allowed_formats: ALLOWED_FORMATS,
    };

    const signature = cloudinary.utils.api_sign_request(
      uploadParams,
      process.env.CLOUDINARY_API_SECRET!,
    );

    return NextResponse.json({
      signature,
      timestamp,
      cloudName: process.env.CLOUDINARY_CLOUD_NAME,
      apiKey: process.env.CLOUDINARY_API_KEY,
      folder: UPLOAD_FOLDER,
      allowedFormats: ALLOWED_FORMATS,
    });
  } catch {
    return NextResponse.json(
      { message: "Unauthorized or unable to generate upload signature." },
      { status: 401 },
    );
  }
}
