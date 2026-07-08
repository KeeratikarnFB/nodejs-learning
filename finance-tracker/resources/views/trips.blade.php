@extends('layouts.app')
@section('title', 'การเดินทาง - Finance Tracker')

@section('content')
<!-- เพิ่มการเดินทาง -->
<div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
    <h2 class="text-lg font-semibold text-gray-800 mb-4">✈️ เพิ่มบันทึกการเดินทาง</h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">หัวข้อการเดินทาง</label>
            <input type="text" id="trip-title" placeholder="เช่น ไปเที่ยวเชียงใหม่" class="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500">
        </div>
        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">สถานที่ปลายทาง</label>
            <input type="text" id="trip-destination" placeholder="เช่น เชียงใหม่" class="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500">
        </div>
        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">งบประมาณ (฿)</label>
            <input type="number" id="trip-budget" placeholder="เช่น 5000" class="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500">
        </div>
        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">วันที่เริ่มต้น</label>
            <input type="date" id="trip-start" class="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500">
        </div>
        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">วันที่สิ้นสุด</label>
            <input type="date" id="trip-end" class="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500">
        </div>
        <div class="flex items-end">
            <button onclick="addTrip()" class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-medium">✈️ เพิ่มการเดินทาง</button>
        </div>
    </div>
    <div class="mt-4">
        <label class="block text-sm font-medium text-gray-700 mb-1">โน้ต/หมายเหตุ</label>
        <textarea id="trip-notes" rows="2" placeholder="รายละเอียดเพิ่มเติม เช่น ไปกับใคร ทำอะไรบ้าง" class="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500"></textarea>
    </div>
</div>

<!-- รายการการเดินทาง -->
<div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
    <h2 class="text-lg font-semibold text-gray-800 mb-4">🗺️ รายการการเดินทาง</h2>
    <div id="trips-list" class="space-y-4">
        <p class="text-gray-400 text-center py-8">กำลังโหลด...</p>
    </div>
</div>

<!-- Modal แก้ไขการเดินทาง -->
<div id="trip-modal" class="fixed inset-0 bg-black/50 hidden items-center justify-center z-50">
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 p-6">
        <h3 class="text-lg font-semibold text-gray-800 mb-4">✏️ แก้ไขการเดินทาง</h3>
        <input type="hidden" id="edit-trip-id">
        <div class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">หัวข้อ</label>
                <input type="text" id="edit-trip-title" class="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">สถานที่ปลายทาง</label>
                <input type="text" id="edit-trip-destination" class="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500">
            </div>
            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">วันเริ่มต้น</label>
                    <input type="date" id="edit-trip-start" class="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">วันสิ้นสุด</label>
                    <input type="date" id="edit-trip-end" class="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500">
                </div>
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">งบประมาณ (฿)</label>
                <input type="number" id="edit-trip-budget" class="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">โน้ต</label>
                <textarea id="edit-trip-notes" rows="2" class="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500"></textarea>
            </div>
        </div>
        <div class="flex gap-3 mt-6">
            <button onclick="saveEditTrip()" class="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-medium">บันทึก</button>
            <button onclick="deleteTripFromModal()" class="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 font-medium">ลบ</button>
            <button onclick="closeTripModal()" class="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 font-medium">ยกเลิก</button>
        </div>
    </div>
</div>
@endsection

