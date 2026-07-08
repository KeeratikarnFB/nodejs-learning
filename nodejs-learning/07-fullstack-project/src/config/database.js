// ============================================================
// database.js — ตั้งค่าการเชื่อมต่อ MySQL
// ============================================================
// เปรียบเทียบกับ PHP:
//   Laravel: config/database.php
//   PHP PDO: new PDO("mysql:host=localhost;port=8889;dbname=...",
//                     $user, $password)
//
// 💡 เราใช้ "Connection Pool" แทนการเชื่อมต่อทีละครั้ง
//    เหมือนมี connection หลายเส้นพร้อมใช้ → เร็วกว่า (เปรียบเทียบ: PDO persistent connection)
// ============================================================

const mysql = require("mysql2/promise"); // /promise = ใช้ async/await ได้

// ---- ค่าตั้งค่า MAMP ----
// (ปรับตามเครื่องของคุณ)
const dbConfig = {
  host: process.env.DB_HOST || "localhost",
  port: process.env.DB_PORT || 8889,        // MAMP ใช้ 8889 (XAMPP ใช้ 3306)
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "root",
  database: process.env.DB_NAME || "nodejs_learning",
  waitForConnections: true,
  connectionLimit: 10,   // จำนวน connection สูงสุดใน pool
  queueLimit: 0,
  // ให้ mysql2 แปลง DATETIME ให้เป็น Date object อัตโนมัติ
  dateStrings: true,
  // ให้แปลง TINYINT(1) เป็น boolean อัตโนมัติ (สำหรับ completed)
  typeCast: function (field, next) {
    if (field.type === "TINY" && field.length === 1) {
      return field.string() === "1"; // 1 = true, 0 = false
    }
    return next();
  },
};

// ---- สร้าง connection pool ----
// pool = ทะเล connection ที่พร้อมใช้ (ไม่ต้องเปิด-ปิดทุกครั้ง)
const pool = mysql.createPool(dbConfig);

module.exports = { pool, dbConfig };
