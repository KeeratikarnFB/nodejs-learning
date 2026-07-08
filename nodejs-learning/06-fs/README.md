# บทที่ 6: File System 📁

> เป้าหมาย: อ่าน/เขียนไฟล์ใน Node.js — เปรียบเทียบกับ `file_get_contents`, `file_put_contents` ของ PHP

---

## 1. Module `fs` (File System)

Node.js มี module `fs` built-in ให้ใช้ทันที (ไม่ต้อง `npm install`):

```js
const fs = require('fs');   // built-in module
```

---

## 2. Sync vs Async (เรื่องสำคัญที่ต้องเข้าใจ)

Node.js มีทั้งเวอร์ชัน **Sync** และ **Async** สำหรับทุกฟังก์ชัน:

```js
// Sync (มีคำว่า "Sync" ต่อท้าย) — รอจนเสร็จ (เหมือน PHP)
const data = fs.readFileSync('file.txt');

// Async (ไม่มีคำว่า Sync) — ไม่รอ, ใช้ callback/Promise
fs.readFile('file.txt', (err, data) => { ... });
// หรือใช้ fs/promises เพื่อใช้ async/await:
const data = await fs.promises.readFile('file.txt');
```

### 🚨 กฎทอง: ใน web server ห้ามใช้ Sync!
```js
// ❌ อันตราย: ไฟล์ใหญ่จะบล็อก server ทั้งตัว ผู้ใช้คนอื่นรอไม่ได้
app.get('/download', (req, res) => {
  const data = fs.readFileSync('big-file.zip');  // บล็อก event loop!
  res.send(data);
});

// ✅ ถูก: ใช้ async ไม่บล็อก
app.get('/download', async (req, res) => {
  const data = await fs.promises.readFile('big-file.zip');
  res.send(data);
});
```

> 💡 **ใช้ Sync ได้เฉพาะ** ตอนเริ่มต้นโปรแกรม (อ่าน config) หรือ CLI scripts

---

## 3. เปรียบเทียบฟังก์ชัน File ของ PHP กับ Node.js

| สิ่งที่ทำ            | PHP                                  | Node.js (async)                          |
| ------------------- | ------------------------------------ | ---------------------------------------- |
| อ่านไฟล์           | `file_get_contents($path)`           | `await fs.promises.readFile(path)`       |
| เขียนไฟล์          | `file_put_contents($path, $content)` | `await fs.promises.writeFile(path, data)`|
| เพิ่มต่อท้าย       | `file_put_contents($p, $c, FILE_APPEND)` | `await fs.promises.appendFile(p, data)` |
| ตรวจว่ามีไฟล์      | `file_exists($path)`                 | `await fs.promises.access(path)`         |
| ลบไฟล์             | `unlink($path)`                      | `await fs.promises.unlink(path)`         |
| สร้างโฟลเดอร์      | `mkdir($path)`                       | `await fs.promises.mkdir(path)`          |
| อ่านโฟลเดอร์       | `scandir($path)`                     | `await fs.promises.readdir(path)`        |
| ข้อมูลไฟล์ (size)  | `filesize($path)`                    | `await fs.promises.stat(path)`           |
| คัดลอก             | `copy($a, $b)`                       | `await fs.promises.copyFile(a, b)`       |
| เปลี่ยนชื่อ/ย้าย   | `rename($a, $b)`                     | `await fs.promises.rename(a, b)`         |

---

## 4. การใช้งานแต่ละฟังก์ชัน

### อ่านไฟล์
```js
const fs = require('fs');

// Async/await (แนะนำ)
async function readFile() {
  try {
    const data = await fs.promises.readFile('notes.txt', 'utf8');
    console.log(data);
  } catch (err) {
    console.log('อ่านไม่ได้:', err.message);
  }
}

// หรือใช้ import แบบใหม่:
// const fs = require('fs/promises');  // ทุกฟังก์ชันเป็น async หมด
// const data = await fs.readFile('notes.txt', 'utf8');
```

