import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

export async function GET() {
  const dir = path.join(process.cwd(), "public/huddle");

  const files = fs.readdirSync(dir);

  const images = files.map((file) => `/huddle/${file}`);

  return NextResponse.json(images);
}