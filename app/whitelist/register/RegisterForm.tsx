"use client";
import { useState } from "react";

export default function RegisterForm() {
  const [loading, setLoading] = useState(false);
  const [ok, setOk] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true); setOk(null); setErr(null);
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    const res = await fetch("/api/whitelist/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    setLoading(false);
    if (res.ok) setOk(data.message ?? "Submitted");
    else setErr(data.error ?? "Error");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4">
        <label className="block">
          <span className="text-sm text-neutral-300">Discord ID (Snowflake)</span>
          <input name="discord_id" required placeholder="เช่น 1423931087549108316"
                 className="mt-1 w-full rounded-lg bg-neutral-800 px-3 py-2 outline-none focus:ring" />
        </label>
        <label className="block">
          <span className="text-sm text-neutral-300">ชื่อในเกม (Player Name)</span>
          <input name="player_name" required
                 className="mt-1 w-full rounded-lg bg-neutral-800 px-3 py-2 outline-none focus:ring" />
        </label>
        <label className="block">
          <span className="text-sm text-neutral-300">Steam Hex</span>
          <input name="steam_hex" placeholder="steam:1100001xxxxx"
                 className="mt-1 w-full rounded-lg bg-neutral-800 px-3 py-2" />
        </label>
        <div className="grid grid-cols-2 gap-4">
          <label className="block">
            <span className="text-sm text-neutral-300">อายุ (Age)</span>
            <input type="number" min={10} name="age"
                   className="mt-1 w-full rounded-lg bg-neutral-800 px-3 py-2" />
          </label>
          <label className="block">
            <span className="text-sm text-neutral-300">เวลาเล่น/วัน (Playtime)</span>
            <input name="play_time" placeholder="เช่น 2-4 ชม."
                   className="mt-1 w-full rounded-lg bg-neutral-800 px-3 py-2" />
          </label>
        </div>
        <label className="block">
          <span className="text-sm text-neutral-300">เหตุผลที่อยากเข้าเมือง (Reason)</span>
          <textarea name="reason" rows={3}
                    className="mt-1 w-full rounded-lg bg-neutral-800 px-3 py-2" />
        </label>
        <label className="block">
          <span className="text-sm text-neutral-300">ประสบการณ์ RP (Experience)</span>
          <textarea name="experience" rows={3}
                    className="mt-1 w-full rounded-lg bg-neutral-800 px-3 py-2" />
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="agree" required className="accent-green-500" />
          ยอมรับกติกาและระเบียบของเมือง
        </label>
      </div>

      <button disabled={loading}
              className="w-full rounded-lg bg-green-600 py-2 font-semibold hover:bg-green-700 disabled:opacity-60">
        {loading ? "กำลังส่ง..." : "ส่งคำขอ Whitelist"}
      </button>

      {ok && <p className="text-green-400 text-sm">{ok}</p>}
      {err && <p className="text-red-400 text-sm">{err}</p>}
    </form>
  );
}
