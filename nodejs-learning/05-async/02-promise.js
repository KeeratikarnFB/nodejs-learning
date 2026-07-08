// ============================================================
// 02-promise.js — Async ยุค 2: Promises
// ============================================================
// วิธีรัน: node 05-async/02-promise.js
//
// Promise = "คำสัญญา" ว่าจะมีผลลัพธ์ในอนาคต
//   - สำเร็จ: resolve(value)   → เหมือน return
//   - ล้มเหลว: reject(error)   → เหมือน throw
// ============================================================

// ---- แปลง callback ให้เป็น Promise ----
// แทนที่จะรับ callback เป็น parameter → return Promise แทน
function fetchUser(id) {
  console.log(`🔄 กำลังดึง user id=${id}...`);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id < 0) {
        reject(new Error("id ต้องไม่ติดลบ"));  // ล้มเหลว
        return;
      }
      const user = { id, name: "สมชาย", email: "somchai@example.com" };
      resolve(user);  // สำเร็จ (ส่งค่าออกไป)
    }, 1000);
  });
}

function fetchOrders(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 101, total: 1500 },
        { id: 102, total: 2300 },
      ]);
    }, 1000);
  });
}

function fetchOrderItems(orderId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([{ productId: 501, qty: 2, price: 750 }]);
    }, 1000);
  });
}

// ---- ใช้ Promise ด้วย .then() (ไม่ซ้อนลึกเหมือน callback) ----
console.log("--- ตัวอย่าง Promise .then() chain ---");

fetchUser(1)
  .then((user) => {
    console.log("✅ ได้ user:", user.name);
    return fetchOrders(user.id);   // return Promise ตัวถัดไป
  })
  .then((orders) => {
    console.log("✅ ได้ orders:", orders.length, "รายการ");
    return fetchOrderItems(orders[0].id);
  })
  .then((items) => {
    console.log("✅ ได้ items:", items);
    console.log("🎉 เสร็จสิ้น (ยังช้า 3 วินาที แต่อ่านง่ายกว่า callback)");
  })
  .catch((err) => {
    // ⭐ ดัก error ที่เดียว — เหมือน try/catch ใน PHP
    console.log("❌ เกิดข้อผิดพลาด:", err.message);
  });

// ---- ทดสอบ error ----
console.log("\n--- ทดสอบ Promise ที่ reject (error) ---");
fetchUser(-1)
  .then((user) => console.log("จะไม่ถึงตรงนี้"))
  .catch((err) => console.log("❌ ดัก error ได้:", err.message));

// ---- Promise.all: รอหลายอย่างพร้อมกัน (เร็วกว่า!) ----
console.log("\n--- Promise.all (ทำพร้อมกัน เร็วขึ้น) ---");
console.log("⏱️  เริ่ม:", new Date().toLocaleTimeString());

Promise.all([
  fetchUser(1),       // จะใช้ 1 วินาที
  fetchOrders(1),     // จะใช้ 1 วินาที
  fetchOrderItems(1), // จะใช้ 1 วินาที
])
  .then(([user, orders, items]) => {
    // ⭐ ใช้เวลาแค่ 1 วินาที (ไม่ใช่ 3 วินาที) เพราะทำพร้อมกัน!
    console.log("⏱️  เสร็จ:", new Date().toLocaleTimeString());
    console.log("✅ ทั้งหมดเสร็จพร้อมกัน:", { user: user.name, orders: orders.length, items: items.length });
  });

console.log("\n📌 Promise ดีกว่า callback ตรง:");
console.log("   - อ่านเป็นลำดับแทนการซ้อนลึก");
console.log("   - ดัก error ที่เดียวด้วย .catch()");
console.log("   - รวมหลาย Promise ได้ด้วย Promise.all()");
console.log("   แต่ async/await (ไฟล์ถัดไป) ยังอ่านง่ายกว่าอีก!");
