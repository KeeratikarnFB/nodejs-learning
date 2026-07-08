# 🚀 Node.js Learning Path (สำหรับนักพัฒนา PHP)

ยินดีต้อนรับสู่หลักสูตร Node.js ที่ออกแบบมาเฉพาะสำหรับ **คนที่มีพื้นฐาน PHP + JS** แบบคุณ

## 🎯 เหตุผลที่ต้องเรียนรู้แบบ "เปรียบเทียบกับ PHP"

การเรียนรู้ที่เร็วที่สุดคือการ **เชื่อมโยงความรู้ใหม่กับสิ่งที่รู้แล้ว** คุณรู้ PHP แล้ว ดังนั้นผมจะอธิบายทุกแนวคิดของ Node.js โดยเปรียบเทียบกับสิ่งที่คุณคุ้นเคย

| ความรู้ PHP ที่มี           | สิ่งที่จะเรียนใน Node.js                |
| -------------------------- | ---------------------------------------- |
| `echo`, `print`            | `console.log()`                          |
| `include`, `require`       | `require()`, `import`                    |
| Composer (`composer.json`) | npm (`package.json`)                     |
| Apache/Nginx + PHP         | Node.js เป็น server เอง                   |
| `$_GET`, `$_POST`          | `req.query`, `req.body`                  |
| PDO / MySQLi               | `mysql2`, `pg`, ORM (Prisma/Sequelize)   |
| Laravel Blade              | EJS, Pug, หรือ React ฝั่ง frontend        |
| Laravel Routes             | Express Router                          |

---

## 📚 Roadmap การเรียน

เรียนตามลำดับเลย แต่ละโฟลเดอร์มีไฟล์ `README.md` อธิบาย + ไฟล์ `.js` ตัวอย่างที่ **รันได้จริง**

| บท   | หัวข้อ                                       | ไฟล์ที่ต้องอ่าน              |
| ---- | -------------------------------------------- | ---------------------------- |
| 1️⃣   | **Basics** - โครงสร้าง Node.js vs PHP         | `01-basics/README.md`        |
| 2️⃣   | **Modules** - การแยกไฟล์โค้ด                  | `02-modules/README.md`       |
| 3️⃣   | **NPM** - จัดการแพ็กเกจ (เหมือน Composer)   | `03-npm/README.md`           |
| 4️⃣   | **Express** - สร้าง web server + routing     | `04-express/README.md`       |
| 5️⃣   | **Async** - การทำงานแบบ async (สำคัญมาก!)    | `05-async/README.md`         |
| 6️⃣   | **File System** - อ่าน/เขียนไฟล์             | `06-fs/README.md`            |
| 7️⃣   | **Full Stack Project** - CRUD API จริง       | `07-fullstack-project/`      |

---

## ⚡ วิธีเรียนแต่ละบท

```bash
# 1. อ่าน README.md ของแต่ละบทก่อน
cat 01-basics/README.md      # หรือเปิดใน VS Code เพื่ออ่านง่ายๆ

# 2. รันโค้ดตัวอย่าง
node 01-basics/01-hello.js

# 3. แก้โค้ด ทดลองเปลี่ยนค่า สังเกตผลลัพธ์
```

> 💡 **เคล็ดลับ:** อ่าน comment ในโค้ดตัวอย่างด้วย ผมเขียนอธิบาย "ทำไมถึงเขียนแบบนี้" ไว้ในนั้น

---

## 🧠 แนวคิดที่ต้องเปลี่ยน Mindset จาก PHP → Node.js

### 1. PHP ทำงานแบบ "Request-Response แล้วตาย"
```php
// PHP: แต่ละ request เริ่มใหม่ ทำงานเสร็จ process ตาย
<?php echo "Hello"; ?>  // จบการทำงาน คืน memory ทั้งหมด
```

### 2. Node.js ทำงานแบบ "Event Loop" (อยู่ต่อเนื่อง)
```js
// Node.js: server เริ่มครั้งเดียว แล้วรอ request ตลอดไป
// memory, database connections อยู่ใน RAM ตลอด → เร็วกว่ามาก!
http.createServer((req, res) => {
  res.end("Hello");
}).listen(3000);  // server ยังไม่ตาย รอ request ต่อไป
```

> 🎯 **Key insight:** นี่คือเหตุผลที่ Node.js เร็วกว่า PHP สำหรับ I/O-heavy apps (chat, real-time, API)

---

## 🛠️ ตรวจสอบ environment ก่อนเริ่ม

```bash
node --version   # ต้อง >= 18 (คุณมี v20 ✅)
npm --version    # ต้อง >= 8 (คุณมี v10 ✅)
```

พร้อมแล้วเริ่มจากบทที่ 1 ได้เลย! 👉 `01-basics/README.md`
