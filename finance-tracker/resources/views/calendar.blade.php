@extends('layouts.app')
@section('title', 'ปฏิทิน - Finance Tracker')

@section('content')
<div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
    <div class="flex items-center justify-between mb-6">
        <h2 class="text-lg font-semibold text-gray-800">📅 ปฏิทิน</h2>
        <button onclick="openAddEventModal()" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium text-sm">+ เพิ่มกิจกรรม</button>
    </div>

    <!-- ปฏิทิน -->
    <div id="calendar"></div>

    <!-- คำอธิบายสี -->
    <div class="flex gap-4 mt-4 text-sm text-gray-600">
        <span class="flex items-center gap-1"><span class="w-3 h-3 rounded-full bg-blue-500 inline-block"></span> ทั่วไป</span>
        <span class="flex items-center gap-1"><span class="w-3 h-3 rounded-full bg-green-500 inline-block"></span> รายรับ</span>
        <span class="flex items-center gap-1"><span class="w-3 h-3 rounded-full bg-red-500 inline-block"></span> รายจ่าย</span>
        <span class="flex items-center gap-1"><span class="w-3 h-3 rounded-full bg-amber-500 inline-block"></span> การเดินทาง</span>
    </div>
</div>

<!-- Modal เพิ่มกิจกรรม -->
<div id="event-modal" class="fixed inset-0 bg-black/50 hidden items-center justify-center z-50">
    <div class="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4 p-6">
        <h3 class="text-lg font-semibold text-gray-800 mb-4" id="modal-title">เพิ่มกิจกรรม</h3>
        <input type="hidden" id="event-id">
        <div class="space-y-4">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">หัวข้อ</label>
                <input type="text" id="event-title" class="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500" placeholder="ชื่อกิจกรรม">
            </div>
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">คำอธิบาย</label>
                <textarea id="event-desc" class="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500" rows="2" placeholder="รายละเอียด"></textarea>
            </div>
            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">วันเริ่มต้น</label>
                    <input type="date" id="event-start" class="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500">
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">วันสิ้นสุด</label>
                    <input type="date" id="event-end" class="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500">
                </div>
            </div>
            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">ประเภท</label>
                    <select id="event-type" class="w-full rounded-lg border-gray-300 border px-3 py-2 focus:ring-2 focus:ring-blue-500">
                        <option value="general">📋 ทั่วไป</option>
                        <option value="income">💰 รายรับ</option>
                        <option value="expense">💸 รายจ่าย</option>
                        <option value="trip">✈️ การเดินทาง</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">สี</label>
                    <input type="color" id="event-color" value="#3B82F6" class="w-full h-10 rounded-lg border-gray-300 border px-1 py-1">
                </div>
            </div>
        </div>
        <div class="flex gap-3 mt-6">
            <button onclick="saveEvent()" class="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-medium">บันทึก</button>
            <button onclick="deleteEvent()" id="btn-delete-event" class="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 font-medium hidden">ลบ</button>
            <button onclick="closeEventModal()" class="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 font-medium">ยกเลิก</button>
        </div>
    </div>
</div>
@endsection

