import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { discord_id, approver_id } = await req.json();
    if (!discord_id || !approver_id) {
      return NextResponse.json({ error: "discord_id and approver_id required" }, { status: 400 });
    }
    const allow = (process.env.ADMIN_DISCORD_IDS ?? "")
      .split(",").map(s => s.trim()).filter(Boolean);
    if (!allow.includes(String(approver_id))) {
      return NextResponse.json({ error: "forbidden" }, { status: 403 });
    }
    const rec = await prisma.whitelist_applications.update({
      where: { discord_id },
      data: { approved: true },
    });
    await addRole(discord_id);
    return NextResponse.json({ message: `Approved for ${rec.player_name ?? discord_id}` });
  } catch (e: any) {
    return NextResponse.json({ error: e?.message ?? "server error" }, { status: 500 });
  }
}

async function addRole(discordId: string) {
  const guild = process.env.DISCORD_GUILD_ID!;
  const role  = process.env.WHITELIST_ROLE_ID!;
  const token = process.env.DISCORD_BOT_TOKEN!;
  if (!guild || !role || !token) throw new Error("Missing Discord envs");
  const url = `https://discord.com/api/v10/guilds/${guild}/members/${discordId}/roles/${role}`;
  const res = await fetch(url, { method: "PUT", headers: { Authorization: `Bot ${token}` } });
  if (!res.ok) throw new Error(`Failed to add role: ${res.status}`);
}
