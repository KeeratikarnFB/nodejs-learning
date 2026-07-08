// ============================================================
// server.js — Entry Point: ตั้งค่า Express และเริ่ม server
// ============================================================
// วิธีรัน:
//   cd 07-fullstack-project
//   npm install
//   npm run dev
//
// เปรียบเทียบกับ PHP:
//   ไฟล์นี้ทำหน้าที่เหมือน public/index.php + .htaccess + Apache config
//   รวมทุกอย่างที่ต้องตั้งค่าก่อนเริ่มรับ request
// ============================================================

const express = require("express");
const path = require("path");

const taskRoutes = require("./src/routes/tasks");
const errorHandler = require("./src/middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 3000;

// ---- 1. Middleware (ต้องอยู่บนสุด) ----

// แปลง body JSON → req.body (เหมือน json_decode(php://input))
app.use(express.json());

// แปลง form data → req.body (เหมือน $_POST)
app.use(express.urlencoded({ extended: true }));

// เสิร์ฟไฟล์ static (HTML, CSS, JS ฝั่ง frontend)
// เปรียบเทียบกับ PHP: เข้าถึงไฟล์ใน public/ โดยตรงผ่าน Apache
app.use(express.static(path.join(__dirname, "public")));

// ---- 2. Logging Middleware (เหมือน Laravel HTTP middleware) ----
app.use((req, res, next) => {
  const timestamp = new Date().toLocaleTimeString("th-TH");
  console.log(`  [${timestamp}] ${req.method} ${req.url}`);
  next();
});

// ---- 3. Routes ----

// หน้าแรก (ส่ง HTML จาก public/index.html)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// API routes (ส่งมาจาก src/routes/tasks.js)
//   เหมือน Laravel: Route::prefix('api/tasks')->group(...)
//   ทุก route ใน taskRoutes จะมี prefix /api/tasks อัตโนมัติ
app.use("/api/tasks", taskRoutes);

// ---- 4. 404 Handler (ไม่พบ route) ----
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: `ไม่พบ ${req.method} ${req.url}`,
  });
});

// ---- 5. Error Handler (จัดการ error ที่ไม่ได้ดัก) ----
// ⚠️ ต้องอยู่ท้ายสุด และมี 4 parameters
app.use(errorHandler);

// ---- 6. เริ่ม Server ----
app.listen(PORT, () => {
  console.log("\n🚀 ═══════════════════════════════════════");
  console.log("🚀  Task Manager API Server");
  console.log(`🚀  รันที่: http://localhost:${PORT}`);
  console.log("🚀 ═══════════════════════════════════════");
  console.log("");
  console.log("📋  API Endpoints:");
  console.log(`   GET    /api/tasks          — ดูงานทั้งหมด`);
  console.log(`   GET    /api/tasks/:id      — ดูงานเฉพาะ`);
  console.log(`   POST   /api/tasks          — สร้างงานใหม่`);
  console.log(`   PUT    /api/tasks/:id      — แก้ไขงาน`);
  console.log(`   DELETE /api/tasks/:id      — ลบงาน`);
  console.log(`   PATCH  /api/tasks/:id/toggle — สลับสถานะ`);
  console.log("");
  console.log("   กด Ctrl+C เพื่อหยุด\n");
});
