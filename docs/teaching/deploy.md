# Deploy & Handover — VPS + Docker

> ส่งมอบให้ อ.จริง: รันด้วย Docker คำสั่งเดียว เว็บ + API อยู่ port เดียวกัน (single image)

---

## ภาพรวม

- **1 image** = backend (Express) เสิร์ฟทั้ง API (`/api/*`) และหน้าเว็บ (Vite build) บน **port 4000**
- ข้อมูลอยู่บน host ผ่าน volume → **อยู่รอด restart** (`./data` = SQLite, `./uploads` = ไฟล์ที่อัปโหลด)
- ไฟล์ที่เกี่ยว: [Dockerfile](../../Dockerfile) (root), [docker-compose.prod.yml](../../docker-compose.prod.yml), [backend/.env.production.example](../../backend/.env.production.example)

---

## ขั้นตอน deploy (บน VPS ที่มี Docker)

```bash
# 1) ดึงโค้ด
git clone <repo-url> && cd pnu-project-tracker

# 2) ตั้งค่า env production
cp backend/.env.production.example backend/.env.production
#    แก้ JWT_SECRET ให้เป็นค่าสุ่มจริง:
openssl rand -base64 32        # คัดลอกผลลัพธ์ไปใส่ JWT_SECRET ใน backend/.env.production

# 3) build + run (เบื้องหลัง)
docker compose -f docker-compose.prod.yml up -d --build

# 4) ใส่ข้อมูลตัวอย่างครั้งแรก (ครั้งเดียว)
docker compose -f docker-compose.prod.yml exec app npm run db:seed
```

เปิด `http://<server-ip>:4000` → login (seed: `admin@pnu.ac.th` / `password123`)

> ขึ้น domain + HTTPS: ตั้ง reverse proxy (Caddy/Nginx) ชี้มาที่ port 4000 แล้วตั้ง `CORS_ORIGIN` เป็นโดเมนจริง

---

## คำสั่งดูแลระบบ

```bash
docker compose -f docker-compose.prod.yml logs -f app     # ดู log
docker compose -f docker-compose.prod.yml restart app     # restart
docker compose -f docker-compose.prod.yml down            # หยุด
docker compose -f docker-compose.prod.yml up -d --build   # อัปเดตหลัง git pull
```

**Backup:** สำรองโฟลเดอร์ `./data/dev.db` (ฐานข้อมูล) และ `./uploads/` (ไฟล์) เป็นระยะ — แค่ก๊อปไฟล์

---

## หมายเหตุความปลอดภัย

- `JWT_SECRET` **ต้องเปลี่ยน** — ถ้าตั้ง `NODE_ENV=production` แล้วยังเป็นค่า default ระบบจะ **ไม่ยอม start** (กันลืม)
- `backend/.env.production` ถูก git-ignore — อย่า commit secret จริง
- รหัสผ่าน seed (`password123`) สำหรับ demo เท่านั้น — ของจริงให้ admin สร้าง user + ตั้งรหัสใหม่

---

## Dev / workshop (ไม่ใช่ deploy)

- **Codespaces:** เปิด repo ใน Codespace → provision อัตโนมัติ ([.devcontainer/devcontainer.json](../../.devcontainer/devcontainer.json)) → `npm run dev` ทั้ง backend + frontend
- **Local:** ดู [README หลัก](../../README.md)
- **Docker dev (2 services):** `docker compose up` (ใช้ [docker-compose.yml](../../docker-compose.yml) เดิม)
