
import { NextRequest, NextResponse } from "next/server";

import { requireAdmin } from "@/lib/admin/authorization";
import { cloudinary } from "@/lib/cloudinary";

//export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    await requireAdmin();

    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      !("folder" in body) ||
      typeof body.folder !== "string"
    ) {
      return NextResponse.json(
        { message: "Invalid upload request." },
        { status: 400 },
      );
    }

    if (body.folder !== "quantum-developer/projects") {
      return NextResponse.json(
        { message: "Invalid upload folder." },
        { status: 400 },
      );
    }

    const timestamp = Math.floor(Date.now() / 1000);

    const signature = cloudinary.utils.api_sign_request(
      {
        timestamp,
        folder: body.folder,
      },
      process.env.CLOUDINARY_API_SECRET!,
    );

    return NextResponse.json({
      signature,
      timestamp,
      cloudName: process.env.CLOUDINARY_CLOUD_NAME,
      apiKey: process.env.CLOUDINARY_API_KEY,
      folder: body.folder,
    });
  } catch {
    return NextResponse.json(
      { message: "Unauthorized or unable to generate upload signature." },
      { status: 401 },
    );
  }
}
