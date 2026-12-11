import { NextRequest, NextResponse } from "next/server";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const s3Client = new S3Client({
  region: process.env.AWS_REGION || "us-east-1",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
  },
});

const MAX_PDF_SIZE_BYTES = 1024 * 1024 * 1024; // 1 GB

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fileName, contentType, fileSize, folder = "pdfs" } = body;

    if (!fileName) {
      return NextResponse.json({ error: "fileName is required." }, { status: 400 });
    }

    if (fileSize && Number(fileSize) > MAX_PDF_SIZE_BYTES) {
      return NextResponse.json(
        { error: "File size exceeds 1 GB limit." },
        { status: 400 }
      );
    }

    const safeName = String(fileName).replace(/[^a-zA-Z0-9._-]/g, "_");
    const key = `${folder}/${Date.now()}-${safeName}`;
    const bucket = process.env.AWS_S3_BUCKET || "streaming-bucket-123";
    const region = process.env.AWS_REGION || "us-east-1";

    const command = new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      ContentType: contentType || "application/pdf",
    });

    const uploadUrl = await getSignedUrl(s3Client, command, { expiresIn: 900 });
    const fileUrl = `https://${bucket}.s3.${region}.amazonaws.com/${key}`;

    return NextResponse.json({ uploadUrl, fileUrl, key });
  } catch (error) {
    console.error("Presign error:", error);
    return NextResponse.json(
      { error: "Failed to generate S3 upload URL." },
      { status: 500 }
    );
  }
}
