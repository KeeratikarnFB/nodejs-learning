# บทที่ 3: NPM และ package.json 📦

> เป้าหมาย: ทำความเข้าใจ npm ซึ่งเทียบได้กับ **Composer** ของ PHP

---

## 1. NPM คืออะไร? (เปรียบเทียบกับ Composer)

|                    | PHP (Composer)                    | Node.js (npm)                      |
| ------------------ | --------------------------------- | ---------------------------------- |
| **คลังแพ็กเกจ**    | packagist.org                     | npmjs.com                          |
| **ไฟล์ config**    | `composer.json`                   | `package.json`                     |
| **ไฟล์ล็อค**       | `composer.lock`                   | `package-lock.json`                |
| **โฟลเดอร์เก็บ**   | `vendor/`                         | `node_modules/`                    |
| **คำสั่งติดตั้ง**  | `composer require pkg`            | `npm install pkg`                  |
| **autoload**       | `require 'vendor/autoload.php'`   | `require('pkg')` (อัตโนมัติ)       |
| **install ทั้งหมด**| `composer install`                | `npm install`                      |

> 💡 ถ้าคุณเคยใช้ Composer มาแล้ว npm จะคุ้นเคยมาก!

---

## 2. สร้างโปรเจกต์ใหม่ (`npm init`)

### PHP Composer
```bash
composer init   # สร้าง composer.json แบบโต้ตอบ
```

### Node.js npm
```bash
mkdir my-app && cd my-app
npm init        # สร้าง package.json แบบโต้ตอบ
npm init -y     # สร้างแบบรวดเร็ว ใช้ค่า default ทั้งหมด
```

ผลลัพธ์คือไฟล์ `package.json`:
```json
{
  "name": "my-app",
  "version": "1.0.0",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "keywords": [],
  "author": "",
  "license": "ISC"
}
```

---

## 3. ฟิลด์สำคัญใน package.json

```jsonc
{
  "name": "my-app",           // ชื่อโปรเจกต์ (ต้องเป็น lowercase, ไม่มีช่องว่าง)
  "version": "1.0.0",         // เวอร์ชัน (semantic versioning)
  "description": "...",       // คำอธิบาย
  "main": "index.js",         // ไฟล์หลัก (entry point)
  "scripts": {                // ⭐ คำสั่งลัด (เหมือน Makefile)
    "start": "node index.js",
    "dev": "nodemon index.js"
  },
  "dependencies": {           // ⭐ แพ็กเกจที่จำเป็นตอน production
    "express": "^4.18.0"
  },
  "devDependencies": {        // ⭐ แพ็กเกจที่ใช้ตอนพัฒนาเท่านั้น
    "nodemon": "^3.0.0"
  }
}
```

### 🔥 `scripts` คือเรื่องสำคัญที่ PHP ไม่มี
```bash
npm run start    # รัน node index.js
npm run dev      # รัน nodemon index.js
npm test         # รัน tests
```
> เปรียบเหมือน "Makefile" ในตัว ช่วยให้ไม่ต้องพิมพ์คำสั่งยาวๆ ซ้ำ

---

## 4. ติดตั้งแพ็กเกจ

### PHP Composer
```bash
composer require monolog/monolog              # prod dependency
composer require --dev phpunit/phpunit        # dev dependency
```

### Node.js npm
```bash
npm install express                           # prod dependency (เก็บใน dependencies)
npm install --save-dev nodemon                # dev dependency (เก็บใน devDependencies)
npm install -D nodemon                        # ย่อของบรรทัดบน
npm i express                                 # ย่อของ install
```

หลังติดตั้ง `package.json` จะอัปเดตอัตโนมัติ:
```jsonc
{
  "dependencies": {
    "express": "^4.18.2"   // ^ = เวอร์ชัน 4.x.x (minor update ได้)
  }
}
```

### 📌 สัญลักษณ์เวอร์ชัน (Semantic Versioning)
```
^4.18.2   →  รับ 4.x.x (minor และ patch อัปเดตได้, major ไม่ได้)
~4.18.2   →  รับ 4.18.x (patch เท่านั้น)
4.18.2    →  ตรงเป๊ะ (ไม่อัปเดต)
*         →  อะไรก็ได้ (อันตราย อย่าใช้)
```