### เขียนไฟล์
```js
// เขียนทับ (เหมือน file_put_contents แบบปกติ)
await fs.promises.writeFile('output.txt', 'สวัสดี');

// เขียน JSON ให้สวย (เหมือน json_encode ด้วย JSON_PRETTY_PRINT)
const data = { name: 'สมชาย', age: 30 };
await fs.promises.writeFile(
  'data.json',
  JSON.stringify(data, null, 2)  // null, 2 = ย่อหน้า 2 ช่อง
);

// ต่อท้าย (เหมือน FILE_APPEND)
await fs.promises.appendFile('log.txt', `${new Date()} - เกิดเหตุการณ์\n`);
```

### อ่านไฟล์ทีละบรรทัด (เหมาะกับไฟล์ใหญ่)
```js
const readline = require('readline');
const fs = require('fs');

const rl = readline.createInterface({
  input: fs.createReadStream('big-file.csv'),
  crlfDelay: Infinity,
});

for await (const line of rl) {
  console.log('บรรทัด:', line);
  // ✅ ไม่โหลดไฟล์ทั้งหมดเข้า RAM ทีเดียว
}
```

### อ่านโฟลเดอร์
```js
// รายชื่อไฟล์ในโฟลเดอร์ (เหมือน scandir ของ PHP)
const files = await fs.promises.readdir('./my-folder');
console.log(files);  // ['file1.txt', 'file2.js', ...]

// รายชื่อพร้อมประเภท (ไฟล์/โฟลเดอร์)
const entries = await fs.promises.readdir('./my-folder', { withFileTypes: true });
entries.forEach(entry => {
  const type = entry.isDirectory() ? '📁' : '📄';
  console.log(`${type} ${entry.name}`);
});
```

---

## 5. การจัดการ Path (module `path`)

เหมือน `dirname()`, `basename()`, `pathinfo()` ใน PHP:

```js
const path = require('path');

// ต่อ path (ข้าม OS ได้ — Windows ใช้ \, Mac/Linux ใช้ /)
const fullPath = path.join('folder', 'subfolder', 'file.txt');
// → "folder/subfolder/file.txt"

// ดึงส่วนต่างๆ ของ path
path.basename('/a/b/file.txt');     // "file.txt"  (ชื่อไฟล์)
path.dirname('/a/b/file.txt');      // "/a/b"      (โฟลเดอร์)
path.extname('/a/b/file.txt');      // ".txt"      (นามสกุล)

// path.resolve = แปลง relative → absolute (เหมือน realpath() ใน PHP)
path.resolve('file.txt');           // "/current/working/dir/file.txt"
```

> 💡 **ใช้ `path.join()` แทนการต่อ string** ด้วย `+` เพราะข้าม OS ปลอดภัยกว่า

---

## 6. การใช้ `__dirname` (เหมือน `__DIR__` ใน PHP)

```js
// __dirname = path ของโฟลเดอร์ที่ไฟล์ปัจจุบันอยู่ (เหมือน __DIR__ ใน PHP)
const configPath = path.join(__dirname, 'config.json');
const data = await fs.promises.readFile(configPath, 'utf8');
```

> ⚠️ ถ้าใช้ ES Modules (`import`) จะไม่มี `__dirname` ต้องสร้างเอง:
> `const __dirname = path.dirname(fileURLToPath(import.meta.url));`

---

## 🎯 แบบฝึกหัดบทนี้

1. รัน `node 01-read-write.js` — ดูการอ่าน/เขียนไฟล์
2. รัน `node 02-json-file.js` — ดูการใช้ไฟล์ JSON เป็น "database" ง่ายๆ
3. รัน `node 03-directory.js` — ดูการจัดการโฟลเดอร์
4. **Challenge:** สร้างฟังก์ชัน log ที่เขียน log ลงไฟล์พร้อม timestamp

> 💡 ไฟล์ JSON เป็น "database" แบบง่ายสำหรับโปรเจกต์เล็ก — เหมาะกับบทที่ 7!
