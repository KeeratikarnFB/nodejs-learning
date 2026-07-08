@extends('layouts/app')
@section('title', 'เครื่องคิดเลข - Finance Tracker')

@section('content')
<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
    <!-- เครื่องคิดเลข -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 class="text-lg font-semibold text-gray-800 mb-4">🔢 เครื่องคิดเลข</h2>

        <!-- จอแสดงผล -->
        <div class="bg-gray-900 rounded-xl p-4 mb-4">
            <div id="calc-expression" class="text-right text-gray-400 text-sm h-6 overflow-hidden">&nbsp;</div>
            <div id="calc-display" class="text-right text-white text-4xl font-mono font-bold">0</div>
        </div>

        <!-- ปุ่ม -->
        <div class="grid grid-cols-4 gap-2">
            <button onclick="calcClear()" class="bg-red-500 text-white py-3 rounded-lg text-lg font-bold hover:bg-red-600">C</button>
            <button onclick="calcInput('(')" class="bg-gray-200 text-gray-800 py-3 rounded-lg text-lg font-bold hover:bg-gray-300">(</button>
            <button onclick="calcInput(')')" class="bg-gray-200 text-gray-800 py-3 rounded-lg text-lg font-bold hover:bg-gray-300">)</button>
            <button onclick="calcInput('/')" class="bg-blue-500 text-white py-3 rounded-lg text-lg font-bold hover:bg-blue-600">÷</button>

            <button onclick="calcInput('7')" class="bg-gray-100 text-gray-800 py-3 rounded-lg text-lg font-bold hover:bg-gray-200">7</button>
            <button onclick="calcInput('8')" class="bg-gray-100 text-gray-800 py-3 rounded-lg text-lg font-bold hover:bg-gray-200">8</button>
            <button onclick="calcInput('9')" class="bg-gray-100 text-gray-800 py-3 rounded-lg text-lg font-bold hover:bg-gray-200">9</button>
            <button onclick="calcInput('*')" class="bg-blue-500 text-white py-3 rounded-lg text-lg font-bold hover:bg-blue-600">×</button>

            <button onclick="calcInput('4')" class="bg-gray-100 text-gray-800 py-3 rounded-lg text-lg font-bold hover:bg-gray-200">4</button>
            <button onclick="calcInput('5')" class="bg-gray-100 text-gray-800 py-3 rounded-lg text-lg font-bold hover:bg-gray-200">5</button>
            <button onclick="calcInput('6')" class="bg-gray-100 text-gray-800 py-3 rounded-lg text-lg font-bold hover:bg-gray-200">6</button>
            <button onclick="calcInput('-')" class="bg-blue-500 text-white py-3 rounded-lg text-lg font-bold hover:bg-blue-600">−</button>

            <button onclick="calcInput('1')" class="bg-gray-100 text-gray-800 py-3 rounded-lg text-lg font-bold hover:bg-gray-200">1</button>
            <button onclick="calcInput('2')" class="bg-gray-100 text-gray-800 py-3 rounded-lg text-lg font-bold hover:bg-gray-200">2</button>
            <button onclick="calcInput('3')" class="bg-gray-100 text-gray-800 py-3 rounded-lg text-lg font-bold hover:bg-gray-200">3</button>
            <button onclick="calcInput('+')" class="bg-blue-500 text-white py-3 rounded-lg text-lg font-bold hover:bg-blue-600">+</button>

            <button onclick="calcInput('0')" class="bg-gray-100 text-gray-800 py-3 rounded-lg text-lg font-bold hover:bg-gray-200 col-span-2">0</button>
            <button onclick="calcInput('.')" class="bg-gray-100 text-gray-800 py-3 rounded-lg text-lg font-bold hover:bg-gray-200">.</button>
            <button onclick="calcEquals()" class="bg-green-500 text-white py-3 rounded-lg text-lg font-bold hover:bg-green-600">=</button>
        </div>

        <button onclick="calcBackspace()" class="w-full mt-2 bg-gray-300 text-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-gray-400">⌫ ลบตัวสุดท้าย</button>
    </div>

    <!-- เพิ่มผลลัพธ์เป็นรายการ -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 class="text-lg font-semibold text-gray-800 mb-4">📌 เพิ่มผลลัพธ์เป็นรายรับ/รายจ่าย</h2>

        <div class="bg-blue-50 rounded-lg p-4 mb-4">
            <p class="text-sm text-gray-600 mb-1">ผลลัพธ์:</p>
            <p id="calc-result" class="text-3xl font-bold text-blue-600 font-mono">0.00</p>
        </div>

        <div class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">ประเภท</label>
                <div class="flex gap-3">
                    <label class="flex-1 cursor-pointer">
                        <input type="radio" name="calc-type" value="income" class="peer hidden" checked>
                        <div class="text-center py-3 rounded-lg border-2 border-gray-200 peer-checked:border-green-500 peer-checked:bg-green-50 font-medium text-gray-600 peer-checked:text-green-600">💰 รายรับ</div>
                    </label>
                    <label class="flex-1 cursor-pointer">
                        <input type="radio" name="calc-type" value="expense" class="peer hidden">
                        <div class="text-center py-3 rounded-lg border-2 border-gray-200 peer-checked:border-red-500 peer-checked:bg-red-50 font-medium text-gray-600 peer-checked:text-red-600">💸 รายจ่าย</div>
                    </label>
                </div>
            </div>

            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">ชื่อรายการ</label>
                <input type="text" id="calc-title" placeholder="เช่น เงินเดือน, ค่าอาหาร" class="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500">
            </div>

            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">หมวดหมู่</label>
                <input type="text" id="calc-category" placeholder="เช่น เงินเดือน, อาหาร, คมนาคม" class="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500">
            </div>

            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">วันที่</label>
                <input type="date" id="calc-date" class="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500">
            </div>

            <button onclick="addFromCalculator()" class="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-medium text-lg">
                ➕ เพิ่มเป็นรายการ
            </button>
        </div>
    </div>
