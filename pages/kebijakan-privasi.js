// pages/kebijakan-privasi.js
import LegalLayout, { P, UL, B } from '../components/LegalLayout';
import { LEGAL as L } from '../lib/legal';

const sections = [
  {
    id: 'data', title: 'Data yang kami kumpulkan',
    body: (<>
      <UL items={[
        <><B>Data akun:</B> nama, email, nomor WhatsApp, dan kata sandi (disimpan dalam bentuk terenkripsi/hash, bukan teks asli). PIN saldo juga disimpan dalam bentuk hash.</>,
        <><B>Data pesanan:</B> produk yang dibeli, nominal, status, serta ID akun game, Zone atau Server, nomor HP, nomor meter, atau nomor pelanggan yang kamu isi.</>,
        <><B>Data pembayaran:</B> metode pembayaran, status, dan nomor referensi transaksi. Kami <B>tidak</B> menyimpan nomor kartu, PIN, atau kredensial rekening dan e-wallet kamu.</>,
        <><B>Komunikasi:</B> pesan yang kamu kirim lewat live chat atau Telegram ke tim support.</>,
        <><B>Data teknis:</B> alamat IP, jenis browser dan perangkat, serta catatan akses di server untuk keamanan dan perbaikan masalah.</>,
        <><B>Penyimpanan di perangkatmu:</B> cookie sesi login, dan daftar &ldquo;Terakhir dilihat&rdquo; yang disimpan di browser kamu.</>,
      ]} />
    </>),
  },
  {
    id: 'tujuan', title: 'Untuk apa data dipakai',
    body: (<UL items={[
      'Memproses pesanan dan mengirim produk ke ID atau nomor yang kamu isi.',
      'Memverifikasi akun (kode OTP WhatsApp) dan menjaga keamanan akun serta saldo.',
      'Memberi dukungan dan menangani komplain atau pengembalian dana.',
      'Mencegah penipuan dan penyalahgunaan layanan.',
      'Memenuhi kewajiban pembukuan dan hukum yang berlaku.',
      'Mengirim notifikasi yang berkaitan dengan pesananmu.',
    ]} />),
  },
  {
    id: 'berbagi', title: 'Dengan siapa data dibagikan',
    body: (<>
      <P>Kami <B>tidak menjual</B> data pribadi kamu. Data hanya dibagikan seperlunya kepada:</P>
      <UL items={[
        <><B>{L.paymentProcessor}</B>, penyedia pembayaran yang memproses pembayaran di {L.brand}. Data yang dibagikan hanya yang diperlukan untuk memproses transaksi.</>,
        'Pemasok produk digital, terbatas pada produk dan ID atau nomor tujuan yang dibutuhkan untuk mengirim pesananmu.',
        'Penyedia pengiriman pesan WhatsApp, terbatas pada nomor HP dan kode OTP.',
        'Penyedia hosting dan basis data yang menyimpan data layanan kami.',
        'Pihak berwenang, bila diwajibkan oleh hukum atau perintah yang sah.',
      ]} />
    </>),
  },
  {
    id: 'cookie', title: 'Cookie dan penyimpanan di browser',
    body: (<P>Kami memakai cookie sesi agar kamu tetap masuk ke akun, dan penyimpanan lokal browser untuk menampilkan daftar game yang terakhir kamu lihat. Kamu bisa menghapus keduanya kapan saja lewat pengaturan browser atau tombol &ldquo;Hapus riwayat&rdquo; di beranda. Kalau cookie sesi dihapus, kamu perlu masuk lagi.</P>),
  },
  {
    id: 'keamanan', title: 'Keamanan data',
    body: (<P>Koneksi ke situs kami memakai HTTPS. Kata sandi dan PIN disimpan dalam bentuk hash, dan akses ke data dibatasi untuk keperluan layanan. Tidak ada sistem yang sepenuhnya aman, jadi bantu kami dengan tidak membagikan kata sandi, PIN, atau kode OTP kepada siapa pun.</P>),
  },
  {
    id: 'penyimpanan', title: 'Berapa lama data disimpan',
    body: (<P>Data akun disimpan selama akunmu aktif. Data transaksi disimpan selama diperlukan untuk pembukuan, penanganan komplain, pencegahan penipuan, dan kewajiban hukum. Setelah tidak diperlukan, data dihapus atau dianonimkan.</P>),
  },
  {
    id: 'hak', title: 'Hak kamu atas data pribadi',
    body: (<>
      <P>Sesuai Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi, kamu berhak untuk:</P>
      <UL items={[
        'meminta informasi dan salinan data pribadi kamu yang kami simpan;',
        'memperbaiki data yang tidak akurat;',
        'meminta penghapusan akun dan data kamu, sepanjang tidak bertentangan dengan kewajiban hukum atau transaksi yang masih berjalan;',
        'menarik persetujuan atas pemrosesan data.',
      ]} />
      <P>Ajukan lewat live chat atau Telegram <a className="text-primary-glow underline" href={L.telegramUrl} target="_blank" rel="noopener noreferrer">{L.telegram}</a>. Kami akan memverifikasi identitasmu lebih dulu dan memprosesnya dalam waktu yang wajar sesuai peraturan.</P>
    </>),
  },
  {
    id: 'anak', title: 'Pengguna di bawah umur',
    body: (<P>Layanan kami ditujukan untuk pengguna berusia {L.minAge} tahun ke atas, atau yang dalam pengawasan orang tua atau wali. Kalau kamu orang tua atau wali dan mengetahui anak memberikan data tanpa persetujuan, hubungi kami agar data tersebut bisa dihapus.</P>),
  },
  {
    id: 'perubahan', title: 'Perubahan kebijakan',
    body: (<P>Kami dapat memperbarui Kebijakan Privasi ini. Versi terbaru berlaku sejak dipublikasikan di halaman ini, dengan tanggal pembaruan di bagian atas.</P>),
  },
  {
    id: 'kontak', title: 'Kontak',
    body: (<P>Pertanyaan tentang privasi dan data pribadi bisa disampaikan lewat live chat di situs, atau Telegram <a className="text-primary-glow underline" href={L.telegramUrl} target="_blank" rel="noopener noreferrer">{L.telegram}</a>.</P>),
  },
];

export default function KebijakanPrivasi() {
  return (
    <LegalLayout
      path="/kebijakan-privasi"
      title="Kebijakan Privasi"
      description={`Bagaimana ${L.brand} mengumpulkan, memakai, dan melindungi data pribadi kamu. Pembayaran diproses oleh ${L.paymentProcessor}.`}
      sections={sections}
    />
  );
}
