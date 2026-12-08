// pages/index.js
// Beranda Zyfay. Data & fungsi sama seperti sebelumnya (game, banner, ZySale, ZyArena, ulasan, sponsor),
// tampilannya baru: navbar melayang, banner geser, pencarian besar, "Terakhir dilihat", katalog grid.
import Head from 'next/head';
import Link from 'next/link';
import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  Search, Flame, Smartphone, Monitor, ChevronRight, ChevronLeft, Zap, Shield,
  BadgeDollarSign, Star, Ticket, Gamepad2, Clock, PackageSearch, ImageIcon, Award, ExternalLink, Quote, Trash2,
} from 'lucide-react';
import HomeNav from '../components/HomeNav';
import LiveChat from '../components/LiveChat';
import { supabase } from '../lib/supabase';

const PAGE_STEP = 12;
const RECENT_KEY = 'zy_recent_games';

const HERO_GRID = {
  backgroundImage:
    'radial-gradient(60% 55% at 50% 0%, rgba(139,61,255,0.24), transparent 70%), linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
  backgroundSize: 'auto, 44px 44px, 44px 44px',
  WebkitMaskImage: 'linear-gradient(to bottom, #000 55%, transparent)',
  maskImage: 'linear-gradient(to bottom, #000 55%, transparent)',
};

