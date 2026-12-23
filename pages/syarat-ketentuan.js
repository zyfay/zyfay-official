// pages/syarat-ketentuan.js
import LegalLayout, { P, UL, B } from '../components/LegalLayout';
import { LEGAL as L } from '../lib/legal';

const sections = [
  {
    id: 'tentang', title: 'Tentang layanan kami',
    body: (<>
      <P>{L.brand} (&ldquo;{L.brand}&rdquo;, &ldquo;kami&rdquo;) adalah toko online yang menjual top up game dan voucher digital, produk PPOB (pulsa, paket data, token listrik, saldo e-wallet, dan tagihan), serta ZyArena (akun game dan layanan lainnya). Layanan ini dapat diakses di {L.siteUrl}.</P>
      <P>Dengan memakai situs ini atau melakukan pemesanan, kamu menyatakan sudah membaca dan menyetujui Syarat &amp; Ketentuan ini, <a className="text-primary-glow underline" href="/kebijakan-privasi">Kebijakan Privasi</a>, dan <a className="text-primary-glow underline" href="/kebijakan-refund">Kebijakan Refund &amp; Komplain</a>.</P>
      <P>{L.brand} adalah toko independen. Kami tidak berafiliasi dengan penerbit game atau penyedia layanan mana pun, kecuali dinyatakan jelas. Nama, logo, dan merek game adalah milik pemiliknya masing-masing dan hanya dipakai untuk menunjukkan produk yang dijual.</P>
    </>),
  },
  {
    id: 'akun', title: 'Akun dan keamanan',
    body: (<>
      <UL items={[
        'Kamu bisa membeli tanpa akun (cukup mengisi email) atau mendaftar akun dengan nama, email, nomor WhatsApp, kata sandi, dan kode OTP.',
        'Data yang kamu isi harus benar dan milik kamu sendiri.',
        `Layanan ini untuk pengguna berusia ${L.minAge} tahun ke atas, atau yang dalam pengawasan orang tua atau wali.`,
        'Kamu bertanggung jawab menjaga kerahasiaan kata sandi, PIN, dan kode OTP. Jangan bagikan ke siapa pun. Admin kami tidak pernah meminta kode OTP atau PIN kamu.',
        'Kami dapat menangguhkan akun yang diduga melanggar ketentuan ini atau dipakai untuk penipuan.',
      ]} />
    </>),
  },
  {
    id: 'memesan', title: 'Memesan produk',
    body: (<>
      <UL items={[
        'Isi ID akun game (dan Zone ID atau Server bila diminta), nomor HP, nomor meter, atau nomor pelanggan dengan teliti sebelum membayar.',
        'Pesanan yang sudah berhasil dikirim ke ID atau nomor yang kamu isi tidak dapat dibatalkan, termasuk bila ID atau server salah. Lihat Kebijakan Refund & Komplain.',
        'Beberapa game punya batasan pembelian, misalnya wilayah akun atau batas pembelian per periode. Aturan penerbit game di luar kendali kami.',
        'Untuk tagihan pascabayar, nominal ditentukan dari hasil cek tagihan saat itu dan hanya berlaku singkat. Kalau sudah kedaluwarsa, cek tagihan ulang.',
      ]} />
    </>),
  },
  {
    id: 'harga', title: 'Harga, promo, dan voucher',
    body: (<>
      <UL items={[
        'Harga yang berlaku adalah harga yang tertera saat pesananmu dibuat. Harga bisa berubah sewaktu-waktu mengikuti harga pemasok.',
        'ZySale: harga promo hanya berlaku selama periode dan stok yang tertera.',
        'Kode voucher diskon punya masa berlaku dan syarat masing-masing, dan tidak dapat diuangkan.',
        'Kalau ada harga yang jelas salah tampil karena kesalahan sistem, kami berhak membatalkan pesanan itu dan mengembalikan dana penuh.',
      ]} />
    </>),
  },
  {
    id: 'pembayaran', title: 'Pembayaran',
    body: (<>
      <P><B>Pembayaran diproses oleh {L.paymentProcessor}</B>, penyedia layanan pembayaran pihak ketiga. Metode yang tersedia dapat berupa QRIS, virtual account, atau saldo {L.brand}, tergantung pilihan di halaman pembayaran.</P>
      <UL items={[
        `${L.brand} tidak menyimpan nomor kartu, PIN, atau kredensial rekening dan e-wallet kamu. Data tersebut hanya diproses oleh ${L.paymentProcessor} dan penyedia metode pembayaran yang kamu pilih.`,
        'Bayar sesuai nominal yang tertera sebelum batas waktu di halaman pembayaran. Pesanan yang melewati batas waktu dibatalkan otomatis.',
        'Pembayaran yang masuk setelah pesanan kedaluwarsa, atau pembayaran ganda, ditangani sesuai Kebijakan Refund & Komplain.',
        'Gunakan hanya sumber dana milik kamu sendiri yang sah.',
      ]} />
    </>),
  },
  {
    id: 'pengiriman', title: 'Pengiriman produk',
    body: (<>
      <UL items={[
        'Produk dikirim otomatis setelah pembayaran terkonfirmasi, biasanya dalam hitungan detik sampai beberapa menit. Gangguan pada game, operator, atau pemasok dapat menunda pengiriman.',
        'Pantau status pesananmu di halaman Cek Pesanan atau Riwayat.',
        `Kalau pesanan sudah dibayar tetapi belum berubah status lebih dari ${L.pendingMinutes} menit, hubungi support kami lewat live chat atau Telegram.`,
        'Produk ZyArena (akun game dan layanan lainnya) diproses manual oleh admin lewat live chat atau Telegram. Lama prosesnya mengikuti keterangan pada produk.',
      ]} />
    </>),
  },
  {
    id: 'saldo', title: `Saldo ${L.brand}`,
    body: (<>
      <UL items={[
        `Saldo dipakai untuk membayar pesanan di ${L.brand}. Saldo bertambah lewat top up saldo, pengembalian dana, atau bonus (misalnya bonus referral).`,
        'Saldo dilindungi PIN. Kamu bertanggung jawab menjaga PIN dan tidak membagikannya.',
        'Saldo tidak dapat ditarik tunai atau dipindahkan ke akun lain, kecuali kami setujui lewat support untuk kasus tertentu.',
        'Saldo dari promo atau bonus dapat memiliki syarat dan masa berlaku sendiri.',
      ]} />
    </>),
  },
  {
    id: 'larangan', title: 'Yang tidak boleh dilakukan',
    body: (<>
      <UL items={[
        'Menipu, atau membayar dengan sumber dana ilegal atau bukan milik sendiri.',
        'Mengajukan sengketa atau chargeback palsu.',
        'Menyalahgunakan promo, voucher, atau program referral (misalnya membuat banyak akun).',
        'Memakai bot atau scraping, atau mengganggu kinerja sistem.',
        `Menjual kembali dengan mengatasnamakan ${L.brand} secara menyesatkan.`,
      ]} />
      <P>Pelanggaran dapat berakibat pembatalan pesanan, penangguhan akun, dan bila perlu pelaporan ke pihak berwenang.</P>
    </>),
  },
  {
    id: 'tanggung-jawab', title: 'Batas tanggung jawab',
    body: (<>
      <P>Kami berusaha menjaga layanan tetap berjalan, tetapi tidak dapat menjamin layanan bebas gangguan. Kami tidak bertanggung jawab atas:</P>
      <UL items={[
        'kesalahan input yang dilakukan pembeli (ID, server, nomor tujuan);',
        'akun game yang dibatasi atau diblokir oleh penerbit;',
        'perubahan aturan atau penutupan layanan oleh penerbit game atau operator;',
        'keterlambatan akibat gangguan pihak ketiga (game, operator, bank, penyedia pembayaran, atau jaringan internet).',
      ]} />
      <P>Tanggung jawab kami terbatas pada nilai pesanan yang bersangkutan.</P>
    </>),
  },
  {
    id: 'perubahan', title: 'Perubahan syarat',
    body: (<P>Kami dapat memperbarui Syarat &amp; Ketentuan ini. Versi terbaru berlaku sejak dipublikasikan di halaman ini, dengan tanggal pembaruan di bagian atas. Dengan terus memakai layanan kami setelah itu, kamu dianggap menyetujui perubahannya.</P>),
  },
  {
    id: 'hukum', title: 'Hukum yang berlaku dan penyelesaian sengketa',
    body: (<P>Syarat &amp; Ketentuan ini tunduk pada hukum Republik Indonesia. Kalau ada perselisihan, kami utamakan penyelesaian secara musyawarah lewat support kami terlebih dahulu. Bila tidak tercapai kesepakatan, penyelesaian ditempuh melalui jalur hukum yang berlaku di Indonesia.</P>),
  },
  {
    id: 'kontak', title: 'Kontak',
    body: (<P>Pertanyaan tentang syarat ini bisa disampaikan lewat live chat di situs, atau Telegram <a className="text-primary-glow underline" href={L.telegramUrl} target="_blank" rel="noopener noreferrer">{L.telegram}</a>.</P>),
  },
];

export default function SyaratKetentuan() {
  return (
    <LegalLayout
      path="/syarat-ketentuan"
      title="Syarat & Ketentuan"
      description={`Syarat dan ketentuan penggunaan layanan top up game, voucher, dan PPOB di ${L.brand}. Pembayaran diproses oleh ${L.paymentProcessor}.`}
      sections={sections}
    />
  );
}
