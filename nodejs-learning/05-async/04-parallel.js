// ============================================================
// 04-parallel.js — ทำงานคู่ขนานด้วย Promise.all (เร็วกว่า!)
// ============================================================
// วิธีรัน: node 05-async/04-parallel.js
//
// บทเรียนสำคัญ:
//   await ทีละตัว = ช้า (sequential)
//   Promise.all     = เร็ว (parallel)
// ============================================================

// ---- จำลองการเรียก API 3 ตัว แต่ละตัวใช้เวลา 1 วินาที ----
function fetchUsers() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(["สมชาย", "สมหญิง", "อนุชา"]), 1000);
  });
}
function fetchProducts() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(["เสื้อ", "กางเกง", "รองเท้า"]), 1000);
  });
}
function fetchOrders() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(["order #1", "order #2"]), 1000);
  });
}

// ---- ❌ วิธีช้า: await ทีละตัว (Sequential) ----
async function slowWay() {
  console.log("🐢 วิธีช้า (await ทีละตัว)");
  console.log("   เริ่ม:", new Date().toLocaleTimeString());

  const users = await fetchUsers();       // 1 วินาที
  const products = await fetchProducts(); // 1 วินาที
  const orders = await fetchOrders();     // 1 วินาที

  console.log("   เสร็จ:", new Date().toLocaleTimeString());
  console.log("   ⏳ ใช้เวลา 3 วินาที (1 + 1 + 1)");
  return { users, products, orders };
}

// ---- ✅ วิธีเร็ว: Promise.all (Parallel) ----
async function fastWay() {
  console.log("\n⚡ วิธีเร็ว (Promise.all)");
  console.log("   เริ่ม:", new Date().toLocaleTimeString());

  // ⭐ Promise.all สั่งทั้ง 3 ตัวพร้อมกัน รอจนเสร็จทั้งหมด
  const [users, products, orders] = await Promise.all([
    fetchUsers(),
    fetchProducts(),
    fetchOrders(),
  ]);

  console.log("   เสร็จ:", new Date().toLocaleTimeString());
  console.log("   ⚡ ใช้เวลาแค่ ~1 วินาที (ทำพร้อมกัน!)");
  return { users, products, orders };
}

// ---- Promise.allSettled: ไม่พังถ้าตัวใดตัวหนึ่งล้มเหลว ----
async function resilientWay() {
  console.log("\n🛡️  Promise.allSettled (ดัง error แต่ละตัว)");

  const results = await Promise.allSettled([
    fetchUsers(),
    Promise.reject(new Error("Products ล่ม!")),  // ตัวนี้ล้มเหลว
    fetchOrders(),
  ]);

  // ตรวจสอบแต่ละผลลัพธ์
  results.forEach((result, i) => {
    if (result.status === "fulfilled") {
      console.log(`   ✅ งาน ${i + 1} สำเร็จ:`, result.value);
    } else {
      console.log(`   ❌ งาน ${i + 1} ล้มเหลว:`, result.reason.message);
    }
  });
  // ⭐ แตกต่างจาก Promise.all ตรง ถ้าตัวนึงล้มเหลว ตัวอื่นยังทำต่อ
}

// ---- รันทั้งหมดตามลำดับ ----
async function main() {
  await slowWay();
  await fastWay();
  await resilientWay();

  console.log("\n📊 สรุป:");
  console.log("   - ถ้างานแต่ละตัวไม่เกี่ยวกัน → ใช้ Promise.all (เร็วกว่า)");
  console.log("   - ถ้างานต้องทำตามลำดับ → ใช้ await ทีละตัว");
  console.log("   - ถ้าต้องการไม่ให้ตัวหนึ่งล้มเหลวแล้วกระทบตัวอื่น → Promise.allSettled");
}

main();
