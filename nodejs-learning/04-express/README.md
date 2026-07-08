# บทที่ 4: HTTP Server และ Express 🌐

> เป้าหมาย: สร้าง web server รับ request ส่ง response — เทียบได้กับการทำ routing ใน PHP

---

## 1. ความต่างคือ: PHP ต้องมี Apache, Node.js เป็น server เอง

### โครงสร้าง PHP (แบบเดิม)
```
Browser → Apache/Nginx → PHP (แปล .php) → Response
```
คุณไม่ต้องเขียน code รับ connection เอง Apache ทำให้

### โครงสร้าง Node.js
```
Browser → Node.js (เป็น server เอง) → Response
```
คุณเขียน code รับ connection เอง ทำให้ควบคุมได้ละเอียดกว่า

---

## 2. สร้าง Server ด้วย built-in `http` (ไม่ต้องติดตั้งอะไร)

```js
// server-raw.js
const http = require('http');

const server = http.createServer((req, res) => {
  // req = request ที่เข้ามา (เหมือน $_GET, $_POST, $_SERVER รวมกัน)
  // res = response ที่จะส่งกลับ

  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello World');
});

server.listen(3000, () => {
  console.log('Server รันที่ http://localhost:3000');
});
```

ลองรันแล้วเปิด `http://localhost:3000` ใน browser

> ⚠️ แต่เขียนแบบนี้ทุก route จะวุ่นวายมาก จึงนิยมใช้ **Express**

---

## 3. Express.js — Web Framework (เทียบ Laravel เบาๆ)

Express คือ framework ที่ทำให้การสร้าง server **ง่ายขึ้นมาก**:
- Routing ง่าย (เหมือน Laravel routes)
- จัดการ middleware (เหมือน Laravel middleware)
- รองรับ JSON, params, query string สะดวก

### ติดตั้ง Express
```bash
npm install express
```

### Hello World ใน Express
```js
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(3000, () => {
  console.log('Server รันที่ http://localhost:3000');
});
```

เทียบกับ PHP ที่ต้องเขียนแยกหลายไฟล์ + ตั้งค่า Apache — Express ทำได้ใน 10 บรรทัด!

---

## 4. Routing (เทียบกับ Laravel/PHP routing)

### PHP (Laravel)
```php
// routes/web.php
Route::get('/users', [UserController::class, 'index']);
Route::post('/users', [UserController::class, 'store']);
Route::put('/users/{id}', [UserController::class, 'update']);
Route::delete('/users/{id}', [UserController::class, 'destroy']);
```

### Node.js (Express)
```js
app.get('/users', (req, res) => { ... });
app.post('/users', (req, res) => { ... });
app.put('/users/:id', (req, res) => { ... });
app.delete('/users/:id', (req, res) => { ... });

// CRUD = Create (POST), Read (GET), Update (PUT), Delete (DELETE)
```

| HTTP Method | การใช้งาน          | Express method     |
| ----------- | ------------------ | ------------------ |
| GET         | ดึงข้อมูล          | `app.get()`        |
| POST        | สร้างใหม่          | `app.post()`       |
| PUT/PATCH   | แก้ไข              | `app.put()` / `app.patch()` |
| DELETE      | ลบ                 | `app.delete()`     |

---

## 5. รับข้อมูลจาก Request (เปรียบเทียบกับ PHP superglobals)

| ข้อมูล                 | PHP                       | Express                        |
| ---------------------- | ------------------------- | ------------------------------ |
| Query string `?id=1`   | `$_GET['id']`             | `req.query.id`                 |
| URL param `/users/5`   | (ต้อง parse เอง)          | `req.params.id`                |
| POST body (form)       | `$_POST['name']`          | `req.body.name` *(ต้องมี middleware)* |
| JSON body              | `json_decode(file_get_contents('php://input'))` | `req.body` *(อัตโนมัติ)* |
| Header                 | `$_SERVER['HTTP_X_TOKEN']`| `req.headers['x-token']`       |
| Cookie                 | `$_COOKIE['session']`     | `req.cookies.session` *(ต้องมี middleware)* |

### ตัวอย่าง
```js
// GET /users/5?active=true
app.get('/users/:id', (req, res) => {
  console.log(req.params.id);    // "5"  (จาก URL)
  console.log(req.query.active); // "true" (จาก ?active=true)
});
```

---

## 6. Middleware — แนวคิดสำคัญของ Express

Middleware = ฟังก์ชันที่ทำงาน **"ก่อน"** request ถึง handler จริง
เหมือนกับ **Laravel middleware** ที่ทำงานก่อน controller

```js
// ทุก request จะผ่าน middleware นี้ก่อน
app.use(express.json());   // แปลง body เป็น JSON อัตโนมัติ

// สร้าง middleware เอง
function logger(req, res, next) {
  console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
  next();  // ⭐ ต้องเรียก next() ไม่งั้น request จะค้าง
}

app.use(logger);  // ใช้กับทุก route

// หรือใช้กับ route เฉพาะ
app.get('/admin', authMiddleware, (req, res) => {
  res.send('Admin page');
});
```

### Middleware built-in ที่ใช้บ่อย
```js
app.use(express.json());           // แปลง body JSON → req.body
app.use(express.urlencoded({ extended: true }));  // แปลง form data → req.body
app.use(express.static('public')); // ให้บริการไฟล์ในโฟลเดอร์ public/
```

---

## 7. ส่ง Response

```js
// ส่งข้อความ
res.send('Hello');

// ส่ง JSON (ใช้บ่อยสุดสำหรับ API)
res.json({ status: 'ok', data: users });

// ส่งพร้อม status code
res.status(201).json({ message: 'สร้างสำเร็จ' });
res.status(404).json({ error: 'ไม่พบข้อมูล' });
res.status(500).send('Server Error');

// ส่งไฟล์
res.sendFile('/path/to/file.html');

// เปลี่ยนหน้า (redirect)
res.redirect('/login');
```

---

## 8. โครงสร้างโปรเจกต์ Express ที่ดี

```
my-app/
├── package.json
├── server.js              ← entry point
├── routes/
│   ├── users.js          ← routes ของ users
│   └── products.js       ← routes ของ products
├── controllers/          ← logic การทำงาน
│   └── userController.js
├── middleware/           ← middleware เอง
│   └── auth.js
├── models/               ← โครงสร้างข้อมูล (ถ้าใช้ DB)
└── public/               ← ไฟล์ static (CSS, JS, image)
```

> 💡 โครงสร้างนี้คล้ายกับ MVC ของ Laravel เลย!

---

## 🎯 แบบฝึกหัดบทนี้

1. `cd 04-express` แล้ว `npm install`
2. `npm run dev` (จะใช้ nodemon รีสตาร์ทอัตโนมัติตอนแก้โค้ด)
3. เปิดไฟล์ `server.js` ดูตัวอย่าง routing ทั้งหมด
4. ทดสอบด้วย browser:
   - `http://localhost:3000/`
   - `http://localhost:3000/users/5?active=true`
   - `http://localhost:3000/api/products`
5. ทดสอบ POST ด้วยคำสั่ง curl (มีในไฟล์ server.js)

### Challenge
สร้าง route ใหม่ `GET /products/:category` ที่กรองสินค้าตามหมวดหมู่
