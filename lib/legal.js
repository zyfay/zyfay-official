// lib/legal.js
// Semua angka dan nama yang dipakai di halaman Syarat & Ketentuan, Kebijakan Privasi, dan Refund.
// Ubah di SINI saja, tiga halaman ikut berubah. Pastikan angkanya benar-benar bisa kalian penuhi.
export const LEGAL = {
  brand: process.env.NEXT_PUBLIC_SITE_NAME || 'Zyfay Official',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://zyfay-official.vercel.app',
  telegram: '@zyfaycare',
  telegramUrl: 'https://t.me/zyfaycare',
  paymentProcessor: 'Fintar',
  updatedAt: '19 Desember 2026',

  complaintDays: 7,        // batas hari mengajukan komplain sejak transaksi
  responseHours: 24,       // respons pertama untuk komplain (jam)
  verifyHours: 24,         // verifikasi komplain sebelum disetujui/ditolak (jam)
  refundDays: 3,           // pengembalian dana ke metode asal, hari kerja setelah disetujui
  pendingMinutes: 30,      // pesanan lunas tapi belum terkirim lebih dari ini -> hubungi support
  minAge: 17,
};
