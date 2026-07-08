// ============================================================
// math.js — Module ที่ export หลายฟังก์ชัน (แบบ object)
// ============================================================
// ไฟล์นี้คือ "module" ที่จะถูก require จากไฟล์อื่น
// เปรียบเทียบกับ PHP: เหมือนไฟล์ functions.php ที่เต็มไปด้วยฟังก์ชัน
// แต่ต่างกับ PHP ตรงที่ต้อง export อย่างชัดเจน
// ============================================================

// ประกาศฟังก์ชันปกติ (ฟังก์ชันเหล่านี้อยู่ใน scope ของไฟล์นี้เท่านั้น)
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) throw new Error("หารด้วยศูนย์ไม่ได้");
  return a / b;
}

// ตัวแปรที่ไม่ได้ export → ใช้ได้แค่ในไฟล์นี้ (private)
const internalCache = {};

// ค่าคงที่ที่จะ export
const PI = 3.14159;

// ---- ส่งออก (export) ----
// วิธีที่ 1: กำหนดทั้งหมดในตอนท้ายไฟล์ (นิยมที่สุด)
module.exports = {
  add,
  subtract,
  multiply,
  divide,
  PI,
  // internalCache ไม่ได้รวม → ใช้ไม่ได้ข้างนอก (private)
};

/*
// วิธีที่ 2: เพิ่มทีละตัว (ผลเหมือนกัน)
exports.add = add;
exports.subtract = subtract;
exports.multiply = multiply;
exports.divide = divide;
exports.PI = PI;
*/
