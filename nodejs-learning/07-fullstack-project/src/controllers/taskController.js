// ============================================================
// taskController.js — Controller: Logic การทำงานของแต่ละ route
// ============================================================
// หน้าที่คล้ายกับ Controller ของ Laravel:
//   รับ request → เรียก Model → ส่ง response
// ============================================================
// เปรียบเทียบกับ PHP Laravel:
//   public function index() {
//       $tasks = Task::all();
//       return response()->json($tasks);
//   }
// ============================================================

const TaskModel = require("../models/taskModel");

const TaskController = {
  // GET /api/tasks — ดูงานทั้งหมด
  //   Laravel: public function index()
  async index(req, res) {
    try {
      const tasks = await TaskModel.getAll();
      res.json({ success: true, count: tasks.length, data: tasks });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  },

  // GET /api/tasks/:id — ดูงานเฉพาะ
  //   Laravel: public function show($id)
  async show(req, res) {
    try {
      const task = await TaskModel.getById(parseInt(req.params.id));
      if (!task) {
        return res.status(404).json({ success: false, error: "ไม่พบงานนี้" });
      }
      res.json({ success: true, data: task });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  },

  // POST /api/tasks — สร้างงานใหม่
  //   Laravel: public function store(Request $request)
  //     $request->validate(['title' => 'required']);
  async store(req, res) {
    try {
      const { title, description } = req.body;

      // Validation (เหมือน $request->validate() ใน Laravel)
      if (!title || title.trim() === "") {
        return res.status(400).json({ success: false, error: "title ต้องไม่ว่าง" });
      }

      const task = await TaskModel.create({ title: title.trim(), description: description?.trim() || "" });
      res.status(201).json({ success: true, data: task });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  },

  // PUT /api/tasks/:id — แก้ไขงาน
  //   Laravel: public function update(Request $request, $id)
  async update(req, res) {
    try {
      const { title, description, completed } = req.body;

      // ตรวจว่ามีอย่างน้อย 1 ฟิลด์ที่จะอัปเดต
      if (title === undefined && description === undefined && completed === undefined) {
        return res.status(400).json({ success: false, error: "ต้องส่งฟิลด์ที่จะแก้ไข" });
      }

      const updates = {};
      if (title !== undefined) updates.title = title.trim();
      if (description !== undefined) updates.description = description.trim();
      if (completed !== undefined) updates.completed = Boolean(completed);

      const task = await TaskModel.update(parseInt(req.params.id), updates);
      if (!task) {
        return res.status(404).json({ success: false, error: "ไม่พบงานนี้" });
      }
      res.json({ success: true, data: task });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  },

  // DELETE /api/tasks/:id — ลบงาน
  //   Laravel: public function destroy($id)
  async destroy(req, res) {
    try {
      const deleted = await TaskModel.delete(parseInt(req.params.id));
      if (!deleted) {
        return res.status(404).json({ success: false, error: "ไม่พบงานนี้" });
      }
      res.json({ success: true, message: "ลบสำเร็จ" });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  },

  // PATCH /api/tasks/:id/toggle — สลับสถานะเสร็จ/ยังไม่เสร็จ
  async toggleComplete(req, res) {
    try {
      const task = await TaskModel.toggleComplete(parseInt(req.params.id));
      if (!task) {
        return res.status(404).json({ success: false, error: "ไม่พบงานนี้" });
      }
      res.json({ success: true, data: task });
    } catch (err) {
      res.status(500).json({ success: false, error: err.message });
    }
  },
};

module.exports = TaskController;
