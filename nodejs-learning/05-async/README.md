# บทที่ 5: Async Programming ⚡ (บทสำคัญที่สุด!)

> เป้าหมาย: เข้าใจ asynchronous programming ซึ่งเป็น **ความต่างหลัก** ระหว่าง PHP กับ Node.js

---

## 1. ทำไมต้อง Async? (เหตุผลที่ Node.js เร็ว)

### PHP แบบ Synchronous (รอจนเสร็จ)
```php
// PHP: โค้ดรอจนกว่างานจะเสร็จ แล้วค่อยทำบรรทัดต่อไป
$content1 = file_get_contents("https://slow-api.com/1");  // ⏳ รอ 1 วินาที
$content2 = file_get_contents("https://slow-api.com/2");  // ⏳ รอ 1 วินาที
echo "เสร็จแล้ว";  // รวม 2 วินาที
```

**ปัญหา:** ตอนรอ API ตัว process ก็ยืนเฉยๆ CPU ไม่ได้ทำงาน → สิ้นเปลือง!

### Node.js แบบ Asynchronous (ไม่รอ!)
```js
// Node.js: สั่งงานแล้วทำอย่างอื่นต่อไป พองานเสร็จค่อยมาจัดการ
fetch("https://slow-api.com/1").then(r1 => console.log(r1));  // สั่งแล้ว ไม่รอ
fetch("https://slow-api.com/2").then(r2 => console.log(r2));  // สั่งเลย
console.log("สั่งครบแล้ว รอผลลัพธ์อยู่...");  // พิมพ์ทันที!
// ทั้งสอง request ไปพร้อมกัน → ใช้เวลา 1 วินาที ไม่ใช่ 2 วินาที
```

> 🎯 **นี่คือเหตุผลที่ Node.js เก่งเรื่อง I/O** (อ่านไฟล์, เรียก API, คุยกับ database)
> ตอนรอ I/O มันไปทำ request อื่นได้ → ประหยัดเวลามาก

---

## 2. วิวัฒนาการของ Async ใน JavaScript (3 ยุค)

| ยุค | วิธีเขียน              | ระดับความยาก |
| --- | ---------------------- | ------------ |
| 1   | Callbacks              | 🔥 ยาก (Callback Hell) |
| 2   | Promises               | 😐 ปานกลาง  |
| 3   | async/await            | 😊 ง่ายสุด (เหมือนเขียน sync) |

---

## 3. ยุคที่ 1: Callbacks (อ่านเข้าใจ แต่อย่าใช้!)

Callback = ส่งฟังก์ชันเป็น parameter เพื่อให้ "กลับมาเรียก" เมื่องานเสร็จ

```js
// แบบซิงโครนัส (เหมือน PHP) — รอจนเสร็จ
const data = fs.readFileSync('file.txt');
console.log(data);

// แบบ async (Node.js) — ส่ง callback ไป
fs.readFile('file.txt', (err, data) => {
  // ฟังก์ชันนี้ถูกเรียกเมื่ออ่านไฟล์เสร็จ
  if (err) throw err;
  console.log(data);
});
console.log("อ่านไฟล์เริ่มแล้ว แต่บรรทัดนี้พิมพ์ก่อน!");
```

### 😱 Callback Hell (ปัญหา)
```js
// ทำงานหลายขั้นตอนที่ต้องรอกัน → ซ้อนกันเป็นพีระมิด!
getUser(1, (user) => {
  getOrders(user.id, (orders) => {
    getOrderItems(orders[0].id, (items) => {
      getProductDetails(items[0].productId, (product) => {
        console.log(product);  // 😱 ซ้อน 4 ชั้น!
      });
    });
  });
});
```

> 💡 ปัญหานี้ทำให้คนสร้าง **Promise** ขึ้นมาแก้

---

## 4. ยุคที่ 2: Promises (ดีขึ้น แต่ยังยาว)

Promise = "คำสัญญา" ว่าจะมีผลลัพธ์ในอนาคต (สำเร็จ `resolve` หรือล้มเหลว `reject`)

```js
// สร้าง Promise
const myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    const success = true;
    if (success) {
      resolve("สำเร็จ!");    // เหมือน return ค่าปกติ
    } else {
      reject("ล้มเหลว!");   // เหมือน throw error
    }
  }, 1000);
});

// ใช้ Promise ด้วย .then() / .catch()
myPromise
  .then((result) => console.log(result))   // "สำเร็จ!"
  .catch((error) => console.log(error));   // จัดการ error
```

