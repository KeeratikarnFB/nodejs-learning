@extends('layouts.app')
@section('title', 'Dashboard - Finance Tracker')

@section('content')
<div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
    <!-- รายรับ -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div class="flex items-center justify-between">
            <div>
                <p class="text-sm text-gray-500">รายรับเดือนนี้</p>
                <p id="total-income" class="text-2xl font-bold text-green-600 mt-1">0.00 ฿</p>
            </div>
            <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-2xl">📈</div>
        </div>
    </div>
    <!-- รายจ่าย -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div class="flex items-center justify-between">
            <div>
                <p class="text-sm text-gray-500">รายจ่ายเดือนนี้</p>
                <p id="total-expense" class="text-2xl font-bold text-red-600 mt-1">0.00 ฿</p>
            </div>
            <div class="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-2xl">📉</div>
        </div>
    </div>
    <!-- คงเหลือ -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div class="flex items-center justify-between">
            <div>
                <p class="text-sm text-gray-500">คงเหลือ</p>
                <p id="balance" class="text-2xl font-bold text-blue-600 mt-1">0.00 ฿</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-2xl">💎</div>
        </div>
    </div>
</div>

<!-- เพิ่มรายรับ/รายจ่ายด่วน -->
<div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
    <h2 class="text-lg font-semibold text-gray-800 mb-4">➕ เพิ่มรายการ</h2>
    <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
        <select id="type" class="rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
            <option value="income">💰 รายรับ</option>
            <option value="expense">💸 รายจ่าย</option>
        </select>
        <input type="text" id="title" placeholder="ชื่อรายการ" class="rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
        <input type="number" id="amount" placeholder="จำนวนเงิน" class="rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
        <input type="text" id="category" placeholder="หมวดหมู่" class="rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
        <div class="flex gap-2">
            <input type="date" id="date" class="rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 flex-1">
            <button onclick="addTransaction()" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium">บันทึก</button>
        </div>
    </div>
</div>

<!-- รายการล่าสุด -->
<div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
    <h2 class="text-lg font-semibold text-gray-800 mb-4">📋 รายการล่าสุด</h2>
    <div id="recent-transactions" class="space-y-3">
        <p class="text-gray-400 text-center py-8">กำลังโหลด...</p>
    </div>
</div>
@endsection

@push('scripts')
<script>
    document.addEventListener('DOMContentLoaded', async () => {
        document.getElementById('date').valueAsDate = new Date();
        await loadSummary();
    });

    async function loadSummary() {
        const data = await apiCall('/api/transactions/summary');
        document.getElementById('total-income').textContent = parseFloat(data.total_income).toLocaleString('th-TH', { minimumFractionDigits: 2 }) + ' ฿';
        document.getElementById('total-expense').textContent = parseFloat(data.total_expense).toLocaleString('th-TH', { minimumFractionDigits: 2 }) + ' ฿';
        const balance = data.balance;
        const balanceEl = document.getElementById('balance');
        balanceEl.textContent = (balance >= 0 ? '' : '-') + Math.abs(parseFloat(balance)).toLocaleString('th-TH', { minimumFractionDigits: 2 }) + ' ฿';
        balanceEl.className = `text-2xl font-bold mt-1 ${balance >= 0 ? 'text-blue-600' : 'text-red-600'}`;

        const container = document.getElementById('recent-transactions');
        if (data.recent_transactions.length === 0) {
            container.innerHTML = '<p class="text-gray-400 text-center py-8">ยังไม่มีรายการ</p>';
            return;
        }
        container.innerHTML = data.recent_transactions.map(t => `
            <div class="flex items-center justify-between p-3 rounded-lg ${t.type === 'income' ? 'bg-green-50' : 'bg-red-50'}">
                <div class="flex items-center gap-3">
                    <span class="text-xl">${t.type === 'income' ? '💰' : '💸'}</span>
                    <div>
                        <p class="font-medium text-gray-800">${t.title}</p>
                        <p class="text-sm text-gray-500">${t.category || '-'} · ${t.date}</p>
                    </div>
                </div>
                <div class="text-right">
                    <p class="font-semibold ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}">${t.type === 'income' ? '+' : '-'}${parseFloat(t.amount).toLocaleString('th-TH', { minimumFractionDigits: 2 })} ฿</p>
                    <button onclick="deleteTransaction(${t.id})" class="text-xs text-red-400 hover:text-red-600">ลบ</button>
                </div>
            </div>
        `).join('');
    }

    async function addTransaction() {
        const type = document.getElementById('type').value;
        const title = document.getElementById('title').value;
        const amount = document.getElementById('amount').value;
        const category = document.getElementById('category').value || 'อื่นๆ';
        const date = document.getElementById('date').value;

        if (!title || !amount || !date) {
            showToast('กรุณากรอกข้อมูลให้ครบ', 'error');
            return;
        }

        await apiCall('/api/transactions', 'POST', { type, title, amount: parseFloat(amount), category, date });
        document.getElementById('title').value = '';
        document.getElementById('amount').value = '';
        showToast('บันทึกรายการสำเร็จ!');
        await loadSummary();
    }

    async function deleteTransaction(id) {
        if (!confirm('ต้องการลบรายการนี้?')) return;
        await apiCall(`/api/transactions/${id}`, 'DELETE');
        showToast('ลบรายการสำเร็จ');
        await loadSummary();
    }
</script>
@endpush
