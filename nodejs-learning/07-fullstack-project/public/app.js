// ============================================================
// app.js — Frontend JavaScript: เรียก API และ render UI
// ============================================================
// นี่คือ JS ฝั่ง browser (ใช้ fetch API)
// เปรียบเทียบกับ PHP + jQuery AJAX:
//   PHP:  $.ajax({ url: '/api/tasks', method: 'GET', success: fn })
//   JS:   fetch('/api/tasks').then(r => r.json()).then(fn)
//
// 💡 fetch() เป็น built-in API ของ browser (ตั้งแต่ ES6)
//    ไม่ต้องติดตั้ง jQuery หรือ axios
// ============================================================

const API_URL = "/api/tasks";   // เพราะ frontend อยู่ที่ same server
let currentFilter = "all";       // ตัวกรองปัจจุบัน

// ---- 1. โหลดงานทั้งหมด ----
// เหมือน: $.get('/api/tasks', fn)
async function loadTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = '<div class="loading">กำลังโหลด...</div>';

  try {
    const res = await fetch(API_URL);
    const json = await res.json();

    if (!json.success) throw new Error(json.error);

    const tasks = json.data;
    renderTasks(tasks);
    updateStats(tasks);
  } catch (err) {
    taskList.innerHTML = `<div class="empty-state"><div class="emoji">😵</div><p>โหลดไม่สำเร็จ: ${err.message}</p></div>`;
  }
}

// ---- 2. สร้างงานใหม่ ----
// เหมือน: $.post('/api/tasks', { title, description }, fn)
async function addTask() {
  const titleInput = document.getElementById("taskTitle");
  const descInput = document.getElementById("taskDesc");
  const title = titleInput.value.trim();
  const description = descInput.value.trim();

  if (!title) {
    showToast("กรุณาใส่ชื่องาน", "error");
    titleInput.focus();
    return;
  }

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // JSON.stringify = เหมือน JSON.stringify() ใน PHP
      body: JSON.stringify({ title, description }),
    });

    const json = await res.json();

    if (!json.success) throw new Error(json.error);

    // เคลียร์ฟอร์ม
    titleInput.value = "";
    descInput.value = "";
    titleInput.focus();

    showToast("✅ เพิ่มงานสำเร็จ!", "success");
    loadTasks();  // โหลดใหม่
  } catch (err) {
    showToast("❌ " + err.message, "error");
  }
}

// ---- 3. ลบงาน ----
async function deleteTask(id) {
  if (!confirm("ต้องการลบงานนี้?")) return;  // confirm dialog

  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    const json = await res.json();
    if (!json.success) throw new Error(json.error);

    showToast("🗑️ ลบสำเร็จ", "success");
    loadTasks();
  } catch (err) {
    showToast("❌ " + err.message, "error");
  }
}

// ---- 4. สลับสถานะ (toggle) ----
async function toggleTask(id) {
  try {
    const res = await fetch(`${API_URL}/${id}/toggle`, { method: "PATCH" });
    const json = await res.json();
    if (!json.success) throw new Error(json.error);

    loadTasks();
  } catch (err) {
    showToast("❌ " + err.message, "error");
  }
}

// ---- 5. ตั้งค่าตัวกรอง ----
function setFilter(filter) {
  currentFilter = filter;
  // อัปเดตปุ่ม active
  document.querySelectorAll(".filter").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === filter);
  });
  loadTasks();
}

// ---- 6. Render UI ----
function renderTasks(tasks) {
  const taskList = document.getElementById("taskList");

  // กรองตาม filter
  let filtered = tasks;
  if (currentFilter === "pending") filtered = tasks.filter((t) => !t.completed);
  if (currentFilter === "completed") filtered = tasks.filter((t) => t.completed);

  // เรียงลำดับ: ยังไม่เสร็จขึ้นก่อน, ใหม่สุดขึ้นก่อน
  filtered.sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return b.id - a.id;
  });

  if (filtered.length === 0) {
    const msg =
      currentFilter === "all"
        ? "ยังไม่มีงาน เพิ่มงานใหม่ด้านบน!"
        : currentFilter === "pending"
          ? "ไม่มีงานค้างอยู่ 🎉"
          : "ยังไม่มีงานที่เสร็จ";
    taskList.innerHTML = `<div class="empty-state"><div class="emoji">📝</div><p>${msg}</p></div>`;
    return;
  }

  taskList.innerHTML = filtered
    .map((task) => {
      const date = new Date(task.createdAt).toLocaleDateString("th-TH", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
      const completedClass = task.completed ? "completed" : "";
      const checkmark = task.completed ? "✓" : "";
      const descHtml = task.description ? `<div class="task-desc">${escapeHtml(task.description)}</div>` : "";

      return `
        <div class="task-item ${completedClass}">
          <div class="task-checkbox" onclick="toggleTask(${task.id})">${checkmark}</div>
          <div class="task-info">
            <div class="task-title">${escapeHtml(task.title)}</div>
            ${descHtml}
            <div class="task-date">${date}</div>
          </div>
          <button class="task-delete" onclick="deleteTask(${task.id})" title="ลบ">✕</button>
        </div>
      `;
    })
    .join("");
}

// ---- 7. อัปเดตสถิติ ----
function updateStats(tasks) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  document.getElementById("statsText").textContent =
    `ทั้งหมด ${total} งาน | ✅ เสร็จ ${completed} | ⏳ ค้าง ${pending}`;
}

// ---- 8. Toast notification ----
function showToast(message, type = "success") {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = `toast ${type}`;
  // แสดง 3 วินาทีแล้วซ่อน
  setTimeout(() => { toast.className = "toast hidden"; }, 3000);
}

// ---- 9. Helper: ป้องกัน XSS ----
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// ---- 10. กด Enter เพื่อเพิ่มงาน ----
document.getElementById("taskTitle").addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});
document.getElementById("taskDesc").addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

// ---- เริ่มต้น: โหลดข้อมูลทันที ----
loadTasks();