@push('scripts')
<script>
    document.addEventListener('DOMContentLoaded', async () => {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('trip-start').value = today;
        document.getElementById('trip-end').value = today;
        await loadTrips();
    });

    async function loadTrips() {
        const trips = await apiCall('/api/trips');
        const container = document.getElementById('trips-list');

        if (trips.length === 0) {
            container.innerHTML = '<p class="text-gray-400 text-center py-8">ยังไม่มีรายการการเดินทาง</p>';
            return;
        }

        container.innerHTML = trips.map(trip => {
            const start = new Date(trip.start_date);
            const end = new Date(trip.end_date);
            const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
            const isPast = end < new Date();
            const isCurrent = start <= new Date() && end >= new Date();

            return `
                <div class="border border-gray-200 rounded-xl p-5 ${isCurrent ? 'border-blue-400 bg-blue-50' : isPast ? 'border-gray-200 bg-gray-50' : 'border-green-300 bg-green-50'} hover:shadow-md transition-shadow">
                    <div class="flex items-start justify-between">
                        <div class="flex items-center gap-3">
                            <div class="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-2xl">✈️</div>
                            <div>
                                <h3 class="font-semibold text-gray-800 text-lg">${trip.title}</h3>
                                <p class="text-gray-500">📍 ${trip.destination}</p>
                            </div>
                        </div>
                        <span class="px-2 py-1 rounded-full text-xs font-medium ${isCurrent ? 'bg-blue-200 text-blue-800' : isPast ? 'bg-gray-200 text-gray-600' : 'bg-green-200 text-green-800'}">
                            ${isCurrent ? '🔴 กำลังเดินทาง' : isPast ? '⚫ ผ่านมาแล้ว' : '🟢 จะเดินทาง'}
                        </span>
                    </div>
                    <div class="mt-4 flex flex-wrap gap-4 text-sm text-gray-600">
                        <span>📅 ${trip.start_date} ถึง ${trip.end_date}</span>
                        <span>⏱️ ${days} วัน</span>
                        <span>💰 งบ ${parseFloat(trip.budget).toLocaleString('th-TH', { minimumFractionDigits: 2 })} ฿</span>
                    </div>
                    ${trip.notes ? `<p class="mt-2 text-sm text-gray-500">📝 ${trip.notes}</p>` : ''}
                    <div class="mt-3 flex gap-2">
                        <button onclick="openEditTrip(${trip.id}, '${trip.title.replace(/'/g, "\\'")}', '${trip.destination.replace(/'/g, "\\'")}', '${trip.start_date}', '${trip.end_date}', ${trip.budget}, '${(trip.notes || '').replace(/'/g, "\\'")}')" class="text-sm text-blue-600 hover:text-blue-800 font-medium">✏️ แก้ไข</button>
                        <button onclick="deleteTrip(${trip.id})" class="text-sm text-red-500 hover:text-red-700 font-medium">🗑️ ลบ</button>
                    </div>
                </div>
            `;
        }).join('');
    }

    async function addTrip() {
        const title = document.getElementById('trip-title').value;
        const destination = document.getElementById('trip-destination').value;
        const budget = document.getElementById('trip-budget').value || 0;
        const start_date = document.getElementById('trip-start').value;
        const end_date = document.getElementById('trip-end').value;
        const notes = document.getElementById('trip-notes').value;

        if (!title || !destination || !start_date || !end_date) {
            showToast('กรุณากรอกข้อมูลให้ครบ', 'error');
            return;
        }

        if (end_date < start_date) {
            showToast('วันสิ้นสุดต้องไม่น้อยกว่าวันเริ่มต้น', 'error');
            return;
        }

        await apiCall('/api/trips', 'POST', {
            title, destination, budget: parseFloat(budget), start_date, end_date, notes
        });

        // Clear form
        document.getElementById('trip-title').value = '';
        document.getElementById('trip-destination').value = '';
        document.getElementById('trip-budget').value = '';
        document.getElementById('trip-notes').value = '';

        showToast('เพิ่มการเดินทางสำเร็จ! ✈️');
        await loadTrips();
    }

    function openEditTrip(id, title, destination, start, end, budget, notes) {
        document.getElementById('edit-trip-id').value = id;
        document.getElementById('edit-trip-title').value = title;
        document.getElementById('edit-trip-destination').value = destination;
        document.getElementById('edit-trip-start').value = start;
        document.getElementById('edit-trip-end').value = end;
        document.getElementById('edit-trip-budget').value = budget;
        document.getElementById('edit-trip-notes').value = notes;
        document.getElementById('trip-modal').classList.remove('hidden');
        document.getElementById('trip-modal').classList.add('flex');
    }

    function closeTripModal() {
        document.getElementById('trip-modal').classList.add('hidden');
        document.getElementById('trip-modal').classList.remove('flex');
    }

    async function saveEditTrip() {
        const id = document.getElementById('edit-trip-id').value;
        await apiCall(`/api/trips/${id}`, 'PUT', {
            title: document.getElementById('edit-trip-title').value,
            destination: document.getElementById('edit-trip-destination').value,
            start_date: document.getElementById('edit-trip-start').value,
            end_date: document.getElementById('edit-trip-end').value,
            budget: parseFloat(document.getElementById('edit-trip-budget').value || 0),
            notes: document.getElementById('edit-trip-notes').value,
        });
        closeTripModal();
        showToast('แก้ไขการเดินทางสำเร็จ');
        await loadTrips();
    }

    async function deleteTrip(id) {
        if (!confirm('ต้องการลบการเดินทางนี้?')) return;
        await apiCall(`/api/trips/${id}`, 'DELETE');
        showToast('ลบการเดินทางสำเร็จ');
        await loadTrips();
    }

    async function deleteTripFromModal() {
        const id = document.getElementById('edit-trip-id').value;
        if (!confirm('ต้องการลบการเดินทางนี้?')) return;
        await apiCall(`/api/trips/${id}`, 'DELETE');
        closeTripModal();
        showToast('ลบการเดินทางสำเร็จ');
        await loadTrips();
    }
</script>
@endpush
