// ============================================================
// 02-variables.js — ตัวแปรใน Node.js (เปรียบเทียบกับ PHP)
// ============================================================
// วิธีรัน: node 01-basics/02-variables.js
// ============================================================

// ---- 1. การประกาศตัวแปร ----
// PHP: $name = "สมชาย";
// JS:  เลือกระหว่าง const / let
const name = "สมชาย";     // ค่าคงที่ กำหนดแล้วเปลี่ยนไม่ได้
let age = 30;             // ค่าเปลี่ยนได้
// var oldStyle = "อย่าใช้"; // ของเก่า มีปัญหา scope อย่าใช้

console.log(name, age);

// ---- 2. const กับ let ต่างกันยังไง? ----
// const: กำหนดครั้งเดียว
const PI = 3.14;
// PI = 3.15;  // ❌ Error: Assignment to constant variable

// let: เปลี่ยนค่าได้
let score = 100;
score = 95;  // ✅ ปกติ
console.log("คะแนนใหม่:", score);

// ---- 3. ประเภทข้อมูล (PHP กับ JS เหมือนกันเกือบหมด) ----
// PHP: $text = "ข้อความ";   → string
// JS:  string
const text = "ข้อความ";

// PHP: $count = 42;          → int
// JS:  number (รวม int และ float เป็น number อย่างเดียว)
const count = 42;

// PHP: $price = 19.99;       → float
// JS:  number (เหมือนกัน)
const price = 19.99;

// PHP: $isReady = true;      → bool
// JS:  boolean (true/false)
const isReady = true;

// PHP: $items = [1, 2, 3];   → array
// JS:  array (ใช้ [] เหมือนกัน)
const items = [1, 2, 3];

// PHP: $user = ["name"=>"A"]; → associative array
// JS:  object (ใช้ {} แทน associative array ของ PHP)
const user = { name: "A", age: 25 };

// PHP: $nothing = null;      → NULL
// JS:  null หรือ undefined (ต่างกันเล็กน้อย)
const nothing = null;
let notDefined;  // undefined (ไม่ได้กำหนดค่า)

console.log(typeof text);      // "string"
console.log(typeof count);     // "number"
console.log(typeof isReady);   // "boolean"
console.log(typeof user);      // "object"
console.log(typeof nothing);   // "object" (เป็น historical bug ของ JS)

// หมวด "เท่ากับ" (Equality)
    == (เท่ากับแบบหละหลวม): JavaScript จะพยายามเป็นคนใจดี "แอบแปลงประเภทข้อมูล" (Type Coercion)
        ให้มันเหมือนกันก่อน แล้วค่อยเทียบค่า ซึ่งความใจดีนี้แหละครับที่มักจะสร้างบั๊กประหลาดๆ
    === (เท่ากับแบบเข้มงวด): JavaScript จะตรวจสอบ "ทั้งค่า และ ประเภทข้อมูล (Data Type)" ทุกอย่างต้องเป๊ะถึงจะยอมให้ผ่าน

// ---- 4. ตัวดำเนินการ (Operators) ----
// ตัวเลข: เหมือน PHP เป๊ะ (+, -, *, /, %)
console.log("5 + 3 =", 5 + 3);   // 8
console.log("10 / 3 =", 10 / 3); // 3.333... (JS หารได้ทศนิยมเลย ไม่ใช่ int division)

// PHP เปรียบเทียบ:  "5" == 5  เป็น true (loose comparison)
// JS เปรียบเทียบ:   "5" == 5  เป็น true (มี coercion บ้าง)
//                   "5" === 5 เป็น false (เทียบทั้งค่าและ type)
// 💡 กฎทอง: ใช้ === เสมอ อย่าใช้ == ใน JS
console.log('"5" == 5 :', "5" == 5);   // true  (ห้ามใช้!)
console.log('"5" === 5 :', "5" === 5); // false (ควรใช้แบบนี้)

// ---- 5. Template literals (ต่อ string แบบใหม่) ----
// PHP:  "สวัสดี $name อายุ $age"
// JS:   `สวัสดี ${name} อายุ ${age}`  ← ใช้ backtick ` ` ไม่ใช่ " "
const greeting = `สวัสดีคุณ ${name}, อายุ ${age} ปี`;
console.log(greeting);

// ข้อดี: ขึ้นบรรทัดได้เลย ไม่ต้อง \n
const multiLine = `
บรรทัดที่ 1
บรรทัดที่ 2
บรรทัดที่ 3
`;
console.log(multiLine);

// ============================================================
// 🎯 แบบฝึกหัด: ลองเพิ่มโค้ดที่จุดนี้
// 1. สร้างตัวแปรเก็บชื่อ-นามสกุล อายุ และ hobby ของคุณ
// 2. พิมพ์ออกมาเป็นประโยคสวยๆ ด้วย template literal
// ============================================================
