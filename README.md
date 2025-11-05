# Whitelist App (Next.js + Tailwind + Prisma)
หน้าลงทะเบียน Whitelist เหมือน 999s-monitor/whitelist/register — รองรับ 2 โหมด:
- `MODE=auto` : สมัครแล้วได้ Role ทันที
- `MODE=review` : บันทึกคำขอ รอแอดมินกดอนุมัติผ่าน API

## ติดตั้ง (Local)
```bash
pnpm i         # หรือ npm i / yarn
cp .env.example .env   # แก้ค่าให้ครบ โดยเฉพาะ DATABASE_URL
npx prisma db push
pnpm dev
```

## Deploy บน Vercel
1) Import โปรเจกต์จาก GitHub
2) ตั้ง Environment Variables ให้ครบ (ดู .env.example)
3) Deploy
4) เปิดใช้งาน: https://<your-domain>/whitelist/register

## API
- POST `/api/whitelist/submit` — ส่งฟอร์มสมัคร
- POST `/api/whitelist/approve` — อนุมัติ (ต้องส่ง `{ discord_id, approver_id }` และ approver_id ต้องอยู่ใน `ADMIN_DISCORD_IDS`)

> หมายเหตุ: ถ้าจะให้เพิ่ม Role ได้จริง ต้องเชิญบอทเข้ากิลด์ + เปิด Server Members Intent และให้ลำดับ Role ของบอทอยู่สูงกว่า Role เป้าหมาย
