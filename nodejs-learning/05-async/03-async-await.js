// ============================================================
// 03-async-await.js — Async ยุค 3: async/await ⭐ (แนะนำ!)
// ============================================================
// วิธีรัน: node 05-async/03-async-await.js
//
// async/await = น้ำตาลทำให้ Promise อ่านเหมือนโค้ดปกติ
// เปรียบเทียบกับ PHP: เขียนเหมือน file_get_contents() แบบ sync
// แต่ได้ประสิทธิภาพของ async ของจริง
// ============================================================

// ---- ใช้ Promise เดิมจากไฟล์ 02 (เขียนใหม่เพื่อให้รันได้ครบ) ----
function fetchUser(id) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id, name: "สมชาย" }), 1000);
  });
}
function fetchOrders(userId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve([{ id: 101, total: 1500 }]), 1000);
  });
}
function fetchOrderItems(orderId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve([{ productId: 501 }]), 1000);
  });
}

// ---- ⭐ async/await: อ่านเหมือนโค้ด sync ธรรมดา! ----
// เปรียบเทียบกับ callback hell (01) และ promise chain (02)
async function loadData() {
  try {
    console.log("⏱️  เริ่ม:", new Date().toLocaleTimeString());

    // ⭐ await = รอผลลัพธ์ (เหมือนเขียน sync แต่ไม่บล็อก event loop)
    const user = await fetchUser(1);
    console.log("✅ ได้ user:", user.name);

    const orders = await fetchOrders(user.id);
    console.log("✅ ได้ orders:", orders.length, "รายการ");

    const items = await fetchOrderItems(orders[0].id);
    console.log("✅ ได้ items:", items);

    console.log("⏱️  เสร็จ:", new Date().toLocaleTimeString());
    console.log("🎉 ใช้เวลา 3 วินาที (เพราะ await ทีละตัว)");
    return { user, orders, items };
  } catch (err) {
    // ⭐ try/catch เหมือน PHP ทุกประการ!
    console.log("❌ เกิดข้อผิดพลาด:", err.message);
  }
}

// ---- กฎสำคัญของ async/await ----
// 1. await ใช้ได้เฉพาะในฟังก์ชัน async เท่านั้น
// 2. ฟังก์ชัน async return Promise เสมอ
// 3. ใช้ try/catch จัดการ error

// เรียกใช้
loadData().then((result) => {
  console.log("\n📋 ผลลัพธ์สุดท้าย:", result);

  console.log("\n📌 เปรียบเทียบ 3 ยุค:");
  console.log("   Callback:  😱 ซ้อนลึก (Pyramid of Doom)");
  console.log("   Promise:   😐 .then() chain อ่านได้ แต่ยังเป็น chain");
  console.log("   async/await: 😊 อ่านเหมือนโค้ด sync ธรรมดา!");
});

// ---- ข้อควรระวัง: await ใน forEach ไม่ทำงาน! ----
// ❌ ผิด: forEach ไม่รอ await
async function wrong() {
  const ids = [1, 2, 3];
  ids.forEach(async (id) => {
    const user = await fetchUser(id);  // จะไม่รอ!
    console.log(user);
  });
  console.log("จะพิมพ์ก่อนที่จะได้ user!");  // ❌
}

// ✅ ถูก: ใช้ for...of แทน forEach
async function correct() {
  const ids = [1, 2, 3];
  for (const id of ids) {
    const user = await fetchUser(id);  // ✅ รอจริง
    console.log("ได้ user:", user.name);
  }
  console.log("ทำครบแล้ว");
}
