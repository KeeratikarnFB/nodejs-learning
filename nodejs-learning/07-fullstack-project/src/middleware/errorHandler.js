// ============================================================
// errorHandler.js — Middleware: จัดการ error รวมศูนย์
// ============================================================
// หน้าที่คล้ายกับ Laravel Exception Handler:
//   app/Exceptions/Handler.php
// ============================================================

function errorHandler(err, req, res, next) {
  // log error ใน console (สำหรับ developer)
  console.error("❌ Error:", err.message);
  console.error("   Path:", req.method, req.url);

  // ส่ง response กลับไป (สำหรับ user)
  res.status(err.statusCode || 500).json({
    success: false,
    error: process.env.NODE_ENV === "production" ? "เกิดข้อผิดพลาดบนเซิร์ฟเวอร์" : err.message,
  });
}

module.exports = errorHandler;
