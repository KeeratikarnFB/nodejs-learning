<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>{{ $title ?? 'Sweetsheet — สมุดบันทึกการเงิน' }}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@300;400;500;600;700&family=Fredoka:wght@400;500;600&display=swap" rel="stylesheet">
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/fullcalendar@6.1.11/index.global.min.js"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['IBM Plex Sans Thai', 'sans-serif'],
                        display: ['Fredoka', 'IBM Plex Sans Thai', 'sans-serif'],
                    },
                    colors: {
                        cream: {
                            50: '#FFFBF5',
                            100: '#FFF6EB',
                            200: '#FDEDD8',
                        },
                        peach: {
                            100: '#FFE8DC',
                            200: '#FFD0BC',
                            300: '#FFB89B',
                            400: '#FF9A75',
                            500: '#FF7E54',
                            600: '#F56438',
                        },
                        mint: {
                            100: '#E0F5EE',
                            200: '#BBE9DA',
                            300: '#8FDDC0',
                            400: '#5DC9A1',
                            500: '#38B385',
                        },
                        lavender: {
                            100: '#EFEBFE',
                            200: '#DBD3FC',
                            300: '#BBAEFA',
                            400: '#9788F5',
                        },
                    },
                    boxShadow: {
                        'soft': '0 2px 8px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)',
                        'cute': '0 8px 24px rgba(255, 126, 84, 0.12), 0 2px 6px rgba(0,0,0,0.04)',
                        'card': '0 4px 16px rgba(0,0,0,0.05), 0 1px 3px rgba(0,0,0,0.03)',
                        'glow': '0 0 0 4px rgba(255, 126, 84, 0.12)',
                    },
                    borderRadius: {
                        '4xl': '2rem',
                    }
                }
            }
        }
    </script>
    <style>
        body {
            font-family: 'IBM Plex Sans Thai', sans-serif;
            background-color: #FFFBF5;
            background-image:
                radial-gradient(circle at 15% 15%, rgba(255, 216, 188, 0.35) 0%, transparent 35%),
                radial-gradient(circle at 85% 85%, rgba(187, 233, 218, 0.3) 0%, transparent 35%),
                radial-gradient(circle at 50% 0%, rgba(219, 211, 252, 0.2) 0%, transparent 40%);
            background-attachment: fixed;
        }
        h1, h2, h3, .font-display { font-family: 'Fredoka', 'IBM Plex Sans Thai', sans-serif; }

        /* Scrollbar */
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #FFD0BC; border-radius: 9999px; }
        ::-webkit-scrollbar-thumb:hover { background: #FFB89B; }

        /* Smooth fade-in */
        @keyframes fadeUp {
            from { opacity: 0; transform: translateY(8px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeUp { animation: fadeUp 0.4s ease-out both; }

        /* Card hover lift */
        .lift { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .lift:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(0,0,0,0.08); }

        /* FullCalendar tweaks */
        .fc { font-family: 'IBM Plex Sans Thai', sans-serif; }
        .fc-button {
            background: #fff !important;
            color: #F56438 !important;
            border: 1px solid #FFE8DC !important;
            border-radius: 0.75rem !important;
            text-transform: capitalize !important;
            font-weight: 500 !important;
            padding: 0.35rem 0.85rem !important;
            box-shadow: 0 1px 2px rgba(0,0,0,0.03) !important;
        }
        .fc-button:hover { background: #FFF6EB !important; }
        .fc-button-primary:not(:disabled).fc-button-active,
        .fc-button-primary:not(:disabled):active {
            background: #FF9A75 !important;
            color: #fff !important;
            border-color: #FF9A75 !important;
        }
        .fc-toolbar-title { font-weight: 600 !important; color: #4A3F35; }
        .fc-daygrid-day.fc-day-today {
            background: #FFF6EB !important;
        }
        .fc-daygrid-day.fc-day-today .fc-daygrid-day-number {
            color: #F56438 !important;
            font-weight: 700 !important;
        }
        .fc-event {
            border-radius: 0.5rem !important;
            padding: 2px 4px !important;
            border: none !important;
            font-weight: 500 !important;
            cursor: grab;
        }
        .fc-event:active { cursor: grabbing; }
        .fc-col-header-cell-cushion { color: #8A7B6E; font-weight: 500; }
    </style>
    @stack('scripts')
</head>
<body class="text-stone-700 min-h-screen">
    <!-- Top Nav -->
    <nav class="sticky top-0 z-40 backdrop-blur-md bg-cream-50/70 border-b border-peach-100">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16">
                <a href="/" class="flex items-center gap-2 group">
                    <div class="w-10 h-10 rounded-2xl bg-gradient-to-br from-peach-400 to-peach-600 flex items-center justify-center text-xl shadow-cute group-hover:scale-105 transition-transform">🧁</div>
                    <span class="font-display text-xl font-semibold text-stone-800 hidden sm:block">Sweetsheet</span>
                </a>
                <div class="flex items-center gap-1 bg-white/60 p-1 rounded-full shadow-soft">
                    <a href="/" class="nav-link px-3 sm:px-4 py-2 rounded-full text-sm font-medium transition-all {{ request()->is('/') ? 'bg-peach-400 text-white shadow-soft' : 'text-stone-600 hover:bg-peach-100' }}">
                        <span class="hidden sm:inline">🏠 หน้าแรก</span><span class="sm:hidden">🏠</span>
                    </a>
                    <a href="/calendar" class="nav-link px-3 sm:px-4 py-2 rounded-full text-sm font-medium transition-all {{ request()->is('calendar') ? 'bg-peach-400 text-white shadow-soft' : 'text-stone-600 hover:bg-peach-100' }}">
                        <span class="hidden sm:inline">📅 ปฏิทิน</span><span class="sm:hidden">📅</span>
                    </a>
                    <a href="/charts" class="nav-link px-3 sm:px-4 py-2 rounded-full text-sm font-medium transition-all {{ request()->is('charts') ? 'bg-peach-400 text-white shadow-soft' : 'text-stone-600 hover:bg-peach-100' }}">
                        <span class="hidden sm:inline">📊 กราฟ</span><span class="sm:hidden">📊</span>
                    </a>
                    <a href="/calculator" class="nav-link px-3 sm:px-4 py-2 rounded-full text-sm font-medium transition-all {{ request()->is('calculator') ? 'bg-peach-400 text-white shadow-soft' : 'text-stone-600 hover:bg-peach-100' }}">
                        <span class="hidden sm:inline">🔢 คิดเลข</span><span class="sm:hidden">🔢</span>
                    </a>
                    <a href="/trips" class="nav-link px-3 sm:px-4 py-2 rounded-full text-sm font-medium transition-all {{ request()->is('trips') ? 'bg-peach-400 text-white shadow-soft' : 'text-stone-600 hover:bg-peach-100' }}">
                        <span class="hidden sm:inline">✈️ เที่ยว</span><span class="sm:hidden">✈️</span>
                    </a>
                </div>
            </div>
        </div>
    </nav>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
        @yield('content')
    </main>

    <footer class="max-w-7xl mx-auto py-8 px-4 text-center text-xs text-stone-400">
        ทำด้วย 💛 — Sweetsheet สมุดบันทึกการเงินน่ารักๆ
    </footer>

    <!-- Toast -->
    <div id="toast" class="fixed bottom-6 right-6 bg-stone-800 text-white px-5 py-3 rounded-2xl shadow-cute transform translate-y-20 opacity-0 transition-all duration-300 z-50 text-sm font-medium"></div>

    <script>
        function showToast(message, type = 'success') {
            const toast = document.getElementById('toast');
            toast.textContent = message;
            const colors = { success: 'bg-mint-500', error: 'bg-rose-500', info: 'bg-peach-500' };
            toast.className = `fixed bottom-6 right-6 ${colors[type] || colors.success} text-white px-5 py-3 rounded-2xl shadow-cute transform translate-y-0 opacity-100 transition-all duration-300 z-50 text-sm font-medium`;
            setTimeout(() => {
                toast.className = 'fixed bottom-6 right-6 bg-stone-800 text-white px-5 py-3 rounded-2xl shadow-cute transform translate-y-20 opacity-0 transition-all duration-300 z-50 text-sm font-medium';
            }, 2800);
        }

        async function apiCall(url, method = 'GET', data = null) {
            const options = {
                method,
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'X-Requested-With': 'XMLHttpRequest' },
            };
            if (data) options.body = JSON.stringify(data);
            const response = await fetch(url, options);
            return response.json();
        }
    </script>
</body>
</html>
