import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseServer } from "@/lib/supabase/server";
const S = z.object({ kind: z.enum(["contact", "demo", "audit"]), name: z.string().max(120).optional(), email: z.string().email(), company: z.string().max(160).optional(), website: z.string().max(200).optional(), message: z.string().max(3000).optional() });
export async function POST(req: Request) {
  const parsed = S.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please check the form fields." }, { status: 400 });
  const sb = await supabaseServer();
  const { error } = await sb.from("pdna_leads").insert(parsed.data);
  if (error) return NextResponse.json({ error: "Could not save your request right now. Please try again later." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
