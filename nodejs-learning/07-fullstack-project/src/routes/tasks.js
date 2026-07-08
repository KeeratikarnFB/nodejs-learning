// ============================================================
// tasks.js — Routes: กำหนด path + HTTP method → ไปที่ Controller ไหน
// ============================================================
// หน้าที่คล้ายกับ routes/api.php ของ Laravel:
//   Route::get('/tasks', [TaskController::class, 'index']);
//   Route::post('/tasks', [TaskController::class, 'store']);
// ============================================================

const express = require("express");
const router = express.Router();        // สร้าง router (แยกจาก app หลัก)
const TaskController = require("../controllers/taskController");

// ---- CRUD Routes ----

// GET /api/tasks — ดูงานทั้งหมด
//   Laravel: Route::get('/tasks', [TaskController::class, 'index']);
router.get("/", TaskController.index);

// GET /api/tasks/:id — ดูงานเฉพาะ
//   Laravel: Route::get('/tasks/{id}', [TaskController::class, 'show']);
router.get("/:id", TaskController.show);

// POST /api/tasks — สร้างงานใหม่
//   Laravel: Route::post('/tasks', [TaskController::class, 'store']);
router.post("/", TaskController.store);

// PUT /api/tasks/:id — แก้ไขงาน
//   Laravel: Route::put('/tasks/{id}', [TaskController::class, 'update']);
router.put("/:id", TaskController.update);

// DELETE /api/tasks/:id — ลบงาน
//   Laravel: Route::delete('/tasks/{id}', [TaskController::class, 'destroy']);
router.delete("/:id", TaskController.destroy);

// PATCH /api/tasks/:id/toggle — สลับสถานะ
//   Laravel: Route::patch('/tasks/{id}/toggle', [TaskController::class, 'toggleComplete']);
router.patch("/:id/toggle", TaskController.toggleComplete);

// ---- ส่ง router ออกไปใช้ใน server.js ----
// (เหมือน Laravel: require เส้นทาง routes ใน RouteServiceProvider)
module.exports = router;
