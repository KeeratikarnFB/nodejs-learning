// ============================================================
// 01-read-write.js — อ่านและเขียนไฟล์ (เปรียบเทียบ PHP)
// ============================================================
// วิธีรัน: node 06-fs/01-read-write.js
//
// สร้างโฟลเดอร์ชั่วคราวในไดเรกทอรีนี้เพื่อทดสอบ
// ============================================================

const fs = require("fs");
const path = require("path");

// โฟลเดอร์สำหรับทดสอบ (ใช้ path.join เพื่อความปลอดภัยข้าม OS)
const testDir = path.join(__dirname, "test-files");

// สร้างโฟลเดอร์ถ้ายังไม่มี (เหมือน mkdir() ใน PHP)
async function main() {
  try {
    await fs.promises.mkdir(testDir, { recursive: true });
    console.log("📁 สร้างโฟลเดอร์ test-files แล้ว (หรือมีอยู่แล้ว)");
  } catch (err) {
    // ถ้ามีแล้วจะเข้า catch (แต่ recursive: true จะไม่ error)
  }

  // ---- 1. เขียนไฟล์ ----
  // PHP: file_put_contents('test-files/hello.txt', 'สวัสดี');
  const filePath = path.join(testDir, "hello.txt");
  await fs.promises.writeFile(filePath, "สวัสดี Node.js!\n");
  console.log("✅ เขียนไฟล์ hello.txt แล้ว");

  // ---- 2. ต่อท้ายไฟล์ (เหมือน FILE_APPEND ใน PHP) ----
  // PHP: file_put_contents('hello.txt', 'เพิ่มข้อความ', FILE_APPEND);
  await fs.promises.appendFile(filePath, "บรรทัดที่ 2\n");
  await fs.promises.appendFile(filePath, "บรรทัดที่ 3\n");
  console.log("✅ เพิ่มข้อความต่อท้ายแล้ว");

  // ---- 3. อ่านไฟล์ ----
  // PHP: $content = file_get_contents('hello.txt');
  const content = await fs.promises.readFile(filePath, "utf8");
  console.log("\n📄 เนื้อหา hello.txt:");
  console.log(content);

  // ---- 4. ดูข้อมูลไฟล์ (size, วันที่สร้าง) ----
  // PHP: filesize('hello.txt'), filemtime('hello.txt')
  const stats = await fs.promises.stat(filePath);
  console.log("📊 ข้อมูลไฟล์:");
  console.log("   ขนาด:", stats.size, "bytes");
  console.log("   สร้าง:", stats.birthtime.toLocaleString("th-TH"));
  console.log("   แก้ไขล่าสุด:", stats.mtime.toLocaleString("th-TH"));
  console.log("   เป็นไฟล์?", stats.isFile());
  console.log("   เป็นโฟลเดอร์?", stats.isDirectory());

  // ---- 5. ตรวจว่าไฟล์มีอยู่ไหม ----
  // PHP: file_exists('hello.txt')
  async function fileExists(p) {
    try {
      await fs.promises.access(p);
      return true;
    } catch {
      return false;
    }
  }
  console.log("\n🔍 ตรวจสอบไฟล์:");
  console.log("   hello.txt มีอยู่?", await fileExists(filePath));
  console.log("   notexist.txt มีอยู่?", await fileExists(path.join(testDir, "notexist.txt")));

  // ---- 6. Sync version (เปรียบเทียบ — ใช้ตอนเริ่มโปรแกรมเท่านั้น) ----
  // PHP: $data = file_get_contents('hello.txt');  (เป็น sync ตามธรรมชาติ)
  // Node.js sync:
  // const data = fs.readFileSync(filePath, 'utf8');  // ⚠️ บล็อก event loop!
  // console.log("Sync:", data);

  console.log("\n📌 สรุป:");
  console.log("   - fs.promises.* = async (แนะนำสำหรับ web server)");
  console.log("   - fs.*Sync = sync (ใช้ตอนเริ่มโปรแกรม/CLI เท่านั้น)");
  console.log("   - เทียบกับ PHP: file_get_contents / file_put_contents");
}

main().catch(console.error);
