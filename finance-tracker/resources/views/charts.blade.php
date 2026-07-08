@extends('layouts.app')
@section('title', 'กราฟ - Finance Tracker')

@section('content')
<!-- ตัวกรอง -->
<div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
    <div class="flex flex-wrap items-center gap-4">
        <h2 class="text-lg font-semibold text-gray-800">📊 กราฟรายรับ-รายจ่าย</h2>
        <div class="flex items-center gap-2 ml-auto">
            <label class="text-sm text-gray-600">ตั้งแต่:</label>
            <input type="date" id="start-date" class="rounded-lg border-gray-300 border px-3 py-2 text-sm">
            <label class="text-sm text-gray-600">ถึง:</label>
            <input type="date" id="end-date" class="rounded-lg border-gray-300 border px-3 py-2 text-sm">
            <button onclick="loadCharts()" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm font-medium">แสดง</button>
        </div>
    </div>
</div>

<div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
    <!-- กราฟแท่ง รายรับ vs รายจ่าย -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 class="text-md font-semibold text-gray-800 mb-4">💰 รายรับ vs รายจ่าย รายเดือน</h3>
        <canvas id="barChart"></canvas>
    </div>

    <!-- กราฟวงกลม หมวดหมู่ -->
    <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h3 class="text-md font-semibold text-gray-800 mb-4">📂 สัดส่วนรายจ่ายตามหมวดหมู่</h3>
        <canvas id="doughnutChart"></canvas>
    </div>
</div>

<!-- กราฟเส้น แนวโน้ม -->
<div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
    <h3 class="text-md font-semibold text-gray-800 mb-4">📈 แนวโน้มรายรับ-รายจ่าย</h3>
    <canvas id="lineChart"></canvas>
</div>
@endsection

@push('scripts')
<script>
    let barChart, doughnutChart, lineChart;

    document.addEventListener('DOMContentLoaded', () => {
        const now = new Date();
        const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);
        document.getElementById('start-date').value = sixMonthsAgo.toISOString().split('T')[0];
        document.getElementById('end-date').value = now.toISOString().split('T')[0];
        loadCharts();
    });

    async function loadCharts() {
        const startDate = document.getElementById('start-date').value;
        const endDate = document.getElementById('end-date').value;
        const data = await apiCall(`/api/charts/data?start_date=${startDate}&end_date=${endDate}`);

        // Process monthly data
        const months = [...new Set(data.monthly.map(m => m.month))].sort();
        const incomeByMonth = months.map(m => data.monthly.find(d => d.month === m && d.type === 'income')?.total || 0);
        const expenseByMonth = months.map(m => data.monthly.find(d => d.month === m && d.type === 'expense')?.total || 0);

        // Format month labels
        const monthLabels = months.map(m => {
            const [y, mo] = m.split('-');
            const months_th = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
            return months_th[parseInt(mo) - 1] + ' ' + y;
        });

        // Bar Chart
        if (barChart) barChart.destroy();
        barChart = new Chart(document.getElementById('barChart'), {
            type: 'bar',
            data: {
                labels: monthLabels,
                datasets: [
                    { label: 'รายรับ', data: incomeByMonth, backgroundColor: '#10B981' },
                    { label: 'รายจ่าย', data: expenseByMonth, backgroundColor: '#EF4444' },
                ]
            },
            options: {
                responsive: true,
                plugins: { legend: { position: 'top' } },
                scales: { y: { beginAtZero: true } }
            }
        });

        // Doughnut Chart
        if (doughnutChart) doughnutChart.destroy();
        const catLabels = data.category.map(c => c.category);
        const catTotals = data.category.map(c => parseFloat(c.total));
        const catColors = ['#3B82F6', '#EF4444', '#F59E0B', '#10B981', '#8B5CF6', '#EC4899', '#14B8A6', '#F97316'];

        doughnutChart = new Chart(document.getElementById('doughnutChart'), {
            type: 'doughnut',
            data: {
                labels: catLabels,
                datasets: [{ data: catTotals, backgroundColor: catColors.slice(0, catLabels.length) }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { position: 'right' },
                    tooltip: {
                        callbacks: {
                            label: (ctx) => `${ctx.label}: ${parseFloat(ctx.raw).toLocaleString('th-TH', { minimumFractionDigits: 2 })} ฿`
                        }
                    }
                }
            }
        });

        // Line Chart
        if (lineChart) lineChart.destroy();
        lineChart = new Chart(document.getElementById('lineChart'), {
            type: 'line',
            data: {
                labels: monthLabels,
                datasets: [
                    {
                        label: 'รายรับ',
                        data: incomeByMonth,
                        borderColor: '#10B981',
                        backgroundColor: 'rgba(16,185,129,0.1)',
                        fill: true,
                        tension: 0.3,
                    },
                    {
                        label: 'รายจ่าย',
                        data: expenseByMonth,
                        borderColor: '#EF4444',
                        backgroundColor: 'rgba(239,68,68,0.1)',
                        fill: true,
                        tension: 0.3,
                    },
                    {
                        label: 'คงเหลือ',
                        data: incomeByMonth.map((inc, i) => inc - expenseByMonth[i]),
                        borderColor: '#3B82F6',
                        backgroundColor: 'rgba(59,130,246,0.1)',
                        fill: true,
                        tension: 0.3,
                        borderDash: [5, 5],
                    }
                ]
            },
            options: {
                responsive: true,
                plugins: { legend: { position: 'top' } },
                scales: { y: { beginAtZero: true } }
            }
        });
    }
</script>
@endpush
