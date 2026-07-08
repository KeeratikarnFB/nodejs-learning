# บทที่ 2: Modules — การแยกไฟล์โค้ด 📦

> เป้าหมาย: ทำความเข้าใจระบบ module ของ Node.js ซึ่งเทียบได้กับ `include`/`require` ใน PHP

---

## 1. ปัญหาเดิมใน PHP (ที่ Node.js แก้ให้)

ใน PHP เวลาอยากใช้ฟังก์ชันจากไฟล์อื่น:

```php
// helpers.php
<?php
function greet($name) { return "Hello $name"; }
$secret = "password123";  // ⚠️ ปัญหา: ตัวแปรนี้ "รั่ว" ออกไปทุกที่
?>

// index.php
<?php
require 'helpers.php';
echo greet("สมชาย");     // ✅ ใช้ได้
echo $secret;             // ⚠️ ก็ใช้ได้! (ไม่ปลอดภัย)
?>
```

**ปัญหา:** PHP แบบเดิมทุกอย่างที่อยู่ในไฟล์ที่ `require` มาจะถูก "รวม" เข้าด้วยกันหมด ทำให้ตัวแปรชนกัน

---

## 2. Node.js แก้ปัญหานี้ด้วย "Module System"

ใน Node.js **ทุกไฟล์คือ module ที่แยกจากกัน** (scope ของตัวเอง)

ต้อง **ส่งออก (export)** อย่างชัดเจน ถึงจะใช้ได้ในไฟล์อื่น:

```js
// helpers.js
function greet(name) { return `Hello ${name}`; }
const secret = "password123";

// ✅ ต้อง export อย่างชัดเจน ถึงจะใช้ได้ข้างนอก
module.exports = { greet };
// secret ไม่ได้ export → ใช้ไม่ได้ข้างนอก (ปลอดภัย!)
```

```js
// index.js
const helpers = require("./helpers");   // โหลดเข้ามา
console.log(helpers.greet("สมชาย"));     // ✅ ใช้ได้
// console.log(helpers.secret);          // ❌ undefined (ไม่ได้ export)
```

---

## 3. เปรียบเทียบระบบ Module

| สิ่งที่ทำ            | PHP                       | Node.js (CommonJS)                    |
| ------------------- | ------------------------- | ------------------------------------- |
| โหลดไฟล์อื่น        | `require 'file.php'`      | `require('./file.js')`                |
| โหลดแพ็กเกจ        | `require 'vendor/autoload.php'` | `require('express')`               |
| ส่งฟังก์ชันออกไป   | (อัตโนมัติ)               | `module.exports = ...`                |
| ส่งแบบเจาะจง        | -                         | `exports.fn = ...`                    |
| ประกาศ class        | `class Foo {}`            | `class Foo {}` + `module.exports`     |

---

## 4. รูปแบบการ export ที่ใช้บ่อย

### แบบที่ 1: Export หลายสิ่งพร้อมกัน (object)
```js
// math.js
module.exports = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  PI: 3.14,
};

// index.js
const math = require('./math');
math.add(2, 3);       // 5
```

### แบบที่ 2: Export อันเดียว (default export)
```js
// logger.js
module.exports = function(msg) {
  console.log(`[LOG] ${msg}`);
};

// index.js
const log = require('./logger');
log("Hello");
```

### แบบที่ 3: เพิ่มทีละอัน
```js
// utils.js
exports.formatDate = function(d) { ... };
exports.validate = function(x) { ... };
// เทียบเท่า module.exports = { formatDate, validate }
```

---

## 5. CommonJS vs ES Modules (สองระบบที่ต้องรู้จัก)

Node.js มี **2 ระบบ** module อยู่คู่กัน:

| ระบบ        | ไวยากรณ์                              | ใช้เมื่อไหร่                  |
| ----------- | ------------------------------------- | ----------------------------- |
| **CommonJS** | `require()` / `module.exports`        | Node.js ดั้งเดิม (เก่าแต่เป็นหลัก) |
| **ES Modules** | `import` / `export`                   | มาตรฐานใหม่ (เหมือน React)   |

```js
// CommonJS (เก่า — ทุกบทแรกๆ ใช้แบบนี้)
const express = require('express');
module.exports = { foo };

// ES Modules (ใหม่ — ต้องตั้ง "type": "module" ใน package.json)
import express from 'express';
export const foo = ...;
export default ...;
```

> 💡 **คำแนะนำ:** เริ่มจาก CommonJS ก่อน (เพราะเป็นค่าเริ่มต้นของ Node.js) เข้าใจแล้วค่อยไป ES Modules

---

## 6. Built-in Modules (ไม่ต้องติดตั้ง มีมาให้)

Node.js มี module สำเร็จรูปให้ใช้ทันที (ไม่ต้อง `npm install`):

| Module        | ไว้ทำอะไร                  | เทียบกับ PHP                  |
| ------------- | -------------------------- | ----------------------------- |
| `fs`          | อ่าน/เขียนไฟล์             | `file_get_contents()`, `fopen()` |
| `http`        | สร้าง web server          | (PHP ใช้ Apache แทน)          |
| `path`        | จัดการ path               | `dirname()`, `basename()`     |
| `os`          | ข้อมูลระบบปฏิบัติการ      | `php_uname()`                 |
| `crypto`      | เข้ารหัส/hash              | `password_hash()`, `hash()`   |
| `url`         | parse URL                  | `parse_url()`                 |

```js
const fs = require('fs');          // built-in (ไม่มี ./ หรือ ./)
const myModule = require('./my');  // ไฟล์ของเรา (มี ./)
const express = require('express'); // จาก npm (ไม่มี ./)
```

> 💡 **กฎการดู:** มี `./` = ไฟล์เราเอง / ไม่มี = built-in หรือจาก npm

---

## 🎯 แบบฝึกหัดบทนี้

1. รัน `node 02-modules/main.js` ดูผลลัพธ์
2. เปิดไฟล์ `math.js`, `logger.js`, `main.js` ดูว่าเชื่อมกันยังไง
3. **Challenge:** สร้างไฟล์ `stringUtils.js` ที่ export ฟังก์ชัน:
   - `reverse(str)` — กลับ string
   - `countWords(str)` — นับจำนวนคำ
   แล้วเรียกใช้จาก `main.js`
