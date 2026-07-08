// ============================================================
// logger.js — Module ที่ export อันเดียว (default export)
// ============================================================
// ต่างจาก math.js ตรงที่ไฟล์นี้ export "ฟังก์ชันเดียว" เป็นหลัก
// เหมาะกับ module ที่มีหน้าที่เดียวชัดเจน
// ============================================================

// ฟังก์ชันหลักของ module นี้
function log(message, level = "info") {
  const timestamp = new Date().toISOString();
  const prefix = level === "error" ? "❌" : level === "warn" ? "⚠️" : "ℹ️";
  console.log(`${prefix} [${timestamp}] ${message}`);
}

// ฟังก์ชันเสริม
log.info = (msg) => log(msg, "info");
log.error = (msg) => log(msg, "error");
log.warn = (msg) => log(msg, "warn");

// Export ฟังก์ชันเดียวโดยตรง
// (เวลา require มา จะได้ฟังก์ชันนี้เป็นค่าหลัก)
module.exports = log;

/*
// 💡 การ export แบบนี้:
//   const log = require('./logger');
//   log("ข้อความ");          // เรียกใช้ฟังก์ชันหลัก
//   log.error("error msg");   // เรียกใช้ฟังก์ชันเสริม (เพราะติดเป็น property)
//
// เปรียบเทียบกับ PHP:
//   ไม่มี concept นี้ใน PHP ตรงๆ เพราะ PHP function ไม่มี property
//   ใกล้เคียงที่สุดคือ class ที่มี static methods
*/
