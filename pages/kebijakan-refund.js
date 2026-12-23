// pages/kebijakan-refund.js
import LegalLayout, { P, UL, B } from '../components/LegalLayout';
import { LEGAL as L } from '../lib/legal';

const ROWS = [
  ['Pembayaran berhasil, tetapi produk gagal dikirim', 'Dikembalikan penuh', true],
  ['Pembayaran ganda untuk pesanan yang sama', 'Kelebihan dikembalikan penuh', true],
  ['Pembayaran masuk setelah pesanan kedaluwarsa dan produk tidak terkirim', 'Dikembalikan penuh, atau pesanan diproses ulang jika kamu setuju', true],
  ['Produk atau nominal yang terkirim salah karena kesalahan kami', 'Dikoreksi, atau selisihnya dikembalikan', true],
  ['Produk ZyArena tidak sesuai deskripsi', 'Diganti atau dikembalikan setelah verifikasi', true],
  ['Produk sudah masuk ke ID atau nomor yang kamu isi (termasuk ID atau server yang salah)', 'Tidak dapat dikembalikan', false],
  ['Berubah pikiran setelah produk terkirim', 'Tidak dapat dikembalikan', false],
  ['Akun dibatasi atau diblokir penerbit game, voucher sudah dipakai, atau tagihan PPOB sudah lunas', 'Tidak dapat dikembalikan', false],
];

const sections = [
  {
    id: 'penanganan', title: 'Siapa yang menangani komplain',
    body: (<>
      <P>Semua komplain pembeli ditangani langsung oleh <B>tim support {L.brand}</B>. Kamu tidak perlu menghubungi pihak lain terlebih dahulu.</P>
      <P>Kalau masalahnya ada di sisi pembayaran (misalnya dana sudah terpotong tetapi pesanan masih menunggu pembayaran), kami yang menghubungi {L.paymentProcessor}, penyedia pembayaran kami, dan mengabarimu hasilnya.</P>
    </>),
  },
  {
    id: 'cara', title: 'Cara mengajukan komplain',
    body: (<>
      <UL items={[
        <>Hubungi kami lewat <B>live chat</B> di situs (pojok kanan bawah) atau Telegram <a className="text-primary-glow underline" href={L.telegramUrl} target="_blank" rel="noopener noreferrer">{L.telegram}</a>.</>,
        'Sertakan nomor pesanan (diawali ZY-), email atau nomor yang dipakai saat memesan, dan bukti pembayaran atau tangkapan layar masalahnya.',
        `Ajukan paling lambat ${L.complaintDays} hari setelah transaksi.`,
        `Kami merespons dalam ${L.responseHours} jam dan menyelesaikan verifikasi dalam ${L.verifyHours} jam setelah datamu lengkap.`,
      ]} />
    </>),
  },
  {
    id: 'kapan', title: 'Kapan uang bisa dikembalikan',
    body: (<>
      <div className="rounded-2xl border border-white/10 overflow-hidden mb-3">
        {ROWS.map(([kondisi, hasil, ok], i) => (
          <div key={kondisi} className={`grid sm:grid-cols-[1.4fr_1fr] gap-1 sm:gap-4 px-4 py-3 text-[14px] leading-6 ${i % 2 ? 'bg-white/[0.02]' : 'bg-white/[0.045]'}`}>
            <div className="text-white/80">{kondisi}</div>
            <div className={ok ? 'text-emerald-300 font-medium' : 'text-rose-300 font-medium'}>{hasil}</div>
          </div>
        ))}
      </div>
      <P>Setiap kasus kami periksa dulu. Keputusan akhir mengacu pada riwayat transaksi dan bukti dari pemasok.</P>
    </>),
  },
  {
    id: 'cara-refund', title: 'Cara dan lama pengembalian dana',
    body: (<>
      <UL items={[
        <><B>Dibayar dengan saldo {L.brand}:</B> pesanan yang gagal dikembalikan otomatis ke saldo. Kalau perlu dicek manual, saldo masuk segera setelah disetujui.</>,
        <><B>Dibayar dengan QRIS atau virtual account:</B> dana dikembalikan ke saldo {L.brand}, atau ke rekening atau e-wallet asal lewat {L.paymentProcessor}, sesuai pilihanmu. Setelah disetujui, dana masuk paling lambat {L.refundDays} hari kerja. Lama pastinya bergantung pada bank atau e-wallet yang kamu pakai.</>,
      ]} />
      <P>Kami akan mengabarimu lewat chat atau Telegram begitu pengembalian diproses.</P>
    </>),
  },
  {
    id: 'batal', title: 'Pembatalan sebelum membayar',
    body: (<P>Pesanan yang belum dibayar bisa dibatalkan kapan saja tanpa biaya, atau dibiarkan kedaluwarsa sehingga dibatalkan otomatis. Tidak ada dana yang terpotong untuk pesanan yang belum dibayar.</P>),
  },
  {
    id: 'penyalahgunaan', title: 'Komplain palsu dan penyalahgunaan',
    body: (<P>Komplain atau pengajuan sengketa yang terbukti palsu, termasuk chargeback curang, dapat berakibat penangguhan akun dan penolakan transaksi berikutnya. Lihat juga <a className="text-primary-glow underline" href="/syarat-ketentuan">Syarat &amp; Ketentuan</a>.</P>),
  },
  {
    id: 'kontak', title: 'Kontak',
    body: (<P>Live chat di situs, atau Telegram <a className="text-primary-glow underline" href={L.telegramUrl} target="_blank" rel="noopener noreferrer">{L.telegram}</a>. Pembayaran di {L.brand} diproses oleh {L.paymentProcessor}.</P>),
  },
];

export default function KebijakanRefund() {
  return (
    <LegalLayout
      path="/kebijakan-refund"
      title="Kebijakan Refund & Komplain"
      description={`Siapa yang menangani komplain pembeli di ${L.brand} dan kapan uang bisa dikembalikan. Pembayaran diproses oleh ${L.paymentProcessor}.`}
      sections={sections}
    />
  );
}