@push('scripts')
<script>
    let calendar;
    document.addEventListener('DOMContentLoaded', () => {
        initCalendar();
    });

    function initCalendar() {
        const calendarEl = document.getElementById('calendar');
        calendar = new FullCalendar.Calendar(calendarEl, {
            initialView: 'dayGridMonth',
            locale: 'th',
            headerToolbar: {
                left: 'prev,next today',
                center: 'title',
                right: 'dayGridMonth,timeGridWeek'
            },
            editable: true,
            droppable: true,
            eventDragStart: function(info) {
                info.jsEvent.target.style.opacity = 0.5;
            },
            eventDragStop: function(info) {
                info.jsEvent.target.style.opacity = 1;
            },
            eventDrop: async function(info) {
                const event = info.event;
                await apiCall(`/api/events/${event.id}`, 'PUT', {
                    start_date: event.startStr,
                    end_date: event.endStr || null
                });
                showToast('ย้ายกิจกรรมสำเร็จ');
            },
            eventResize: async function(info) {
                const event = info.event;
                await apiCall(`/api/events/${event.id}`, 'PUT', {
                    start_date: event.startStr,
                    end_date: event.endStr
                });
                showToast('ปรับขนาดกิจกรรมสำเร็จ');
            },
            eventClick: function(info) {
                openEditEventModal(info.event);
            },
            dateClick: function(info) {
                openAddEventModal(info.dateStr);
            },
            events: async function(info, successCallback, failureCallback) {
                try {
                    const start = info.startStr.split('T')[0];
                    const end = info.endStr.split('T')[0];
                    const events = await apiCall(`/api/events?start=${start}&end=${end}`);
                    successCallback(events.map(e => ({
                        id: e.id,
                        title: e.title,
                        start: e.start,
                        end: e.end,
                        color: e.color,
                        extendedProps: { description: e.description, event_type: e.event_type }
                    })));
                } catch (err) {
                    failureCallback(err);
                }
            }
        });
        calendar.render();
    }

    function openAddEventModal(dateStr) {
        document.getElementById('modal-title').textContent = 'เพิ่มกิจกรรม';
        document.getElementById('event-id').value = '';
        document.getElementById('event-title').value = '';
        document.getElementById('event-desc').value = '';
        document.getElementById('event-start').value = dateStr || new Date().toISOString().split('T')[0];
        document.getElementById('event-end').value = '';
        document.getElementById('event-type').value = 'general';
        document.getElementById('event-color').value = '#3B82F6';
        document.getElementById('btn-delete-event').classList.add('hidden');

        const type = document.getElementById('event-type');
        type.onchange = () => {
            const colors = { general: '#3B82F6', income: '#10B981', expense: '#EF4444', trip: '#F59E0B' };
            document.getElementById('event-color').value = colors[type.value] || '#3B82F6';
        };

        document.getElementById('event-modal').classList.remove('hidden');
        document.getElementById('event-modal').classList.add('flex');
    }

    function openEditEventModal(event) {
        document.getElementById('modal-title').textContent = 'แก้ไขกิจกรรม';
        document.getElementById('event-id').value = event.id;
        document.getElementById('event-title').value = event.title;
        document.getElementById('event-desc').value = event.extendedProps?.description || '';
        document.getElementById('event-start').value = event.startStr;
        document.getElementById('event-end').value = event.endStr || '';
        document.getElementById('event-type').value = event.extendedProps?.event_type || 'general';
        document.getElementById('event-color').value = event.backgroundColor || '#3B82F6';
        document.getElementById('btn-delete-event').classList.remove('hidden');
        document.getElementById('event-modal').classList.remove('hidden');
        document.getElementById('event-modal').classList.add('flex');
    }

    function closeEventModal() {
        document.getElementById('event-modal').classList.add('hidden');
        document.getElementById('event-modal').classList.remove('flex');
    }

    async function saveEvent() {
        const id = document.getElementById('event-id').value;
        const data = {
            title: document.getElementById('event-title').value,
            description: document.getElementById('event-desc').value,
            start_date: document.getElementById('event-start').value,
            end_date: document.getElementById('event-end').value || null,
            event_type: document.getElementById('event-type').value,
            color: document.getElementById('event-color').value,
        };

        if (!data.title || !data.start_date) {
            showToast('กรุณากรอกหัวข้อและวันที่', 'error');
            return;
        }

        if (id) {
            await apiCall(`/api/events/${id}`, 'PUT', data);
        } else {
            await apiCall('/api/events', 'POST', data);
        }

        closeEventModal();
        showToast('บันทึกกิจกรรมสำเร็จ!');
        calendar.refetchEvents();
    }

    async function deleteEvent() {
        const id = document.getElementById('event-id').value;
        if (!id || !confirm('ต้องการลบกิจกรรมนี้?')) return;
        await apiCall(`/api/events/${id}`, 'DELETE');
        closeEventModal();
        showToast('ลบกิจกรรมสำเร็จ');
        calendar.refetchEvents();
    }
</script>
@endpush
