// components/HomeNav.js
// Navbar melayang (bentuk pil) khusus beranda. Navbar lama tetap dipakai di halaman lain.
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Zap, Menu, X, Package, Home, History, LogIn, User, Store } from 'lucide-react';
import NotificationBell from './NotificationBell';
import MaintenanceWatcher from './MaintenanceWatcher';

const LINKS = [
  { href: '/', label: 'Beranda', icon: Home },
  { href: '/cek-pesanan', label: 'Cek Pesanan', icon: Package },
  { href: '/riwayat', label: 'Riwayat', icon: History },
  { href: '/produk-lainnya', label: 'ZyArena', icon: Store },
];

export default function HomeNav() {
  const [open, setOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const name = process.env.NEXT_PUBLIC_SITE_NAME || 'Zyfay';

  useEffect(() => {
    fetch('/api/auth/me', { credentials: 'include' })
      .then((r) => r.json())
      .then((res) => setLoggedIn(!!res.success))
      .catch(() => {});
  }, []);

  const accountHref = loggedIn ? '/akun/pin' : '/akun';

  return (
    <>
      <MaintenanceWatcher />
      <header className="sticky top-2 sm:top-3 z-50 px-3 sm:px-4">
        <nav
          aria-label="Menu utama"
          className="mx-auto max-w-6xl rounded-2xl border border-white/10 bg-[#0d0a18]/75 backdrop-blur-xl shadow-[0_10px_40px_-12px_rgba(139,61,255,0.35)]"
        >
          <div className="h-12 sm:h-14 px-3 sm:px-4 flex items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-2.5 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-glow">
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-br from-primary-glow to-primary flex items-center justify-center shadow-glow-sm flex-shrink-0">
                <Zap size={15} className="text-white" fill="white" />
              </span>
              <span className="font-display text-[15px] sm:text-xl font-bold sm:font-extrabold tracking-tight text-white whitespace-nowrap">
                <span className="sm:hidden">{name.split(' ')[0]}</span>
                <span className="hidden sm:inline">{name}</span>
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {LINKS.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm text-white/65 hover:text-white hover:bg-white/5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-glow"
                >
                  <Icon size={15} /> {label}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <NotificationBell />
              <Link
                href={accountHref}
                className="hidden md:flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-xl bg-primary hover:bg-primary-light text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-glow"
              >
                {loggedIn ? <><User size={15} /> Akun</> : <><LogIn size={15} /> Masuk</>}
              </Link>
              <button
                onClick={() => setOpen(!open)}
                aria-label={open ? 'Tutup menu' : 'Buka menu'}
                aria-expanded={open}
                className="md:hidden p-2 rounded-lg text-white/70 hover:text-white"
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {open && (
            <div className="md:hidden border-t border-white/10 px-3 py-2 space-y-1">
              {LINKS.map(({ href, label, icon: Icon }) => (
                <Link key={href} href={href} onClick={() => setOpen(false)} className="flex items-center gap-3 py-2.5 px-3 rounded-xl text-white/70 hover:text-white hover:bg-white/5">
                  <Icon size={16} /> {label}
                </Link>
              ))}
              <Link href={accountHref} onClick={() => setOpen(false)} className="flex items-center gap-3 py-2.5 px-3 rounded-xl text-primary-glow hover:bg-white/5">
                {loggedIn ? <><User size={16} /> Akun Saya</> : <><LogIn size={16} /> Masuk / Daftar</>}
              </Link>
            </div>
          )}
        </nav>
      </header>
    </>
  );
}
