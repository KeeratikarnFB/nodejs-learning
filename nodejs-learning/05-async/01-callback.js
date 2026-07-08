// ============================================================
// 01-callback.js — Async ยุคแรก: Callbacks
// ============================================================
// วิธีรัน: node 05-async/01-callback.js
//
// เปรียบเทียบกับ PHP:
//   PHP: file_get_contents() เป็น sync (รอจนเสร็จ)
//   Node: fs.readFile() เป็น async (ส่ง callback แล้วทำอย่างอื่นต่อ)
// ============================================================

console.log("=== เริ่มต้น ===");

// ---- ฟังก์ชันจำลองที่ทำงานเสมือน I/O (ใช้ setTimeout) ----
// คล้ายกับ: เรียก API, อ่านไฟล์, ค้น database (งานที่ต้อง "รอ")
function fetchUser(id, callback) {
  console.log(`🔄 กำลังดึง user id=${id}...`);
  setTimeout(() => {
    // เสมือนว่าผ่านไป 1 วินาที แล้วได้ข้อมูล
    const user = { id, name: "สมชาย", email: "somchai@example.com" };
    callback(user);  // ⭐ เรียก callback เมื่อเสร็จ
  }, 1000);
}

function fetchOrders(userId, callback) {
  console.log(`🔄 กำลังดึง orders ของ user ${userId}...`);
  setTimeout(() => {
    const orders = [
      { id: 101, total: 1500 },
      { id: 102, total: 2300 },
    ];
    callback(orders);
  }, 1000);
}

function fetchOrderItems(orderId, callback) {
  console.log(`🔄 กำลังดึง items ของ order ${orderId}...`);
  setTimeout(() => {
    callback([{ productId: 501, qty: 2, price: 750 }]);
  }, 1000);
}

// ---- 😱 Callback Hell: ทำงานตามลำดับที่ต้องรอกัน ----
console.log("\n--- ตัวอย่าง Callback Hell (ซ้อน 3 ชั้น) ---");

fetchUser(1, (user) => {
  console.log("✅ ได้ user:", user.name);

  fetchOrders(user.id, (orders) => {
    console.log("✅ ได้ orders:", orders.length, "รายการ");

    fetchOrderItems(orders[0].id, (items) => {
      console.log("✅ ได้ items:", items);
      console.log("🎉 เสร็จสิ้น (ใช้เวลา 3 วินาที เพราะรอทีละขั้น)");
      // 😱 ถ้าต้องทำต่ออีก ก็จะซ้อนลึกขึ้นเรื่อยๆ
    });
  });
});

// ---- สังเกตลำดับการพิมพ์ ----
console.log("\n⏳ โค้ดหลักทำงานต่อ (ไม่รอ callback)...\n");
console.log("📌 สรุปปัญหา Callback:");
console.log("   - ซ้อนกันลึก → อ่านยาก (Pyramid of Doom)");
console.log("   - จัดการ error ยาก (ต้องเช็คในแต่ละ callback)");
console.log("   - แก้ไขด้วย Promise (ดู 02-promise.js)");