function rememberGame(g) {
  try {
    const cur = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
    const next = [{ id: g.id, name: g.name, publisher: g.publisher, image_url: g.image_url }, ...cur.filter((x) => x.id !== g.id)].slice(0, 6);
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch (e) { /* localStorage bisa tidak tersedia, abaikan */ }
}

export default function Home() {
  const [games, setGames] = useState([]);
  const [banners, setBanners] = useState([]);
  const [bannersLoaded, setBannersLoaded] = useState(false);
  const [sponsors, setSponsors] = useState([]);
  const [flashSales, setFlashSales] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [otherProducts, setOtherProducts] = useState([]);
  const [recent, setRecent] = useState([]);
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState('all');
  const [visible, setVisible] = useState(PAGE_STEP);
  const [loading, setLoading] = useState(true);
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || 'Zyfay';

  useEffect(() => {
    fetchGames();
    fetchBanners();
    fetchSponsors();
    fetchFlashSales();
    fetchReviews();
    fetchOtherProducts();
    try { setRecent(JSON.parse(localStorage.getItem(RECENT_KEY) || '[]')); } catch (e) { /* abaikan */ }
  }, []);

  useEffect(() => { setVisible(PAGE_STEP); }, [search, tab]);

  async function fetchGames() {
    const { data } = await supabase.from('games').select('*').eq('is_active', true).order('sort_order');
    setGames(data || []);
    setLoading(false);
  }
  async function fetchJson(url, pick, set) {
    try { const res = await fetch(url); const data = await res.json(); set(pick(data)); } catch (e) { console.error(e); }
  }
  const fetchBanners = async () => { await fetchJson('/api/banners', (d) => d.banners || [], setBanners); setBannersLoaded(true); };
  const fetchSponsors = () => fetchJson('/api/sponsors', (d) => d.sponsors || [], setSponsors);
  const fetchFlashSales = () => fetchJson('/api/flash-sales', (d) => d.flash_sales || [], setFlashSales);
  const fetchReviews = () => fetchJson('/api/reviews', (d) => d.reviews || [], setReviews);
  const fetchOtherProducts = () => fetchJson('/api/shop-products', (d) => (d.products || []).slice(0, 8), setOtherProducts);

  const filtered = useMemo(() => games.filter((g) => {
    const matchSearch = g.name.toLowerCase().includes(search.toLowerCase());
    if (tab === 'all') return matchSearch;
    if (tab === 'trending') return matchSearch && g.is_trending;
    return matchSearch && g.category === tab;
  }), [games, search, tab]);

  const trending = useMemo(() => games.filter((g) => g.is_trending), [games]);
  const popular = (trending.length ? trending : games).slice(0, 8);

  const tabs = [
    { id: 'all', label: 'Semua', icon: <Star size={14} /> },
    { id: 'trending', label: 'Trending', icon: <Flame size={14} /> },
    { id: 'mobile', label: 'Mobile', icon: <Smartphone size={14} /> },
    { id: 'voucher', label: 'Voucher', icon: <Ticket size={14} /> },
    { id: 'pc', label: 'PC / Console', icon: <Monitor size={14} /> },
    { id: 'steam', label: 'Steam', icon: <Gamepad2 size={14} /> },
  ];

  const jumpToCatalog = () => document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  function clearRecent() {
    try { localStorage.removeItem(RECENT_KEY); } catch (e) { /* abaikan */ }
    setRecent([]);
  }

  return (
    <>
      <Head>
        <title>{siteName} — Top Up Game Tercepat</title>
        <meta name="description" content="Top up game murah, cepat, terpercaya. ML, Free Fire, PUBG, Valorant dan 100+ game." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-[#08060f] text-white relative overflow-x-clip">
        <div aria-hidden className="absolute inset-x-0 top-0 h-[720px] pointer-events-none" style={HERO_GRID} />

        <div className="relative">
          <HomeNav />

          {/* ───────── Hero ───────── */}
          <section className="pt-5 sm:pt-12">
            {!bannersLoaded || loading ? (
              <div className="max-w-[880px] mx-auto px-4"><div className="skeleton aspect-[16/9] sm:aspect-[2/1] lg:aspect-[2.6/1] rounded-3xl" /></div>
            ) : (
              <HeroCarousel banners={banners} fallbackGames={trending.slice(0, 5)} />
            )}

            <div className="max-w-3xl mx-auto px-4 text-center mt-7 sm:mt-14">
              <h1 className="font-display font-bold sm:font-extrabold tracking-tight leading-[1.15] sm:leading-[1.08] text-[1.5rem] sm:text-4xl lg:text-[2.6rem]">
                Top up game, masuk dalam hitungan detik.
              </h1>
              <KilatLine />
              <p className="text-white/60 mt-4 sm:mt-5 max-w-xl mx-auto text-[13px] sm:text-[15px] leading-relaxed">
                Diamond, voucher, dan saldo game langsung ke akunmu. Bayar pakai QRIS, transfer bank, atau saldo {siteName}.
              </p>

              <div className="relative mt-5 sm:mt-7 max-w-2xl mx-auto">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
                <input
                  type="search"
                  aria-label="Cari game atau voucher"
                  placeholder="Cari game atau voucher…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') jumpToCatalog(); }}
                  className="w-full h-12 sm:h-14 rounded-2xl bg-white/[0.04] border border-white/10 pl-11 sm:pl-12 pr-4 text-sm sm:text-[15px] text-white placeholder-white/35 outline-none transition focus:border-primary-glow focus:bg-white/[0.06] focus:shadow-[0_0_0_4px_rgba(168,85,247,0.18)]"
                />
              </div>
            </div>
          </section>

          <main className="max-w-6xl mx-auto px-4">
            {/* ───────── Terakhir dilihat ───────── */}
            {recent.length > 0 && (
              <section className="mt-9 sm:mt-14" aria-labelledby="h-recent">
                <div className="flex items-center justify-between mb-3">
                  <h2 id="h-recent" className="font-display font-bold text-lg sm:text-xl">Terakhir dilihat</h2>
                  <button onClick={clearRecent} className="flex items-center gap-1.5 text-xs text-white/50 hover:text-white px-2.5 py-1.5 rounded-lg hover:bg-white/5">
                    <Trash2 size={12} /> Hapus riwayat
                  </button>
                </div>
                <div className="flex gap-2.5 overflow-x-auto zy-noscroll pb-1">
                  {recent.map((g) => (
                    <Link key={g.id} href={`/topup/${g.id}`} className="flex-shrink-0 w-44 sm:w-52 flex items-center gap-2.5 sm:gap-3 p-2 sm:p-2.5 rounded-xl sm:rounded-2xl bg-white/[0.035] border border-white/10 hover:border-primary-glow/50 transition-colors">
                      <GameArt game={g} className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl flex-shrink-0" small />
                      <div className="min-w-0">
                        <div className="text-[13px] sm:text-sm font-medium truncate">{g.name}</div>
                        <div className="text-[11px] sm:text-xs text-white/45 truncate">{g.publisher}</div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* ───────── Lagi ramai ───────── */}
            {popular.length > 0 && (
              <section className="mt-9 sm:mt-14" aria-labelledby="h-popular">
                <h2 id="h-popular" className="font-display font-bold text-lg sm:text-2xl mb-4">{trending.length ? 'Lagi ramai' : 'Game pilihan'}</h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
                  {popular.map((g) => (
                    <Link key={g.id} href={`/topup/${g.id}`} onClick={() => rememberGame(g)} className="group flex items-center gap-2.5 sm:gap-3.5 p-2 sm:p-3 rounded-xl sm:rounded-2xl bg-white/[0.035] border border-white/10 hover:border-primary-glow/60 hover:bg-white/[0.06] transition-colors">
                      <GameArt game={g} className="w-10 h-10 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl flex-shrink-0" small />
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-[13px] sm:text-sm truncate">{g.name}</div>
                        <div className="text-[11px] sm:text-xs text-white/45 truncate mt-0.5">{g.publisher}</div>
                      </div>
                      <ChevronRight size={16} className="hidden sm:block text-white/30 group-hover:text-primary-glow transition-colors flex-shrink-0" />
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* ───────── ZySale ───────── */}
            {flashSales.length > 0 && (
              <section className="mt-9 sm:mt-14" aria-labelledby="h-zysale">
                <div className="flex items-center gap-2.5 mb-4">
                  <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#f5e663] flex items-center justify-center"><Zap size={15} className="text-[#2a2200]" fill="#2a2200" /></span>
                  <h2 id="h-zysale" className="font-display font-extrabold text-lg sm:text-2xl italic">ZySale</h2>
                  <span className="text-xs text-white/50">Harga turun sementara</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {flashSales.slice(0, 4).map((fs) => <FlashSaleCard key={fs.id} sale={fs} />)}
                </div>
              </section>
            )}

            {/* ───────── Katalog ───────── */}
            <section id="katalog" className="mt-10 sm:mt-16 scroll-mt-24" aria-labelledby="h-catalog">
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-4">
                <h2 id="h-catalog" className="font-display font-bold text-lg sm:text-2xl">Katalog game</h2>
                <div className="relative sm:w-72">
                  <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none" />
                  <input
                    type="search"
                    aria-label="Cari di katalog"
                    placeholder="Cari di katalog…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full h-11 rounded-xl bg-white/[0.04] border border-white/10 pl-10 pr-3 text-sm placeholder-white/35 outline-none focus:border-primary-glow"
                  />
                </div>
              </div>

              <div className="flex gap-2 overflow-x-auto zy-noscroll pb-3 mb-2" role="tablist" aria-label="Kategori game">
                {tabs.map((t) => (
                  <button
                    key={t.id}
                    role="tab"
                    aria-selected={tab === t.id}
                    onClick={() => setTab(t.id)}
                    className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                      tab === t.id ? 'bg-primary text-white' : 'bg-white/[0.04] border border-white/10 text-white/60 hover:text-white'
                    }`}
                  >
                    {t.icon} {t.label}
                  </button>
                ))}
              </div>

              {loading ? (
                <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3">
                  {[...Array(12)].map((_, i) => <div key={i} className="skeleton aspect-square rounded-xl sm:rounded-2xl" />)}
                </div>
              ) : filtered.length === 0 ? (
                <div className="text-center py-16">
                  <Search size={36} className="text-white/25 mx-auto mb-3" />
                  <p className="text-white/70 font-medium">Game tidak ditemukan</p>
                  <p className="text-white/40 text-sm mt-1">Coba kata lain, atau pilih kategori Semua.</p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3">
                    {filtered.slice(0, visible).map((g) => (
                      <Link key={g.id} href={`/topup/${g.id}`} onClick={() => rememberGame(g)} className="group block rounded-xl sm:rounded-2xl overflow-hidden bg-white/[0.035] border border-white/10 hover:border-primary-glow/60 transition-colors">
                        <div className="relative aspect-square overflow-hidden">
                          <GameArt game={g} className="w-full h-full transition-transform duration-300 group-hover:scale-[1.04]" />
                          {g.is_trending && (
                            <span className="absolute top-1 right-1 sm:top-2 sm:right-2 flex items-center gap-0.5 sm:gap-1 bg-[#f5e663] text-[#2a2200] text-[8px] sm:text-[10px] font-extrabold px-1.5 sm:px-2 py-0.5 rounded-full">
                              <Flame size={10} fill="currentColor" /> HOT
                            </span>
                          )}
                        </div>
                        <div className="p-2 sm:p-3">
                          <div className="font-semibold text-[12px] sm:text-sm truncate">{g.name}</div>
                          <div className="text-[10px] sm:text-xs text-white/45 truncate mt-0.5">{g.publisher}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                  {visible < filtered.length && (
                    <div className="text-center mt-6">
                      <button onClick={() => setVisible((v) => v + PAGE_STEP)} className="px-6 py-3 rounded-xl bg-white/[0.05] border border-white/10 hover:border-primary-glow/60 text-sm font-medium transition-colors">
                        Tampilkan lebih banyak ({filtered.length - visible})
                      </button>
                    </div>
                  )}
                </>
              )}
            </section>

            {/* ───────── ZyArena ───────── */}
            {otherProducts.length > 0 && (
              <section className="mt-10 sm:mt-16" aria-labelledby="h-zyarena">
                <div className="flex items-end justify-between mb-4">
                  <div>
                    <h2 id="h-zyarena" className="font-display font-extrabold text-lg sm:text-2xl italic">ZyArena</h2>
                    <p className="text-white/45 text-sm mt-0.5">Akun game dan layanan lainnya</p>
                  </div>
                  <Link href="/produk-lainnya" className="flex items-center gap-1 text-sm text-primary-glow hover:text-white">
                    Lihat semua <ChevronRight size={15} />
                  </Link>
                </div>
                <div className="flex gap-3 overflow-x-auto zy-noscroll pb-1">
                  {otherProducts.map((p) => {
                    const cover = p.shop_product_images?.[0]?.image_url;
                    return (
                      <Link key={p.id} href="/produk-lainnya" className="flex-shrink-0 w-32 sm:w-36 rounded-xl sm:rounded-2xl bg-white/[0.035] border border-white/10 hover:border-primary-glow/60 transition-colors p-2 sm:p-2.5">
                        <div className="aspect-square rounded-xl bg-white/[0.04] overflow-hidden flex items-center justify-center mb-2">
                          {cover ? <img src={cover} alt={p.title} loading="lazy" className="w-full h-full object-cover" /> : <ImageIcon size={20} className="text-white/30" />}
                        </div>
                        <div className="text-xs font-medium truncate">{p.title}</div>
                        <div className="text-primary-glow text-xs font-bold mt-0.5">{p.price > 0 ? `Rp ${p.price.toLocaleString('id-ID')}` : 'Hubungi admin'}</div>
                      </Link>
                    );
                  })}
                </div>
              </section>
            )}

            <ReviewsSection reviews={reviews} />
          </main>

          {/* ───────── Angka & keunggulan ───────── */}
          <div className="border-y border-white/10 bg-white/[0.02] mt-10 sm:mt-16">
            <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-2 md:grid-cols-4 gap-5 text-center">
              {[
                { v: '2.5 Juta+', l: 'Transaksi sukses' },
                { v: '100+', l: 'Game tersedia' },
                { v: '500K+', l: 'Member aktif' },
                { v: '4.9 / 5', l: 'Rating pengguna' },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-display text-xl sm:text-2xl font-bold sm:font-extrabold text-primary-glow">{s.v}</div>
                  <div className="text-white/45 text-xs mt-0.5">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <section className="max-w-6xl mx-auto px-4 mt-8 sm:mt-12 grid md:grid-cols-3 gap-3 sm:gap-4" aria-label="Kenapa top up di sini">
            {[
              { icon: <Zap size={20} className="text-[#f5e663]" fill="#f5e663" />, title: 'Proses instan', desc: 'Diamond langsung masuk ke akun dalam hitungan detik setelah pembayaran.' },
              { icon: <Shield size={20} className="text-primary-glow" />, title: 'Aman dan terpercaya', desc: 'Transaksi diamankan dengan enkripsi SSL. Jutaan transaksi sudah berhasil.' },
              { icon: <BadgeDollarSign size={20} className="text-primary-glow" />, title: 'Harga terbaik', desc: 'Harga kompetitif dengan banyak pilihan metode pembayaran.' },
            ].map((f) => (
              <div key={f.title} className="rounded-xl sm:rounded-2xl bg-white/[0.035] border border-white/10 p-4 sm:p-6">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/[0.06] flex items-center justify-center mb-3 sm:mb-4">{f.icon}</div>
                <h3 className="font-display font-bold text-base sm:text-lg mb-1">{f.title}</h3>
                <p className="text-white/55 text-[13px] sm:text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </section>

          <SponsorSection sponsors={sponsors} />

          <footer className="border-t border-white/10 mt-10 sm:mt-16 py-8 sm:py-10">
            <div className="max-w-6xl mx-auto px-4 text-center">
              <div className="flex items-center gap-2.5 justify-center mb-2">
                <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-glow to-primary flex items-center justify-center">
                  <Zap size={16} className="text-white" fill="white" />
                </span>
                <span className="font-display text-xl font-extrabold">{siteName}</span>
              </div>
              <p className="text-white/45 text-sm">Top up game terpercaya, harga terbaik, transaksi aman.</p>
              <div className="flex justify-center gap-5 mt-4 text-white/50 text-sm flex-wrap">
                <a href="#" className="hover:text-white transition-colors">Tentang kami</a>
                <a href="#" className="hover:text-white transition-colors">Kebijakan privasi</a>
                <Link href="/cek-pesanan" className="hover:text-white transition-colors">Cek pesanan</Link>
              </div>
              <p className="text-white/25 text-xs mt-5">© {new Date().getFullYear()} {siteName}. All Rights Reserved.</p>
            </div>
          </footer>
        </div>

        <LiveChat />
      </div>

      <style jsx global>{`
        .zy-noscroll { scrollbar-width: none; -ms-overflow-style: none; }
        .zy-noscroll::-webkit-scrollbar { display: none; }
        @keyframes zyDraw { from { stroke-dashoffset: 520; } to { stroke-dashoffset: 0; } }
        @keyframes zyFlash { 0%, 100% { opacity: .55; } 50% { opacity: 1; } }
        .zy-kilat path { stroke-dasharray: 520; animation: zyDraw 1.1s cubic-bezier(.3,.7,.2,1) .25s both; }
        .zy-kilat .zy-kilat-core { animation: zyDraw 1.1s cubic-bezier(.3,.7,.2,1) .25s both, zyFlash 3.2s ease-in-out 1.4s infinite; }
        @media (prefers-reduced-motion: reduce) {
          .zy-kilat path, .zy-kilat .zy-kilat-core { animation: none; stroke-dashoffset: 0; }
        }
      `}</style>
    </>
  );
}

/* Garis kilat di bawah judul: satu-satunya gerak otomatis di halaman ini selain geser banner */
function KilatLine() {
  return (
    <svg className="zy-kilat mx-auto mt-3 sm:mt-4 w-[190px] sm:w-[300px] h-auto" viewBox="0 0 300 26" fill="none" aria-hidden="true">
      <path d="M2 13 H112 L128 3 L142 23 L156 8 L168 13 H298" stroke="rgba(168,85,247,0.35)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path className="zy-kilat-core" d="M2 13 H112 L128 3 L142 23 L156 8 L168 13 H298" stroke="#f5e663" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 6px rgba(245,230,99,0.6))' }} />
    </svg>
  );
}

/* Gambar game: foto kalau ada, kalau tidak inisial di atas gradasi */
function GameArt({ game, className = '', small = false }) {
  return (
    <div className={`relative overflow-hidden flex items-center justify-center ${className}`} style={{ background: gameGradient(game.id) }}>
      {game.image_url ? (
        <img src={game.image_url} alt={game.name} loading="lazy" draggable={false} className="w-full h-full object-cover" />
      ) : (
        <span className={`font-display font-black text-white/25 ${small ? 'text-lg' : 'text-5xl'}`}>{String(game.name || '?').slice(0, 2).toUpperCase()}</span>
      )}
    </div>
  );
}

/* ───────── Banner geser (bisa disentuh, otomatis maju tiap 5 detik) ───────── */
function HeroCarousel({ banners, fallbackGames }) {
  const slides = useMemo(
    () => (banners.length
      ? banners.map((b, i) => ({ id: b.id ?? `b${i}`, kind: 'banner', b }))
      : fallbackGames.map((g) => ({ id: g.id, kind: 'game', g }))),
    [banners, fallbackGames]
  );
  const trackRef = useRef(null);
  const pausedRef = useRef(false);
  const indexRef = useRef(0);
  const [index, setIndex] = useState(0);
  indexRef.current = index;

  const goTo = useCallback((i) => {
    const track = trackRef.current;
    const el = track && track.children[i];
    if (!el) return;
    track.scrollTo({ left: el.offsetLeft - (track.clientWidth - el.clientWidth) / 2, behavior: 'smooth' });
  }, []);

  // Slide mana yang sedang di tengah
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    let raf;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const center = track.scrollLeft + track.clientWidth / 2;
        let best = 0, bestD = Infinity;
        Array.from(track.children).forEach((el, i) => {
          const d = Math.abs(el.offsetLeft + el.clientWidth / 2 - center);
          if (d < bestD) { bestD = d; best = i; }
        });
        setIndex(best);
      });
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => { track.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, [slides.length]);

  // Maju otomatis (dimatikan kalau pengguna minta gerak dikurangi)
  useEffect(() => {
    if (slides.length < 2) return undefined;
    if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => {
      if (pausedRef.current) return;
      goTo((indexRef.current + 1) % slides.length);
    }, 5000);
    return () => clearInterval(t);
  }, [slides.length, goTo]);

  const count = slides.length || 1;

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Promo dan game pilihan"
      onPointerEnter={() => { pausedRef.current = true; }}
      onPointerLeave={() => { pausedRef.current = false; }}
      onFocus={() => { pausedRef.current = true; }}
      onBlur={() => { pausedRef.current = false; }}
    >
      <div
        ref={trackRef}
        className="relative flex gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory zy-noscroll px-[6%] lg:px-[calc(50%-440px)] py-1"
      >
        {slides.length === 0 ? (
          <div className="snap-center shrink-0 w-[88%] lg:w-[880px] aspect-[16/9] sm:aspect-[2/1] lg:aspect-[2.6/1] rounded-3xl overflow-hidden border border-white/10 relative bg-gradient-to-br from-[#2a1450] via-[#170d2e] to-[#0b0816] flex items-center">
            <Zap aria-hidden size={220} className="absolute -right-6 -bottom-10 text-primary-glow/15" fill="currentColor" />
            <div className="relative px-6 sm:px-10 max-w-md">
              <div className="font-display font-extrabold text-2xl sm:text-4xl leading-tight">Pilih game, bayar, diamond langsung masuk.</div>
            </div>
          </div>
        ) : slides.map((s, i) => (
          <article
            key={s.id}
            aria-roledescription="slide"
            aria-label={`${i + 1} dari ${count}`}
            className={`snap-center shrink-0 w-[88%] lg:w-[880px] aspect-[16/9] sm:aspect-[2/1] lg:aspect-[2.6/1] rounded-3xl overflow-hidden border border-white/10 relative bg-[#120e1f] transition-opacity duration-300 ${i === index ? 'opacity-100' : 'opacity-55'}`}
          >
            {s.kind === 'banner' ? <BannerSlide b={s.b} priority={i === 0} /> : <GameSlide g={s.g} />}
          </article>
        ))}
      </div>

      {slides.length > 1 && (
        <>
          <button onClick={() => goTo((index - 1 + count) % count)} aria-label="Slide sebelumnya" className="hidden lg:flex absolute left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 border border-white/10 items-center justify-center">
            <ChevronLeft size={20} />
          </button>
          <button onClick={() => goTo((index + 1) % count)} aria-label="Slide berikutnya" className="hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 border border-white/10 items-center justify-center">
            <ChevronRight size={20} />
          </button>
          <div className="flex items-center justify-center gap-1.5 mt-4">
            {slides.map((s, i) => (
              <button key={s.id} onClick={() => goTo(i)} aria-label={`Ke slide ${i + 1}`} aria-current={i === index} className={`rounded-full transition-all h-1.5 ${i === index ? 'w-6 bg-primary-glow' : 'w-1.5 bg-white/25 hover:bg-white/40'}`} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function BannerSlide({ b, priority }) {
  const hasText = b.title || b.subtitle || b.link_url;
  return (
    <>
      <img src={b.image_url} alt={b.title || 'Promo'} loading={priority ? 'eager' : 'lazy'} draggable={false} className="absolute inset-0 w-full h-full object-cover" />
      {hasText && <div className="absolute inset-0 bg-gradient-to-t from-[#08060f]/85 via-[#08060f]/10 to-transparent" />}
      {hasText && (
        <div className="absolute left-4 right-4 sm:left-8 sm:right-8 bottom-4 sm:bottom-7 flex items-end justify-between gap-3">
          <div className="min-w-0">
            {b.title && <div className="font-display font-extrabold text-lg sm:text-3xl leading-tight drop-shadow">{b.title}</div>}
            {b.subtitle && <div className="text-white/75 text-xs sm:text-sm mt-1 line-clamp-2">{b.subtitle}</div>}
          </div>
          {b.link_url && (
            <Link href={b.link_url} className="flex-shrink-0 bg-primary hover:bg-primary-light text-white text-xs sm:text-sm font-bold px-4 sm:px-6 py-2.5 rounded-xl shadow-glow transition-colors">
              {b.button_label || 'Top up sekarang'}
            </Link>
          )}
        </div>
      )}
    </>
  );
}

function GameSlide({ g }) {
  return (
    <div className="absolute inset-0" style={{ background: gameGradient(g.id) }}>
      {g.image_url && <img src={g.image_url} alt={g.name} draggable={false} className="absolute inset-0 w-full h-full object-cover" />}
      <div className="absolute inset-0 bg-gradient-to-t from-[#08060f]/85 via-transparent to-transparent" />
      <div className="absolute left-4 right-4 sm:left-8 sm:right-8 bottom-4 sm:bottom-7 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <div className="font-display font-extrabold text-lg sm:text-3xl leading-tight drop-shadow truncate">{g.name}</div>
          <div className="text-white/75 text-xs sm:text-sm mt-1">{g.publisher}</div>
        </div>
        <Link href={`/topup/${g.id}`} className="flex-shrink-0 bg-primary hover:bg-primary-light text-white text-xs sm:text-sm font-bold px-4 sm:px-6 py-2.5 rounded-xl shadow-glow transition-colors">
          Top up sekarang
        </Link>
      </div>
    </div>
  );
}

/* ───────── ZySale ───────── */
function FlashSaleCard({ sale }) {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    function update() {
      const diff = new Date(sale.ends_at).getTime() - Date.now();
      if (diff <= 0) { setTimeLeft('Berakhir'); return; }
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTimeLeft(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`);
    }
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, [sale.ends_at]);

  const p = sale.product;
  const discount = p.original_price > sale.sale_price
    ? Math.round((1 - sale.sale_price / p.original_price) * 100)
    : Math.round((1 - sale.sale_price / p.price) * 100);
  const href = p.game_id ? `/topup/${p.game_id}?product=${p.id}` : '/produk-lainnya';

  return (
    <Link href={href} className="relative flex items-center gap-3 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-white/[0.035] border border-[#f5e663]/25 hover:border-[#f5e663]/60 transition-colors">
      {discount > 0 && (
        <span className="absolute -top-2 left-3 bg-[#f5e663] text-[#2a2200] text-[10px] font-extrabold px-2 py-0.5 rounded-full">-{discount}%</span>
      )}
      <div className="w-11 h-11 sm:w-14 sm:h-14 flex-shrink-0 bg-white/[0.05] rounded-lg sm:rounded-xl flex items-center justify-center overflow-hidden">
        {sale.image_url ? <img src={sale.image_url} alt={p.name} loading="lazy" className="w-full h-full object-cover" /> : <ImageIcon size={18} className="text-white/30" />}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium truncate">{p.name}</div>
        <div className="flex items-baseline gap-1.5">
          <span className="text-[#f5e663] text-sm font-bold">Rp {sale.sale_price.toLocaleString('id-ID')}</span>
          <span className="text-white/35 text-[11px] line-through">Rp {p.price.toLocaleString('id-ID')}</span>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-white/55 font-mono mt-0.5"><Clock size={10} /> {timeLeft}</div>
      </div>
    </Link>
  );
}

/* ───────── Ulasan ───────── */
function ReviewsSection({ reviews }) {
  const scrollRef = useRef(null);
  if (!reviews || reviews.length === 0) return null;
  const scrollByCard = (dir) => scrollRef.current?.scrollBy({ left: dir * 280, behavior: 'smooth' });

  return (
    <section className="mt-10 sm:mt-16" aria-labelledby="h-reviews">
      <div className="flex items-center justify-between mb-4">
        <h2 id="h-reviews" className="font-display font-bold text-lg sm:text-2xl">Kata mereka</h2>
        <div className="hidden sm:flex gap-1.5">
          <button onClick={() => scrollByCard(-1)} aria-label="Ulasan sebelumnya" className="w-9 h-9 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white/60 hover:text-white"><ChevronLeft size={16} /></button>
          <button onClick={() => scrollByCard(1)} aria-label="Ulasan berikutnya" className="w-9 h-9 rounded-full bg-white/[0.05] border border-white/10 flex items-center justify-center text-white/60 hover:text-white"><ChevronRight size={16} /></button>
        </div>
      </div>
      <div ref={scrollRef} className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory zy-noscroll">
        {reviews.map((r) => (
          <div key={r.id} className="snap-start flex-shrink-0 w-64 rounded-2xl p-4 relative overflow-hidden bg-gradient-to-br from-primary/15 to-transparent border border-primary/25">
            <Quote size={40} className="absolute -top-2 -right-2 text-primary/10" fill="currentColor" />
            <div className="flex items-center gap-1 mb-2 relative">
              {[...Array(5)].map((_, i) => <Star key={i} size={12} className={i < r.rating ? 'text-amber-400' : 'text-white/15'} fill="currentColor" />)}
            </div>
            <p className="text-sm text-white/85 leading-relaxed mb-4 relative line-clamp-4">“{r.comment}”</p>
            <div className="flex items-center gap-2 relative">
              <div className="w-8 h-8 rounded-full bg-primary/30 flex items-center justify-center text-primary-glow font-bold text-xs flex-shrink-0">{r.reviewer_name.charAt(0).toUpperCase()}</div>
              <div className="min-w-0">
                <div className="text-xs font-semibold truncate">{r.reviewer_name}</div>
                {r.games?.name && <div className="text-[11px] text-white/40 truncate">{r.games.name}</div>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────── Sponsor ───────── */
function SponsorSection({ sponsors }) {
  if (!sponsors || sponsors.length === 0) return null;
  return (
    <section className="max-w-6xl mx-auto px-4 mt-10 sm:mt-16" aria-labelledby="h-sponsor">
      <h2 id="h-sponsor" className="font-display font-bold text-lg sm:text-2xl mb-4">Didukung oleh</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sponsors.map((s) => {
          const Tag = s.link_url ? 'a' : 'div';
          const props = s.link_url ? { href: s.link_url, target: '_blank', rel: 'noopener noreferrer' } : {};
          return (
            <Tag key={s.id} {...props} className={`rounded-2xl bg-white/[0.035] border border-white/10 p-5 flex items-start gap-4 transition-colors ${s.link_url ? 'hover:border-primary-glow/50' : ''}`}>
              <div className="w-14 h-14 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center flex-shrink-0 overflow-hidden">
                {s.image_url ? <img src={s.image_url} alt={s.title} loading="lazy" className="w-full h-full object-cover" /> : <Award size={24} className="text-primary-glow" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-display font-bold truncate">{s.title}</div>
                {s.description && <p className="text-white/50 text-sm mt-1 line-clamp-2">{s.description}</p>}
                {s.link_url && <div className="flex items-center gap-1 text-primary-glow text-xs font-medium mt-2">Kunjungi <ExternalLink size={11} /></div>}
              </div>
            </Tag>
          );
        })}
      </div>
    </section>
  );
}

function gameGradient(id) {
  const map = {
    mlbb: 'linear-gradient(135deg,#1a6b8a,#0d2040)',
    ff: 'linear-gradient(135deg,#b94a00,#1a0a00)',
    pubg: 'linear-gradient(135deg,#9a7a10,#1a1000)',
    valorant: 'linear-gradient(135deg,#8b1a2a,#1a0510)',
    genshin: 'linear-gradient(135deg,#4a1f8a,#0d0520)',
    honkai: 'linear-gradient(135deg,#1a3a8a,#050d20)',
  };
  return map[id] || 'linear-gradient(135deg,#2D2650,#0A0A12)';
}
