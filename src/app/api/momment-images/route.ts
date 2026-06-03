import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  const dir = path.join(process.cwd(), "public", "asset", "momment");
  try {
    const files = fs.readdirSync(dir);
    const images = files
      .filter((f) => /\.(png|jpg|jpeg|webp|avif)$/i.test(f))
      .sort()
      .map((f) => `/asset/momment/${encodeURIComponent(f)}`);
    return NextResponse.json({ images });
  } catch {
    return NextResponse.json({ images: [] });
  }
}
