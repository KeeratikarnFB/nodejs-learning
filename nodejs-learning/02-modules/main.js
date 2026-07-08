// ============================================================
// main.js — ไฟล์หลักที่ "require" module อื่นเข้ามาใช้
// ============================================================
// วิธีรัน: node 02-modules/main.js
//
// เปรียบเทียบกับ PHP:
//   PHP:  require 'math.php';  require 'logger.php';
//   Node: const math = require('./math');  const log = require('./logger');
//
// สังเกตว่า Node.js สามารถ require แบบ "รับค่ากลับ" ได้
// เพราะ module.exports ส่งค่าออกมา
// ============================================================

// ---- 1. require ไฟล์ของเราเอง (สังเกต "./" นำหน้า) ----
const math = require("./math");       // import หลายฟังก์ชัน
const log = require("./logger");      // import ฟังก์ชันเดียว

console.log("=== ทดสอบ math module (object export) ===");
log.info("เริ่มทดสอบการคำนวณ");
console.log("5 + 3 =", math.add(5, 3));
console.log("10 - 4 =", math.subtract(10, 4));
console.log("6 × 7 =", math.multiply(6, 7));
console.log("20 / 4 =", math.divide(20, 4));
console.log("PI =", math.PI);

// ทดสอบ error handling
try {
  console.log(math.divide(10, 0));  // จะ throw error
} catch (err) {
  log.error("เกิดข้อผิดพลาด: " + err.message);
}

// ---- 2. require built-in module (ไม่มี ./) ----
const path = require("path");
const os = require("os");

console.log("\n=== ทดสอบ built-in modules ===");
console.log("ชื่อไฟล์ปัจจุบัน:", path.basename(__filename));
console.log("โฟลเดอร์:", path.dirname(__filename));
console.log("OS platform:", os.platform());
console.log("CPU cores:", os.cpus().length);
console.log("Total memory:", Math.round(os.totalmem() / 1024 / 1024 / 1024), "GB");

// ---- 3. Destructuring (ดึงเฉพาะฟังก์ชันที่ต้องการ) ----
// แทนที่จะเรียกผ่าน math.add() ทุกครั้ง สามารถดึงมาเป็นตัวแปรได้
const { add, multiply } = require("./math");

console.log("\n=== ทดสอบ destructuring ===");
console.log("ดึงมาใช้ตรงๆ:", add(100, 200));
console.log("ดึงมาใช้ตรงๆ:", multiply(3, 4));

// ---- 4. ตัวแปรที่ไม่ได้ export จะใช้ไม่ได้ ----
// console.log(math.internalCache);  // ❌ undefined (เป็น private)

// ============================================================
// 🎯 แบบฝึกหัด:
// 1. สร้างไฟล์ stringUtils.js ที่มีฟังก์ชัน:
//    - reverse(str)    → กลับ string ("abc" → "cba")
//    - countWords(str) → นับจำนวนคำ
//    - toTitleCase(str)→ สร้างตัวแรกเป็นพิมพ์ใหญ่
// 2. require เข้ามาในไฟล์นี้ แล้วทดสอบ
// ============================================================
