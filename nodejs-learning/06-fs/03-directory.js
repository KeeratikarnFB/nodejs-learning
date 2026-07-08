// ============================================================
// 03-directory.js — จัดการโฟลเดอร์ (เปรียบเทียบ PHP)
// ============================================================
// วิธีรัน: node 06-fs/03-directory.js
// ============================================================

const fs = require("fs");
const path = require("path");

const testDir = path.join(__dirname, "test-files", "demo-tree");

async function main() {
  // ---- 1. สร้างโฟลเดอร์ ----
  // PHP: mkdir('demo-tree', 0777, true);
  // recursive: true = สร้างโฟลเดอร์แม่ด้วยถ้ายังไม่มี
  await fs.promises.mkdir(path.join(testDir, "sub1", "deep"), { recursive: true });
  await fs.promises.mkdir(path.join(testDir, "sub2"), { recursive: true });
  console.log("📁 สร้างโครงสร้างโฟลเดอร์แล้ว");

  // สร้างไฟล์ตัวอย่าง
  await fs.promises.writeFile(path.join(testDir, "file1.txt"), "A");
  await fs.promises.writeFile(path.join(testDir, "file2.js"), "B");
  await fs.promises.writeFile(path.join(testDir, "sub1", "note.md"), "C");
  await fs.promises.writeFile(path.join(testDir, "sub2", "data.json"), "{}");

  // ---- 2. อ่านรายชื่อไฟล์ในโฟลเดอร์ ----
  // PHP: scandir('demo-tree');
  console.log("\n📂 รายชื่อใน testDir (readdir):");
  const entries = await fs.promises.readdir(testDir, { withFileTypes: true });

  // withFileTypes: true ทำให้รู้ประเภท (ไฟล์/โฟลเดอร์) โดยไม่ต้อง stat
  for (const entry of entries) {
    const icon = entry.isDirectory() ? "📁" : "📄";
    console.log(`   ${icon} ${entry.name}`);
  }

  // ---- 3. ไล่อ่านไฟล์ทุกตัวในต้นไม้โฟลเดอร์ (recursive) ----
  console.log("\n🌴 ไล่ทุกไฟล์ในต้นไม้ (recursive walk):");

  async function walk(dir, prefix = "") {
    const items = await fs.promises.readdir(dir, { withFileTypes: true });
    for (const item of items) {
      const fullPath = path.join(dir, item.name);
      if (item.isDirectory()) {
        console.log(`${prefix}📁 ${item.name}/`);
        await walk(fullPath, prefix + "   ");
      } else {
        const stats = await fs.promises.stat(fullPath);
        console.log(`${prefix}📄 ${item.name} (${stats.size} bytes)`);
      }
    }
  }
  await walk(testDir);

  // ---- 4. คัดลอกไฟล์ ----
  // PHP: copy('file1.txt', 'file1-copy.txt');
  await fs.promises.copyFile(
    path.join(testDir, "file1.txt"),
    path.join(testDir, "file1-copy.txt")
  );
  console.log("\n📋 คัดลอก file1.txt → file1-copy.txt");

  // ---- 5. ย้าย/เปลี่ยนชื่อ ----
  // PHP: rename('old.txt', 'new.txt');
  await fs.promises.rename(
    path.join(testDir, "file1-copy.txt"),
    path.join(testDir, "renamed.txt")
  );
  console.log("✏️  เปลี่ยนชื่อ file1-copy.txt → renamed.txt");

  // ---- 6. ลบไฟล์ ----
  // PHP: unlink('file2.js');
  await fs.promises.unlink(path.join(testDir, "file2.js"));
  console.log("🗑️  ลบ file2.js");

  // ---- 7. ลบโฟลเดอร์ทั้งต้นไม้ (recursive) ----
  // PHP: ต้องเขียน recursive function เอง
  // Node.js v14+: มี rm แบบ recursive
  console.log("\n🧹 ล้างโฟลเดอร์ demo-tree ทั้งหมด...");
  await fs.promises.rm(testDir, { recursive: true, force: true });
  console.log("✅ ล้างเสร็จแล้ว");

  console.log("\n📌 สรุปฟังก์ชันโฟลเดอร์:");
  console.log("   mkdir  → สร้าง (recursive: true สร้างพร้อมแม่)");
  console.log("   readdir → อ่านรายชื่อ (withFileTypes: รู้ประเภท)");
  console.log("   copyFile → คัดลอก");
  console.log("   rename → ย้าย/เปลี่ยนชื่อ");
  console.log("   unlink → ลบไฟล์");
  console.log("   rm     → ลบโฟลเดอร์ (recursive: true ลบพร้อมลูก)");
}

main().catch(console.error);
