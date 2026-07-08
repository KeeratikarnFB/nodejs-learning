# บทที่ 7: Mini Full Stack Project — Task Manager API 🚀

> เป้าหมาย: รวมทุกแนวคิดจากบท 1-6 มาสร้างโปรเจกต์จริงแบบ **Full Stack**

---

## 📋 โปรเจกต์นี้คืออะไร?

**Task Manager API** — REST API จัดการ "งานที่ต้องทำ" (To-Do) ครบทุกฟังก์ชัน CRUD:
- ✅ สร้างงาน (Create)
- ✅ ดูงานทั้งหมด (Read)
- ✅ แก้ไขงาน (Update)
- ✅ ลบงาน (Delete)
- ✅ ทำเครื่องหมายว่าทำเสร็จแล้ว

พร้อม **Frontend HTML** ที่เรียก API ผ่าน JavaScript — เห็นภาพ Full Stack เต็มรูปแบบ

---

## 🎓 ทักษะที่จะได้ฝึก (รวมจากทุกบท)

| บท   | ทักษะที่ใช้ในโปรเจกต์นี้           |
| ---- | --------------------------------- |
| 1    | พื้นฐาน JS, console, error handling |
| 2    | แยกไฟล์ module (routes, models)   |
| 3    | npm, package.json, dependencies   |
| 4    | Express routing, middleware       |
| 5    | async/await กับ database          |
| 6    | เก็บข้อมูลลง JSON file            |

---

## 📁 โครงสร้างโปรเจกต์ (MVC Pattern)

```
07-fullstack-project/
├── package.json
├── server.js              ← Entry point: ตั้งค่า Express + เริ่ม server
├── src/
│   ├── routes/
│   │   └── tasks.js       ← Routes ของ /api/tasks
│   ├── controllers/
│   │   └── taskController.js  ← Logic การทำงาน (CRUD)
│   ├── models/
│   │   └── taskModel.js   ← จัดการข้อมูล (อ่าน/เขียน JSON file)
│   └── middleware/
│       └── errorHandler.js   ← จัดการ error รวมศูนย์
├── public/
│   ├── index.html         ← Frontend UI
│   ├── style.css          ← สไตล์
│   └── app.js             ← JS ฝั่ง client (เรียก API)
└── data/
    └── tasks.json         ← "Database" (JSON file)
```

> 💡 โครงสร้างนี้เหมือน **MVC ของ Laravel** เลย:
> - routes = `routes/web.php`
> - controllers = `app/Http/Controllers/`
> - models = `app/Models/`
> - public = `public/`

---

## 🚀 วิธีรัน

```bash
cd 07-fullstack-project
npm install
npm run dev     # รันด้วย nodemon (แก้โค้ดแล้วรีสตาร์ทอัตโนมัติ)
# หรือ
npm start       # รันธรรมดา
```

จากนั้นเปิด browser ไปที่ **http://localhost:3000**

---

## 📡 API Endpoints

| Method   | Endpoint              | สิ่งที่ทำ                | Body (JSON)                          |
| -------- | --------------------- | ----------------------- | ------------------------------------ |
| `GET`    | `/api/tasks`          | ดูงานทั้งหมด            | -                                    |
| `GET`    | `/api/tasks/:id`      | ดูงานเฉพาะ              | -                                    |
| `POST`   | `/api/tasks`          | สร้างงานใหม่            | `{ "title": "...", "description": "..." }` |
| `PUT`    | `/api/tasks/:id`      | แก้ไขงาน                | `{ "title": "...", "completed": true }` |
| `DELETE` | `/api/tasks/:id`      | ลบงาน                   | -                                    |
| `PATCH`  | `/api/tasks/:id/toggle` | สลับสถานะเสร็จ/ยัง     | -                                    |

### ตัวอย่างการทดสอบด้วย curl

```bash
# สร้างงานใหม่
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"เรียน Node.js","description":"ทำบทที่ 7 ให้จบ"}'

# ดูงานทั้งหมด
curl http://localhost:3000/api/tasks

# ทำเครื่องหมายว่าเสร็จแล้ว
curl -X PATCH http://localhost:3000/api/tasks/1/toggle

# ลบงาน
curl -X DELETE http://localhost:3000/api/tasks/1
```

---

## 🧠 สิ่งที่จะเรียนรู้จากโปรเจกต์นี้

1. **การแยก concern (Separation of Concerns)** — routes, controllers, models แยกกัน
2. **Middleware pattern** — logging, error handling, 404
3. **async/await ในโลกจริง** — ทุก database operation เป็น async
4. **RESTful API design** — method + path ที่สื่อความหมาย
5. **Frontend-Backend integration** — HTML เรียก API ด้วย `fetch()`

---

## 🎯 Challenge (ฝึกต่อยอด)

1. **เพิ่ม validation** — ตรวจว่า `title` ต้องไม่ว่าง ถ้าว่างส่ง 400
2. **เพิ่มฟิลด์ `priority`** — (low/medium/high) แล้วกรองได้ด้วย `/api/tasks?priority=high`
3. **เพิ่มฟิลด์ `dueDate`** — กำหนดวันครบกำหนด แล้วเรียงลำดับ
4. **ค้นหา** — `GET /api/tasks/search?q=คำค้น`
5. **ใช้ database จริง** — เปลี่ยนจาก JSON file เป็น SQLite (`better-sqlite3`) หรือ MySQL (`mysql2`)
6. **เพิ่ม authentication** — ใช้ JWT ให้แต่ละ user มี tasks ของตัวเอง

> 💡 ทำ challenge เสร็จแล้ว = พร้อมสร้าง Full Stack app ของตัวเอง!
