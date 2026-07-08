// ============================================================
// server.js — Express server ตัวอย่าง (เปรียบเทียบกับ PHP)
// ============================================================
// วิธีรัน:
//   cd 04-express
//   npm install
//   npm run dev     ← ใช้ nodemon (รีสตาร์ทอัตโนมัติเวลาแก้โค้ด)
//   หรือ  npm start  ← รันธรรมดา
//
// ทดสอบ:
//   เปิด browser ไปที่ http://localhost:3000
//   หรือใช้ curl (มีตัวอย่างด้านล่าง)
// ============================================================

const express = require("express");
const app = express();
const PORT = 3000;

// ---- 1. Middleware (ต้องอยู่บนสุดก่อน routes) ----
// express.json() = แปลง body ที่เป็น JSON ให้เป็น req.body
//   PHP เปรียบเทียบ: json_decode(file_get_contents("php://input"), true)
app.use(express.json());

// express.urlencoded = แปลง form data (จาก <form>) ให้เป็น req.body
//   PHP เปรียบเทียบ: $_POST
app.use(express.urlencoded({ extended: true }));

// Middleware เอง: log ทุก request (เหมือน Laravel middleware)
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next(); // ⭐ ต้องเรียก next() ไม่งั้น request จะค้าง
});

// ---- 2. ข้อมูลจำลอง (mock data แทน database) ----
let users = [
  { id: 1, name: "สมชาย", email: "somchai@example.com" },
  { id: 2, name: "สมหญิง", email: "somying@example.com" },
];

let products = [
  { id: 1, name: "เสื้อยืด", price: 299, category: "เสื้อผ้า" },
  { id: 2, name: "รองเท้า", price: 899, category: "เสื้อผ้า" },
  { id: 3, name: "หูฟัง", price: 1990, category: "อุปกรณ์" },
];

// ============================================================
// 3. ROUTES — READ (GET)
// ============================================================

// GET / — หน้าแรก
//   PHP เปรียบเทียบ:  index.php ที่ echo "..."
app.get("/", (req, res) => {
  res.send("<h1>🚀 Hello Express!</h1><p>ไปที่ <a href='/api/users'>/api/users</a></p>");
});

// GET /api/users — ดึง users ทั้งหมด
//   PHP เปรียบเทียบ:  SELECT * FROM users; → json_encode()
app.get("/api/users", (req, res) => {
  res.json(users);
});

// GET /api/users/:id — ดึง user เฉพาะ (มี URL param)
//   PHP: ต้อง parse URL เอง หรือใช้ Laravel route parameter
//   Express: req.params.id อัตโนมัติ
app.get("/api/users/:id", (req, res) => {
  const id = parseInt(req.params.id);      // จาก /users/5 → id = 5
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ error: "ไม่พบ user" });
  }
  res.json(user);
});

// GET ที่มี query string: /api/users/search?name=สม
//   PHP เปรียบเทียบ: $_GET['name']
app.get("/api/users/search", (req, res) => {
  const keyword = req.query.name;
  if (!keyword) return res.json(users);

  const filtered = users.filter((u) => u.name.includes(keyword));
  res.json(filtered);
});

// ============================================================
// 4. ROUTES — CREATE (POST)
// ============================================================

// POST /api/users — สร้าง user ใหม่
//   ทดสอบด้วย curl:
//   curl -X POST http://localhost:3000/api/users \
//        -H "Content-Type: application/json" \
//        -d '{"name":"อนุชา","email":"anucha@example.com"}'
app.post("/api/users", (req, res) => {
  // req.body = ข้อมูลที่ส่งมา (เหมือน $_POST ใน PHP)
  const { name, email } = req.body;

  // Validation ง่ายๆ (PHP เปรียบเทียบ: if (empty($name))
  if (!name || !email) {
    return res.status(400).json({ error: "ต้องมี name และ email" });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email,
  };
  users.push(newUser);

  // 201 = Created (HTTP status code สำหรับสร้างใหม่)
  res.status(201).json(newUser);
});

// ============================================================
// 5. ROUTES — UPDATE (PUT)
// ============================================================

// PUT /api/users/:id — แก้ไข user
//   curl -X PUT http://localhost:3000/api/users/1 \
//        -H "Content-Type: application/json" \
//        -d '{"name":"สมชาย ใหม่"}'
app.put("/api/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "ไม่พบ user" });
  }

  // อัปเดต: เอาของเดิมมารวมกับของใหม่ (spread operator)
  users[index] = { ...users[index], ...req.body };
  res.json(users[index]);
});

// ============================================================
// 6. ROUTES — DELETE
// ============================================================

// DELETE /api/users/:id — ลบ user
//   curl -X DELETE http://localhost:3000/api/users/1
app.delete("/api/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "ไม่พบ user" });
  }

  const deleted = users.splice(index, 1);
  res.json({ message: "ลบสำเร็จ", deleted: deleted[0] });
});

// ============================================================
// 7. Challenge: Products API (ลองทำเอง)
// ============================================================

// TODO: สร้าง route GET /api/products ที่ return products ทั้งหมด
app.get("/api/products", (req, res) => {
  res.json(products);
});

// TODO: สร้าง route GET /api/products/:category ที่กรองตามหมวดหมู่
//   ตัวอย่าง: /api/products/เสื้อผ้า → ได้เสื้อยืด, รองเท้า
app.get("/api/products/category/:category", (req, res) => {
  const category = decodeURIComponent(req.params.category);
  const filtered = products.filter((p) => p.category === category);

  if (filtered.length === 0) {
    return res.status(404).json({ error: `ไม่พบสินค้าหมวด ${category}` });
  }
  res.json(filtered);
});

// ---- 8. 404 handler (ต้องอยู่ท้ายสุด) ----
//   ถ้าไม่ตรง route ไหนเลย จะมาถึงตรงนี้
app.use((req, res) => {
  res.status(404).json({ error: `ไม่พบ route: ${req.method} ${req.url}` });
});

// ---- 9. เริ่ม server ----
app.listen(PORT, () => {
  console.log(`\n🚀 Server รันที่ http://localhost:${PORT}`);
  console.log(`   ลองเปิดดู:`);
  console.log(`   - http://localhost:${PORT}/`);
  console.log(`   - http://localhost:${PORT}/api/users`);
  console.log(`   - http://localhost:${PORT}/api/users/1`);
  console.log(`   - http://localhost:${PORT}/api/users/search?name=สม`);
  console.log(`\n   กด Ctrl+C เพื่อหยุด\n`);
});

// ============================================================
// 📌 สรุปการเปรียบเทียบ Express กับ PHP:
//
//   app.get('/users', handler)        → Laravel: Route::get('/users', ...)
//   app.post('/users', handler)       → Laravel: Route::post('/users', ...)
//   req.body                          → PHP: $_POST / json_decode(php://input)
//   req.query                         → PHP: $_GET
//   req.params.id                     → Laravel: route parameter {id}
//   res.json(data)                    → PHP: header('Content-Type: application/json'); echo json_encode($data);
//   app.use(middleware)               → Laravel: Route::middleware(...)
// ============================================================
