
export type CloudinaryUploadResult = {
  publicId: string;
  secureUrl: string;
  width: number;
  height: number;
  format: string;
  bytes: number;
};

type SignatureResponse = {
  signature: string;
  timestamp: number;
  cloudName: string;
  apiKey: string;
  folder: string;
  allowedFormats: string[];
};

type CloudinaryResponse = {
  public_id: string;
  secure_url: string;
  width: number;
  height: number;
  format: string;
  bytes: number;
  error?: {
    message?: string;
  };
};

const UPLOAD_FOLDER = "quantum-developer/projects";
const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
];

export async function uploadProjectImage(
  file: File,
): Promise<CloudinaryUploadResult> {
  if (!ALLOWED_TYPES.includes(file.type)) {
    throw new Error("Only JPEG, PNG, WebP and AVIF images are allowed.");
  }

  if (file.size > MAX_FILE_SIZE) {
    throw new Error("Image size must not exceed 5 MB.");
  }

  const signatureResponse = await fetch(
    "/api/admin/cloudinary/signature",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        folder: UPLOAD_FOLDER,
      }),
    },
  );

  const signatureData =
    (await signatureResponse.json()) as SignatureResponse;

  if (!signatureResponse.ok) {
    throw new Error("Unable to authorize image upload.");
  }

  const formData = new FormData();

  formData.append("file", file);
  formData.append("api_key", signatureData.apiKey);
  formData.append("timestamp", String(signatureData.timestamp));
  formData.append("folder", signatureData.folder);
  formData.append(
  "allowed_formats",
  signatureData.allowedFormats.join(","),
);
  formData.append("signature", signatureData.signature);

  const uploadResponse = await fetch(
    `https://api.cloudinary.com/v1_1/${signatureData.cloudName}/image/upload`,
    {
      method: "POST",
      body: formData,
    },
  );

  const uploadData =
    (await uploadResponse.json()) as CloudinaryResponse;

  if (!uploadResponse.ok) {
    throw new Error(
      uploadData.error?.message ?? "Image upload failed.",
    );
  }

  return {
    publicId: uploadData.public_id,
    secureUrl: uploadData.secure_url,
    width: uploadData.width,
    height: uploadData.height,
    format: uploadData.format,
    bytes: uploadData.bytes,
  };
}
