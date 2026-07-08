# บทที่ 1: Node.js Basics 🌱

> เป้าหมาย: เข้าใจว่า Node.js คืออะไร รันโค้ดยังไง และเปรียบเทียบกับ PHP ที่คุณรู้

---

## 1. Node.js คืออะไร? (เปรียบเทียบกับ PHP)

|                | PHP                                   | Node.js                                       |
| -------------- | ------------------------------------- | --------------------------------------------- |
| **ภาษา**       | PHP (ภาษาของตัวเอง)                   | JavaScript (V8 engine ของ Chrome)             |
| **ทำงานที่**   | Server (ผ่าน Apache/Nginx)            | Server (ตัวมันเองเป็น server)                  |
| **รูปแบบ**     | แต่ละ request รัน process ใหม่        | Process เดียว รอรับ request (Event Loop)      |
| **ไฟล์**       | `.php`                                | `.js`                                         |
| **รันคำสั่ง**  | เปิดผ่าน browser หรือ `php file.php`  | `node file.js`                                |

### 🤔 สรุปสั้นๆ
- **PHP** = ภาษา + ต้องมี web server (Apache) คอยแปล
- **Node.js** = runtime ที่รัน JS นอก browser **และสร้าง web server เองได้**

---

## 2. รันโค้ด Node.js ครั้งแรก

ใน PHP คุณทำแบบนี้:
```php
<?php
echo "Hello World";
?>
```

ใน Node.js ทำแบบนี้ 👉 `node 01-hello.js`

```bash
node 01-hello.js
```

---

## 3. คำสั่งพื้นฐานที่ใช้บ่อย (เปรียบเทียบ)

| สิ่งที่ทำ            | PHP                              | Node.js                        |
| ------------------- | -------------------------------- | ------------------------------ |
| พิมพ์ออกหน้าจอ      | `echo "hi"`                      | `console.log("hi")`            |
| ตัวแปร              | `$name = "John"`                 | `let name = "John"` / `const`  |
| ต่อ string          | `"Hello " . $name`               | `` `Hello ${name}` ``          |
| อาเรย์              | `array(1, 2, 3)` / `[1,2,3]`     | `[1, 2, 3]`                    |
| อาเรย์เชื่อมโยง     | `["name" => "John"]`             | `{ name: "John" }` (object)    |
| ฟังก์ชัน            | `function add($a, $b) { ... }`   | `function add(a, b) { ... }`   |
| เงื่อนไข            | `if ($x > 0) { ... }`            | `if (x > 0) { ... }`           |

> 💡 สังเกตว่า JS ไม่มี `$` หน้าตัวแปร และไม่ต้องใส่ `$` ตอนใช้งาน

---

## 4. ตัวแปร: `let` vs `const` vs `var` (PHP มีแค่ $var)

ใน PHP ทุกตัวแปรใช้ `$` หมด แต่ใน JS ต้องเลือก:

```js
const PI = 3.14;      // ค่าคงที่ เปลี่ยนไม่ได้ (เหมือน define() ใน PHP)
let age = 25;         // เปลี่ยนค่าได้ (เหมือน $age ปกติ)
var old = "หลีกเลี่ยง"; // ของเก่า อย่าใช้ (มีปัญหา scope)
```

**กฎเกณฑ์:** เริ่มต้นใช้ `const` เสมอ ถ้าต้องเปลี่ยนค่าค่อยเปลี่ยนเป็น `let`

---

## 5. Global Object ที่ต้องรู้

Node.js มี global objects ให้ใช้ทันที (ไม่ต้อง import):

| Object        | ไว้ทำอะไร                       | เทียบกับ PHP                  |
| ------------- | ------------------------------- | ----------------------------- |
| `console`     | พิมพ์ออก terminal               | `echo` / `print_r`            |
| `process`     | ข้อมูล process ปัจจุบัน         | `$argv`, `$_ENV`              |
| `__dirname`   | path ของโฟลเดอร์ปัจจุบัน        | `__DIR__`                     |
| `__filename`  | path ของไฟล์ปัจจุบัน            | `__FILE__`                    |
| `require()`   | โหลดไฟล์/module อื่น (บท 2)     | `include` / `require`         |

---

## 🎯 แบบฝึกหัดบทนี้

1. รัน `node 01-hello.js` ดูผลลัพธ์
2. รัน `node 02-variables.js` และลองแก้ค่าตัวแปร
3. รัน `node 03-globals.js` เพื่อดู global objects
4. **Challenge:** สร้างไฟล์ `04-myinfo.js` ที่พิมพ์ชื่อ อายุ และ hobby ของคุณออกมา
