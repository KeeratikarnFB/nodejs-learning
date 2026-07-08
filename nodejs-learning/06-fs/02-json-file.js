// ============================================================
// 02-json-file.js — ใช้ไฟล์ JSON เป็น "database" ง่ายๆ
// ============================================================
// วิธีรัน: node 06-fs/02-json-file.js
//
// การใช้ JSON file เป็น database เหมาะกับ:
//   - โปรเจกต์เล็ก / ทดลอง
//   - เก็บ config / settings
//   - Prototype
//
// สำหรับโปรเจกต์จริง ใช้ database จริง (MySQL, MongoDB) แทน
// ============================================================

const fs = require("fs");
const path = require("path");

const DB_FILE = path.join(__dirname, "test-files", "db.json");

// ---- ฟังก์ชันช่วยเหลือ: อ่าน JSON ----
async function readDB() {
  try {
    const raw = await fs.promises.readFile(DB_FILE, "utf8");
    // JSON.parse = เหมือน json_decode ใน PHP
    return JSON.parse(raw);
  } catch (err) {
    // ถ้าไฟล์ไม่มี → คืนค่า default
    return { users: [] };
  }
}

// ---- ฟังก์ชันช่วยเหลือ: เขียน JSON ----
async function writeDB(data) {
  // JSON.stringify(obj, null, 2) = เหมือน json_encode($data, JSON_PRETTY_PRINT)
  // null = replacer function (ไม่ใช้), 2 = ย่อหน้า 2 ช่อง
  await fs.promises.writeFile(DB_FILE, JSON.stringify(data, null, 2));
}

// ---- ฟังก์ชัน CRUD บน JSON file ----
const db = {
  // CREATE
  async addUser(user) {
    const data = await readDB();
    const newUser = { id: Date.now(), ...user };  // Date.now() = id ไม่ซ้ำ
    data.users.push(newUser);
    await writeDB(data);
    return newUser;
  },

  // READ (all)
  async getUsers() {
    const data = await readDB();
    return data.users;
  },

  // READ (one)
  async getUserById(id) {
    const data = await readDB();
    return data.users.find((u) => u.id === id);
  },

  // UPDATE
  async updateUser(id, updates) {
    const data = await readDB();
    const index = data.users.findIndex((u) => u.id === id);
    if (index === -1) return null;
    // spread operator: รวมของเก่ากับของใหม่
    data.users[index] = { ...data.users[index], ...updates };
    await writeDB(data);
    return data.users[index];
  },

  // DELETE
  async deleteUser(id) {
    const data = await readDB();
    const before = data.users.length;
    data.users = data.users.filter((u) => u.id !== id);
    await writeDB(data);
    return data.users.length < before;  // true = ลบสำเร็จ
  },
};

// ---- ทดสอบ CRUD ----
async function main() {
  // ให้แน่ใจว่าโฟลเดอร์มีอยู่ก่อน (ไม่งั้น writeFile จะ error)
  await fs.promises.mkdir(path.dirname(DB_FILE), { recursive: true });

  // ล้างข้อมูลเก่าก่อน
  await fs.promises.writeFile(DB_FILE, '{"users":[]}');
  console.log("🧹 ล้าง db.json เริ่มต้นใหม่\n");

  // CREATE
  console.log("--- CREATE ---");
  const u1 = await db.addUser({ name: "สมชาย", email: "somchai@test.com" });
  const u2 = await db.addUser({ name: "สมหญิง", email: "somying@test.com" });
  const u3 = await db.addUser({ name: "อนุชา", email: "anucha@test.com" });
  console.log("เพิ่ม:", u1.name, u2.name, u3.name);

  // READ
  console.log("\n--- READ ---");
  const all = await db.getUsers();
  console.log("ทั้งหมด:", all.length, "คน");
  const found = await db.getUserById(u1.id);
  console.log("ค้นหา id แรก:", found);

  // UPDATE
  console.log("\n--- UPDATE ---");
  const updated = await db.updateUser(u1.id, { name: "สมชาย ใหม่", age: 30 });
  console.log("แก้ไข:", updated);

  // DELETE
  console.log("\n--- DELETE ---");
  const deleted = await db.deleteUser(u2.id);
  console.log("ลบสำเร็จ?", deleted);
  console.log("เหลือ:", (await db.getUsers()).length, "คน");

  // ดูไฟล์ JSON สุดท้าย
  console.log("\n📄 เนื้อหา db.json สุดท้าย:");
  console.log(await fs.promises.readFile(DB_FILE, "utf8"));

  console.log("📌 สรุป: JSON file เป็น database ที่เรียบง่ายสำหรับโปรเจกต์เล็ก");
  console.log("   - ทุก operation คือ read → modify → write ใหม่ทั้งไฟล์");
  console.log("   - ไม่เหมาะกับข้อมูลมากๆ (ช้าเพราะเขียนทั้งไฟล์)");
  console.log("   - ใช้จริง: MySQL/PostgreSQL (SQL) หรือ MongoDB (NoSQL)");
}

main().catch(console.error);
