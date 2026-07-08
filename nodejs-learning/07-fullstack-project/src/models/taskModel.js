// ============================================================
// taskModel.js — Model: จัดการข้อมูล tasks (อ่าน/เขียน JSON file)
// ============================================================
// หน้าที่คล้ายกับ Eloquent Model ของ Laravel
// แต่เราใช้ JSON file แทน database
// ============================================================
// เปรียบเทียบกับ PHP + MySQL:
//   PHP:    $tasks = DB::table('tasks')->get();
//   Node:   await TaskModel.getAll();
//
//   PHP:    DB::table('tasks')->insert(['title' => '...']);
//   Node:   await TaskModel.create({ title: '...' });
// ============================================================

const fs = require("fs");
const path = require("path");

// Path ของไฟล์ "database" (JSON file)
const DB_FILE = path.join(__dirname, "..", "..", "data", "tasks.json");

// ---- ฟังก์ชันช่วย: อ่าน database ----
async function readDB() {
  try {
    const raw = await fs.promises.readFile(DB_FILE, "utf8");
    return JSON.parse(raw);
  } catch (err) {
    // ถ้าไฟล์ไม่มี → สร้างใหม่
    await writeDB({ tasks: [] });
    return { tasks: [] };
  }
}

// ---- ฟังก์ชันช่วย: เขียน database ----
async function writeDB(data) {
  // ให้แน่ใจว่าโฟลเดอร์ data/ มีอยู่
  await fs.promises.mkdir(path.dirname(DB_FILE), { recursive: true });
  await fs.promises.writeFile(DB_FILE, JSON.stringify(data, null, 2));
}

// ---- CRUD Operations ----

const TaskModel = {
  // ดูทั้งหมด (เหมือน SELECT * FROM tasks)
  //   PHP: DB::table('tasks')->get();
  async getAll() {
    const db = await readDB();
    return db.tasks;
  },

  // ดูตาม id (เหมือน SELECT * FROM tasks WHERE id = ?)
  //   PHP: DB::table('tasks')->find($id);
  async getById(id) {
    const db = await readDB();
    return db.tasks.find((t) => t.id === id) || null;
  },

  // สร้างใหม่ (เหมือน INSERT INTO tasks ...)
  //   PHP: DB::table('tasks')->insert($data);
  async create(taskData) {
    const db = await readDB();
    const newTask = {
      id: Date.now(),              // auto-increment แบบง่าย (ใช้ timestamp)
      title: taskData.title,
      description: taskData.description || "",
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    db.tasks.push(newTask);
    await writeDB(db);
    return newTask;
  },

  // แก้ไข (เหมือน UPDATE tasks SET ... WHERE id = ?)
  //   PHP: DB::table('tasks')->where('id', $id)->update($data);
  async update(id, updates) {
    const db = await readDB();
    const index = db.tasks.findIndex((t) => t.id === id);
    if (index === -1) return null;

    // รวมข้อมูลเก่ากับข้อมูลใหม่ + อัปเดต timestamp
    db.tasks[index] = {
      ...db.tasks[index],
      ...updates,
      id: db.tasks[index].id,     // ป้องกันเปลี่ยน id
      updatedAt: new Date().toISOString(),
    };
    await writeDB(db);
    return db.tasks[index];
  },

  // ลบ (เหมือน DELETE FROM tasks WHERE id = ?)
  //   PHP: DB::table('tasks')->where('id', $id)->delete();
  async delete(id) {
    const db = await readDB();
    const index = db.tasks.findIndex((t) => t.id === id);
    if (index === -1) return false;
    db.tasks.splice(index, 1);
    await writeDB(db);
    return true;
  },

  // สลับสถานะ completed (toggle true ↔ false)
  //   นี่คือ business logic ที่อยู่ใน model (เหมือน method ใน Eloquent)
  async toggleComplete(id) {
    const task = await this.getById(id);
    if (!task) return null;
    return this.update(id, { completed: !task.completed });
  },
};

module.exports = TaskModel;
