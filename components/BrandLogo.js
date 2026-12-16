// components/BrandLogo.js
// Logo Zyfay (file: public/zyfay-logo.png). Kalau file belum ada, tampil ikon kilat sebagai cadangan.
import { useState } from 'react';
import { Zap } from 'lucide-react';

export default function BrandLogo({ className = 'w-8 h-8' }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span className={`${className} rounded-lg bg-gradient-to-br from-primary-glow to-primary flex items-center justify-center flex-shrink-0`}>
        <Zap size={16} className="text-white" fill="white" />
      </span>
    );
  }
  return (
    // alt kosong: nama brand sudah tertulis di sebelahnya
    <img src="/zyfay-logo.png" alt="" onError={() => setFailed(true)} draggable={false} className={`${className} rounded-lg object-cover flex-shrink-0`} />
  );
}