---

## 5. การใช้งานแพ็กเกจที่ติดตั้ง

```bash
npm install lodash              # ติดตั้ง lodash (utility library)
```

```js
// index.js
const _ = require('lodash');    // โหลดเข้ามา (ไม่ต้องมี ./)

const numbers = [1, 2, 3, 4, 5];
console.log(_.sum(numbers));            // 15
console.log(_.chunk(numbers, 2));       // [[1,2], [3,4], [5]]
console.log(_.reverse([...numbers]));   // [5,4,3,2,1]
```

---

## 6. ไฟล์ที่ต้องรู้จัก

### `.gitignore` (ต้องมี!)
```
node_modules/     # ไม่ต้อง commit (ใหญ่มาก!)
.env              # ไฟล์ secret (password, API key)
```
> เหมือน PHP ที่ไม่ commit `vendor/` ครับ

### `package-lock.json`
- เก็บเวอร์ชันที่แน่นอนของทุก dependency (รวม sub-dependency)
- **ต้อง commit** เพื่อให้ทุกคนในทีมได้เวอร์ชันเดียวกัน
- เหมือน `composer.lock` ของ PHP

### `.env` (environment variables)
```
DATABASE_URL=mysql://user:pass@localhost:3306/db
JWT_SECRET=mysecret
PORT=3000
```
ใช้กับแพ็กเกจ `dotenv`:
```js
require('dotenv').config();
console.log(process.env.DATABASE_URL);
```
เหมือน `.env` + `vlucas/phpdotenv` ของ PHP

---

## 7. คำสั่ง npm ที่ใช้บ่อย

| คำสั่ง                | สิ่งที่ทำ                                  |
| --------------------- | ------------------------------------------ |
| `npm init -y`         | สร้าง package.json ด่วน                    |
| `npm install` หรือ `npm i` | ติดตั้งทุกอย่างตาม package.json      |
| `npm install pkg`     | ติดตั้งแพ็กเกจใหม่                          |
| `npm install --save-dev pkg` | ติดตั้งแบบ dev only                  |
| `npm uninstall pkg`   | ลบแพ็กเกจ                                   |
| `npm update`          | อัปเดตแพ็กเกจทั้งหมด                        |
| `npm run <script>`    | รัน script ที่กำหนดใน package.json          |
| `npm list`            | ดูแพ็กเกจที่ติดตั้งไว้                       |
| `npm outdated`        | ดูแพ็กเกจที่มีเวอร์ชันใหม่                  |

---

## 8. แพ็กเกจยอดนิยมที่ Full Stack Developer ควรรู้

| แพ็กเกจ              | ไว้ทำอะไร                          | เทียบ PHP                       |
| -------------------- | ---------------------------------- | ------------------------------- |
| **express**          | Web framework (routing, middleware)| Laravel / Symfony               |
| **nodemon**          | Restart server อัตโนมัติตอนพัฒนา  | (ไม่มีใน PHP)                   |
| **dotenv**           | โหลด .env                          | vlucas/phpdotenv                |
| **mysql2** / **pg**  | เชื่อม database                    | PDO                             |
| **prisma**           | ORM สมัยใหม่                       | Eloquent (Laravel)              |
| **jsonwebtoken**     | JWT authentication                 | firebase/php-jwt                |
| **bcrypt**           | hash password                      | password_hash()                 |
| **joi** / **zod**    | validation                         | Respect/Validation              |
| **winston**          | logging                            | Monolog                         |
| **axios**            | เรียก API ภายนอก                  | Guzzle                          |
| **lodash**           | utility functions                  | Underscore / ฟังก์ชัน array ของ PHP |

---

## 🎯 แบบฝึกหัดบทนี้ (อยู่ในโฟลเดอร์ 03-npm)

1. `cd 03-npm`
2. `npm install` (ติดตั้ง dependencies ที่เตรียมไว้)
3. รัน `npm start` → จะเห็นว่า lodash และ chalk ทำงาน
4. **Challenge:** ลองติดตั้ง `npm install moment` แล้วใช้จัดรูปแบบวันที่
