import fs from "node:fs";
import path from "node:path";
import FlowerPicker from "./FlowerPicker";

const IMAGE_EXTENSIONS = [".avif", ".webp", ".jpg", ".jpeg", ".png"];

function deriveName(filename: string): string {
  const ext = path.extname(filename);
  const base = filename.slice(0, -ext.length);

  let cleaned = base.replace(/^photo-\d+-/, "");

  if (/^[0-9a-f-]+$/i.test(cleaned)) return "Flower";

  cleaned = cleaned.replace(/[-_]/g, " ").trim();
  if (!cleaned) return "Flower";

  return cleaned
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

function getFlowers(): { path: string; name: string }[] {
  const dir = path.join(process.cwd(), "public", "flowers");

  let files: string[];
  try {
    files = fs.readdirSync(dir);
  } catch {
    return [];
  }

  return files
    .filter((f) => IMAGE_EXTENSIONS.some((ext) => f.toLowerCase().endsWith(ext)))
    .map((f) => ({
      path: `/flowers/${f}`,
      name: deriveName(f),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export default function Home() {
  const flowers = getFlowers();

  return <FlowerPicker flowers={flowers} />;
}