</div>
@endsection

@push('scripts')
<script>
    let expression = '';
    let displayValue = '0';
    let lastResult = 0;

    document.addEventListener('DOMContentLoaded', () => {
        document.getElementById('calc-date').valueAsDate = new Date();
    });

    function calcInput(val) {
        if (displayValue === '0' && !isNaN(val)) {
            displayValue = val;
        } else if (displayValue === '0' && val === '.') {
            displayValue = '0.';
        } else if (displayValue === 'Error') {
            displayValue = val;
        } else {
            displayValue += val;
        }
        expression += val;
        document.getElementById('calc-display').textContent = displayValue.replace(/\*/g, '×').replace(/\//g, '÷');
        document.getElementById('calc-expression').textContent = expression.replace(/\*/g, '×').replace(/\//g, '÷');
    }

    function calcClear() {
        expression = '';
        displayValue = '0';
        document.getElementById('calc-display').textContent = '0';
        document.getElementById('calc-expression').textContent = '';
        document.getElementById('calc-result').textContent = '0.00';
    }

    function calcBackspace() {
        if (expression.length > 0) {
            expression = expression.slice(0, -1);
            displayValue = expression || '0';
            document.getElementById('calc-display').textContent = displayValue.replace(/\*/g, '×').replace(/\//g, '÷') || '0';
            document.getElementById('calc-expression').textContent = expression.replace(/\*/g, '×').replace(/\//g, '÷');
        }
    }

    function calcEquals() {
        try {
            // Safe evaluation
            const result = Function('"use strict"; return (' + expression + ')')();
            if (isNaN(result) || !isFinite(result)) {
                displayValue = 'Error';
                document.getElementById('calc-display').textContent = 'Error';
                return;
            }
            lastResult = result;
            const formatted = parseFloat(result.toFixed(2));
            displayValue = formatted.toString();
            document.getElementById('calc-display').textContent = formatted.toLocaleString('th-TH');
            document.getElementById('calc-expression').textContent = expression.replace(/\*/g, '×').replace(/\//g, '÷') + ' =';
            document.getElementById('calc-result').textContent = formatted.toLocaleString('th-TH', { minimumFractionDigits: 2 });
            expression = formatted.toString();
        } catch (e) {
            displayValue = 'Error';
            document.getElementById('calc-display').textContent = 'Error';
        }
    }

    async function addFromCalculator() {
        const type = document.querySelector('input[name="calc-type"]:checked').value;
        const title = document.getElementById('calc-title').value;
        const category = document.getElementById('calc-category').value || 'อื่นๆ';
        const date = document.getElementById('calc-date').value;
        const amount = Math.abs(lastResult);

        if (amount === 0) {
            showToast('กรุณาคำนวณก่อน', 'error');
            return;
        }
        if (!title) {
            showToast('กรุณากรอกชื่อรายการ', 'error');
            return;
        }

        await apiCall('/api/transactions', 'POST', {
            type, title, amount, category, date
        });

        document.getElementById('calc-title').value = '';
        document.getElementById('calc-category').value = '';
        showToast(`${type === 'income' ? 'รายรับ' : 'รายจ่าย'} ${amount.toLocaleString('th-TH')} ฿ บันทึกสำเร็จ!`);
    }

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        const key = e.key;
        if ('0123456789'.includes(key) || '+-*/.()'.includes(key)) {
            e.preventDefault();
            calcInput(key);
        } else if (key === 'Enter' || key === '=') {
            e.preventDefault();
            calcEquals();
        } else if (key === 'Backspace') {
            e.preventDefault();
            calcBackspace();
        } else if (key === 'Escape' || key === 'c' || key === 'C') {
            e.preventDefault();
            calcClear();
        }
    });
</script>
@endpush