### Promise แก้ Callback Hell
```js
// ใช้ .then() แทนการซ้อน → อ่านง่ายขึ้น
getUser(1)
  .then(user => getOrders(user.id))
  .then(orders => getOrderItems(orders[0].id))
  .then(items => getProductDetails(items[0].productId))
  .then(product => console.log(product))
  .catch(err => console.log("Error:", err));  // ดัก error ที่เดียว
```

### วิธีรอ Promise หลายตัวพร้อมกัน (parallel)
```js
// Promise.all = รอทุกตัวเสร็จ (เหมือนจะเสร็จพร้อมกัน → เร็วมาก!)
Promise.all([
  fetch('https://api.com/users'),
  fetch('https://api.com/products'),
  fetch('https://api.com/orders'),
])
.then(([users, products, orders]) => {
  console.log(users, products, orders);
});
```

---

## 5. ยุคที่ 3: async/await ⭐ (ใช้แบบนี้!)

`async/await` ทำให้โค้ด async **อ่านเหมือนโค้ด sync** — เข้าใจง่ายที่สุด

```js
// async/await — เขียนแบบเรียงบรรทัดธรรมดา แต่ได้ประสิทธิภาพ async
async function getData() {
  try {
    const user = await getUser(1);           // ⭐ await = รอผลลัพธ์
    const orders = await getOrders(user.id);
    const items = await getOrderItems(orders[0].id);
    const product = await getProductDetails(items[0].productId);
    console.log(product);
  } catch (err) {
    console.log("Error:", err);   // try/catch จัดการ error เหมือน PHP
  }
}
```

> 🎉 เทียบกับ PHP: เขียนแบบเดียวกับ `file_get_contents()` แต่ได้ประสิทธิภาพ async!

### กฎสำคัญของ async/await
1. `await` ใช้ได้ **เฉพาะในฟังก์ชัน `async`** เท่านั้น
2. ฟังก์ชันที่มี `async` **จะ return Promise เสมอ**
3. ใช้ `try/catch` ดัก error (เหมือน PHP)

```js
async function fetchUser(id) {
  // ฟังก์ชันนี้ return Promise โดยอัตโนมัติ
  const response = await fetch(`/api/users/${id}`);
  return response.json();
}

// เรียกใช้
fetchUser(1).then(user => console.log(user));
// หรือจากใน async อื่น:
// const user = await fetchUser(1);
```

---

## 6. การรอหลายงานพร้อมกัน (เร็วกว่า!)

```js
// ❌ ผิด: await ทีละตัว → ช้า (รอ 3 วินาที)
async function slow() {
  const a = await fetch('/api/a');  // 1 วินาที
  const b = await fetch('/api/b');  // 1 วินาที
  const c = await fetch('/api/c');  // 1 วินาที
  // รวม 3 วินาที
}

// ✅ ถูก: Promise.all → เร็ว (รอ 1 วินาที)
async function fast() {
  const [a, b, c] = await Promise.all([
    fetch('/api/a'),
    fetch('/api/b'),
    fetch('/api/c'),
  ]);
  // รวม 1 วินาที (ทำพร้อมกัน!)
}
```

---

## 7. การใช้ async ใน Express route

```js
// ⚠️ Express route ที่ใช้ async ต้องดัก error เอง
app.get('/api/users/:id', async (req, res) => {
  try {
    const user = await db.findUser(req.params.id);  // รอ database
    if (!user) return res.status(404).json({ error: 'ไม่พบ' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
```

> 💡 Express เวอร์ชัน 5 จะจัดการ async error อัตโนมัติ แต่ตอนนี้ (v4) ต้อง try/catch เอง หรือใช้ library `express-async-errors`

---

## 🎯 แบบฝึกหัดบทนี้

1. รัน `node 01-callback.js` — เห็นปัญหา callback hell
2. รัน `node 02-promise.js` — เห็นว่า promise แก้ปัญหายังไง
3. รัน `node 03-async-await.js` — เห็นว่า async/await อ่านง่ายสุด
4. รัน `node 04-parallel.js` — เห็นความเร็วของ Promise.all
5. **Challenge:** แปลง callback ใน `01-callback.js` เป็น async/await
