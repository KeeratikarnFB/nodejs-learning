// ============================================================
// 03-globals.js — Global Objects ใน Node.js
// ============================================================
// วิธีรัน: node 01-basics/03-globals.js arg1 arg2
//         (ลองรันพร้อม argument ดู)
// ============================================================

// ---- 1. console (เหมือน echo/print_r ใน PHP) ----
console.log("พิมพ์ปกติ");
console.error("พิมพ์เป็นสีแดง (ใช้ตอน error)");  // stderr
console.warn("พิมพ์เป็นสีเหลือง (ใช้ตอน warning)");

// console.table แสดงข้อมูลเป็นตาราง (สวยมาก ต่างจาก PHP)
console.table([
  { id: 1, name: "สมชาย", salary: 30000 },
  { id: 2, name: "สมหญิง", salary: 35000 },
]);

// console.time วัดเวลาการทำงาน (เหมือน microtime() ใน PHP)
console.time("loop");
for (let i = 0; i < 1000000; i++) {
  // ทำงานอะไรสักอย่าง
}
console.timeEnd("loop");  // พิมพ์ว่าใช้เวลาไปเท่าไหร่

// ---- 2. process (เหมือน $argv, $_ENV, $_SERVER ใน PHP) ----

// process.argv = arguments ที่ส่งเข้ามาตอนรัน (เหมือน $argv ใน PHP)
//   PHP CLI:  php script.php arg1 arg2  →  $argv = ["script.php", "arg1", "arg2"]
//   Node:    node script.js arg1 arg2   →  process.argv = [node_path, script.js, arg1, arg2]
console.log("\n=== process.argv ===");
console.log(process.argv);
console.log("Arguments ที่ส่งมา:", process.argv.slice(2));

// process.env = environment variables (เหมือน $_ENV ใน PHP)
// ใช้เก็บ password, API key ฯลฯ ไม่ควรเขียนลงโค้ดโดยตรง
console.log("\n=== process.env (ตัวอย่าง) ===");
console.log("Node version ใน env:", process.env.NODE_ENV || "ไม่ได้กำหนด");

// process.exit() = หยุดโปรแกรม (เหมือน exit() ใน PHP)
// process.exit(0);  // 0 = ปกติ, 1 = error
// (ปิดไว้ ไม่งั้นจะรันต่อไม่ได้)

// ---- 3. __dirname และ __filename (เหมือน __DIR__ และ __FILE__ ใน PHP) ----
console.log("\n=== Paths ===");
console.log("__dirname  (โฟลเดอร์):", __dirname);
console.log("__filename (ไฟล์ปัจจุบัน):", __filename);

// ---- 4. global คืออะไร? ----
// global เป็น object ที่รวมทุกอย่างที่ "ไม่ต้อง import"
// console, process, setTimeout ฯลฯ อยู่ในนี้หมด
// 💡 ไม่ควรเพิ่มอะไรเข้าไปใน global (เหมือนไม่ควรใช้ global $var ใน PHP)

// ---- 5. setTimeout / setInterval (เหมือนจริงๆ คือไม่มีใน PHP) ----
// นี่คือจุดเด่นของ Node.js: ทำงานแบบ async ได้
// setTimeout = ทำหลังจากผ่านไป X มิลลิวินาที
console.log("\n=== setTimeout (ทำงานหลัง delay) ===");
console.log("เริ่ม...");
setTimeout(() => {
  console.log("ผ่านไปแล้ว 1 วินาที");
}, 1000);
console.log("รออยู่... (โค้ดนี้พิมพ์ก่อน setTimeout)");  // 💡 สังเกตลำดับ!

// setInterval = ทำซ้ำทุก X มิลลิวินาที
// let count = 0;
// const timer = setInterval(() => {
//   console.log("นับ:", ++count);
//   if (count >= 3) clearInterval(timer);  // หยุด
// }, 1000);

// 💡 ทดลอง: เปิด comment ด้านบนแล้วรันใหม่
