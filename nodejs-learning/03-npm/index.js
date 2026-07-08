// ============================================================
// index.js — ตัวอย่างการใช้ npm packages
// ============================================================
// วิธีรัน:
//   cd 03-npm
//   npm install        ← ติดตั้งครั้งแรกก่อน
//   npm start          ← รันผ่าน script (เทียบเท่า node index.js)
//
// เปรียบเทียบกับ PHP:
//   PHP:  require 'vendor/autoload.php';
//         use Monolog\Logger;
//   Node: const lodash = require('lodash');  (autoload อัตโนมัติ)
// ============================================================

// ---- 1. โหลด package จาก npm (ไม่ต้องมี ./) ----
const _ = require("lodash");        // utility library (เหมือน array functions ของ PHP)
const chalk = require("chalk");     // ทำสีใน terminal (สังเกต: เวอร์ชัน 4 เท่านั้น!)

// ---- 2. ทดสอบ lodash ----
console.log(chalk.bold.cyan("=== ทดสอบ lodash (utility functions) ==="));

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// ฟังก์ชันที่ PHP ต้องเขียนเอง แต่ lodash มีให้
console.log("sum:", _.sum(numbers));                 // 55
console.log("mean:", _.mean(numbers));               // 5.5
console.log("max:", _.max(numbers));                 // 10
console.log("chunk(2):", _.chunk(numbers, 2));       // [[1,2], [3,4], ...]
console.log("shuffle:", _.shuffle(numbers));         // สลับสุ่ม

const users = [
  { name: "สมชาย", age: 30, dept: "IT" },
  { name: "สมหญิง", age: 25, dept: "HR" },
  { name: "อนุชา", age: 35, dept: "IT" },
];

// groupBy — จัดกลุ่ม (เหมือน array_group_by ใน PHP แต่ PHP ไม่มี built-in)
console.log("groupBy dept:", _.groupBy(users, "dept"));

// sortBy — เรียงลำดับ
console.log("sortBy age:", _.sortBy(users, "age"));

// ---- 3. ทดสอบ chalk (สีใน terminal) ----
console.log("\n" + chalk.bold.cyan("=== ทดสอบ chalk (สีใน terminal) ==="));
console.log(chalk.green("✅ สำเร็จ"));
console.log(chalk.red("❌ ผิดพลาด"));
console.log(chalk.yellow("⚠️  คำเตือน"));
console.log(chalk.blue.bgWhite.bold(" ไฮไลต์ "));
console.log(chalk.rgb(255, 136, 0)("สีส้มแบบกำหนดเอง"));

// ---- 4. ประยุกต์ใช้: แสดงข้อมูลพนักงานสวยๆ ----
console.log("\n" + chalk.bold.cyan("=== รายชื่อพนักงาน ==="));
users.forEach((user, i) => {
  const ageColor = user.age >= 30 ? chalk.red : chalk.green;
  console.log(
    `${chalk.gray(`#${i + 1}`)} ${chalk.bold.white(user.name)} ` +
    `${ageColor(`(${user.age} ปี`)}${chalk.gray(` - ${user.dept})`)}`
  );
});

// ---- 5. รับ argument จาก npm script ----
const args = process.argv.slice(2);
if (args.includes("greet")) {
  console.log(chalk.magenta.bold("\n👋 สวัสดีครับ! นี่คือการรันผ่าน npm run greet"));
}

// ============================================================
// 🎯 แบบฝึกหัด:
// 1. ลองติดตั้งแพ็กเกจใหม่: npm install moment
// 2. require แล้วใช้จัดรูปแบบวันที่ปัจจุบัน
// 3. ดูว่า package.json เปลี่ยนยังไงหลังติดตั้ง
// ============================================================
