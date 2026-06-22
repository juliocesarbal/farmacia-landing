import { promises as fs } from "fs";
import path from "path";

export const runtime = "nodejs";

const ARCHIVO = path.join(process.cwd(), "data", "visitas.json");

async function leer(): Promise<number> {
  try {
    const txt = await fs.readFile(ARCHIVO, "utf-8");
    const n = JSON.parse(txt)?.total;
    return typeof n === "number" ? n : 0;
  } catch {
    return 0;
  }
}

async function escribir(total: number): Promise<void> {
  await fs.mkdir(path.dirname(ARCHIVO), { recursive: true });
  await fs.writeFile(ARCHIVO, JSON.stringify({ total }), "utf-8");
}

// GET: devuelve el total actual (no incrementa)
export async function GET() {
  const total = await leer();
  return Response.json({ total });
}

// POST: incrementa en 1 y devuelve el nuevo total
export async function POST() {
  try {
    const total = (await leer()) + 1;
    await escribir(total);
    return Response.json({ total });
  } catch {
    return Response.json({ total: await leer() }, { status: 200 });
  }
}
