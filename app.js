/* =========================================================
   Kedai Santai — Aplikasi Kasir & Pencatatan Kasbon
   Vanilla JS Interactive Prototype + Blueprint View
   Data Persisted via localStorage (Siap Deploy di Vercel)
   ========================================================= */

(function () {
  'use strict';

  const STORAGE_KEY = 'kedai_santai_state_v1';

  // ---------------- ICONS (Lucide-style Inline SVG) ----------------
  const ICONS = {
    store: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8"/><path d="M9 21v-6h6v6"/></svg>`,
    home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/></svg>`,
    cart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>`,
    box: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
    wallet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>`,
    chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="6" rx="1"/><rect x="12" y="8" width="3" height="10" rx="1"/><rect x="17" y="5" width="3" height="13" rx="1"/></svg>`,
    tag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2H2v10l9.29 9.29a1 1 0 0 0 1.41 0l8.59-8.59a1 1 0 0 0 0-1.41Z"/><circle cx="7" cy="7" r="1.5" fill="currentColor"/></svg>`,
    settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>`,
    grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1.5" fill="currentColor"/><circle cx="19" cy="12" r="1.5" fill="currentColor"/><circle cx="5" cy="12" r="1.5" fill="currentColor"/><circle cx="12" cy="5" r="1.5" fill="currentColor"/><circle cx="12" cy="19" r="1.5" fill="currentColor"/></svg>`,
    back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
    chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="M5 12h14"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M20 21a8 8 0 0 0-16 0"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
    eyeOff: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
    printer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    history: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg>`,
    database: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5V19A9 3 0 0 0 21 19V5"/><path d="M3 12A9 3 0 0 0 21 12"/></svg>`,
    info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
    logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
    cash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>`,
    qr: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3z"/><path d="M20 14v3h-2"/><path d="M14 20h6"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
    receipt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></svg>`
  };

  // ---------------- SCREEN DEFINITIONS (13 LAYAR) ----------------
  const SCREENS = [
    { id: 'splash', num: 1, label: 'Splash Screen', statusLight: false, homeBlue: true },
    { id: 'login', num: 2, label: 'Login', statusLight: false, homeBlue: false },
    { id: 'beranda', num: 3, label: 'Beranda', statusLight: false, homeBlue: false },
    { id: 'produk', num: 4, label: 'Daftar Produk', statusLight: false, homeBlue: false },
    { id: 'produk-form', num: 5, label: 'Tambah/Ubah Produk', statusLight: false, homeBlue: false },
    { id: 'kasir', num: 6, label: 'Kasir', statusLight: false, homeBlue: false },
    { id: 'sukses', num: 7, label: 'Transaksi Berhasil', statusLight: true, homeBlue: false },
    { id: 'stok', num: 8, label: 'Stok Barang', statusLight: false, homeBlue: false },
    { id: 'kasbon', num: 9, label: 'Kasbon', statusLight: false, homeBlue: false },
    { id: 'kasbon-form', num: 10, label: 'Tambah Kasbon', statusLight: false, homeBlue: false },
    { id: 'riwayat', num: 11, label: 'Riwayat Transaksi', statusLight: false, homeBlue: false },
    { id: 'laporan', num: 12, label: 'Laporan', statusLight: false, homeBlue: false },
    { id: 'pengaturan', num: 13, label: 'Pengaturan', statusLight: false, homeBlue: false }
  ];

  // ---------------- HELPERS ----------------
  function getTodayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getNowTime() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function formatRupiah(num) {
    const n = Math.round(Number(num) || 0);
    return 'Rp ' + n.toLocaleString('id-ID');
  }

  function formatDateID(iso) {
    if (!iso) return '-';
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const parts = iso.split('-');
    if (parts.length !== 3) return iso;
    const y = parts[0];
    const m = months[parseInt(parts[1], 10) - 1] || parts[1];
    const d = parts[2];
    return `${d} ${m} ${y}`;
  }

  function formatDateShort(iso) {
    if (!iso) return '-';
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const parts = iso.split('-');
    if (parts.length !== 3) return iso;
    return `${parts[2]} ${months[parseInt(parts[1], 10) - 1] || parts[1]}`;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }

  function csvCell(val) {
    const s = String(val ?? '').replace(/"/g, '""');
    return `"${s}"`;
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 500);
  }

  function getMaxDefaultEndDate() {
    const today = getTodayISO();
    return today > '2026-01-31' ? today : '2026-01-31';
  }

  // ---------------- SEED DATA ----------------
  function createSeedState() {
    const today = getTodayISO();
    return {
      store: {
        name: 'Kedai Santai',
        subtitle: 'Warung Sembako & Warkop',
        address: 'Jl. Melati No. 18, Sukamaju',
        phone: '0812-3456-7890',
        receiptFooter: 'Terima kasih sudah berbelanja di Kedai Santai!'
      },
      auth: {
        loggedIn: false,
        username: 'admin',
        remember: true,
        currentUser: 'Admin Kasir'
      },
      users: [
        { id: 'u1', name: 'Admin Kasir', username: 'admin', role: 'Pemilik' },
        { id: 'u2', name: 'Siti Rahma', username: 'siti', role: 'Kasir' }
      ],
      products: [
        { id: 'p1', name: 'Beras', price: 14000, unit: 'kg', stock: 45, minStock: 10 },
        { id: 'p2', name: 'Minyak', price: 18000, unit: 'ltr', stock: 8, minStock: 10 },
        { id: 'p3', name: 'Telur', price: 28000, unit: 'kg', stock: 24, minStock: 10 },
        { id: 'p4', name: 'Kopi Hitam', price: 5000, unit: 'pcs', stock: 60, minStock: 15 },
        { id: 'p5', name: 'Roti Manis', price: 7000, unit: 'pcs', stock: 6, minStock: 10 },
        { id: 'p6', name: 'Gula Pasir', price: 16000, unit: 'kg', stock: 18, minStock: 10 },
        { id: 'p7', name: 'Mie Instan', price: 3500, unit: 'pcs', stock: 80, minStock: 20 },
        { id: 'p8', name: 'Teh Botol', price: 5000, unit: 'pcs', stock: 9, minStock: 12 }
      ],
      cart: [
        { productId: 'p1', qty: 1 },
        { productId: 'p2', qty: 1 },
        { productId: 'p3', qty: 1 }
      ],
      kasbon: [
        {
          id: 'k1',
          name: 'Pak Budi',
          amount: 150000,
          paidTotal: 0,
          note: 'Sembako bulanan & kopi renteng',
          date: '2026-01-14',
          history: [
            { date: '2026-01-14', type: 'tambah', amount: 150000, note: 'Paket sembako warung' }
          ]
        },
        {
          id: 'k2',
          name: 'Bu Rina',
          amount: 75000,
          paidTotal: 25000,
          note: 'Minyak 2 ltr, telur 1 kg, gula',
          date: '2026-01-20',
          history: [
            { date: '2026-01-20', type: 'tambah', amount: 100000, note: 'Belanja dapur' },
            { date: '2026-01-25', type: 'bayar', amount: 25000, note: 'Cicilan tunai' }
          ]
        },
        {
          id: 'k3',
          name: 'Pak Andi',
          amount: 50000,
          paidTotal: 0,
          note: 'Kopi warkop & roti 3 hari',
          date: '2026-01-26',
          history: [
            { date: '2026-01-26', type: 'tambah', amount: 50000, note: 'Ngopi & snack sore' }
          ]
        }
      ],
      // Exact totals: Today = Rp 1.250.000 | Jan 2026 = Rp 31.230.000 | All = Rp 32.480.000
      transactions: [
        {
          id: 'KS-261223-004',
          date: today,
          time: '09:15',
          detail: 'Paket Sembako Warung',
          items: [
            { name: 'Beras', price: 14000, unit: 'kg', qty: 50 },
            { name: 'Minyak', price: 18000, unit: 'ltr', qty: 14 },
            { name: 'Telur', price: 28000, unit: 'kg', qty: 4 },
            { name: 'Gula Pasir', price: 16000, unit: 'kg', qty: 5 },
            { name: 'Kopi Hitam', price: 5000, unit: 'pcs', qty: 6 }
          ],
          total: 1174000,
          method: 'Tunai',
          paidAmount: 1200000,
          changeAmount: 26000,
          customer: ''
        },
        {
          id: 'KS-261223-003',
          date: today,
          time: '08:50',
          detail: 'Telur (1 kg)',
          items: [{ name: 'Telur', price: 28000, unit: 'kg', qty: 1 }],
          total: 28000,
          method: 'Tunai',
          paidAmount: 50000,
          changeAmount: 22000,
          customer: ''
        },
        {
          id: 'KS-261223-002',
          date: today,
          time: '08:12',
          detail: 'Minyak (2)',
          items: [{ name: 'Minyak', price: 18000, unit: 'ltr', qty: 2 }],
          total: 36000,
          method: 'QRIS',
          paidAmount: 36000,
          changeAmount: 0,
          customer: ''
        },
        {
          id: 'KS-261223-001',
          date: today,
          time: '07:25',
          detail: 'Kopi + Roti',
          items: [
            { name: 'Kopi Hitam', price: 5000, unit: 'pcs', qty: 1 },
            { name: 'Roti Manis', price: 7000, unit: 'pcs', qty: 1 }
          ],
          total: 12000,
          method: 'Tunai',
          paidAmount: 20000,
          changeAmount: 8000,
          customer: ''
        },
        {
          id: 'KS-260130-008',
          date: '2026-01-30',
          time: '16:10',
          detail: 'Kopi + Roti',
          items: [
            { name: 'Kopi Hitam', price: 5000, unit: 'pcs', qty: 1 },
            { name: 'Roti Manis', price: 7000, unit: 'pcs', qty: 1 }
          ],
          total: 12000,
          method: 'QRIS',
          paidAmount: 12000,
          changeAmount: 0,
          customer: ''
        },
        {
          id: 'KS-260128-007',
          date: '2026-01-28',
          time: '11:40',
          detail: 'Minyak (2)',
          items: [{ name: 'Minyak', price: 18000, unit: 'ltr', qty: 2 }],
          total: 36000,
          method: 'Tunai',
          paidAmount: 50000,
          changeAmount: 14000,
          customer: ''
        },
        {
          id: 'KS-260125-006',
          date: '2026-01-25',
          time: '10:05',
          detail: 'Telur (1 kg)',
          items: [{ name: 'Telur', price: 28000, unit: 'kg', qty: 1 }],
          total: 28000,
          method: 'Tunai',
          paidAmount: 30000,
          changeAmount: 2000,
          customer: ''
        },
        {
          id: 'KS-260122-005',
          date: '2026-01-22',
          time: '17:30',
          detail: 'Belanja Mingguan Sembako',
          items: [{ name: 'Paket Sembako Mingguan', price: 6450000, unit: 'pkt', qty: 1 }],
          total: 6450000,
          method: 'Tunai',
          paidAmount: 6450000,
          changeAmount: 0,
          customer: ''
        },
        {
          id: 'KS-260118-004',
          date: '2026-01-18',
          time: '19:45',
          detail: 'Rekap Warkop & Sembako',
          items: [{ name: 'Rekap Harian Warkop & Sembako', price: 7820000, unit: 'pkt', qty: 1 }],
          total: 7820000,
          method: 'QRIS',
          paidAmount: 7820000,
          changeAmount: 0,
          customer: ''
        },
        {
          id: 'KS-260114-003',
          date: '2026-01-14',
          time: '14:20',
          detail: 'Paket Sembako (Pak Budi)',
          items: [{ name: 'Sembako Bulanan & Kopi Renteng', price: 150000, unit: 'pkt', qty: 1 }],
          total: 150000,
          method: 'Kasbon',
          paidAmount: 0,
          changeAmount: 0,
          customer: 'Pak Budi'
        },
        {
          id: 'KS-260111-002',
          date: '2026-01-11',
          time: '18:00',
          detail: 'Grosir Beras & Minyak',
          items: [{ name: 'Penjualan Grosir Beras & Minyak', price: 8434000, unit: 'pkt', qty: 1 }],
          total: 8434000,
          method: 'Tunai',
          paidAmount: 8434000,
          changeAmount: 0,
          customer: ''
        },
        {
          id: 'KS-260106-001',
          date: '2026-01-06',
          time: '20:15',
          detail: 'Rekap Awal Bulan Jan 2026',
          items: [{ name: 'Rekap Penjualan Awal Jan', price: 8300000, unit: 'pkt', qty: 1 }],
          total: 8300000,
          method: 'QRIS',
          paidAmount: 8300000,
          changeAmount: 0,
          customer: ''
        }
      ]
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const seed = createSeedState();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
        return seed;
      }
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.products) || !Array.isArray(parsed.transactions)) {
        throw new Error('Invalid state');
      }
      return parsed;
    } catch (e) {
      const seed = createSeedState();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Gagal menyimpan ke localStorage:', e);
    }
  }

  // ---------------- APP RUNTIME STATE ----------------
  let state = loadState();
  let viewMode = 'interactive'; // 'interactive' | 'blueprint'
  let currentScreen = 'splash';
  let splashTimer = null;
  let lastTransaction = state.transactions[0] || null;

  const ui = {
    loginShowPass: false,
    productSearch: '',
    editingProductId: null,
    stockSearch: '',
    kasbonSearch: '',
    kasirMethod: 'Tunai',
    kasirCustomerId: state.kasbon[0]?.id || '',
    kasirNewCustomer: '',
    kasirPaidInput: '',
    datePreset: 'all', // 'all' | 'jan2026' | 'today' | 'custom'
    filterStart: '2026-01-01',
    filterEnd: getMaxDefaultEndDate(),
    laporanTab: 'penjualan' // 'penjualan' | 'kasbon' | 'stok'
  };

  // ---------------- DOM REFS ----------------
  const btnModeInteractive = document.getElementById('btn-mode-interactive');
  const btnModeBlueprint = document.getElementById('btn-mode-blueprint');
  const btnResetDemo = document.getElementById('btn-reset-demo');
  const btnJumpBlueprint = document.getElementById('btn-jump-blueprint');
  const viewInteractive = document.getElementById('view-interactive');
  const viewBlueprint = document.getElementById('view-blueprint');
  const phoneFrame = document.getElementById('main-phone-frame');
  const screenRoot = document.getElementById('screen-root');
  const modalRoot = document.getElementById('modal-root');
  const toastRoot = document.getElementById('toast-root');
  const activeScreenLabel = document.getElementById('active-screen-label');
  const blueprintGrid = document.getElementById('blueprint-grid');
  const printReceiptRoot = document.getElementById('print-receipt-root');
  const statusClock = document.getElementById('status-clock');

  // ---------------- TOAST & MODAL ----------------
  function showToast(message, type = 'success') {
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    toastRoot.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-8px)';
      el.style.transition = 'all 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 2400);
  }

  function openModal(html, options = {}) {
    modalRoot.classList.toggle('center', Boolean(options.center));
    modalRoot.innerHTML = `<div class="modal-sheet">${html}</div>`;
    modalRoot.classList.remove('hidden');

    modalRoot.onclick = (e) => {
      if (e.target === modalRoot) closeModal();
    };
    modalRoot.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', closeModal);
    });

    if (typeof options.onOpen === 'function') {
      options.onOpen(modalRoot);
    }
  }

  function closeModal() {
    modalRoot.classList.add('hidden');
    modalRoot.innerHTML = '';
  }

  // ---------------- CALCULATIONS ----------------
  function getTodaySalesTotal() {
    const today = getTodayISO();
    return state.transactions
      .filter((t) => t.date === today)
      .reduce((acc, t) => acc + Number(t.total || 0), 0);
  }

  function getTodayTrxCount() {
    const today = getTodayISO();
    return state.transactions.filter((t) => t.date === today).length;
  }

  function getTotalKasbonActive() {
    return state.kasbon.reduce((acc, k) => acc + Math.max(0, Number(k.amount || 0)), 0);
  }

  function getTotalKasbonPaid() {
    return state.kasbon.reduce((acc, k) => acc + Number(k.paidTotal || 0), 0);
  }

  function getFilteredTransactions() {
    return state.transactions
      .filter((t) => {
        if (ui.filterStart && t.date < ui.filterStart) return false;
        if (ui.filterEnd && t.date > ui.filterEnd) return false;
        return true;
      })
      .sort((a, b) => {
        if (a.date !== b.date) return b.date.localeCompare(a.date);
        return (b.time || '').localeCompare(a.time || '');
      });
  }

  function getCartItemsDetailed() {
    return state.cart
      .map((ci) => {
        const product = state.products.find((p) => p.id === ci.productId);
        if (!product) return null;
        return {
          productId: product.id,
          name: product.name,
          price: product.price,
          unit: product.unit,
          stock: product.stock,
          qty: ci.qty,
          subtotal: product.price * ci.qty
        };
      })
      .filter(Boolean);
  }

  function getCartTotal() {
    return getCartItemsDetailed().reduce((sum, item) => sum + item.subtotal, 0);
  }

  function getInitials(name) {
    return String(name || '?')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((s) => s[0] || '')
      .join('')
      .toUpperCase();
  }

  function getStockStatus(p) {
    const min = Number(p.minStock ?? 10);
    return Number(p.stock) <= min ? 'Menipis' : 'Aman';
  }

  function getDateFilterLabel() {
    if (ui.datePreset === 'jan2026') return '01 Jan 2026 s.d. 31 Jan 2026';
    if (ui.datePreset === 'today') return `Hari Ini (${formatDateID(getTodayISO())})`;
    return `${formatDateID(ui.filterStart)} s.d. ${formatDateID(ui.filterEnd)}`;
  }

  // ---------------- SHARED UI TEMPLATES ----------------
  function renderHeader(title, options = {}) {
    const backBtn = options.backTo
      ? `<button type="button" class="header-back-btn" data-nav="${options.backTo}" aria-label="Kembali">${ICONS.back}</button>`
      : '';
    const rightBtn = options.rightHtml || '';
    const sub = options.subtitle ? `<div class="header-subtitle">${escapeHtml(options.subtitle)}</div>` : '';
    return `
      <header class="app-header">
        ${backBtn}
        <div class="header-title-group">
          <div class="header-title">${escapeHtml(title)}</div>
          ${sub}
        </div>
        ${rightBtn}
      </header>
    `;
  }

  function renderBottomNav(activeId) {
    const items = [
      { id: 'beranda', label: 'Beranda', icon: ICONS.home },
      { id: 'kasir', label: 'Kasir', icon: ICONS.cart },
      { id: 'stok', label: 'Stok', icon: ICONS.box },
      { id: 'kasbon', label: 'Kasbon', icon: ICONS.wallet },
      { id: 'laporan', label: 'Laporan', icon: ICONS.chart }
    ];
    return `
      <nav class="bottom-nav" aria-label="Navigasi utama">
        ${items
          .map(
            (it) => `
          <button type="button" class="bnav-item ${activeId === it.id ? 'active' : ''}" data-nav="${it.id}">
            ${it.icon}
            <span>${it.label}</span>
          </button>
        `
          )
          .join('')}
      </nav>
    `;
  }

  function renderDateFilterCard() {
    return `
      <div class="filter-card">
        <div class="filter-range-row">
          <input type="date" data-filter="start" value="${ui.filterStart}" aria-label="Tanggal mulai" />
          <span>s.d.</span>
          <input type="date" data-filter="end" value="${ui.filterEnd}" aria-label="Tanggal selesai" />
        </div>
        <div class="preset-pills">
          <button type="button" class="preset-pill ${ui.datePreset === 'all' ? 'active' : ''}" data-date-preset="all">Semua (Jan–Hari Ini)</button>
          <button type="button" class="preset-pill ${ui.datePreset === 'jan2026' ? 'active' : ''}" data-date-preset="jan2026">01–31 Jan 2026</button>
          <button type="button" class="preset-pill ${ui.datePreset === 'today' ? 'active' : ''}" data-date-preset="today">Hari Ini</button>
        </div>
      </div>
    `;
  }

  // ---------------- SCREEN BUILDERS (REUSED BY LIVE & BLUEPRINT) ----------------
  function buildScreenHtml(screenId, isPreview = false) {
    switch (screenId) {
      case 'splash':
        return buildSplashScreen();
      case 'login':
        return buildLoginScreen();
      case 'beranda':
        return buildBerandaScreen();
      case 'produk':
        return buildProdukScreen();
      case 'produk-form':
        return buildProdukFormScreen(isPreview);
      case 'kasir':
        return buildKasirScreen();
      case 'sukses':
        return buildSuksesScreen();
      case 'stok':
        return buildStokScreen();
      case 'kasbon':
        return buildKasbonScreen();
      case 'kasbon-form':
        return buildKasbonFormScreen();
      case 'riwayat':
        return buildRiwayatScreen();
      case 'laporan':
        return buildLaporanScreen();
      case 'pengaturan':
        return buildPengaturanScreen();
      default:
        return buildBerandaScreen();
    }
  }

  // 1. SPLASH SCREEN
  function buildSplashScreen() {
    return `
      <div class="splash-screen">
        <div class="splash-center">
          <div class="splash-logo-box">${ICONS.store}</div>
          <h1 class="splash-title">${escapeHtml(state.store.name)}</h1>
          <p class="splash-subtitle">${escapeHtml(state.store.subtitle)}</p>
          <span class="splash-tagline">Aplikasi Kasir &amp; Pencatatan Kasbon</span>
        </div>
        <div class="splash-footer">
          <div class="splash-loader-text">Memuat aplikasi...</div>
          <div class="splash-progress"><span></span></div>
          <button type="button" class="btn splash-btn" data-nav="login">Masuk ke Login &rarr;</button>
        </div>
      </div>
    `;
  }

  // 2. LOGIN
  function buildLoginScreen() {
    return `
      <div class="login-screen">
        <div class="login-hero">
          <div class="login-icon">${ICONS.store}</div>
          <h2>${escapeHtml(state.store.name)}</h2>
          <p>${escapeHtml(state.store.subtitle)}</p>
        </div>

        <form class="login-form-card" data-form="login">
          <div>
            <div class="login-form-title">Masuk ke Aplikasi</div>
            <p style="font-size:11.5px;color:#64748B;margin-top:2px;">Silakan masuk menggunakan akun kasir Anda</p>
          </div>

          <div class="form-group">
            <label class="form-label">Username</label>
            <div class="input-with-icon">
              <span class="lead-icon">${ICONS.user}</span>
              <input type="text" name="username" class="form-input" placeholder="Masukkan username" value="${escapeHtml(state.auth.username || 'admin')}" required />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Password</label>
            <div class="input-with-icon">
              <span class="lead-icon">${ICONS.lock}</span>
              <input type="${ui.loginShowPass ? 'text' : 'password'}" name="password" class="form-input" placeholder="Masukkan password" value="123456" style="padding-right:42px;" required />
              <button type="button" class="trail-btn" data-action="toggle-pass" aria-label="Lihat password">
                ${ui.loginShowPass ? ICONS.eyeOff : ICONS.eye}
              </button>
            </div>
          </div>

          <div class="login-row-meta">
            <label class="checkbox-label">
              <input type="checkbox" name="remember" ${state.auth.remember ? 'checked' : ''} />
              <span>Ingat saya</span>
            </label>
            <button type="button" style="color:#0F4C81;font-weight:700;" data-action="fill-demo">Akun Demo</button>
          </div>

          <button type="submit" class="btn btn-primary btn-full" style="margin-top:2px;">Masuk</button>

          <div class="demo-creds-box">
            <span>Demo: <strong>admin</strong> / <strong>123456</strong></span>
            <span class="badge badge-blue">Siap Pakai</span>
          </div>
        </form>
      </div>
    `;
  }

  // 3. BERANDA
  function buildBerandaScreen() {
    const todayTotal = getTodaySalesTotal();
    const todayCount = getTodayTrxCount();
    const kasbonTotal = getTotalKasbonActive();
    const lowStockCount = state.products.filter((p) => getStockStatus(p) === 'Menipis').length;
    const recent = [...state.transactions].slice(0, 3);

    const menus = [
      { label: 'Transaksi', nav: 'kasir', tone: 'tone-green', icon: ICONS.cart },
      { label: 'Stok', nav: 'stok', tone: 'tone-amber', icon: ICONS.box },
      { label: 'Kasbon', nav: 'kasbon', tone: 'tone-blue', icon: ICONS.wallet },
      { label: 'Laporan', nav: 'laporan', tone: 'tone-indigo', icon: ICONS.chart },
      { label: 'Produk', nav: 'produk', tone: 'tone-teal', icon: ICONS.tag },
      { label: 'Lainnya', nav: 'pengaturan', tone: 'tone-slate', icon: ICONS.settings }
    ];

    return `
      <div class="app-screen">
        <header class="app-header home-header">
          <div class="home-brand-wrap">
            <div class="home-logo-sm">${ICONS.store}</div>
            <div>
              <div class="header-title">${escapeHtml(state.store.name)}</div>
              <div class="header-subtitle">Halo, ${escapeHtml(state.auth.currentUser || 'Admin Kasir')}</div>
            </div>
          </div>
          <button type="button" class="header-action-btn" data-nav="pengaturan" aria-label="Pengaturan">
            ${ICONS.settings}
          </button>
        </header>

        <div class="home-sales-card">
          <div class="sales-card-top">
            <span class="sales-card-label">Penjualan Hari Ini</span>
            <span class="badge badge-green">${todayCount} Transaksi</span>
          </div>
          <div class="sales-card-value">${formatRupiah(todayTotal)}</div>
          <div class="sales-card-meta">
            <div class="sales-mini-stat">
              <span>Kasbon Aktif</span>
              <strong style="color:#DC2626;">${formatRupiah(kasbonTotal)}</strong>
            </div>
            <div class="sales-mini-stat">
              <span>Stok Menipis</span>
              <strong style="color:${lowStockCount > 0 ? '#B45309' : '#2E7D32'};">${lowStockCount} SKU</strong>
            </div>
          </div>
        </div>

        <div class="screen-scroll">
          <div class="section-heading">
            <span>Menu Utama</span>
            <button type="button" data-nav="riwayat">Riwayat &rarr;</button>
          </div>

          <div class="home-menu-grid">
            ${menus
              .map(
                (m) => `
              <button type="button" class="menu-tile" data-nav="${m.nav}">
                <div class="menu-tile-icon ${m.tone}">${m.icon}</div>
                <span>${m.label}</span>
              </button>
            `
              )
              .join('')}
          </div>

          <div class="section-heading" style="margin-top:2px;">
            <span>Transaksi Terbaru</span>
            <button type="button" data-nav="riwayat">Lihat semua</button>
          </div>

          <div class="card card-tight recent-trx-list">
            ${recent
              .map(
                (t) => `
              <div class="recent-trx-row">
                <div>
                  <div class="recent-trx-title">${escapeHtml(t.detail)}</div>
                  <div class="recent-trx-sub">${formatDateShort(t.date)} &bull; ${escapeHtml(t.method)}</div>
                </div>
                <div class="recent-trx-amt">${formatRupiah(t.total)}</div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        ${renderBottomNav('beranda')}
      </div>
    `;
  }

  // 4. DAFTAR PRODUK
  function buildProductRowsHtml() {
    const q = ui.productSearch.trim().toLowerCase();
    const list = state.products.filter((p) => p.name.toLowerCase().includes(q));
    if (list.length === 0) {
      return `
        <div class="empty-state">
          ${ICONS.box}
          <p>Produk tidak ditemukan</p>
        </div>
      `;
    }
    return list
      .map((p) => {
        const status = getStockStatus(p);
        return `
        <div class="product-item">
          <div class="product-item-info">
            <div class="product-item-name">${escapeHtml(p.name)}</div>
            <div class="product-item-price">${formatRupiah(p.price)} / ${escapeHtml(p.unit)}</div>
            <div class="product-item-stock">
              <span>Stok: <strong>${p.stock} ${escapeHtml(p.unit)}</strong></span>
              <span class="badge ${status === 'Aman' ? 'badge-green' : 'badge-amber'}">${status}</span>
            </div>
          </div>
          <div class="product-actions">
            <button type="button" class="icon-btn edit" data-edit-product="${p.id}" title="Edit produk" aria-label="Edit ${escapeHtml(p.name)}">
              ${ICONS.edit}
            </button>
            <button type="button" class="icon-btn delete" data-delete-product="${p.id}" title="Hapus produk" aria-label="Hapus ${escapeHtml(p.name)}">
              ${ICONS.trash}
            </button>
          </div>
        </div>
      `;
      })
      .join('');
  }

  function buildProdukScreen() {
    return `
      <div class="app-screen">
        ${renderHeader('Daftar Produk', {
          backTo: 'beranda',
          subtitle: `${state.products.length} produk terdaftar`
        })}
        <div class="screen-scroll">
          <div class="search-bar">
            ${ICONS.search}
            <input type="search" data-search="product" placeholder="Cari produk..." value="${escapeHtml(ui.productSearch)}" />
          </div>
          <div class="product-list" data-role="product-list">
            ${buildProductRowsHtml()}
          </div>
        </div>
        <button type="button" class="fab-btn" data-action="new-product" title="Tambah Produk" aria-label="Tambah Produk">
          ${ICONS.plus}
        </button>
        ${renderBottomNav('beranda')}
      </div>
    `;
  }

  // 5. TAMBAH / UBAH PRODUK
  function buildProdukFormScreen(isPreview = false) {
    const editing = !isPreview && ui.editingProductId
      ? state.products.find((p) => p.id === ui.editingProductId)
      : null;
    const units = ['kg', 'ltr', 'pcs', 'pack'];
    const selectedUnit = editing ? editing.unit : 'kg';

    return `
      <div class="app-screen">
        ${renderHeader(editing ? 'Ubah Produk' : 'Tambah Produk', {
          backTo: 'produk',
          subtitle: editing ? 'Perbarui rincian produk' : 'Input produk baru ke katalog'
        })}
        <div class="screen-scroll">
          <form class="card" data-form="product" style="display:flex;flex-direction:column;gap:12px;">
            <div class="form-group">
              <label class="form-label">Nama Produk</label>
              <input type="text" name="name" class="form-input" placeholder="Contoh: Beras Premium" value="${editing ? escapeHtml(editing.name) : ''}" required />
            </div>

            <div class="form-group">
              <label class="form-label">Harga Jual</label>
              <div class="input-prefix-wrap">
                <span class="input-prefix">Rp</span>
                <input type="number" name="price" min="0" step="100" placeholder="14000" value="${editing ? editing.price : ''}" required />
              </div>
            </div>

            <div class="btn-row">
              <div class="form-group">
                <label class="form-label">Satuan</label>
                <select name="unit" class="form-select">
                  ${units
                    .map(
                      (u) => `<option value="${u}" ${selectedUnit === u ? 'selected' : ''}>${u}</option>`
                    )
                    .join('')}
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">${editing ? 'Stok Saat Ini' : 'Stok Awal'}</label>
                <input type="number" name="stock" min="0" placeholder="20" value="${editing ? editing.stock : '10'}" required />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Batas Stok Menipis</label>
              <input type="number" name="minStock" min="0" value="${editing ? editing.minStock ?? 10 : '10'}" />
              <span style="font-size:10.5px;color:#64748B;">Status otomatis menjadi kuning <strong>Menipis</strong> jika stok &le; batas ini.</span>
            </div>

            <div class="btn-row" style="margin-top:6px;">
              <button type="button" class="btn btn-neutral" data-nav="produk">Batal</button>
              <button type="submit" class="btn btn-green">Simpan</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 6. KASIR (POS)
  function buildKasirScreen() {
    const items = getCartItemsDetailed();
    const total = getCartTotal();
    const paidVal = ui.kasirPaidInput === '' ? total : Number(ui.kasirPaidInput);
    const change = Math.max(0, paidVal - total);
    const activeCustOptions = state.kasbon.map(
      (k) => `<option value="${k.id}" ${ui.kasirCustomerId === k.id ? 'selected' : ''}>${escapeHtml(k.name)} (Sisa ${formatRupiah(k.amount)})</option>`
    ).join('');

    return `
      <div class="app-screen">
        ${renderHeader('Kasir', {
          backTo: 'beranda',
          subtitle: 'Pilih barang & simpan transaksi',
          rightHtml: `<button type="button" class="header-action-btn" data-action="clear-cart" title="Kosongkan keranjang">${ICONS.trash}</button>`
        })}

        <div class="screen-scroll" style="padding-bottom:12px;">
          <div>
            <div style="font-size:11.5px;font-weight:700;color:#475569;margin-bottom:6px;">Tambah Cepat Produk:</div>
            <div class="kasir-quick-add">
              ${state.products
                .map(
                  (p) => `
                <button type="button" class="quick-chip" data-add-cart="${p.id}">
                  <span>+ ${escapeHtml(p.name)}</span>
                </button>
              `
                )
                .join('')}
            </div>
          </div>

          <div class="section-heading">
            <span>Keranjang Belanja (${items.reduce((s, i) => s + i.qty, 0)} item)</span>
          </div>

          <div class="cart-list">
            ${
              items.length === 0
                ? `<div class="empty-state">${ICONS.cart}<p>Keranjang masih kosong.<br/>Ketuk produk di atas untuk menambah.</p></div>`
                : items
                    .map(
                      (it) => `
                  <div class="cart-item">
                    <div class="cart-item-info">
                      <div class="cart-item-name">${escapeHtml(it.name)}</div>
                      <div class="cart-item-sub">${formatRupiah(it.price)} / ${escapeHtml(it.unit)}</div>
                      <div class="cart-item-subtotal">${formatRupiah(it.subtotal)}</div>
                    </div>
                    <div class="qty-control">
                      <button type="button" class="qty-btn" data-cart-dec="${it.productId}" aria-label="Kurangi">&minus;</button>
                      <span class="qty-val">${it.qty}</span>
                      <button type="button" class="qty-btn" data-cart-inc="${it.productId}" aria-label="Tambah">+</button>
                    </div>
                  </div>
                `
                    )
                    .join('')
            }
          </div>

          <div class="card card-tight" style="display:flex;flex-direction:column;gap:9px;">
            <div style="font-size:12px;font-weight:700;color:#334155;">Metode Pembayaran</div>
            <div class="payment-methods">
              <button type="button" class="pay-method-btn ${ui.kasirMethod === 'Tunai' ? 'active' : ''}" data-pay-method="Tunai">
                ${ICONS.cash}<span>Tunai</span>
              </button>
              <button type="button" class="pay-method-btn ${ui.kasirMethod === 'QRIS' ? 'active' : ''}" data-pay-method="QRIS">
                ${ICONS.qr}<span>QRIS</span>
              </button>
              <button type="button" class="pay-method-btn ${ui.kasirMethod === 'Kasbon' ? 'active' : ''}" data-pay-method="Kasbon">
                ${ICONS.wallet}<span>Kasbon</span>
              </button>
            </div>

            ${
              ui.kasirMethod === 'Tunai'
                ? `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;background:#F8FAFC;padding:8px 10px;border-radius:10px;border:1px solid #E2E8F0;">
                <span style="font-size:11.5px;font-weight:600;color:#475569;">Uang Diterima</span>
                <input type="number" data-input="kasir-paid" min="0" step="1000" value="${ui.kasirPaidInput === '' ? total : ui.kasirPaidInput}" style="width:110px;padding:4px 8px;border:1px solid #CBD5E1;border-radius:7px;text-align:right;font-weight:700;font-size:12.5px;" />
              </div>
              <div style="display:flex;justify-content:space-between;font-size:12px;padding:0 2px;">
                <span style="color:#64748B;">Kembalian</span>
                <strong style="color:#2E7D32;" data-role="kasir-change">${formatRupiah(change)}</strong>
              </div>
            `
                : ''
            }

            ${
              ui.kasirMethod === 'QRIS'
                ? `
              <div style="background:#EBF3FA;border:1px dashed #93C5FD;border-radius:10px;padding:8px 10px;font-size:11.5px;color:#0F4C81;text-align:center;">
                Tunjukkan QRIS Kedai Santai kepada pembeli sebesar <strong>${formatRupiah(total)}</strong>
              </div>
            `
                : ''
            }

            ${
              ui.kasirMethod === 'Kasbon'
                ? `
              <div class="form-group">
                <label class="form-label">Pilih Pelanggan Kasbon</label>
                <select class="form-select" data-input="kasir-customer">
                  ${activeCustOptions}
                  <option value="__new__" ${ui.kasirCustomerId === '__new__' ? 'selected' : ''}>+ Pelanggan Baru...</option>
                </select>
                ${
                  ui.kasirCustomerId === '__new__'
                    ? `<input type="text" class="form-input" data-input="kasir-new-customer" placeholder="Nama pelanggan baru" value="${escapeHtml(ui.kasirNewCustomer)}" style="margin-top:4px;" />`
                    : ''
                }
              </div>
            `
                : ''
            }
          </div>
        </div>

        <div class="kasir-footer-bar">
          <div class="total-row">
            <span class="lbl">Total Belanja</span>
            <span class="val">${formatRupiah(total)}</span>
          </div>
          <button type="button" class="btn btn-green btn-full" data-action="save-transaction">
            ${ICONS.check}
            <span>Simpan Transaksi</span>
          </button>
        </div>

        ${renderBottomNav('kasir')}
      </div>
    `;
  }

  // 7. TRANSAKSI BERHASIL
  function buildSuksesScreen() {
    const trx = lastTransaction || state.transactions[0] || {
      id: 'KS-DEMO-001',
      date: getTodayISO(),
      time: getNowTime(),
      detail: 'Beras, Minyak, Telur',
      items: [
        { name: 'Beras', price: 14000, unit: 'kg', qty: 1 },
        { name: 'Minyak', price: 18000, unit: 'ltr', qty: 1 },
        { name: 'Telur', price: 28000, unit: 'kg', qty: 1 }
      ],
      total: 60000,
      method: 'Tunai',
      paidAmount: 60000,
      changeAmount: 0
    };

    return `
      <div class="success-screen">
        <div class="success-check-circle">${ICONS.check}</div>
        <h2 class="success-title">Transaksi Berhasil!</h2>
        <p class="success-sub">Data penjualan &amp; stok telah diperbarui otomatis</p>

        <div class="success-receipt-card">
          <div class="success-amt-big">
            <span>Total Pembayaran</span>
            <strong>${formatRupiah(trx.total)}</strong>
          </div>
          <div class="receipt-meta-row">
            <span>No. Struk</span>
            <strong>${escapeHtml(trx.id)}</strong>
          </div>
          <div class="receipt-meta-row">
            <span>Tanggal</span>
            <strong>${formatDateID(trx.date)} ${escapeHtml(trx.time || '')}</strong>
          </div>
          <div class="receipt-meta-row">
            <span>Metode</span>
            <strong>${escapeHtml(trx.method)}${trx.customer ? ` (${escapeHtml(trx.customer)})` : ''}</strong>
          </div>
          <div class="receipt-meta-row">
            <span>Ringkasan</span>
            <strong>${escapeHtml(trx.detail)}</strong>
          </div>
          ${
            trx.method === 'Tunai'
              ? `
            <div class="receipt-meta-row">
              <span>Kembalian</span>
              <strong style="color:#2E7D32;">${formatRupiah(trx.changeAmount || 0)}</strong>
            </div>
          `
              : ''
          }
        </div>

        <div style="width:100%;display:flex;flex-direction:column;gap:9px;margin-top:4px;">
          <button type="button" class="btn btn-primary btn-full" data-action="open-receipt-modal">
            ${ICONS.printer}
            <span>Cetak Struk</span>
          </button>
          <button type="button" class="btn btn-outline btn-full" data-nav="kasir">
            Kembali ke Kasir
          </button>
          <button type="button" class="link-caption" style="font-size:12px;margin-top:2px;" data-nav="beranda">
            Ke Beranda &rarr;
          </button>
        </div>
      </div>
    `;
  }

  // 8. STOK BARANG
  function buildStockRowsHtml() {
    const q = ui.stockSearch.trim().toLowerCase();
    const list = state.products.filter((p) => p.name.toLowerCase().includes(q));
    if (list.length === 0) {
      return `<tr><td colspan="3" style="text-align:center;color:#64748B;padding:20px;">Produk tidak ditemukan</td></tr>`;
    }
    return list
      .map((p) => {
        const status = getStockStatus(p);
        return `
        <tr class="clickable" data-quick-stock="${p.id}">
          <td>
            <div style="font-weight:700;">${escapeHtml(p.name)}</div>
            <div style="font-size:10.5px;color:#64748B;">Min: ${p.minStock ?? 10} ${escapeHtml(p.unit)}</div>
          </td>
          <td class="center"><strong>${p.stock}</strong> ${escapeHtml(p.unit)}</td>
          <td class="right">
            <span class="badge ${status === 'Aman' ? 'badge-green' : 'badge-amber'}">${status}</span>
          </td>
        </tr>
      `;
      })
      .join('');
  }

  function buildStokScreen() {
    const totalSku = state.products.length;
    const safeCount = state.products.filter((p) => getStockStatus(p) === 'Aman').length;
    const lowCount = totalSku - safeCount;

    return `
      <div class="app-screen">
        ${renderHeader('Stok Barang', {
          backTo: 'beranda',
          subtitle: 'Pantau stok aman & menipis'
        })}
        <div class="screen-scroll">
          <div class="stock-summary-pills">
            <div class="pill-stat">
              <span>Total SKU</span>
              <strong>${totalSku}</strong>
            </div>
            <div class="pill-stat safe">
              <span>Aman</span>
              <strong>${safeCount}</strong>
            </div>
            <div class="pill-stat warn">
              <span>Menipis</span>
              <strong>${lowCount}</strong>
            </div>
          </div>

          <div class="search-bar">
            ${ICONS.search}
            <input type="search" data-search="stock" placeholder="Cari stok produk..." value="${escapeHtml(ui.stockSearch)}" />
          </div>

          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Produk</th>
                  <th class="center">Stok</th>
                  <th class="right">Status</th>
                </tr>
              </thead>
              <tbody data-role="stock-tbody">
                ${buildStockRowsHtml()}
              </tbody>
            </table>
          </div>

          <button type="button" class="btn btn-primary btn-full" data-action="open-stock-modal">
            ${ICONS.refresh}
            <span>Perbarui Stok</span>
          </button>
          <p style="text-align:center;font-size:11px;color:#64748B;">Tip: Ketuk baris produk untuk update stok cepat.</p>
        </div>
        ${renderBottomNav('stok')}
      </div>
    `;
  }

  // 9. KASBON
  function buildKasbonRowsHtml() {
    const q = ui.kasbonSearch.trim().toLowerCase();
    const list = state.kasbon.filter((k) => k.name.toLowerCase().includes(q));
    if (list.length === 0) {
      return `<div class="empty-state">${ICONS.wallet}<p>Tidak ada data kasbon</p></div>`;
    }
    return list
      .map((k) => {
        const isPaid = k.amount <= 0;
        return `
        <button type="button" class="kasbon-item" data-detail-kasbon="${k.id}">
          <div class="avatar-circle ${isPaid ? 'paid' : ''}">${getInitials(k.name)}</div>
          <div class="kasbon-info">
            <div class="kasbon-name">${escapeHtml(k.name)}</div>
            <div class="kasbon-note">${escapeHtml(k.note || 'Catatan kasbon')}</div>
          </div>
          <div class="kasbon-right">
            <span class="kasbon-amount ${isPaid ? 'paid' : ''}">${isPaid ? 'Lunas' : formatRupiah(k.amount)}</span>
            <span class="chevron-icon">${ICONS.chevronRight}</span>
          </div>
        </button>
      `;
      })
      .join('');
  }

  function buildKasbonScreen() {
    const total = getTotalKasbonActive();
    const activeCount = state.kasbon.filter((k) => k.amount > 0).length;

    return `
      <div class="app-screen">
        ${renderHeader('Kasbon', {
          backTo: 'beranda',
          subtitle: 'Catat & tagih utang pelanggan'
        })}
        <div class="screen-scroll">
          <div class="summary-banner">
            <div>
              <div class="sb-label">Total Piutang Kasbon Aktif</div>
              <div class="sb-value">${formatRupiah(total)}</div>
              <div class="sb-sub">${activeCount} pelanggan belum lunas</div>
            </div>
            <div style="opacity:0.85;">${ICONS.wallet}</div>
          </div>

          <div class="search-bar">
            ${ICONS.search}
            <input type="search" data-search="kasbon" placeholder="Cari nama pelanggan..." value="${escapeHtml(ui.kasbonSearch)}" />
          </div>

          <div class="kasbon-list" data-role="kasbon-list">
            ${buildKasbonRowsHtml()}
          </div>

          <button type="button" class="btn btn-primary btn-full" data-nav="kasbon-form" style="margin-top:4px;">
            ${ICONS.plus}
            <span>Tambah Kasbon</span>
          </button>
        </div>
        ${renderBottomNav('kasbon')}
      </div>
    `;
  }

  // 10. TAMBAH KASBON
  function buildKasbonFormScreen() {
    return `
      <div class="app-screen">
        ${renderHeader('Tambah Kasbon', {
          backTo: 'kasbon',
          subtitle: 'Catat kasbon pelanggan baru'
        })}
        <div class="screen-scroll">
          <form class="card" data-form="kasbon" style="display:flex;flex-direction:column;gap:12px;">
            <div class="form-group">
              <label class="form-label">Nama Pelanggan</label>
              <input type="text" name="name" list="kasbon-customers-list" class="form-input" placeholder="Contoh: Pak Budi" required />
              <datalist id="kasbon-customers-list">
                ${state.kasbon.map((k) => `<option value="${escapeHtml(k.name)}"></option>`).join('')}
              </datalist>
            </div>

            <div class="form-group">
              <label class="form-label">Nominal Kasbon</label>
              <div class="input-prefix-wrap">
                <span class="input-prefix">Rp</span>
                <input type="number" name="amount" min="500" step="500" placeholder="50000" required />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Tanggal</label>
              <input type="date" name="date" class="form-input" value="${getTodayISO()}" required />
            </div>

            <div class="form-group">
              <label class="form-label">Catatan</label>
              <textarea name="note" class="form-textarea" placeholder="Contoh: Beras 2 kg, kopi hitam 4 bungkus"></textarea>
            </div>

            <div class="btn-row" style="margin-top:6px;">
              <button type="button" class="btn btn-neutral" data-nav="kasbon">Batal</button>
              <button type="submit" class="btn btn-green">Simpan</button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  // 11. RIWAYAT TRANSAKSI
  function buildRiwayatScreen() {
    const filtered = getFilteredTransactions();
    const total = filtered.reduce((acc, t) => acc + Number(t.total || 0), 0);

    return `
      <div class="app-screen">
        ${renderHeader('Riwayat Transaksi', {
          backTo: 'beranda',
          subtitle: `${filtered.length} transaksi ditemukan`
        })}
        <div class="screen-scroll">
          ${renderDateFilterCard()}

          <div style="display:flex;align-items:center;justify-content:space-between;background:#EBF3FA;padding:9px 12px;border-radius:11px;border:1px solid #C5DCEF;">
            <span style="font-size:11.5px;font-weight:700;color:#0F4C81;">Total Periode Ini</span>
            <strong style="font-size:13.5px;font-weight:800;color:#0F4C81;">${formatRupiah(total)}</strong>
          </div>

          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Detail</th>
                  <th class="right">Total</th>
                </tr>
              </thead>
              <tbody>
                ${
                  filtered.length === 0
                    ? `<tr><td colspan="3" style="text-align:center;color:#64748B;padding:20px;">Tidak ada transaksi pada rentang ini</td></tr>`
                    : filtered
                        .map(
                          (t) => `
                      <tr class="clickable" data-view-trx="${t.id}">
                        <td style="white-space:nowrap;font-size:11px;color:#475569;">${formatDateShort(t.date)}</td>
                        <td>
                          <div style="font-weight:700;font-size:11.5px;">${escapeHtml(t.detail)}</div>
                          <div style="font-size:10px;color:#64748B;">${escapeHtml(t.method)}</div>
                        </td>
                        <td class="right" style="font-weight:800;white-space:nowrap;color:#0F172A;">${formatRupiah(t.total)}</td>
                      </tr>
                    `
                        )
                        .join('')
                }
              </tbody>
            </table>
          </div>

          <button type="button" class="btn btn-green btn-full" data-action="export-riwayat">
            ${ICONS.download}
            <span>Unduh Excel</span>
          </button>
        </div>
        ${renderBottomNav('laporan')}
      </div>
    `;
  }

  // 12. LAPORAN
  function buildLaporanScreen() {
    const filteredTrx = getFilteredTransactions();
    const totalSales = filteredTrx.reduce((a, t) => a + Number(t.total || 0), 0);
    const tunaiTotal = filteredTrx.filter((t) => t.method === 'Tunai').reduce((a, t) => a + t.total, 0);
    const qrisTotal = filteredTrx.filter((t) => t.method === 'QRIS').reduce((a, t) => a + t.total, 0);
    const kasbonTrxTotal = filteredTrx.filter((t) => t.method === 'Kasbon').reduce((a, t) => a + t.total, 0);

    let tabBody = '';

    if (ui.laporanTab === 'penjualan') {
      const maxVal = Math.max(tunaiTotal, qrisTotal, kasbonTrxTotal, 1);
      tabBody = `
        <div class="summary-banner green">
          <div>
            <div class="sb-label">Total Penjualan</div>
            <div class="sb-value">${formatRupiah(totalSales)}</div>
            <div class="sb-sub">${filteredTrx.length} transaksi &bull; ${getDateFilterLabel()}</div>
          </div>
          <div style="opacity:0.85;">${ICONS.chart}</div>
        </div>

        <div class="kpi-grid-2">
          <div class="kpi-card">
            <span>Tunai</span>
            <strong>${formatRupiah(tunaiTotal)}</strong>
          </div>
          <div class="kpi-card">
            <span>QRIS</span>
            <strong>${formatRupiah(qrisTotal)}</strong>
          </div>
        </div>

        <div class="mini-chart-box">
          <div class="mini-chart-title">Distribusi Metode Pembayaran</div>
          <div class="bar-row">
            <span class="bar-label">Tunai</span>
            <div class="bar-track"><div class="bar-fill green" style="width:${Math.round((tunaiTotal / maxVal) * 100)}%;"></div></div>
            <span class="bar-val">${formatRupiah(tunaiTotal)}</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">QRIS</span>
            <div class="bar-track"><div class="bar-fill" style="width:${Math.round((qrisTotal / maxVal) * 100)}%;"></div></div>
            <span class="bar-val">${formatRupiah(qrisTotal)}</span>
          </div>
          <div class="bar-row">
            <span class="bar-label">Kasbon</span>
            <div class="bar-track"><div class="bar-fill amber" style="width:${Math.round((kasbonTrxTotal / maxVal) * 100)}%;"></div></div>
            <span class="bar-val">${formatRupiah(kasbonTrxTotal)}</span>
          </div>
        </div>

        <button type="button" class="btn btn-outline btn-full btn-sm" data-nav="riwayat">
          Lihat Detail Riwayat Transaksi &rarr;
        </button>
      `;
    } else if (ui.laporanTab === 'kasbon') {
      const totalActive = getTotalKasbonActive();
      const totalPaid = getTotalKasbonPaid();
      const maxCust = Math.max(...state.kasbon.map((k) => k.amount), 1);
      tabBody = `
        <div class="summary-banner">
          <div>
            <div class="sb-label">Total Kasbon Aktif</div>
            <div class="sb-value">${formatRupiah(totalActive)}</div>
            <div class="sb-sub">Sudah dibayar: ${formatRupiah(totalPaid)}</div>
          </div>
          <div style="opacity:0.85;">${ICONS.wallet}</div>
        </div>

        <div class="mini-chart-box">
          <div class="mini-chart-title">Rincian Piutang per Pelanggan</div>
          ${state.kasbon
            .map(
              (k) => `
            <div class="bar-row">
              <span class="bar-label" style="width:72px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(k.name)}</span>
              <div class="bar-track"><div class="bar-fill ${k.amount > 0 ? 'red' : 'green'}" style="width:${k.amount > 0 ? Math.max(8, Math.round((k.amount / maxCust) * 100)) : 100}%;"></div></div>
              <span class="bar-val">${k.amount > 0 ? formatRupiah(k.amount) : 'Lunas'}</span>
            </div>
          `
            )
            .join('')}
        </div>
      `;
    } else {
      const totalValue = state.products.reduce((s, p) => s + p.price * p.stock, 0);
      const lowCount = state.products.filter((p) => getStockStatus(p) === 'Menipis').length;
      const safeCount = state.products.length - lowCount;
      tabBody = `
        <div class="summary-banner">
          <div>
            <div class="sb-label">Nilai Total Persediaan Stok</div>
            <div class="sb-value">${formatRupiah(totalValue)}</div>
            <div class="sb-sub">${safeCount} Aman &bull; ${lowCount} Menipis</div>
          </div>
          <div style="opacity:0.85;">${ICONS.box}</div>
        </div>

        <div class="data-table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Produk</th>
                <th class="center">Stok</th>
                <th class="right">Nilai</th>
              </tr>
            </thead>
            <tbody>
              ${state.products
                .map(
                  (p) => `
                <tr>
                  <td>
                    <div style="font-weight:700;">${escapeHtml(p.name)}</div>
                    <span class="badge ${getStockStatus(p) === 'Aman' ? 'badge-green' : 'badge-amber'}">${getStockStatus(p)}</span>
                  </td>
                  <td class="center">${p.stock} ${escapeHtml(p.unit)}</td>
                  <td class="right" style="font-weight:700;">${formatRupiah(p.price * p.stock)}</td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    return `
      <div class="app-screen">
        ${renderHeader('Laporan', {
          backTo: 'beranda',
          subtitle: 'Ringkasan penjualan, kasbon & stok'
        })}
        <div class="screen-scroll">
          <div class="tab-switcher" role="tablist">
            <button type="button" class="tab-btn ${ui.laporanTab === 'penjualan' ? 'active' : ''}" data-lap-tab="penjualan">Penjualan</button>
            <button type="button" class="tab-btn ${ui.laporanTab === 'kasbon' ? 'active' : ''}" data-lap-tab="kasbon">Kasbon</button>
            <button type="button" class="tab-btn ${ui.laporanTab === 'stok' ? 'active' : ''}" data-lap-tab="stok">Stok</button>
          </div>

          ${ui.laporanTab === 'penjualan' ? renderDateFilterCard() : ''}

          ${tabBody}

          <button type="button" class="btn btn-green btn-full" data-action="export-laporan">
            ${ICONS.download}
            <span>Unduh Excel</span>
          </button>
        </div>
        ${renderBottomNav('laporan')}
      </div>
    `;
  }

  // 13. PENGATURAN
  function buildPengaturanScreen() {
    return `
      <div class="app-screen">
        ${renderHeader('Pengaturan', {
          backTo: 'beranda',
          subtitle: 'Kelola toko & data aplikasi'
        })}
        <div class="screen-scroll">
          <div class="profile-banner">
            <div class="profile-avatar">${ICONS.store}</div>
            <div>
              <h3>${escapeHtml(state.store.name)}</h3>
              <p>${escapeHtml(state.store.subtitle)}</p>
              <p style="font-size:10.5px;color:#0F4C81;font-weight:700;margin-top:2px;">Kasir: ${escapeHtml(state.auth.currentUser || 'Admin Kasir')}</p>
            </div>
          </div>

          <div class="settings-group">
            <button type="button" class="settings-item" data-action="modal-profile">
              <div class="s-icon tone-blue">${ICONS.store}</div>
              <div class="s-text">
                <div class="s-title">Profil Toko</div>
                <div class="s-sub">Nama, alamat, nomor HP &amp; footer struk</div>
              </div>
              <span class="chevron-icon">${ICONS.chevronRight}</span>
            </button>

            <button type="button" class="settings-item" data-action="modal-users">
              <div class="s-icon tone-teal">${ICONS.users}</div>
              <div class="s-text">
                <div class="s-title">Kelola Pengguna</div>
                <div class="s-sub">${state.users.length} akun kasir aktif</div>
              </div>
              <span class="chevron-icon">${ICONS.chevronRight}</span>
            </button>

            <button type="button" class="settings-item" data-nav="riwayat">
              <div class="s-icon tone-indigo">${ICONS.history}</div>
              <div class="s-text">
                <div class="s-title">Riwayat Transaksi</div>
                <div class="s-sub">Lihat &amp; export seluruh transaksi</div>
              </div>
              <span class="chevron-icon">${ICONS.chevronRight}</span>
            </button>

            <button type="button" class="settings-item" data-action="backup-json">
              <div class="s-icon tone-green">${ICONS.database}</div>
              <div class="s-text">
                <div class="s-title">Backup Data</div>
                <div class="s-sub">Unduh cadangan JSON ke perangkat</div>
              </div>
              <span class="chevron-icon">${ICONS.chevronRight}</span>
            </button>

            <button type="button" class="settings-item" data-action="reset-demo">
              <div class="s-icon tone-amber">${ICONS.refresh}</div>
              <div class="s-text">
                <div class="s-title">Reset Data Demo</div>
                <div class="s-sub">Kembalikan data contoh awal</div>
              </div>
              <span class="chevron-icon">${ICONS.chevronRight}</span>
            </button>

            <button type="button" class="settings-item" data-action="modal-about">
              <div class="s-icon tone-slate">${ICONS.info}</div>
              <div class="s-text">
                <div class="s-title">Tentang Aplikasi</div>
                <div class="s-sub">Versi 1.0 &bull; Kedai Santai Prototype</div>
              </div>
              <span class="chevron-icon">${ICONS.chevronRight}</span>
            </button>
          </div>

          <div class="settings-group">
            <button type="button" class="settings-item danger" data-action="logout">
              <div class="s-icon">${ICONS.logout}</div>
              <div class="s-text">
                <div class="s-title">Keluar</div>
                <div class="s-sub">Kembali ke halaman Login</div>
              </div>
              <span class="chevron-icon" style="color:#DC2626;">${ICONS.chevronRight}</span>
            </button>
          </div>
        </div>
        ${renderBottomNav('beranda')}
      </div>
    `;
  }

  // ---------------- RECEIPT HTML BUILDER ----------------
  function buildReceiptHtml(trx) {
    const items = Array.isArray(trx.items) && trx.items.length > 0
      ? trx.items
      : [{ name: trx.detail, price: trx.total, unit: '', qty: 1 }];
    return `
      <div class="thermal-receipt">
        <div class="tr-center">
          <div class="tr-title">${escapeHtml(state.store.name.toUpperCase())}</div>
          <div>${escapeHtml(state.store.subtitle)}</div>
          <div>${escapeHtml(state.store.address)}</div>
          <div>Telp: ${escapeHtml(state.store.phone)}</div>
        </div>
        <hr />
        <div class="tr-row"><span>No. Struk</span><span>${escapeHtml(trx.id)}</span></div>
        <div class="tr-row"><span>Tanggal</span><span>${formatDateID(trx.date)} ${escapeHtml(trx.time || '')}</span></div>
        <div class="tr-row"><span>Kasir</span><span>${escapeHtml(state.auth.currentUser || 'Admin')}</span></div>
        <hr />
        ${items
          .map(
            (it) => `
          <div>${escapeHtml(it.name)}</div>
          <div class="tr-row">
            <span>${it.qty} ${escapeHtml(it.unit || '')} x ${Number(it.price).toLocaleString('id-ID')}</span>
            <span>${Number(it.price * it.qty).toLocaleString('id-ID')}</span>
          </div>
        `
          )
          .join('')}
        <hr />
        <div class="tr-row tr-bold"><span>TOTAL</span><span>${formatRupiah(trx.total)}</span></div>
        <div class="tr-row"><span>Metode</span><span>${escapeHtml(trx.method)}</span></div>
        ${trx.customer ? `<div class="tr-row"><span>Pelanggan</span><span>${escapeHtml(trx.customer)}</span></div>` : ''}
        ${
          trx.method === 'Tunai'
            ? `
          <div class="tr-row"><span>Bayar</span><span>${formatRupiah(trx.paidAmount || trx.total)}</span></div>
          <div class="tr-row"><span>Kembali</span><span>${formatRupiah(trx.changeAmount || 0)}</span></div>
        `
            : ''
        }
        <hr />
        <div class="tr-center" style="margin-top:4px;">${escapeHtml(state.store.receiptFooter)}</div>
      </div>
    `;
  }

  // ---------------- MODALS ----------------
  function openReceiptModal(trx) {
    const html = `
      <div class="modal-header">
        <h3>Preview Struk</h3>
        <button type="button" class="modal-close-btn" data-close-modal>${ICONS.close}</button>
      </div>
      ${buildReceiptHtml(trx)}
      <div class="btn-row">
        <button type="button" class="btn btn-neutral" data-close-modal>Tutup</button>
        <button type="button" class="btn btn-primary" id="modal-do-print">${ICONS.printer}<span>Print</span></button>
      </div>
    `;
    openModal(html, {
      center: true,
      onOpen: (root) => {
        root.querySelector('#modal-do-print')?.addEventListener('click', () => {
          printReceiptRoot.innerHTML = buildReceiptHtml(trx);
          window.print();
        });
      }
    });
  }

  function openStockUpdateModal(preselectId = null) {
    const selectedId = preselectId || state.products[0]?.id || '';
    const html = `
      <div class="modal-header">
        <h3>Perbarui Stok</h3>
        <button type="button" class="modal-close-btn" data-close-modal>${ICONS.close}</button>
      </div>
      <form id="form-stock-update" style="display:flex;flex-direction:column;gap:11px;">
        <div class="form-group">
          <label class="form-label">Pilih Produk</label>
          <select name="productId" class="form-select">
            ${state.products
              .map(
                (p) => `<option value="${p.id}" ${p.id === selectedId ? 'selected' : ''}>${escapeHtml(p.name)} (Stok: ${p.stock} ${escapeHtml(p.unit)})</option>`
              )
              .join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Mode Perubahan</label>
          <select name="mode" class="form-select">
            <option value="add">Tambah Stok (+)</option>
            <option value="sub">Kurangi Stok (&minus;)</option>
            <option value="set">Set Stok Langsung (=)</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Jumlah</label>
          <input type="number" name="qty" class="form-input" min="0" value="10" required />
        </div>
        <div class="btn-row">
          <button type="button" class="btn btn-neutral" data-close-modal>Batal</button>
          <button type="submit" class="btn btn-green">Simpan Stok</button>
        </div>
      </form>
    `;
    openModal(html, {
      onOpen: (root) => {
        root.querySelector('#form-stock-update').addEventListener('submit', (e) => {
          e.preventDefault();
          const fd = new FormData(e.target);
          const pid = fd.get('productId');
          const mode = fd.get('mode');
          const qty = Math.max(0, parseInt(fd.get('qty'), 10) || 0);
          const prod = state.products.find((p) => p.id === pid);
          if (!prod) return;
          if (mode === 'add') prod.stock += qty;
          else if (mode === 'sub') prod.stock = Math.max(0, prod.stock - qty);
          else prod.stock = qty;
          saveState();
          closeModal();
          renderActiveScreen();
          showToast(`Stok ${prod.name} diperbarui menjadi ${prod.stock} ${prod.unit}`);
        });
      }
    });
  }

  function openKasbonDetailModal(kasbonId) {
    const entry = state.kasbon.find((k) => k.id === kasbonId);
    if (!entry) return;
    const isPaid = entry.amount <= 0;
    const historyHtml = (entry.history || [])
      .slice()
      .reverse()
      .map(
        (h) => `
      <div style="display:flex;justify-content:space-between;font-size:11.5px;padding:6px 0;border-bottom:1px solid #F1F5F9;">
        <div>
          <strong style="color:${h.type === 'bayar' ? '#2E7D32' : '#DC2626'};">${h.type === 'bayar' ? 'Pembayaran' : 'Kasbon Baru'}</strong>
          <div style="color:#64748B;font-size:10.5px;">${formatDateID(h.date)} &bull; ${escapeHtml(h.note || '-')}</div>
        </div>
        <strong style="color:${h.type === 'bayar' ? '#2E7D32' : '#0F172A'};">${h.type === 'bayar' ? '-' : '+'}${formatRupiah(h.amount)}</strong>
      </div>
    `
      )
      .join('');

    const html = `
      <div class="modal-header">
        <h3>Detail Kasbon</h3>
        <button type="button" class="modal-close-btn" data-close-modal>${ICONS.close}</button>
      </div>
      <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:12px;text-align:center;">
        <div style="font-size:15px;font-weight:800;color:#0F172A;">${escapeHtml(entry.name)}</div>
        <div style="font-size:11px;color:#64748B;margin:2px 0 6px;">${escapeHtml(entry.note || 'Tanpa catatan')}</div>
        <div style="font-size:22px;font-weight:800;color:${isPaid ? '#2E7D32' : '#DC2626'};">
          ${isPaid ? 'LUNAS' : formatRupiah(entry.amount)}
        </div>
        <div style="font-size:10.5px;color:#64748B;margin-top:2px;">Total sudah dibayar: ${formatRupiah(entry.paidTotal || 0)}</div>
      </div>

      ${
        !isPaid
          ? `
        <form id="form-kasbon-pay" style="display:flex;flex-direction:column;gap:9px;">
          <div class="form-group">
            <label class="form-label">Bayar Sebagian</label>
            <div class="input-prefix-wrap">
              <span class="input-prefix">Rp</span>
              <input type="number" name="payAmount" min="500" max="${entry.amount}" step="500" value="${Math.min(entry.amount, 25000)}" required />
            </div>
          </div>
          <div class="btn-row">
            <button type="submit" class="btn btn-primary btn-sm">Bayar Sebagian</button>
            <button type="button" class="btn btn-green btn-sm" id="btn-pay-all">Lunasi Semua</button>
          </div>
        </form>
      `
          : `<div class="badge badge-green" style="justify-content:center;padding:8px;">Seluruh kasbon pelanggan ini sudah lunas</div>`
      }

      <div style="max-height:140px;overflow-y:auto;">
        <div style="font-size:11.5px;font-weight:700;color:#334155;margin-bottom:4px;">Riwayat Catatan</div>
        ${historyHtml || '<p style="font-size:11px;color:#94A3B8;">Belum ada riwayat.</p>'}
      </div>

      <button type="button" class="btn btn-danger-soft btn-sm btn-full" id="btn-del-kasbon">Hapus Catatan Pelanggan</button>
    `;

    openModal(html, {
      onOpen: (root) => {
        const payForm = root.querySelector('#form-kasbon-pay');
        if (payForm) {
          payForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const amt = Math.min(entry.amount, Math.max(0, Number(new FormData(e.target).get('payAmount')) || 0));
            if (amt <= 0) return;
            entry.amount -= amt;
            entry.paidTotal = (entry.paidTotal || 0) + amt;
            entry.history = entry.history || [];
            entry.history.push({ date: getTodayISO(), type: 'bayar', amount: amt, note: 'Pembayaran sebagian' });
            saveState();
            closeModal();
            renderActiveScreen();
            showToast(`Pembayaran ${formatRupiah(amt)} dari ${entry.name} dicatat`);
          });
        }
        root.querySelector('#btn-pay-all')?.addEventListener('click', () => {
          const amt = entry.amount;
          entry.amount = 0;
          entry.paidTotal = (entry.paidTotal || 0) + amt;
          entry.history = entry.history || [];
          entry.history.push({ date: getTodayISO(), type: 'bayar', amount: amt, note: 'Pelunasan kasbon' });
          saveState();
          closeModal();
          renderActiveScreen();
          showToast(`Kasbon ${entry.name} (${formatRupiah(amt)}) dilunasi!`);
        });
        root.querySelector('#btn-del-kasbon')?.addEventListener('click', () => {
          state.kasbon = state.kasbon.filter((k) => k.id !== entry.id);
          saveState();
          closeModal();
          renderActiveScreen();
          showToast(`Data kasbon ${entry.name} dihapus`, 'info');
        });
      }
    });
  }

  function openConfirmModal(title, message, confirmText, onConfirm, danger = true) {
    openModal(
      `
      <div class="modal-header">
        <h3>${escapeHtml(title)}</h3>
        <button type="button" class="modal-close-btn" data-close-modal>${ICONS.close}</button>
      </div>
      <p style="font-size:13px;color:#475569;line-height:1.5;">${escapeHtml(message)}</p>
      <div class="btn-row" style="margin-top:4px;">
        <button type="button" class="btn btn-neutral" data-close-modal>Batal</button>
        <button type="button" class="btn ${danger ? 'btn-danger' : 'btn-primary'}" id="btn-confirm-ok">${escapeHtml(confirmText)}</button>
      </div>
    `,
      {
        center: true,
        onOpen: (root) => {
          root.querySelector('#btn-confirm-ok').addEventListener('click', () => {
            closeModal();
            onConfirm();
          });
        }
      }
    );
  }

  function openProfileModal() {
    openModal(
      `
      <div class="modal-header">
        <h3>Profil Toko</h3>
        <button type="button" class="modal-close-btn" data-close-modal>${ICONS.close}</button>
      </div>
      <form id="form-store-profile" style="display:flex;flex-direction:column;gap:10px;">
        <div class="form-group">
          <label class="form-label">Nama Toko</label>
          <input type="text" name="name" class="form-input" value="${escapeHtml(state.store.name)}" required />
        </div>
        <div class="form-group">
          <label class="form-label">Subjudul / Kategori</label>
          <input type="text" name="subtitle" class="form-input" value="${escapeHtml(state.store.subtitle)}" />
        </div>
        <div class="form-group">
          <label class="form-label">Alamat</label>
          <input type="text" name="address" class="form-input" value="${escapeHtml(state.store.address)}" />
        </div>
        <div class="form-group">
          <label class="form-label">No. Telepon / WA</label>
          <input type="text" name="phone" class="form-input" value="${escapeHtml(state.store.phone)}" />
        </div>
        <div class="form-group">
          <label class="form-label">Pesan Footer Struk</label>
          <input type="text" name="receiptFooter" class="form-input" value="${escapeHtml(state.store.receiptFooter)}" />
        </div>
        <div class="btn-row">
          <button type="button" class="btn btn-neutral" data-close-modal>Batal</button>
          <button type="submit" class="btn btn-green">Simpan</button>
        </div>
      </form>
    `,
      {
        onOpen: (root) => {
          root.querySelector('#form-store-profile').addEventListener('submit', (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            state.store.name = String(fd.get('name')).trim() || 'Kedai Santai';
            state.store.subtitle = String(fd.get('subtitle')).trim();
            state.store.address = String(fd.get('address')).trim();
            state.store.phone = String(fd.get('phone')).trim();
            state.store.receiptFooter = String(fd.get('receiptFooter')).trim();
            saveState();
            closeModal();
            renderActiveScreen();
            showToast('Profil toko berhasil diperbarui');
          });
        }
      }
    );
  }

  function openUsersModal() {
    openModal(
      `
      <div class="modal-header">
        <h3>Kelola Pengguna</h3>
        <button type="button" class="modal-close-btn" data-close-modal>${ICONS.close}</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:7px;">
        ${state.users
          .map(
            (u) => `
          <div style="display:flex;align-items:center;justify-content:space-between;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:10px;padding:9px 11px;">
            <div>
              <div style="font-size:13px;font-weight:700;">${escapeHtml(u.name)}</div>
              <div style="font-size:11px;color:#64748B;">@${escapeHtml(u.username)}</div>
            </div>
            <span class="badge badge-blue">${escapeHtml(u.role)}</span>
          </div>
        `
          )
          .join('')}
      </div>
      <form id="form-add-user" style="display:flex;flex-direction:column;gap:8px;padding-top:6px;border-top:1px solid #E2E8F0;">
        <div style="font-size:12px;font-weight:700;color:#334155;">Tambah Kasir Baru</div>
        <div class="btn-row">
          <input type="text" name="name" class="form-input" placeholder="Nama lengkap" required style="padding:8px 10px;font-size:12px;" />
          <input type="text" name="username" class="form-input" placeholder="username" required style="padding:8px 10px;font-size:12px;" />
        </div>
        <button type="submit" class="btn btn-primary btn-sm">Tambah Pengguna</button>
      </form>
    `,
      {
        onOpen: (root) => {
          root.querySelector('#form-add-user').addEventListener('submit', (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            state.users.push({
              id: uid('u'),
              name: String(fd.get('name')).trim(),
              username: String(fd.get('username')).trim().toLowerCase(),
              role: 'Kasir'
            });
            saveState();
            closeModal();
            renderActiveScreen();
            showToast('Pengguna baru ditambahkan');
          });
        }
      }
    );
  }

  function openAboutModal() {
    openModal(
      `
      <div class="modal-header">
        <h3>Tentang Aplikasi</h3>
        <button type="button" class="modal-close-btn" data-close-modal>${ICONS.close}</button>
      </div>
      <div style="text-align:center;padding:6px 0;">
        <div style="width:52px;height:52px;border-radius:14px;background:#0F4C81;color:#fff;display:grid;place-items:center;margin:0 auto 8px;">${ICONS.store}</div>
        <h4 style="font-size:16px;font-weight:800;color:#0F4C81;">Kedai Santai</h4>
        <p style="font-size:12px;color:#64748B;">Versi Prototype 1.0</p>
      </div>
      <p style="font-size:12.5px;color:#475569;line-height:1.55;">
        Aplikasi Kasir &amp; Pencatatan Kasbon sederhana untuk <strong>Warung Sembako &amp; Warkop</strong>.
        Dibangun dengan HTML, CSS, dan Vanilla JavaScript tanpa build step rumit sehingga siap langsung di-deploy di <strong>Vercel</strong>.
      </p>
      <div style="background:#EBF3FA;border-radius:10px;padding:9px 11px;font-size:11.5px;color:#0F4C81;">
        Penyimpanan aktif: <strong>localStorage</strong> (offline-ready, export CSV/Excel &amp; backup JSON).
      </div>
      <button type="button" class="btn btn-primary btn-full btn-sm" data-close-modal>Tutup</button>
    `,
      { center: true }
    );
  }

  // ---------------- EXPORT FUNCTIONS ----------------
  function exportTransactionsCsv(prefixName = 'riwayat-transaksi') {
    const rows = getFilteredTransactions();
    const header = ['No Struk', 'Tanggal', 'Jam', 'Detail', 'Metode', 'Pelanggan', 'Total (Rp)'];
    const lines = [
      header.map(csvCell).join(','),
      ...rows.map((t) =>
        [t.id, t.date, t.time || '', t.detail, t.method, t.customer || '', t.total]
          .map(csvCell)
          .join(',')
      )
    ];
    downloadFile(`${prefixName}-${getTodayISO()}.csv`, '\uFEFF' + lines.join('\r\n'), 'text/csv;charset=utf-8;');
    showToast('File Excel (CSV) berhasil diunduh');
  }

  function exportKasbonCsv() {
    const header = ['Nama Pelanggan', 'Sisa Kasbon (Rp)', 'Sudah Dibayar (Rp)', 'Status', 'Catatan', 'Tanggal'];
    const lines = [
      header.map(csvCell).join(','),
      ...state.kasbon.map((k) =>
        [k.name, k.amount, k.paidTotal || 0, k.amount <= 0 ? 'Lunas' : 'Belum Lunas', k.note || '', k.date || '']
          .map(csvCell)
          .join(',')
      )
    ];
    downloadFile(`laporan-kasbon-${getTodayISO()}.csv`, '\uFEFF' + lines.join('\r\n'), 'text/csv;charset=utf-8;');
    showToast('Laporan Kasbon (CSV) berhasil diunduh');
  }

  function exportStokCsv() {
    const header = ['Nama Produk', 'Harga Jual (Rp)', 'Stok', 'Satuan', 'Batas Min', 'Status', 'Nilai Stok (Rp)'];
    const lines = [
      header.map(csvCell).join(','),
      ...state.products.map((p) =>
        [p.name, p.price, p.stock, p.unit, p.minStock ?? 10, getStockStatus(p), p.price * p.stock]
          .map(csvCell)
          .join(',')
      )
    ];
    downloadFile(`laporan-stok-${getTodayISO()}.csv`, '\uFEFF' + lines.join('\r\n'), 'text/csv;charset=utf-8;');
    showToast('Laporan Stok (CSV) berhasil diunduh');
  }

  function backupJson() {
    const json = JSON.stringify(state, null, 2);
    downloadFile(`kedai-santai-backup-${getTodayISO()}.json`, json, 'application/json');
    showToast('Backup JSON berhasil diunduh');
  }

  function performResetDemo() {
    openConfirmModal(
      'Reset Data Demo',
      'Semua perubahan produk, stok, kasbon, dan transaksi akan dikembalikan ke data contoh awal (Penjualan Hari Ini Rp 1.250.000, Total Laporan Rp 32.480.000). Lanjutkan?',
      'Reset Sekarang',
      () => {
        state = createSeedState();
        ui.productSearch = '';
        ui.stockSearch = '';
        ui.kasbonSearch = '';
        ui.kasirMethod = 'Tunai';
        ui.kasirCustomerId = state.kasbon[0]?.id || '';
        ui.kasirPaidInput = '';
        ui.datePreset = 'all';
        ui.filterStart = '2026-01-01';
        ui.filterEnd = getMaxDefaultEndDate();
        lastTransaction = state.transactions[0];
        saveState();
        if (viewMode === 'blueprint') renderBlueprintGrid();
        else renderActiveScreen();
        showToast('Data demo berhasil direset', 'info');
      },
      true
    );
  }

  // ---------------- NAVIGATION & EVENT BINDING ----------------
  function clearSplashTimer() {
    if (splashTimer) {
      clearTimeout(splashTimer);
      splashTimer = null;
    }
  }

  function navigateTo(screenId, options = {}) {
    clearSplashTimer();
    closeModal();
    currentScreen = screenId;

    if (options.autoSplash && screenId === 'splash') {
      splashTimer = setTimeout(() => {
        if (currentScreen === 'splash' && viewMode === 'interactive') {
          navigateTo('login');
        }
      }, 2200);
    }

    if (viewMode !== 'interactive') {
      setViewMode('interactive', false);
    }
    renderActiveScreen();
  }

  function setViewMode(mode, reRender = true) {
    viewMode = mode;
    const isInteractive = mode === 'interactive';
    btnModeInteractive.classList.toggle('active', isInteractive);
    btnModeInteractive.setAttribute('aria-selected', String(isInteractive));
    btnModeBlueprint.classList.toggle('active', !isInteractive);
    btnModeBlueprint.setAttribute('aria-selected', String(!isInteractive));
    viewInteractive.classList.toggle('hidden', !isInteractive);
    viewBlueprint.classList.toggle('hidden', isInteractive);

    if (!isInteractive) {
      clearSplashTimer();
      renderBlueprintGrid();
    } else if (reRender) {
      renderActiveScreen();
    }
  }

  function renderBlueprintGrid() {
    blueprintGrid.innerHTML = SCREENS.map((s) => {
      const innerHtml = buildScreenHtml(s.id, true);
      return `
        <article class="bp-card" data-open-screen="${s.id}" tabindex="0" role="button" aria-label="Buka ${s.num}. ${s.label}">
          <div class="bp-label-bar">
            <span class="bp-label-num">
              <span class="bp-num-badge">${s.num}</span>
              <span>${s.label}</span>
            </span>
            <span class="bp-open-tag">Buka &rarr;</span>
          </div>
          <div class="bp-phone-shell">
            <div class="bp-scale-inner">
              <div class="bp-mini-status ${s.statusLight ? 'light' : ''}">
                <span>09:41</span>
                <span>4G 100%</span>
              </div>
              ${innerHtml}
            </div>
          </div>
        </article>
      `;
    }).join('');

    blueprintGrid.querySelectorAll('[data-open-screen]').forEach((card) => {
      card.addEventListener('click', () => navigateTo(card.dataset.openScreen));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          navigateTo(card.dataset.openScreen);
        }
      });
    });
  }

  function renderActiveScreen() {
    const meta = SCREENS.find((s) => s.id === currentScreen) || SCREENS[0];
    phoneFrame.classList.toggle('status-light', Boolean(meta.statusLight));
    phoneFrame.classList.toggle('home-blue', Boolean(meta.homeBlue));
    activeScreenLabel.textContent = `${meta.num}. ${meta.label}`;

    screenRoot.innerHTML = buildScreenHtml(currentScreen, false);
    bindScreenEvents();
  }

  function bindScreenEvents() {
    // Generic navigation
    screenRoot.querySelectorAll('[data-nav]').forEach((el) => {
      el.addEventListener('click', () => navigateTo(el.dataset.nav));
    });

    // Login
    const loginForm = screenRoot.querySelector('[data-form="login"]');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(loginForm);
        const uname = String(fd.get('username') || 'admin').trim();
        state.auth.username = uname;
        state.auth.remember = Boolean(fd.get('remember'));
        state.auth.loggedIn = true;
        const matched = state.users.find((u) => u.username.toLowerCase() === uname.toLowerCase());
        state.auth.currentUser = matched ? matched.name : uname;
        saveState();
        navigateTo('beranda');
        showToast(`Selamat datang, ${state.auth.currentUser}!`);
      });
      screenRoot.querySelector('[data-action="toggle-pass"]')?.addEventListener('click', () => {
        ui.loginShowPass = !ui.loginShowPass;
        renderActiveScreen();
      });
      screenRoot.querySelector('[data-action="fill-demo"]')?.addEventListener('click', () => {
        loginForm.username.value = 'admin';
        loginForm.password.value = '123456';
        showToast('Akun demo terisi otomatis', 'info');
      });
    }

    // Product Search (partial update preserves focus)
    const prodSearch = screenRoot.querySelector('[data-search="product"]');
    if (prodSearch) {
      prodSearch.addEventListener('input', (e) => {
        ui.productSearch = e.target.value;
        const listEl = screenRoot.querySelector('[data-role="product-list"]');
        if (listEl) {
          listEl.innerHTML = buildProductRowsHtml();
          bindProductRowActions();
        }
      });
      bindProductRowActions();
    }

    screenRoot.querySelector('[data-action="new-product"]')?.addEventListener('click', () => {
      ui.editingProductId = null;
      navigateTo('produk-form');
    });

    // Product Form
    const prodForm = screenRoot.querySelector('[data-form="product"]');
    if (prodForm) {
      prodForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(prodForm);
        const payload = {
          name: String(fd.get('name')).trim(),
          price: Math.max(0, Number(fd.get('price')) || 0),
          unit: String(fd.get('unit') || 'pcs'),
          stock: Math.max(0, parseInt(fd.get('stock'), 10) || 0),
          minStock: Math.max(0, parseInt(fd.get('minStock'), 10) || 10)
        };
        if (ui.editingProductId) {
          const target = state.products.find((p) => p.id === ui.editingProductId);
          if (target) Object.assign(target, payload);
          showToast(`Produk "${payload.name}" diperbarui`);
        } else {
          state.products.unshift({ id: uid('p'), ...payload });
          showToast(`Produk "${payload.name}" ditambahkan`);
        }
        ui.editingProductId = null;
        saveState();
        navigateTo('produk');
      });
    }

    // Kasir actions
    screenRoot.querySelectorAll('[data-add-cart]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.addCart;
        const existing = state.cart.find((c) => c.productId === pid);
        if (existing) existing.qty += 1;
        else state.cart.push({ productId: pid, qty: 1 });
        ui.kasirPaidInput = '';
        saveState();
        renderActiveScreen();
      });
    });

    screenRoot.querySelectorAll('[data-cart-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ci = state.cart.find((c) => c.productId === btn.dataset.cartInc);
        if (ci) ci.qty += 1;
        ui.kasirPaidInput = '';
        saveState();
        renderActiveScreen();
      });
    });

    screenRoot.querySelectorAll('[data-cart-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.cartDec;
        const ci = state.cart.find((c) => c.productId === pid);
        if (!ci) return;
        ci.qty -= 1;
        if (ci.qty <= 0) {
          state.cart = state.cart.filter((c) => c.productId !== pid);
        }
        ui.kasirPaidInput = '';
        saveState();
        renderActiveScreen();
      });
    });

    screenRoot.querySelector('[data-action="clear-cart"]')?.addEventListener('click', () => {
      if (state.cart.length === 0) return;
      state.cart = [];
      ui.kasirPaidInput = '';
      saveState();
      renderActiveScreen();
      showToast('Keranjang dikosongkan', 'info');
    });

    screenRoot.querySelectorAll('[data-pay-method]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.kasirMethod = btn.dataset.payMethod;
        if (ui.kasirMethod === 'Kasbon' && !ui.kasirCustomerId && state.kasbon[0]) {
          ui.kasirCustomerId = state.kasbon[0].id;
        }
        renderActiveScreen();
      });
    });

    screenRoot.querySelector('[data-input="kasir-paid"]')?.addEventListener('input', (e) => {
      ui.kasirPaidInput = e.target.value;
      const total = getCartTotal();
      const change = Math.max(0, Number(e.target.value || 0) - total);
      const changeEl = screenRoot.querySelector('[data-role="kasir-change"]');
      if (changeEl) changeEl.textContent = formatRupiah(change);
    });

    screenRoot.querySelector('[data-input="kasir-customer"]')?.addEventListener('change', (e) => {
      ui.kasirCustomerId = e.target.value;
      renderActiveScreen();
    });

    screenRoot.querySelector('[data-input="kasir-new-customer"]')?.addEventListener('input', (e) => {
      ui.kasirNewCustomer = e.target.value;
    });

    screenRoot.querySelector('[data-action="save-transaction"]')?.addEventListener('click', () => {
      const items = getCartItemsDetailed();
      if (items.length === 0) {
        showToast('Tambahkan produk ke keranjang dulu!', 'error');
        return;
      }
      const total = getCartTotal();
      let customerName = '';

      if (ui.kasirMethod === 'Kasbon') {
        if (ui.kasirCustomerId === '__new__') {
          customerName = ui.kasirNewCustomer.trim();
          if (!customerName) {
            showToast('Masukkan nama pelanggan kasbon baru!', 'error');
            return;
          }
          const newCust = {
            id: uid('k'),
            name: customerName,
            amount: total,
            paidTotal: 0,
            note: items.map((i) => `${i.name} (${i.qty})`).join(', '),
            date: getTodayISO(),
            history: [{ date: getTodayISO(), type: 'tambah', amount: total, note: 'Transaksi Kasir' }]
          };
          state.kasbon.unshift(newCust);
          ui.kasirCustomerId = newCust.id;
          ui.kasirNewCustomer = '';
        } else {
          const cust = state.kasbon.find((k) => k.id === ui.kasirCustomerId);
          if (!cust) {
            showToast('Pilih pelanggan kasbon!', 'error');
            return;
          }
          customerName = cust.name;
          cust.amount += total;
          cust.note = items.map((i) => `${i.name} (${i.qty})`).join(', ');
          cust.history = cust.history || [];
          cust.history.push({ date: getTodayISO(), type: 'tambah', amount: total, note: 'Transaksi Kasir' });
        }
      }

      // Reduce stock
      items.forEach((it) => {
        const prod = state.products.find((p) => p.id === it.productId);
        if (prod) prod.stock = Math.max(0, prod.stock - it.qty);
      });

      const paidAmount = ui.kasirMethod === 'Tunai'
        ? Math.max(total, Number(ui.kasirPaidInput === '' ? total : ui.kasirPaidInput))
        : ui.kasirMethod === 'QRIS'
          ? total
          : 0;

      const summaryDetail = items.length === 1
        ? `${items[0].name} (${items[0].qty}${items[0].unit === 'kg' ? ' kg' : ''})`
        : items.map((i) => `${i.name} (${i.qty})`).slice(0, 3).join(', ');

      const newTrx = {
        id: `KS-${getTodayISO().replace(/-/g, '').slice(2)}-${String(state.transactions.length + 1).padStart(3, '0')}`,
        date: getTodayISO(),
        time: getNowTime(),
        detail: summaryDetail,
        items: items.map((i) => ({ name: i.name, price: i.price, unit: i.unit, qty: i.qty })),
        total,
        method: ui.kasirMethod,
        paidAmount,
        changeAmount: ui.kasirMethod === 'Tunai' ? Math.max(0, paidAmount - total) : 0,
        customer: customerName
      };

      state.transactions.unshift(newTrx);
      lastTransaction = newTrx;
      state.cart = [];
      ui.kasirPaidInput = '';
      if (ui.filterEnd < getTodayISO()) ui.filterEnd = getTodayISO();
      saveState();
      navigateTo('sukses');
    });

    // Transaksi Berhasil receipt modal
    screenRoot.querySelector('[data-action="open-receipt-modal"]')?.addEventListener('click', () => {
      openReceiptModal(lastTransaction || state.transactions[0]);
    });

    // Stock search & modal
    const stockSearch = screenRoot.querySelector('[data-search="stock"]');
    if (stockSearch) {
      stockSearch.addEventListener('input', (e) => {
        ui.stockSearch = e.target.value;
        const tbody = screenRoot.querySelector('[data-role="stock-tbody"]');
        if (tbody) {
          tbody.innerHTML = buildStockRowsHtml();
          bindStockRowActions();
        }
      });
      bindStockRowActions();
    }
    screenRoot.querySelector('[data-action="open-stock-modal"]')?.addEventListener('click', () => {
      openStockUpdateModal();
    });

    // Kasbon search & detail modal
    const kasbonSearch = screenRoot.querySelector('[data-search="kasbon"]');
    if (kasbonSearch) {
      kasbonSearch.addEventListener('input', (e) => {
        ui.kasbonSearch = e.target.value;
        const listEl = screenRoot.querySelector('[data-role="kasbon-list"]');
        if (listEl) {
          listEl.innerHTML = buildKasbonRowsHtml();
          bindKasbonRowActions();
        }
      });
      bindKasbonRowActions();
    }

    // Kasbon Form
    const kasbonForm = screenRoot.querySelector('[data-form="kasbon"]');
    if (kasbonForm) {
      kasbonForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(kasbonForm);
        const name = String(fd.get('name')).trim();
        const amount = Math.max(0, Number(fd.get('amount')) || 0);
        const date = String(fd.get('date') || getTodayISO());
        const note = String(fd.get('note') || '').trim();
        if (!name || amount <= 0) return;

        const existing = state.kasbon.find((k) => k.name.toLowerCase() === name.toLowerCase());
        if (existing) {
          existing.amount += amount;
          existing.note = note || existing.note;
          existing.history = existing.history || [];
          existing.history.push({ date, type: 'tambah', amount, note: note || 'Tambahan kasbon' });
        } else {
          state.kasbon.unshift({
            id: uid('k'),
            name,
            amount,
            paidTotal: 0,
            note: note || 'Catatan kasbon',
            date,
            history: [{ date, type: 'tambah', amount, note: note || 'Kasbon awal' }]
          });
        }
        saveState();
        showToast(`Kasbon ${name} sebesar ${formatRupiah(amount)} disimpan`);
        navigateTo('kasbon');
      });
    }

    // Date filter inputs & presets (Riwayat & Laporan)
    screenRoot.querySelector('[data-filter="start"]')?.addEventListener('change', (e) => {
      ui.filterStart = e.target.value;
      ui.datePreset = 'custom';
      renderActiveScreen();
    });
    screenRoot.querySelector('[data-filter="end"]')?.addEventListener('change', (e) => {
      ui.filterEnd = e.target.value;
      ui.datePreset = 'custom';
      renderActiveScreen();
    });
    screenRoot.querySelectorAll('[data-date-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = btn.dataset.datePreset;
        ui.datePreset = preset;
        if (preset === 'jan2026') {
          ui.filterStart = '2026-01-01';
          ui.filterEnd = '2026-01-31';
        } else if (preset === 'today') {
          const t = getTodayISO();
          ui.filterStart = t;
          ui.filterEnd = t;
        } else {
          ui.filterStart = '2026-01-01';
          ui.filterEnd = getMaxDefaultEndDate();
        }
        renderActiveScreen();
      });
    });

    // Riwayat row detail & export
    screenRoot.querySelectorAll('[data-view-trx]').forEach((row) => {
      row.addEventListener('click', () => {
        const trx = state.transactions.find((t) => t.id === row.dataset.viewTrx);
        if (trx) openReceiptModal(trx);
      });
    });
    screenRoot.querySelector('[data-action="export-riwayat"]')?.addEventListener('click', () => {
      exportTransactionsCsv('riwayat-transaksi-kedai-santai');
    });

    // Laporan tabs & export
    screenRoot.querySelectorAll('[data-lap-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.laporanTab = btn.dataset.lapTab;
        renderActiveScreen();
      });
    });
    screenRoot.querySelector('[data-action="export-laporan"]')?.addEventListener('click', () => {
      if (ui.laporanTab === 'penjualan') exportTransactionsCsv('laporan-penjualan-kedai-santai');
      else if (ui.laporanTab === 'kasbon') exportKasbonCsv();
      else exportStokCsv();
    });

    // Pengaturan actions
    screenRoot.querySelector('[data-action="modal-profile"]')?.addEventListener('click', openProfileModal);
    screenRoot.querySelector('[data-action="modal-users"]')?.addEventListener('click', openUsersModal);
    screenRoot.querySelector('[data-action="backup-json"]')?.addEventListener('click', backupJson);
    screenRoot.querySelector('[data-action="reset-demo"]')?.addEventListener('click', performResetDemo);
    screenRoot.querySelector('[data-action="modal-about"]')?.addEventListener('click', openAboutModal);
    screenRoot.querySelector('[data-action="logout"]')?.addEventListener('click', () => {
      openConfirmModal(
        'Keluar dari Akun',
        'Apakah Anda yakin ingin keluar dari sesi kasir saat ini?',
        'Keluar',
        () => {
          state.auth.loggedIn = false;
          saveState();
          navigateTo('login');
          showToast('Anda telah keluar', 'info');
        },
        true
      );
    });
  }

  function bindProductRowActions() {
    screenRoot.querySelectorAll('[data-edit-product]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.editingProductId = btn.dataset.editProduct;
        navigateTo('produk-form');
      });
    });
    screenRoot.querySelectorAll('[data-delete-product]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.deleteProduct;
        const prod = state.products.find((p) => p.id === pid);
        if (!prod) return;
        openConfirmModal(
          'Hapus Produk',
          `Yakin ingin menghapus "${prod.name}" dari daftar produk?`,
          'Hapus',
          () => {
            state.products = state.products.filter((p) => p.id !== pid);
            state.cart = state.cart.filter((c) => c.productId !== pid);
            saveState();
            renderActiveScreen();
            showToast(`Produk "${prod.name}" dihapus`, 'info');
          },
          true
        );
      });
    });
  }

  function bindStockRowActions() {
    screenRoot.querySelectorAll('[data-quick-stock]').forEach((row) => {
      row.addEventListener('click', () => openStockUpdateModal(row.dataset.quickStock));
    });
  }

  function bindKasbonRowActions() {
    screenRoot.querySelectorAll('[data-detail-kasbon]').forEach((btn) => {
      btn.addEventListener('click', () => openKasbonDetailModal(btn.dataset.detailKasbon));
    });
  }

  // ---------------- GLOBAL TOOLBAR EVENTS ----------------
  btnModeInteractive.addEventListener('click', () => setViewMode('interactive'));
  btnModeBlueprint.addEventListener('click', () => setViewMode('blueprint'));
  btnResetDemo.addEventListener('click', performResetDemo);
  btnJumpBlueprint.addEventListener('click', () => setViewMode('blueprint'));

  // Update phone clock
  function updateClock() {
    if (statusClock) statusClock.textContent = getNowTime();
  }
  updateClock();
  setInterval(updateClock, 30000);

  // ---------------- INITIAL BOOT ----------------
  navigateTo('splash', { autoSplash: true });
})();
