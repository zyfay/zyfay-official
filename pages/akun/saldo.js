// pages/akun/saldo.js — Beranda lama sudah digabung ke "Akun Saya".
// Route ini dipertahankan supaya link & redirect lama tetap jalan.
export function getServerSideProps() {
  return { redirect: { destination: '/akun/pengaturan', permanent: false } };
}

export default function SaldoPage() {
  return null;
}
