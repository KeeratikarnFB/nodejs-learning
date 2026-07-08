// ============================================================
// 01-hello.js — โปรแกรมแรกของคุณใน Node.js
// ============================================================
// เปรียบเทียบกับ PHP:
//   PHP:  <?php echo "Hello, World!"; ?>
//   Node: console.log("Hello, World!");
//
// วิธีรัน: node 01-basics/01-hello.js
// ============================================================

// พิมพ์ข้อความธรรมดา (เหมือน echo ใน PHP)
console.log("Hello, World!");

// พิมพ์หลายบรรทัดเหมือน print_r หรือ var_dump ใน PHP
console.log("=== ข้อมูลพนักงาน ===");
console.log("ชื่อ: สมชาย");
console.log("อายุ: 30");

// พิมพ์ object/array เพื่อ debug (เหมือน print_r ใน PHP)
const employee = {
  name: "สมชาย",
  age: 30,
  position: "Developer",
};
console.log("ข้อมูลพนักงาน (object):", employee);

// 💡 ลองเพิ่มบรรทัดนี้ดู:
// console.log(`สวัสดีคุณ ${employee.name}, ตำแหน่ง ${employee.position}`);
