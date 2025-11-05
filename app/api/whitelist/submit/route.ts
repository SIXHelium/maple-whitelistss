import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const MODE = process.env.MODE ?? "review";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { player_name, steam_hex, age, play_time, reason, experience, discord_id, agree } = body;

    if (!agree) return NextResponse.json({ error: "กรุณายอมรับกติกา" }, { status: 400 });
    if (!player_name) return NextResponse.json({ error: "player_name required" }, { status: 400 });
    if (!discord_id) return NextResponse.json({ error: "discord_id required" }, { status: 400 });

    const dup = await prisma.whitelist_applications.findUnique({ where: { discord_id } });
    if (dup) return NextResponse.json({ error: "คุณส่งแบบฟอร์มแล้ว (duplicate)" }, { status: 409 });

    const approved = MODE === "auto";
    await prisma.whitelist_applications.create({
      data: {
        discord_id,
        player_name,
        steam_hex,
        age: age ? Number(age) : null,
        play_time,
        reason,
        experience,
        approved,
      },
    });

    if (approved) {
      await addRole(discord_id);
      return NextResponse.json({ message: "ผ่านแล้ว! ระบบได้เพิ่ม Role ให้คุณใน Discord" });
    }
    return NextResponse.json({ message: "ส่งคำขอแล้ว! รอแอดมินตรวจสอบ" });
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
