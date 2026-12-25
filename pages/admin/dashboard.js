// pages/admin/dashboard.js
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import {
  LayoutDashboard, Package, Gamepad2, MessageSquare, Wallet,
  LogOut, ExternalLink, Plus, Pencil, Trash2, X, Check,
  Loader2, Send, Upload, Image as ImageIcon, ChevronDown,
  TrendingUp, Users, ShoppingCart, DollarSign, Clock, RefreshCw,
  CheckCircle, XCircle, AlertCircle, Search, Eye, EyeOff, Zap, Wrench, Flame, Bell, Megaphone, CalendarClock, Images, ArrowLeft, Key, Code, Award, Link as LinkIcon, ZoomIn, Store, Tags, ChevronLeft, ChevronRight, Ticket, Phone, Wifi, WifiOff, Star, Quote, Copy, Download
} from 'lucide-react';
import toast from 'react-hot-toast';
import { supabase } from '../../lib/supabase';
import { compressImage } from '../../lib/imageCompress';
import VoiceNotePlayer from '../../components/VoiceNotePlayer';

const TABS = [
  { id: 'overview',  label: 'Overview',   icon: LayoutDashboard },
  { id: 'orders',    label: 'Pesanan',     icon: ShoppingCart },
  { id: 'products',  label: 'Produk',      icon: Package },
  { id: 'shop',      label: 'Produk Lainnya', icon: Store },
  { id: 'ppob',      label: 'PPOB',        icon: Zap },
  { id: 'gamesync',  label: 'Sinkron Game', icon: RefreshCw },
  { id: 'games',     label: 'Games',       icon: Gamepad2 },
  { id: 'chat',      label: 'Live Chat',   icon: MessageSquare },
  { id: 'banner',    label: 'Banner',      icon: Images },
  { id: 'sponsor',   label: 'Sponsor',     icon: Award },
  { id: 'reviews',   label: 'Ulasan',      icon: Star },
  { id: 'zysale',    label: 'ZySale',      icon: Flame },
  { id: 'voucher',   label: 'Voucher',     icon: Ticket },
  { id: 'deposits',  label: 'Deposit',     icon: Wallet },
  { id: 'customers', label: 'Pelanggan',   icon: Users },
  { id: 'whatsapp',  label: 'WhatsApp',    icon: Phone },
  { id: 'notif',     label: 'Notifikasi',  icon: Bell },
  { id: 'settings',  label: 'Pengaturan',  icon: Wrench },
  { id: 'api',       label: 'API & App',   icon: Key },
];

const STATUS_BADGE = {
  pending:    'badge-warning',
  processing: 'badge-info',
  success:    'badge-success',
  failed:     'badge-danger',
  paid:       'badge-success',
  expired:    'badge-danger',
  waiting:    'badge-warning',
  active:     'badge-success',
  resolved:   'badge-purple',
};

export default function Dashboard() {
  const router = useRouter();
  const [tab, setTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || 'Zyfay';

  useEffect(() => { fetchStats(); }, []);

  async function fetchStats() {
    try {
      const res = await fetch('/api/admin/stats', { credentials: 'include' });
      if (res.status === 401) { router.push('/admin/login'); return; }
      const data = await res.json();
      setStats(data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }

  function logout() {
    document.cookie = 'admin_token=; path=/; max-age=0';
    router.push('/admin/login');
  }

  if (loading) return (
    <div className="min-h-screen bg-bg flex items-center justify-center">
      <Loader2 size={32} className="text-primary animate-spin" />
    </div>
  );

  return (
    <>
      <Head><title>Admin | {siteName}</title></Head>
      <div className="min-h-screen bg-bg flex">

        {/* Sidebar */}
        <aside className="w-16 md:w-56 bg-surface border-r border-border flex flex-col flex-shrink-0">
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                <Zap size={16} className="text-white" fill="white" />
              </div>
              <span className="font-display font-bold text-white hidden md:block">{siteName}</span>
            </div>
          </div>

          <nav className="flex-1 p-2 space-y-1">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`sidebar-item w-full ${tab === id ? 'active' : ''}`}
              >
                <Icon size={18} className="flex-shrink-0" />
                <span className="hidden md:block">{label}</span>
                {id === 'chat' && stats?.waiting_chats > 0 && (
                  <span className="hidden md:flex ml-auto w-5 h-5 bg-red-500 text-white text-xs rounded-full items-center justify-center font-bold">
                    {stats.waiting_chats}
                  </span>
                )}
              </button>
            ))}
          </nav>

          <div className="p-2 border-t border-border space-y-1">
            <Link href="/" className="sidebar-item w-full">
              <ExternalLink size={18} className="flex-shrink-0" />
              <span className="hidden md:block">Lihat Website</span>
            </Link>
            <button onClick={logout} className="sidebar-item w-full text-red-400 hover:text-red-300 hover:bg-red-500/10">
              <LogOut size={18} className="flex-shrink-0" />
              <span className="hidden md:block">Keluar</span>
            </button>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            {tab === 'overview'  && <OverviewTab stats={stats} onRefresh={fetchStats} />}
            {tab === 'orders'    && <OrdersTab />}
            {tab === 'products'  && <ProductsTab />}
            {tab === 'shop'      && <ShopTab />}
            {tab === 'ppob'      && <PpobTab />}
            {tab === 'gamesync'  && <GameSyncTab />}
            {tab === 'voucher'   && <VoucherTab />}
            {tab === 'games'     && <GamesTab />}
            {tab === 'chat'      && <ChatTab />}
            {tab === 'banner'    && <BannerTab />}
            {tab === 'sponsor'   && <SponsorTab />}
            {tab === 'reviews'   && <ReviewsTab />}
            {tab === 'zysale'    && <ZySaleTab />}
            {tab === 'notif'     && <NotifTab />}
            {tab === 'settings'  && <SettingsTab />}
            {tab === 'api'       && <ApiTab />}
            {tab === 'deposits'  && <DepositsTab />}
            {tab === 'customers' && <CustomersTab />}
            {tab === 'whatsapp'  && <WhatsAppTab />}
          </div>
        </main>
      </div>
    </>
  );
}

// ============================================================
// OVERVIEW TAB
// ============================================================
function OverviewTab({ stats, onRefresh }) {
  const statCards = [
    { label: 'Total Pesanan', value: stats?.total_orders ?? 0, icon: ShoppingCart, color: 'text-blue-400', bg: 'bg-blue-400/10' },
    { label: 'Berhasil', value: stats?.success_orders ?? 0, icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
    { label: 'Pending', value: stats?.pending_orders ?? 0, icon: Clock, color: 'text-amber-400', bg: 'bg-amber-400/10' },
    { label: 'Saldo TV', value: stats?.tv_balance !== null ? `Rp ${parseInt(stats?.tv_balance || 0).toLocaleString('id-ID')}` : '—', icon: Wallet, color: 'text-primary-glow', bg: 'bg-primary/10' },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold">Overview</h1>
        <button onClick={onRefresh} className="btn-ghost text-sm">
          <RefreshCw size={15} /> Refresh
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="card p-5">
            <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
              <Icon size={20} className={color} />
            </div>
            <div className={`font-display text-2xl font-bold ${color}`}>{value}</div>
            <div className="text-muted text-sm mt-1">{label}</div>
          </div>
        ))}
      </div>

      {!stats?.tv_configured && (
        <div className="card p-4 border-amber-500/30 bg-amber-500/5 flex items-start gap-3 mb-6">
          <AlertCircle size={18} className="text-amber-400 flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold text-amber-400">TokoVoucher belum dikonfigurasi</p>
            <p className="text-muted mt-1">Set <code className="text-white">TOKOVOUCHER_MEMBER_CODE</code> dan <code className="text-white">TOKOVOUCHER_SECRET_KEY</code> di Vercel Environment Variables.</p>
          </div>
        </div>
      )}

      <RecentOrders />
    </div>
  );
}

function RecentOrders() {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    fetch('/api/admin/orders?limit=10', { credentials: 'include' })
      .then(r => r.json()).then(d => setOrders(d.orders || []));
  }, []);

  return (
    <div>
      <h2 className="font-display text-lg font-bold mb-3">Pesanan Terbaru</h2>
      <div className="card overflow-hidden">
        {orders.length === 0 ? (
          <div className="p-8 text-center text-muted">Belum ada pesanan</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="border-b border-border">
                {['ID', 'Game', 'Produk', 'Harga', 'Status', 'Tanggal'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-muted text-xs font-medium uppercase">{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o.id} className="table-row">
                    <td className="px-4 py-3 font-mono text-xs text-primary-glow">{o.id}</td>
                    <td className="px-4 py-3 text-sm">{o.game_name}</td>
                    <td className="px-4 py-3 text-sm">{o.product_name}</td>
                    <td className="px-4 py-3 text-sm">Rp {o.product_price?.toLocaleString('id-ID')}</td>
                    <td className="px-4 py-3"><span className={`badge ${STATUS_BADGE[o.order_status] || 'badge-purple'}`}>{o.order_status}</span></td>
                    <td className="px-4 py-3 text-xs text-muted">{new Date(o.created_at).toLocaleString('id-ID')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// ORDERS TAB
// ============================================================
function OrdersTab() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [detailOrder, setDetailOrder] = useState(null);

  useEffect(() => { loadOrders(); }, []);

  async function loadOrders() {
    setLoading(true);
    const res = await fetch('/api/admin/orders?limit=100', { credentials: 'include' });
    const data = await res.json();
    setOrders(data.orders || []);
    setLoading(false);
  }

  async function updateStatus(id, order_status) {
    await fetch('/api/admin/orders', {
      method: 'PATCH', credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, order_status }),
    });
    toast.success('Status diperbarui');
    loadOrders();
  }

  async function deleteOrder(id) {
    if (!confirm(`Hapus pesanan ${id} secara permanen? Tindakan ini tidak bisa dibatalkan.`)) return;
    await fetch(`/api/admin/orders?id=${id}`, { method: 'DELETE', credentials: 'include' });
    toast.success('Pesanan dihapus');
    setDetailOrder(null);
    loadOrders();
  }

  const filtered = orders.filter(o =>
    !filter || o.id.includes(filter) || o.game_name?.toLowerCase().includes(filter.toLowerCase()) || o.user_email?.includes(filter) || o.game_nickname?.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold">Pesanan</h1>
        <button onClick={loadOrders} className="btn-ghost text-sm"><RefreshCw size={15} /> Refresh</button>
      </div>

      <div className="relative mb-4 max-w-sm">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input type="text" placeholder="Cari ID, game, email, nickname..." value={filter} onChange={e => setFilter(e.target.value)} className="input-field pl-9 py-2" />
      </div>

      <div className="card overflow-hidden">
        {loading ? (
          <div className="p-8 text-center"><Loader2 size={24} className="animate-spin text-primary mx-auto" /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="border-b border-border">
                {['ID', 'User', 'Game', 'Produk', 'Harga', 'Bayar', 'Status', 'Aksi', 'Tanggal', ''].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-muted text-xs font-medium uppercase whitespace-nowrap">{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {filtered.map(o => (
                  <tr key={o.id} className="table-row">
                    <td className="px-4 py-3 font-mono text-xs text-primary-glow whitespace-nowrap">{o.id}</td>
                    <td className="px-4 py-3 text-xs text-muted max-w-[120px] truncate">{o.user_email}</td>
                    <td className="px-4 py-3 text-sm whitespace-nowrap">{o.game_name}</td>
                    <td className="px-4 py-3 text-sm whitespace-nowrap">{o.product_name}</td>
                    <td className="px-4 py-3 text-sm whitespace-nowrap">Rp {o.product_price?.toLocaleString('id-ID')}</td>
                    <td className="px-4 py-3"><span className={`badge ${STATUS_BADGE[o.payment_status] || 'badge-purple'}`}>{o.payment_status}</span></td>
                    <td className="px-4 py-3"><span className={`badge ${STATUS_BADGE[o.order_status] || 'badge-purple'}`}>{o.order_status}</span></td>
                    <td className="px-4 py-3">

                    {o.payment_status === 'paid' && o.order_status !== 'success' && (
  <button
    onClick={() => processTV(o.id)}
    className="text-xs bg-primary/20 text-primary-glow hover:bg-primary/30 px-2 py-1 rounded-lg transition-colors mb-1 w-full"
  >
    Proses TV
  </button>
)}
                      <select
                        value={o.order_status}
                        onChange={e => updateStatus(o.id, e.target.value)}
                          
                        className="bg-card-hover border border-border rounded-lg px-2 py-1 text-xs text-white focus:outline-none focus:border-primary"
                      >
                        {['pending','processing','success','failed'].map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                    <td className="px-4 py-3 text-xs text-muted whitespace-nowrap">{new Date(o.created_at).toLocaleString('id-ID')}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1.5">
                        <button onClick={() => setDetailOrder(o)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-primary/20 hover:text-primary-glow transition-colors flex-shrink-0" title="Detail">
                          <Search size={13} />
                        </button>
                        <button onClick={() => deleteOrder(o.id)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-red-500/20 hover:text-red-400 transition-colors flex-shrink-0" title="Hapus">
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr><td colSpan={10} className="px-4 py-8 text-center text-muted">Tidak ada pesanan</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {detailOrder && (
        <OrderDetailModal order={detailOrder} onClose={() => setDetailOrder(null)} onDelete={() => deleteOrder(detailOrder.id)} />
      )}
    </div>
  );
}

function OrderDetailModal({ order: o, onClose, onDelete }) {
  const gameId = o.form_data?.user_id || '-';
  const zoneId = o.form_data?.zone_id || o.form_data?.server_id;

  const rows = [
    { l: 'ID Pesanan', v: o.id, mono: true },
    { l: 'Status Bayar', v: o.payment_status },
    { l: 'Status Pesanan', v: o.order_status },
    { l: 'Game', v: o.game_name },
    { l: 'Produk', v: o.product_name },
    { l: 'ID Game (User ID)', v: gameId, mono: true },
    zoneId && { l: 'Zone / Server ID', v: zoneId, mono: true },
    { l: 'Nickname Game', v: o.game_nickname || '— tidak tercatat —' },
    { l: 'Email', v: o.user_email },
    { l: 'Metode Bayar', v: o.payment_method },
    { l: 'Harga Akhir', v: `Rp ${o.product_price?.toLocaleString('id-ID')}` },
    o.voucher_code && { l: 'Voucher Dipakai', v: o.voucher_code },
    o.discount_amount > 0 && { l: 'Potongan Voucher', v: `Rp ${o.discount_amount.toLocaleString('id-ID')}` },
    o.tv_sn && { l: 'Serial Number', v: o.tv_sn },
    o.cancel_reason && { l: 'Alasan Dibatalkan', v: o.cancel_reason },
    { l: 'Dibuat', v: new Date(o.created_at).toLocaleString('id-ID') },
  ].filter(Boolean);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-surface border border-border rounded-2xl w-full max-w-md overflow-hidden max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h3 className="font-display font-bold text-lg">Detail Pesanan</h3>
          <button onClick={onClose} className="text-muted hover:text-white"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-3">
          {rows.map(row => (
            <div key={row.l} className="flex justify-between gap-4 text-sm">
              <span className="text-muted flex-shrink-0">{row.l}</span>
              <span className={`font-medium text-right ${row.mono ? 'font-mono text-xs' : ''}`}>{row.v}</span>
            </div>
          ))}
        </div>
        <div className="flex gap-3 p-5 border-t border-border">
          <button onClick={onClose} className="btn-secondary flex-1">Tutup</button>
          <button onClick={onDelete} className="flex-1 rounded-xl py-2.5 text-sm font-medium bg-red-500 hover:bg-red-600 text-white transition-colors flex items-center justify-center gap-2">
            <Trash2 size={15} /> Hapus Pesanan
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// PRODUCTS TAB
// ============================================================
function ProductsTab() {
  const [products, setProducts] = useState([]);
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | 'add' | product object
  const [filterGame, setFilterGame] = useState('');

  useEffect(() => { loadData(); }, []);

  async function loadData() {
    setLoading(true);
    const [pRes, gRes] = await Promise.all([
      fetch('/api/admin/products', { credentials: 'include' }).then(r => r.json()),
      fetch('/api/admin/games', { credentials: 'include' }).then(r => r.json()),
    ]);
    setProducts(pRes.products || []);
    setGames(gRes.games || []);
    setLoading(false);
  }

  async function deleteProduct(id) {
    if (!confirm('Hapus produk ini?')) return;
    await fetch(`/api/admin/products?id=${id}`, { method: 'DELETE', credentials: 'include' });
    toast.success('Produk dihapus');
    loadData();
  }

  const filtered = products.filter(p => !filterGame || p.game_id === filterGame);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold">Produk</h1>
        <button onClick={() => setModal('add')} className="btn-primary text-sm">
          <Plus size={16} /> Tambah Produk
        </button>
      </div>

      <div className="flex gap-3 mb-4 flex-wrap">
        <select value={filterGame} onChange={e => setFilterGame(e.target.value)}
          className="bg-card border border-border rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-primary">
          <option value="">Semua Game</option>
          {games.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 size={28} className="animate-spin text-primary" /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(p => (
            <div key={p.id} className="card p-4 flex gap-3">
              <div className="w-16 h-16 bg-card-hover rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center">
                {p.image_url
                  ? <img src={p.image_url} alt={p.name} className="w-full h-full object-cover" />
                  : <ImageIcon size={24} className="text-muted" />
                }
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm truncate">{p.name}</div>
                <div className="text-muted text-xs mt-0.5">{p.game_name || p.category}</div>
                <div className="text-primary-glow font-bold text-sm mt-1">Rp {p.price.toLocaleString('id-ID')}</div>
                <div className="flex items-center gap-2 mt-2">
                  <span className={p.is_active ? 'badge-success badge' : 'badge-danger badge'}>{p.is_active ? 'Aktif' : 'Nonaktif'}</span>
                  {p.tv_code && <span className="badge badge-purple text-xs">{p.tv_code}</span>}
                </div>
              </div>
              <div className="flex flex-col gap-1.5 flex-shrink-0">
                <button onClick={() => setModal(p)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-primary/20 hover:text-primary-glow transition-colors">
                  <Pencil size={14} />
                </button>
                <button onClick={() => deleteProduct(p.id)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-red-500/20 hover:text-red-400 transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full text-center py-12 text-muted">
              <Package size={40} className="mx-auto mb-3 opacity-30" />
              <p>Belum ada produk</p>
            </div>
          )}
        </div>
      )}

      {modal && (
        <ProductModal
          product={modal === 'add' ? null : modal}
          games={games}
          onClose={() => setModal(null)}
          onSaved={() => { setModal(null); loadData(); }}
        />
      )}
    </div>
  );
}

function ProductModal({ product, games, onClose, onSaved }) {
  const isEdit = !!product;
  const [form, setForm] = useState({
    name: product?.name || '',
    description: product?.description || '',
    category: product?.category || 'topup',
    game_id: product?.game_id || '',
    game_name: product?.game_name || '',
    publisher: product?.publisher || '',
    tv_code: product?.tv_code || '',
    price: product?.price || '',
    original_price: product?.original_price || '',
    is_active: product?.is_active !== false,
    sort_order: product?.sort_order || 0,
    metadata: JSON.stringify(product?.metadata || {}),
    image_url: product?.image_url || '',
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(product?.image_url || null);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef();

  function handleGameChange(gameId) {
    const g = games.find(g => g.id === gameId);
    setForm(f => ({ ...f, game_id: gameId, game_name: g?.name || '', publisher: g?.publisher || '' }));
  }

  function handleImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = ev => setImagePreview(ev.target.result);
    reader.readAsDataURL(file);
  }

  async function save() {
    if (!form.name || !form.price) return toast.error('Nama dan harga wajib diisi');
    setSaving(true);
    try {
      const payload = { ...form };
      if (imageFile) {
        payload.image_base64 = imagePreview;
        payload.image_name = imageFile.name;
      }
      if (isEdit) payload.id = product.id;

      const res = await fetch('/api/admin/products', {
        method: isEdit ? 'PUT' : 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) { toast.success(isEdit ? 'Produk diperbarui' : 'Produk ditambahkan'); onSaved(); }
      else toast.error(data.message);
    } catch (e) { toast.error('Gagal menyimpan'); }
    finally { setSaving(false); }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-surface border border-border rounded-2xl w-full max-w-lg max-h-[90vh] overflow-auto">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h2 className="font-display text-lg font-bold">{isEdit ? 'Edit Produk' : 'Tambah Produk'}</h2>
          <button onClick={onClose} className="text-muted hover:text-white"><X size={20} /></button>
        </div>
        <div className="p-5 space-y-4">
          {/* Image upload */}
          <div>
            <label className="block text-sm font-medium mb-2">Foto Produk</label>
            <div
              onClick={() => fileRef.current?.click()}
              className="border-2 border-dashed border-border hover:border-primary/50 rounded-xl p-4 text-center cursor-pointer transition-colors"
            >
              {imagePreview
                ? <img src={imagePreview} alt="Preview" className="h-28 object-contain mx-auto rounded-lg" />
                : <div className="py-4"><Upload size={28} className="text-muted mx-auto mb-2" /><p className="text-muted text-sm">Klik untuk upload foto</p></div>
              }
            </div>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleImage} className="hidden" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">Nama Produk *</label>
              <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="input-field" placeholder="86 Diamonds" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Game</label>
              <select value={form.game_id} onChange={e => handleGameChange(e.target.value)} className="input-field">
                <option value="">— Pilih Game —</option>
                {games.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Kategori</label>
              <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} className="input-field">
                <option value="topup">Top Up</option>
                <option value="voucher">Voucher</option>
                <option value="item">Item</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Harga Jual (Rp) *</label>
              <input type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} className="input-field" placeholder="19000" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Harga Modal (Rp)</label>
              <input type="number" value={form.original_price} onChange={e => setForm(f => ({ ...f, original_price: e.target.value }))} className="input-field" placeholder="16000" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Kode TokoVoucher</label>
              <input value={form.tv_code} onChange={e => setForm(f => ({ ...f, tv_code: e.target.value }))} className="input-field" placeholder="MLBB-86" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Urutan</label>
              <input type="number" value={form.sort_order} onChange={e => setForm(f => ({ ...f, sort_order: e.target.value }))} className="input-field" placeholder="1" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">Deskripsi</label>
              <input value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} className="input-field" placeholder="Deskripsi opsional" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">Metadata (JSON)</label>
              <input value={form.metadata} onChange={e => setForm(f => ({ ...f, metadata: e.target.value }))} className="input-field font-mono text-xs" placeholder='{"diamond":86,"bonus":0}' />
            </div>
            <div className="col-span-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setForm(f => ({ ...f, is_active: !f.is_active }))}
                className={`w-11 h-6 rounded-full transition-colors ${form.is_active ? 'bg-primary' : 'bg-border'}`}
              >
                <div className={`w-5 h-5 bg-white rounded-full mx-0.5 transition-transform ${form.is_active ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
              <span className="text-sm">{form.is_active ? 'Produk Aktif' : 'Produk Nonaktif'}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-3 p-5 border-t border-border">
          <button onClick={onClose} className="btn-secondary flex-1">Batal</button>
          <button onClick={save} disabled={saving} className="btn-primary flex-1">
            {saving ? <><Loader2 size={15} className="animate-spin" /> Menyimpan...</> : <><Check size={15} /> Simpan</>}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// GAMES TAB
// ============================================================
function GamesTab() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);

  useEffect(() => { loadGames(); }, []);

  async function loadGames() {
    setLoading(true);
    const res = await fetch('/api/admin/games', { credentials: 'include' });
    const data = await res.json();
    setGames(data.games || []);
    setLoading(false);
  }

  async function deleteGame(id) {
    if (!confirm('Hapus game ini? Semua produknya akan dinonaktifkan.')) return;
    await fetch(`/api/admin/games?id=${id}`, { method: 'DELETE', credentials: 'include' });
    toast.success('Game dihapus');
    loadGames();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold">Manajemen Game</h1>
        <button onClick={() => setModal('add')} className="btn-primary text-sm"><Plus size={16} /> Tambah Game</button>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 size={28} className="animate-spin text-primary" /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {games.map(g => (
            <div key={g.id} className="card p-4 flex items-center gap-3">
              <div className="w-14 h-14 rounded-xl overflow-hidden bg-card-hover flex items-center justify-center flex-shrink-0">
                {g.image_url
                  ? <img src={g.image_url} alt={g.name} className="w-full h-full object-cover" />
                  : <Gamepad2 size={24} className="text-muted" />
                }
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold truncate">{g.name}</div>
                <div className="text-muted text-xs mt-0.5">{g.publisher} · {g.category}</div>
                <div className="flex gap-1.5 mt-2 flex-wrap">
                  <span className={g.is_active ? 'badge-success badge' : 'badge-danger badge'}>{g.is_active ? 'Aktif' : 'Nonaktif'}</span>
                  {g.is_trending && <span className="badge badge-warning">Trending</span>}
                </div>
              </div>
              <div className="flex flex-col gap-1.5 flex-shrink-0">
                <button onClick={() => setModal(g)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-primary/20 hover:text-primary-glow transition-colors">
                  <Pencil size={14} />
                </button>
                <button onClick={() => deleteGame(g.id)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-red-500/20 hover:text-red-400 transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
          {games.length === 0 && (
            <div className="col-span-full text-center py-12 text-muted">
              <Gamepad2 size={40} className="mx-auto mb-3 opacity-30" />
              <p>Belum ada game</p>
            </div>
          )}
        </div>
      )}

      {modal && (
        <GameModal
          game={modal === 'add' ? null : modal}
          onClose={() => setModal(null)}
          onSaved={() => { setModal(null); loadGames(); }}
        />
      )}
    </div>
  );
}

function GameModal({ game, onClose, onSaved }) {
  const isEdit = !!game;
  const [form, setForm] = useState({
    id: game?.id || '',
    name: game?.name || '',
    publisher: game?.publisher || '',
    category: game?.category || 'mobile',
    is_trending: game?.is_trending || false,
    is_active: game?.is_active !== false,
    sort_order: game?.sort_order || 0,
    fields: JSON.stringify(game?.fields || [{ name: 'user_id', label: 'User ID', placeholder: 'Masukkan User ID' }]),
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(game?.image_url || null);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef();

  function handleImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = ev => setImagePreview(ev.target.result);
    reader.readAsDataURL(file);
  }

  async function save() {
    if (!form.name || (!isEdit && !form.id)) return toast.error('ID dan Nama wajib diisi');
    setSaving(true);
    try {
      let parsedFields;
      try { parsedFields = JSON.parse(form.fields); } catch { return toast.error('Format fields JSON tidak valid'); }
      const payload = { ...form, fields: parsedFields };
      if (imageFile) { payload.image_base64 = imagePreview; payload.image_name = imageFile.name; }

      const res = await fetch('/api/admin/games', {
        method: isEdit ? 'PUT' : 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) { toast.success(isEdit ? 'Game diperbarui' : 'Game ditambahkan'); onSaved(); }
      else toast.error(data.message);
    } catch (e) { toast.error('Gagal menyimpan'); }
    finally { setSaving(false); }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="bg-surface border border-border rounded-2xl w-full max-w-md max-h-[90vh] overflow-auto">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h2 className="font-display text-lg font-bold">{isEdit ? 'Edit Game' : 'Tambah Game'}</h2>
          <button onClick={onClose} className="text-muted hover:text-white"><X size={20} /></button>
        </div>
        <div className="p-5 space-y-4">
          <div onClick={() => fileRef.current?.click()} className="border-2 border-dashed border-border hover:border-primary/50 rounded-xl p-4 text-center cursor-pointer transition-colors">
            {imagePreview
              ? <img src={imagePreview} alt="Preview" className="h-24 object-contain mx-auto rounded-lg" />
              : <div className="py-3"><Upload size={24} className="text-muted mx-auto mb-2" /><p className="text-muted text-sm">Upload cover game</p></div>
            }
          </div>
          <input ref={fileRef} type="file" accept="image/*" onChange={handleImage} className="hidden" />

          <div className="grid grid-cols-2 gap-3">
            {!isEdit && (
              <div className="col-span-2">
                <label className="block text-sm font-medium mb-1">ID Game *</label>
                <input value={form.id} onChange={e => setForm(f => ({ ...f, id: e.target.value.toLowerCase() }))} className="input-field" placeholder="mlbb" />
                <p className="text-muted text-xs mt-1">Huruf kecil, tanpa spasi (contoh: mlbb, ff)</p>
              </div>
            )}
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">Nama Game *</label>
              <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="input-field" placeholder="Mobile Legends" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Publisher</label>
              <input value={form.publisher} onChange={e => setForm(f => ({ ...f, publisher: e.target.value }))} className="input-field" placeholder="Moonton" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Kategori</label>
              <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} className="input-field">
                <option value="mobile">Mobile</option>
                <option value="pc">PC</option>
                <option value="console">Console</option>
                <option value="voucher">Voucher</option>
                <option value="steam">Steam</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Urutan</label>
              <input type="number" value={form.sort_order} onChange={e => setForm(f => ({ ...f, sort_order: e.target.value }))} className="input-field" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium mb-1">Form Fields (JSON)</label>
              <textarea value={form.fields} onChange={e => setForm(f => ({ ...f, fields: e.target.value }))} className="input-field h-20 font-mono text-xs resize-none" />
              <p className="text-muted text-xs mt-1">Format: [{`{"name":"user_id","label":"User ID","placeholder":"..."}`}]</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setForm(f => ({ ...f, is_active: !f.is_active }))} className={`w-10 h-5 rounded-full transition-colors ${form.is_active ? 'bg-primary' : 'bg-border'}`}>
                <div className={`w-4 h-4 bg-white rounded-full mx-0.5 transition-transform ${form.is_active ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
              <span className="text-sm">Aktif</span>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setForm(f => ({ ...f, is_trending: !f.is_trending }))} className={`w-10 h-5 rounded-full transition-colors ${form.is_trending ? 'bg-amber-500' : 'bg-border'}`}>
                <div className={`w-4 h-4 bg-white rounded-full mx-0.5 transition-transform ${form.is_trending ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
              <span className="text-sm">Trending</span>
            </div>
          </div>
        </div>
        <div className="flex gap-3 p-5 border-t border-border">
          <button onClick={onClose} className="btn-secondary flex-1">Batal</button>
          <button onClick={save} disabled={saving} className="btn-primary flex-1">
            {saving ? <><Loader2 size={15} className="animate-spin" /> Menyimpan...</> : <><Check size={15} /> Simpan</>}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// CHAT TAB — Realtime via Supabase
// ============================================================
function ChatTab() {
  const [sessions, setSessions] = useState([]);
  const [selected, setSelected] = useState(null);
  const [messages, setMessages] = useState([]);
  const [reply, setReply] = useState('');
  const [sending, setSending] = useState(false);
  const [uploadingImg, setUploadingImg] = useState(false);
  const [pendingImage, setPendingImage] = useState(null); // { file, previewUrl, caption }
  const [zoomImage, setZoomImage] = useState(null);
  const fileInputRef = useRef();
  const bottomRef = useRef();

  useEffect(() => {
    loadSessions();
    // Subscribe to new sessions
    const ch = supabase
      .channel('admin-sessions')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'chat_sessions' }, loadSessions)
      .subscribe();
    return () => supabase.removeChannel(ch);
  }, []);

  useEffect(() => {
    if (!selected) return;
    loadMessages(selected.id);
    // Subscribe to new messages in selected session
    const ch = supabase
      .channel(`admin-msgs-${selected.id}`)
      .on('postgres_changes', {
        event: 'INSERT', schema: 'public', table: 'chat_messages',
        filter: `session_id=eq.${selected.id}`,
      }, payload => {
        setMessages(prev => prev.find(m => m.id === payload.new.id) ? prev : [...prev, payload.new]);
        setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
      })
      .subscribe();
    return () => supabase.removeChannel(ch);
  }, [selected?.id]);

  useEffect(() => {
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
  }, [messages]);

  async function loadSessions() {
    const res = await fetch('/api/admin/chats', { credentials: 'include' });
    const data = await res.json();
    setSessions(data.sessions || []);
  }

  async function loadMessages(sessionId) {
    const res = await fetch(`/api/admin/chats?session_id=${sessionId}`, { credentials: 'include' });
    const data = await res.json();
    setMessages(data.messages || []);
  }

  async function sendReply() {
    if (!reply.trim() || !selected || sending) return;
    setSending(true);
    const text = reply.trim();
    setReply('');
    try {
      await fetch('/api/admin/chats', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session_id: selected.id, text }),
      });
    } catch (e) { console.error(e); }
    finally { setSending(false); }
  }

  function fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function handlePickImage(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !selected) return;
    if (file.size > 15 * 1024 * 1024) { toast.error('Ukuran gambar maksimal 15MB'); return; }
    setPendingImage({ file, previewUrl: URL.createObjectURL(file), caption: '' });
  }

  function cancelImage() {
    if (pendingImage?.previewUrl) URL.revokeObjectURL(pendingImage.previewUrl);
    setPendingImage(null);
  }

  async function confirmSendImage() {
    if (!pendingImage || !selected) return;
    setUploadingImg(true);
    try {
      const base64 = await compressImage(pendingImage.file, 1280, 1280, 0.8);
      const upRes = await fetch('/api/chat/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ file_base64: base64, file_name: pendingImage.file.name.replace(/\.\w+$/, '') + '.jpg', kind: 'image' }),
      });
      const upData = await upRes.json();
      if (!upData.success) throw new Error(upData.message);

      await fetch('/api/admin/chats', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session_id: selected.id, text: pendingImage.caption.trim(), message_type: 'image', media_url: upData.url }),
      });

      URL.revokeObjectURL(pendingImage.previewUrl);
      setPendingImage(null);
    } catch (e) {
      toast.error('Gagal mengirim gambar');
    } finally {
      setUploadingImg(false);
    }
  }

  async function resolveChat(sessionId) {
    await fetch('/api/admin/chats', {
      method: 'PATCH', credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ session_id: sessionId, status: 'resolved' }),
    });
    toast.success('Chat diselesaikan');
    loadSessions();
    if (selected?.id === sessionId) setSelected(null);
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-6">Live Chat</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[calc(100vh-220px)] md:h-[600px]">
        {/* Session list — disembunyikan di mobile kalau ada sesi yang lagi dibuka */}
        <div className={`card overflow-hidden ${selected ? 'hidden md:flex' : 'flex'} flex-col`}>
          <div className="p-3 border-b border-border text-sm font-semibold flex items-center justify-between">
            <span>Sesi ({sessions.length})</span>
            <button onClick={loadSessions} className="text-muted hover:text-white"><RefreshCw size={14} /></button>
          </div>
          <div className="flex-1 overflow-auto">
            {sessions.length === 0 ? (
              <div className="p-6 text-center text-muted text-sm">Belum ada chat</div>
            ) : sessions.map(s => (
              <div
                key={s.id}
                onClick={() => { setSelected(s); loadMessages(s.id); }}
                className={`p-3 border-b border-border cursor-pointer hover:bg-card-hover transition-colors ${selected?.id === s.id ? 'bg-primary/10 border-primary/30' : ''}`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-sm truncate">{s.user_name || 'Guest'}</span>
                  <span className={`badge ${STATUS_BADGE[s.status] || 'badge-purple'} text-[10px]`}>{s.status}</span>
                </div>
                <p className="text-muted text-xs truncate">{s.last_message || '—'}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Chat window — di mobile cuma nongol kalau ada sesi yang dipilih */}
        <div className={`md:col-span-2 card overflow-hidden ${selected ? 'flex' : 'hidden md:flex'} flex-col`}>
          {!selected ? (
            <div className="flex-1 flex items-center justify-center text-muted">
              <div className="text-center">
                <MessageSquare size={40} className="mx-auto mb-3 opacity-30" />
                <p>Pilih sesi untuk membalas</p>
              </div>
            </div>
          ) : (
            <>
              <div className="p-4 border-b border-border flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <button onClick={() => setSelected(null)} className="md:hidden text-muted hover:text-white flex-shrink-0 p-1 -ml-1">
                    <ArrowLeft size={18} />
                  </button>
                  <div className="min-w-0">
                    <div className="font-semibold truncate">{selected.user_name || 'Guest'}</div>
                    <div className="text-muted text-xs font-mono truncate">{selected.id}</div>
                  </div>
                </div>
                <button onClick={() => resolveChat(selected.id)}
                  className="text-xs bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 flex-shrink-0">
                  <CheckCircle size={13} /> Selesaikan
                </button>
              </div>

              <div className="flex-1 overflow-auto p-4 space-y-2.5">
                {messages.map(msg => (
                  <div key={msg.id} className={`flex ${msg.sender === 'admin' ? 'justify-end' : 'justify-start'}`}>
                    <div className={msg.sender === 'admin' ? 'bubble-user' : 'bubble-admin'}>
                      {msg.message_type === 'image' && msg.media_url ? (
                        <div>
                          <div className="relative group cursor-pointer" onClick={() => setZoomImage(msg.media_url)}>
                            <img src={msg.media_url} alt="Gambar" className="max-w-[200px] rounded-lg block" />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 rounded-lg flex items-center justify-center transition-colors">
                              <ZoomIn size={18} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                          </div>
                          {msg.text && <div className="mt-1.5">{msg.text}</div>}
                        </div>
                      ) : msg.message_type === 'audio' && msg.media_url ? (
                        <VoiceNotePlayer src={msg.media_url} />
                      ) : (
                        <div>{msg.text}</div>
                      )}
                      <div className="text-[10px] opacity-50 mt-1 text-right">
                        {msg.sender === 'admin' ? 'Admin' : selected.user_name} · {new Date(msg.created_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={bottomRef} />
              </div>

              {pendingImage ? (
                <div className="p-3 border-t border-border">
                  <div className="flex gap-2 bg-card-hover rounded-xl p-2 mb-2">
                    <img src={pendingImage.previewUrl} alt="Preview" className="w-16 h-16 object-cover rounded-lg flex-shrink-0" />
                    <textarea
                      value={pendingImage.caption}
                      onChange={e => setPendingImage(p => ({ ...p, caption: e.target.value }))}
                      placeholder="Tambahkan caption (opsional)..."
                      className="input-field flex-1 text-sm resize-none h-16 py-1.5"
                      autoFocus
                    />
                  </div>
                  <div className="flex gap-2">
                    <button onClick={cancelImage} disabled={uploadingImg} className="btn-secondary flex-1 text-sm py-2">Batal</button>
                    <button onClick={confirmSendImage} disabled={uploadingImg} className="btn-primary flex-1 text-sm py-2">
                      {uploadingImg ? <Loader2 size={14} className="animate-spin" /> : <><Send size={14} /> Kirim</>}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-3 border-t border-border flex gap-2">
                  <input ref={fileInputRef} type="file" accept="image/*" onChange={handlePickImage} className="hidden" />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-10 h-10 bg-card-hover rounded-xl flex items-center justify-center text-muted hover:text-white transition-colors flex-shrink-0"
                    title="Kirim gambar"
                  >
                    <ImageIcon size={16} />
                  </button>
                  <input
                    type="text"
                    placeholder="Tulis balasan..."
                    value={reply}
                    onChange={e => setReply(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && sendReply()}
                    className="input-field flex-1 py-2"
                  />
                  <button onClick={sendReply} disabled={!reply.trim() || sending}
                    className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center disabled:opacity-40 hover:bg-primary-light transition-colors flex-shrink-0">
                  {sending ? <Loader2 size={15} className="animate-spin text-white" /> : <Send size={15} className="text-white" />}
                </button>
              </div>
              )}
            </>
          )}
        </div>
      </div>

      {zoomImage && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setZoomImage(null)}
        >
          <button
            onClick={() => setZoomImage(null)}
            className="absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
          >
            <X size={20} />
          </button>
          <img
            src={zoomImage}
            alt="Preview"
            className="max-w-full max-h-full object-contain rounded-lg"
            onClick={e => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

// ============================================================
// SETTINGS TAB — Maintenance Mode
// ============================================================
function SettingsTab() {
  const [settings, setSettings] = useState({ enabled: false, message: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/maintenance', { credentials: 'include' });
      const data = await res.json();
      if (data.success) setSettings({ enabled: !!data.enabled, message: data.message || '' });
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }

  async function toggle() {
    setSaving(true);
    const next = !settings.enabled;
    try {
      const res = await fetch('/api/admin/maintenance', {
        method: 'PATCH', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ enabled: next, message: settings.message }),
      });
      const data = await res.json();
      if (data.success) {
        setSettings({ enabled: data.enabled, message: data.message });
        toast.success(next ? 'Maintenance mode diaktifkan' : 'Maintenance mode dimatikan');
      } else toast.error(data.message || 'Gagal mengubah status');
    } catch (e) { toast.error('Terjadi kesalahan'); }
    finally { setSaving(false); }
  }

  async function saveMessage() {
    setSaving(true);
    try {
      const res = await fetch('/api/admin/maintenance', {
        method: 'PATCH', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: settings.message }),
      });
      const data = await res.json();
      if (data.success) toast.success('Pesan maintenance disimpan');
      else toast.error(data.message || 'Gagal menyimpan');
    } catch (e) { toast.error('Terjadi kesalahan'); }
    finally { setSaving(false); }
  }

  if (loading) return (
    <div className="flex justify-center py-12"><Loader2 size={28} className="animate-spin text-primary" /></div>
  );

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-6">Pengaturan</h1>

      <div className="card p-5 max-w-xl">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="font-semibold flex items-center gap-2">
              Mode Maintenance
              {settings.enabled && <span className="badge badge-danger">Aktif</span>}
            </div>
            <p className="text-muted text-sm mt-1">
              Saat aktif, pengunjung akan melihat halaman maintenance. Admin tetap bisa akses dashboard ini seperti biasa.
            </p>
          </div>
          <button
            type="button"
            disabled={saving}
            onClick={toggle}
            className={`w-11 h-6 rounded-full transition-colors flex-shrink-0 ${settings.enabled ? 'bg-primary' : 'bg-border'}`}
          >
            <div className={`w-5 h-5 bg-white rounded-full mx-0.5 transition-transform ${settings.enabled ? 'translate-x-5' : 'translate-x-0'}`} />
          </button>
        </div>

        <div className="mt-5">
          <label className="block text-sm font-medium mb-1.5">Pesan untuk Pengunjung</label>
          <textarea
            value={settings.message}
            onChange={e => setSettings(s => ({ ...s, message: e.target.value }))}
            className="input-field h-24 resize-none"
            placeholder="Website sedang dalam maintenance. Mohon kembali lagi nanti."
          />
          <button onClick={saveMessage} disabled={saving} className="btn-primary text-sm mt-3">
            {saving ? <><Loader2 size={15} className="animate-spin" /> Menyimpan...</> : <><Check size={15} /> Simpan Pesan</>}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// ZYSALE TAB — Flash Sale management
// ============================================================
function ZySaleTab() {
  const [sales, setSales] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | 'add' | sale object

  useEffect(() => { loadData(); }, []);

  async function loadData() {
    setLoading(true);
    const [sRes, pRes] = await Promise.all([
      fetch('/api/admin/flash-sales', { credentials: 'include' }).then(r => r.json()),
      fetch('/api/admin/products', { credentials: 'include' }).then(r => r.json()),
    ]);
    setSales(sRes.flash_sales || []);
    setProducts(pRes.products || []);
    setLoading(false);
  }

  async function deleteSale(id) {
    if (!confirm('Hapus flash sale ini?')) return;
    await fetch(`/api/admin/flash-sales?id=${id}`, { method: 'DELETE', credentials: 'include' });
    toast.success('Flash sale dihapus');
    loadData();
  }

  async function toggleActive(sale) {
    await fetch('/api/admin/flash-sales', {
      method: 'PUT', credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: sale.id, product_id: sale.product_id, sale_price: sale.sale_price,
        starts_at: sale.starts_at, ends_at: sale.ends_at, is_active: !sale.is_active }),
    });
    loadData();
  }

  function statusOf(sale) {
    const now = new Date();
    const start = new Date(sale.starts_at);
    const end = new Date(sale.ends_at);
    if (!sale.is_active) return { label: 'Nonaktif', cls: 'badge-danger' };
    if (now < start) return { label: 'Terjadwal', cls: 'badge-purple' };
    if (now > end) return { label: 'Berakhir', cls: 'badge-danger' };
    return { label: 'Berlangsung', cls: 'badge-success' };
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold">ZySale — Flash Sale</h1>
        <button onClick={() => setModal('add')} className="btn-primary text-sm">
          <Plus size={16} /> Tambah Flash Sale
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 size={28} className="animate-spin text-primary" /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {sales.map(s => {
            const st = statusOf(s);
            const p = s.products;
            return (
              <div key={s.id} className="card p-4">
                <div className="flex gap-3">
                  <div className="w-14 h-14 bg-card-hover rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center">
                    {s.image_url
                      ? <img src={s.image_url} alt={p?.name} className="w-full h-full object-cover" />
                      : <ImageIcon size={20} className="text-muted" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm truncate">{p?.name || 'Produk dihapus'}</div>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="text-primary-glow font-bold text-sm">Rp {s.sale_price.toLocaleString('id-ID')}</span>
                      {p && <span className="text-muted/60 text-xs line-through">Rp {p.price.toLocaleString('id-ID')}</span>}
                    </div>
                    <span className={st.cls + ' badge mt-1.5 inline-block'}>{st.label}</span>
                  </div>
                </div>
                <div className="text-muted text-xs mt-3 flex items-center gap-1.5">
                  <CalendarClock size={12} />
                  {new Date(s.starts_at).toLocaleString('id-ID')} — {new Date(s.ends_at).toLocaleString('id-ID')}
                </div>
                <div className="flex gap-2 mt-3">
                  <button onClick={() => toggleActive(s)} className="btn-secondary flex-1 text-xs py-2">
                    {s.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                  </button>
                  <button onClick={() => setModal(s)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-primary/20 hover:text-primary-glow transition-colors flex-shrink-0">
                    <Pencil size={14} />
                  </button>
                  <button onClick={() => deleteSale(s.id)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-red-500/20 hover:text-red-400 transition-colors flex-shrink-0">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })}
          {sales.length === 0 && (
            <div className="col-span-full text-center py-12 text-muted">
              <Flame size={40} className="mx-auto mb-3 opacity-30" />
              <p>Belum ada flash sale</p>
            </div>
          )}
        </div>
      )}

      {modal && (
        <FlashSaleModal
          sale={modal === 'add' ? null : modal}
          products={products}
          onClose={() => setModal(null)}
          onSaved={() => { setModal(null); loadData(); }}
        />
      )}
    </div>
  );
}

function toLocalInputValue(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function FlashSaleModal({ sale, products, onClose, onSaved }) {
  const isEdit = !!sale;
  const [form, setForm] = useState({
    product_id: sale?.product_id || '',
    sale_price: sale?.sale_price || '',
    starts_at: toLocalInputValue(sale?.starts_at) || toLocalInputValue(new Date().toISOString()),
    ends_at: toLocalInputValue(sale?.ends_at) || '',
    is_active: sale?.is_active !== false,
    image_url: sale?.image_url || '',
  });
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(sale?.image_url || '');
  const [saving, setSaving] = useState(false);

  const selectedProduct = products.find(p => p.id === form.product_id);

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  }

  function fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.product_id || !form.sale_price || !form.starts_at || !form.ends_at) {
      toast.error('Lengkapi semua field'); return;
    }
    if (new Date(form.ends_at) <= new Date(form.starts_at)) {
      toast.error('Waktu selesai harus setelah waktu mulai'); return;
    }
    // Jebakan yang sering kejadian: jamnya diganti tapi TANGGAL mulai tertinggal di hari ini -> langsung berlangsung.
    const startChanged = !isEdit || toLocalInputValue(sale.starts_at) !== form.starts_at;
    if (form.is_active && startChanged && new Date(form.starts_at) <= new Date()) {
      const ok = confirm('Waktu mulai yang kamu isi SUDAH LEWAT, jadi flash sale ini akan LANGSUNG berlangsung begitu disimpan.\n\nKalau maksudmu mulai nanti, batalkan lalu ubah tanggal mulainya.\n\nTetap simpan dan langsung jalankan?');
      if (!ok) return;
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        starts_at: new Date(form.starts_at).toISOString(),
        ends_at: new Date(form.ends_at).toISOString(),
      };
      if (imageFile) {
        payload.image_base64 = await compressImage(imageFile, 800, 800, 0.8);
        payload.image_name = imageFile.name.replace(/\.\w+$/, '') + '.jpg';
      }
      const res = await fetch('/api/admin/flash-sales', {
        method: isEdit ? 'PUT' : 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(isEdit ? { ...payload, id: sale.id } : payload),
      });
      const data = await res.json();
      if (data.success) { toast.success(isEdit ? 'Flash sale diperbarui' : 'Flash sale ditambahkan'); onSaved(); }
      else toast.error(data.message || 'Gagal menyimpan');
    } catch (e) { toast.error('Terjadi kesalahan'); }
    finally { setSaving(false); }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <form onSubmit={handleSubmit} className="bg-surface border border-border rounded-2xl w-full max-w-md overflow-hidden max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h3 className="font-display font-bold text-lg">{isEdit ? 'Edit Flash Sale' : 'Tambah Flash Sale'}</h3>
          <button type="button" onClick={onClose} className="text-muted hover:text-white"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Foto Flash Sale</label>
            <label className="block aspect-video bg-card-hover rounded-xl overflow-hidden cursor-pointer flex items-center justify-center border border-dashed border-border hover:border-primary/50 transition-colors">
              {preview
                ? <img src={preview} alt="preview" className="w-full h-full object-cover" />
                : <div className="text-muted text-xs flex flex-col items-center gap-1"><Upload size={20} /> Upload foto khusus flash sale</div>}
              <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
            </label>
            <p className="text-muted text-xs mt-1">Foto ini terpisah dari foto produk aslinya</p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Produk</label>
            <select value={form.product_id} onChange={e => setForm(f => ({ ...f, product_id: e.target.value }))} className="input-field" required>
              <option value="">Pilih produk</option>
              {products.map(p => (
                <option key={p.id} value={p.id}>{p.name} — Rp {p.price.toLocaleString('id-ID')}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Harga Flash Sale (Rp)</label>
            <input
              type="number" value={form.sale_price}
              onChange={e => setForm(f => ({ ...f, sale_price: e.target.value }))}
              className="input-field" required
            />
            {selectedProduct && form.sale_price && (
              <p className="text-muted text-xs mt-1">
                Harga normal Rp {selectedProduct.price.toLocaleString('id-ID')}
                {Number(form.sale_price) < selectedProduct.price &&
                  ` · Diskon ${Math.round((1 - form.sale_price / selectedProduct.price) * 100)}%`}
              </p>
            )}
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Mulai</label>
              <input type="datetime-local" value={form.starts_at}
                onChange={e => setForm(f => ({ ...f, starts_at: e.target.value }))}
                className="input-field text-sm" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Selesai</label>
              <input type="datetime-local" value={form.ends_at}
                onChange={e => setForm(f => ({ ...f, ends_at: e.target.value }))}
                className="input-field text-sm" required />
            </div>
          </div>
          {(() => {
            // Pratinjau jadwal dalam bahasa biasa, biar salah tanggal langsung kelihatan sebelum disimpan
            if (!form.starts_at || !form.ends_at) return null;
            const start = new Date(form.starts_at), end = new Date(form.ends_at), now = new Date();
            const fmt = (d) => d.toLocaleString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
            const until = (ms) => {
              const m = Math.round(ms / 60000), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60;
              return [d && `${d} hari`, h && `${h} jam`, (mm || (!d && !h)) && `${mm} menit`].filter(Boolean).join(' ');
            };
            const TONES = {
              red:     'bg-red-500/10 border-red-500/30 text-red-400',
              amber:   'bg-amber-500/10 border-amber-500/30 text-amber-400',
              emerald: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
            };
            let tone, text;
            if (end <= now) {
              tone = 'red'; text = `Waktu selesai (${fmt(end)}) sudah lewat — flash sale ini tidak akan tampil.`;
            } else if (start <= now) {
              tone = 'amber'; text = `Waktu mulai (${fmt(start)}) sudah lewat, jadi flash sale akan LANGSUNG berlangsung begitu disimpan. Kalau maksudmu mulai nanti, ubah tanggal mulainya.`;
            } else {
              tone = 'emerald'; text = `Belum berlangsung. Mulai ${fmt(start)} (${until(start - now)} lagi), selesai ${fmt(end)}.`;
            }
            return <div className={`border rounded-xl px-3 py-2.5 text-xs leading-relaxed ${TONES[tone]}`}>{text}</div>;
          })()}
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setForm(f => ({ ...f, is_active: !f.is_active }))} className={`w-10 h-5 rounded-full transition-colors ${form.is_active ? 'bg-primary' : 'bg-border'}`}>
              <div className={`w-4 h-4 bg-white rounded-full mx-0.5 transition-transform ${form.is_active ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
            <span className="text-sm">Aktif</span>
          </div>
        </div>
        <div className="flex gap-3 p-5 border-t border-border">
          <button type="button" onClick={onClose} className="btn-secondary flex-1">Batal</button>
          <button type="submit" disabled={saving} className="btn-primary flex-1">
            {saving ? <><Loader2 size={16} className="animate-spin" /> Menyimpan...</> : <><Check size={16} /> Simpan</>}
          </button>
        </div>
      </form>
    </div>
  );
}

// ============================================================
// NOTIFIKASI TAB — Broadcast notifications management
// ============================================================
function NotifTab() {
  const [notifs, setNotifs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ title: '', message: '', type: 'info' });
  const [saving, setSaving] = useState(false);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    const res = await fetch('/api/admin/notifications', { credentials: 'include' }).then(r => r.json());
    setNotifs(res.notifications || []);
    setLoading(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) { toast.error('Judul wajib diisi'); return; }
    setSaving(true);
    try {
      const res = await fetch('/api/admin/notifications', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        toast.success('Notifikasi dikirim ke semua pengunjung');
        setForm({ title: '', message: '', type: 'info' });
        setModal(false);
        load();
      } else toast.error(data.message || 'Gagal mengirim');
    } catch (e) { toast.error('Terjadi kesalahan'); }
    finally { setSaving(false); }
  }

  async function toggleActive(n) {
    await fetch('/api/admin/notifications', {
      method: 'PUT', credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: n.id, is_active: !n.is_active }),
    });
    load();
  }

  async function deleteNotif(id) {
    if (!confirm('Hapus notifikasi ini untuk semua pengunjung?')) return;
    await fetch(`/api/admin/notifications?id=${id}`, { method: 'DELETE', credentials: 'include' });
    toast.success('Notifikasi dihapus');
    load();
  }

  const typeBadge = { info: 'badge-purple', promo: 'badge-success', system: 'badge-warning' };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold">Notifikasi</h1>
        <button onClick={() => setModal(true)} className="btn-primary text-sm">
          <Plus size={16} /> Kirim Notifikasi
        </button>
      </div>
      <p className="text-muted text-sm mb-6 -mt-4">
        Notifikasi ini tampil di ikon lonceng semua pengunjung situs.
      </p>

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 size={28} className="animate-spin text-primary" /></div>
      ) : (
        <div className="space-y-3">
          {notifs.map(n => (
            <div key={n.id} className="card p-4 flex items-start gap-3">
              <div className="w-9 h-9 bg-card-hover rounded-lg flex items-center justify-center flex-shrink-0">
                <Megaphone size={16} className="text-primary-glow" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <div className="font-semibold text-sm">{n.title}</div>
                  <span className={typeBadge[n.type] || 'badge-purple'}>{n.type}</span>
                  {!n.is_active && <span className="badge badge-danger">Nonaktif</span>}
                </div>
                {n.message && <p className="text-muted text-sm mt-1">{n.message}</p>}
                <p className="text-muted/60 text-xs mt-1.5">{new Date(n.created_at).toLocaleString('id-ID')}</p>
              </div>
              <div className="flex gap-1.5 flex-shrink-0">
                <button onClick={() => toggleActive(n)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-primary/20 hover:text-primary-glow transition-colors" title={n.is_active ? 'Sembunyikan' : 'Tampilkan'}>
                  {n.is_active ? <Eye size={14} /> : <EyeOff size={14} />}
                </button>
                <button onClick={() => deleteNotif(n.id)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-red-500/20 hover:text-red-400 transition-colors" title="Hapus">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
          {notifs.length === 0 && (
            <div className="text-center py-12 text-muted">
              <Bell size={40} className="mx-auto mb-3 opacity-30" />
              <p>Belum ada notifikasi terkirim</p>
            </div>
          )}
        </div>
      )}

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={() => setModal(false)}>
          <form onSubmit={handleSubmit} className="bg-surface border border-border rounded-2xl w-full max-w-md overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-border">
              <h3 className="font-display font-bold text-lg">Kirim Notifikasi Baru</h3>
              <button type="button" onClick={() => setModal(false)} className="text-muted hover:text-white"><X size={18} /></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Judul</label>
                <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="input-field" placeholder="Promo spesial hari ini!" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Pesan</label>
                <textarea value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} className="input-field h-20 resize-none" placeholder="Detail pesan (opsional)" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Tipe</label>
                <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} className="input-field">
                  <option value="info">Info</option>
                  <option value="promo">Promo</option>
                  <option value="system">Sistem</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3 p-5 border-t border-border">
              <button type="button" onClick={() => setModal(false)} className="btn-secondary flex-1">Batal</button>
              <button type="submit" disabled={saving} className="btn-primary flex-1">
                {saving ? <><Loader2 size={16} className="animate-spin" /> Mengirim...</> : <><Bell size={16} /> Kirim</>}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

// ============================================================
// BANNER TAB — Homepage carousel management
// ============================================================
function BannerTab() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | 'add' | banner object

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    const res = await fetch('/api/admin/banners', { credentials: 'include' }).then(r => r.json());
    setBanners(res.banners || []);
    setLoading(false);
  }

  async function deleteBanner(id) {
    if (!confirm('Hapus banner ini?')) return;
    await fetch(`/api/admin/banners?id=${id}`, { method: 'DELETE', credentials: 'include' });
    toast.success('Banner dihapus');
    load();
  }

  async function toggleActive(b) {
    await fetch('/api/admin/banners', {
      method: 'PUT', credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: b.id, title: b.title, subtitle: b.subtitle, link_url: b.link_url,
        button_label: b.button_label, sort_order: b.sort_order, image_url: b.image_url, is_active: !b.is_active }),
    });
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold">Banner Beranda</h1>
        <button onClick={() => setModal('add')} className="btn-primary text-sm">
          <Plus size={16} /> Tambah Banner
        </button>
      </div>
      <p className="text-muted text-sm mb-6 -mt-4">
        Kalau tidak ada banner aktif, halaman utama otomatis menampilkan game trending sebagai carousel.
      </p>

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 size={28} className="animate-spin text-primary" /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {banners.map(b => (
            <div key={b.id} className="card overflow-hidden">
              <div className="aspect-video bg-card-hover flex items-center justify-center">
                {b.image_url
                  ? <img src={b.image_url} alt={b.title} className="w-full h-full object-cover" />
                  : <ImageIcon size={24} className="text-muted" />}
              </div>
              <div className="p-4">
                <div className="font-semibold text-sm truncate">{b.title || '(Tanpa judul)'}</div>
                {b.subtitle && <div className="text-muted text-xs mt-0.5 truncate">{b.subtitle}</div>}
                <div className="flex items-center gap-2 mt-2">
                  <span className={b.is_active ? 'badge-success badge' : 'badge-danger badge'}>{b.is_active ? 'Aktif' : 'Nonaktif'}</span>
                  <span className="text-muted text-xs">Urutan: {b.sort_order}</span>
                </div>
                <div className="flex gap-2 mt-3">
                  <button onClick={() => toggleActive(b)} className="btn-secondary flex-1 text-xs py-2">
                    {b.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                  </button>
                  <button onClick={() => setModal(b)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-primary/20 hover:text-primary-glow transition-colors flex-shrink-0">
                    <Pencil size={14} />
                  </button>
                  <button onClick={() => deleteBanner(b.id)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-red-500/20 hover:text-red-400 transition-colors flex-shrink-0">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
          {banners.length === 0 && (
            <div className="col-span-full text-center py-12 text-muted">
              <Images size={40} className="mx-auto mb-3 opacity-30" />
              <p>Belum ada banner ditambahkan</p>
            </div>
          )}
        </div>
      )}

      {modal && (
        <BannerModal
          banner={modal === 'add' ? null : modal}
          onClose={() => setModal(null)}
          onSaved={() => { setModal(null); load(); }}
        />
      )}
    </div>
  );
}

function BannerModal({ banner, onClose, onSaved }) {
  const isEdit = !!banner;
  const [form, setForm] = useState({
    title: banner?.title || '',
    subtitle: banner?.subtitle || '',
    link_url: banner?.link_url || '',
    button_label: banner?.button_label || 'MULAI',
    sort_order: banner?.sort_order || 0,
    is_active: banner?.is_active !== false,
    image_url: banner?.image_url || '',
  });
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(banner?.image_url || '');
  const [saving, setSaving] = useState(false);

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  }

  function fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!isEdit && !imageFile) { toast.error('Upload gambar banner dulu'); return; }
    setSaving(true);
    try {
      const payload = { ...form };
      if (imageFile) {
        payload.image_base64 = await compressImage(imageFile, 1280, 720, 0.82);
        payload.image_name = imageFile.name.replace(/\.\w+$/, '') + '.jpg';
      }
      const res = await fetch('/api/admin/banners', {
        method: isEdit ? 'PUT' : 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(isEdit ? { ...payload, id: banner.id } : payload),
      });
      const data = await res.json();
      if (data.success) { toast.success(isEdit ? 'Banner diperbarui' : 'Banner ditambahkan'); onSaved(); }
      else toast.error(data.message || 'Gagal menyimpan');
    } catch (e) { toast.error('Terjadi kesalahan'); }
    finally { setSaving(false); }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <form onSubmit={handleSubmit} className="bg-surface border border-border rounded-2xl w-full max-w-md overflow-hidden max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h3 className="font-display font-bold text-lg">{isEdit ? 'Edit Banner' : 'Tambah Banner'}</h3>
          <button type="button" onClick={onClose} className="text-muted hover:text-white"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Gambar Banner</label>
            <label className="block aspect-video bg-card-hover rounded-xl overflow-hidden cursor-pointer flex items-center justify-center border border-dashed border-border hover:border-primary/50 transition-colors">
              {preview
                ? <img src={preview} alt="preview" className="w-full h-full object-cover" />
                : <div className="text-muted text-xs flex flex-col items-center gap-1"><Upload size={20} /> Upload gambar</div>}
              <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
            </label>
            <p className="text-muted text-xs mt-1">Rasio 16:9 disarankan (mis. 1280x720px)</p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Judul (opsional)</label>
            <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="input-field" placeholder="Promo Spesial" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Subjudul (opsional)</label>
            <input value={form.subtitle} onChange={e => setForm(f => ({ ...f, subtitle: e.target.value }))} className="input-field" placeholder="Diskon hingga 50%" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Link Tujuan (opsional)</label>
              <input value={form.link_url} onChange={e => setForm(f => ({ ...f, link_url: e.target.value }))} className="input-field text-sm" placeholder="/topup/mlbb" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Teks Tombol</label>
              <input value={form.button_label} onChange={e => setForm(f => ({ ...f, button_label: e.target.value }))} className="input-field text-sm" placeholder="MULAI" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Urutan Tampil</label>
            <input type="number" value={form.sort_order} onChange={e => setForm(f => ({ ...f, sort_order: e.target.value }))} className="input-field" />
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setForm(f => ({ ...f, is_active: !f.is_active }))} className={`w-10 h-5 rounded-full transition-colors ${form.is_active ? 'bg-primary' : 'bg-border'}`}>
              <div className={`w-4 h-4 bg-white rounded-full mx-0.5 transition-transform ${form.is_active ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
            <span className="text-sm">Aktif</span>
          </div>
        </div>
        <div className="flex gap-3 p-5 border-t border-border">
          <button type="button" onClick={onClose} className="btn-secondary flex-1">Batal</button>
          <button type="submit" disabled={saving} className="btn-primary flex-1">
            {saving ? <><Loader2 size={16} className="animate-spin" /> Menyimpan...</> : <><Check size={16} /> Simpan</>}
          </button>
        </div>
      </form>
    </div>
  );
}

// ============================================================
// API & APP TAB — API keys for native app integration
// ============================================================
function GameSyncTab() {
  const [cfg, setCfg] = useState({ margin_percent: '3', margin_flat: '300', round_to: '100', auto_add: true });
  const [games, setGames] = useState([]);
  const [edits, setEdits] = useState({});          // { [gameId]: { pct, flat } } margin per game yang belum disimpan
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState('');
  const [result, setResult] = useState(null);
  const [bust, setBust] = useState(0);
  const [uploadingId, setUploadingId] = useState('');
  const [found, setFound] = useState(null);        // hasil "Cari game baru"
  const [picked, setPicked] = useState({});        // { [operator_id]: true }
  const [activeNow, setActiveNow] = useState(false);
  const [linkFor, setLinkFor] = useState('');       // id game yang sedang dihubungkan manual
  const [srvFor, setSrvFor] = useState('');         // id game yang pilihan servernya sedang diedit
  const [srvText, setSrvText] = useState('');
  const [opQuery, setOpQuery] = useState('');
  const [opResults, setOpResults] = useState(null);
  const rupiah = n => 'Rp ' + Number(n || 0).toLocaleString('id-ID');

  const api = (method, body) => fetch('/api/admin/game-sync', {
    method, credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: body ? JSON.stringify(body) : undefined,
  }).then(r => r.json().then(j => ({ status: r.status, ...j }))).catch(() => null);

  async function load() {
    const res = await api('GET');
    if (!res?.success) { toast.error(res?.message || 'Gagal memuat'); setLoading(false); return; }
    setCfg({ margin_percent: String(res.config.margin_percent), margin_flat: String(res.config.margin_flat), round_to: String(res.config.round_to), auto_add: res.config.auto_add });
    setGames(res.games);
    setLoading(false);
  }
  useEffect(() => { load(); }, []);

  // Contoh hitungan harga jual (rumus sama dengan server)
  const jual = c => {
    const raw = c * (1 + (Number(cfg.margin_percent) || 0) / 100) + (Number(cfg.margin_flat) || 0);
    const step = Math.max(1, Number(cfg.round_to) || 1);
    return Math.max(c, Math.ceil(raw / step) * step);
  };

  async function saveGlobal() {
    setBusy('save');
    const res = await api('PUT', { margin_percent: cfg.margin_percent, margin_flat: cfg.margin_flat, round_to: cfg.round_to, auto_add: cfg.auto_add });
    setBusy('');
    if (!res?.success) { toast.error(res?.message || 'Gagal menyimpan'); return false; }
    toast.success('Margin tersimpan');
    load();
    return true;
  }

  async function saveGame(id, patch) {
    const res = await api('PUT', { per_game: { [id]: patch } });
    if (!res?.success) { toast.error(res?.message || 'Gagal menyimpan'); return; }
    toast.success('Tersimpan');
    setEdits(e => { const n = { ...e }; delete n[id]; return n; });
    load();
  }

  async function run(preview, applyAnomalies) {
    if (!preview) {
      if (!window.confirm(applyAnomalies ? 'Terapkan juga perubahan harga yang besar (di atas 35%)?' : 'Sinkron sekarang? Harga dan produk game akan diperbarui dari TokoVoucher.')) return;
      if (!(await saveGlobal())) return;
    }
    setBusy(preview ? 'preview' : 'sync');
    const res = await api('POST', { preview, apply_anomalies: !!applyAnomalies });
    setBusy('');
    if (!res) { toast.error('Gagal menghubungi server'); return; }
    if (res.status === 401) { toast.error('Sesi admin habis, login lagi'); return; }
    setResult(res);
    if (!res.success) toast.error(res.message || 'Gagal');
    else if (!preview) { toast.success(`Selesai: ${res.written.updated} diperbarui, ${res.written.inserted} produk baru`); load(); }
  }

  const optLine = o => (o.hint ? `${o.value}|${o.label}|${o.hint}` : o.label !== o.value ? `${o.value}|${o.label}` : o.value);
  const parseOptLines = txt => txt.split('\n').map(l => l.trim()).filter(Boolean).map(l => {
    const [value, label, hint] = l.split('|').map(x => x.trim());
    return hint ? { value, label: label || value, hint } : { value, label: label || value };
  });

  function openServer(g) {
    if (srvFor === g.id) { setSrvFor(''); return; }
    setSrvFor(g.id);
    setSrvText((g.server?.options || []).map(optLine).join('\n'));
  }

  async function saveServer(g) {
    setBusy('srv');
    const res = await api('POST', { action: 'set_server_options', game_id: g.id, options: parseOptLines(srvText) });
    setBusy('');
    if (!res?.success) { toast.error(res?.message || 'Gagal menyimpan'); return; }
    toast.success(res.options ? `${res.options} pilihan server tersimpan` : 'Kolom server jadi teks biasa');
    setSrvFor('');
    load();
  }

  async function searchOperators() {
    setBusy('ops');
    const res = await api('POST', { action: 'operators', q: opQuery });
    setBusy('');
    if (!res?.success) { toast.error(res?.message || 'Gagal mencari operator'); return; }
    setOpResults(res.operators);
  }

  async function linkOperator(gameId, operatorId) {
    const res = await api('PUT', { mapping: { [gameId]: [operatorId] } });
    if (!res?.success) { toast.error(res?.message || 'Gagal'); return; }
    toast.success('Terhubung. Tekan Sinkron sekarang untuk mengisi produknya');
    setLinkFor('');
    setOpQuery('');
    setOpResults(null);
    run(true, false);
  }

  async function useOperator(gameId, operatorId) {
    const res = await api('PUT', { mapping: { [gameId]: [operatorId] } });
    if (!res?.success) { toast.error(res?.message || 'Gagal'); return; }
    toast.success('Operator dihubungkan');
    run(true, false);
  }

  async function findGames() {
    setBusy('find');
    const res = await api('POST', { action: 'games_preview' });
    setBusy('');
    if (!res?.success) { toast.error(res?.message || 'Gagal mencari game'); return; }
    setFound(res);
    setPicked({});
  }

  async function importGames() {
    const ids = Object.keys(picked).filter(k => picked[k]).map(Number);
    if (!ids.length) { toast.error('Pilih minimal satu game'); return; }
    if (!window.confirm(`Impor ${ids.length} game baru ${activeNow ? 'dan LANGSUNG AKTIF di aplikasi' : '(nonaktif dulu, aktifkan setelah dicek)'}?`)) return;
    setBusy('import');
    const res = await api('POST', { action: 'games_import', operator_ids: ids, active: activeNow });
    setBusy('');
    if (!res?.success) { toast.error(res?.message || 'Gagal mengimpor'); return; }
    toast.success(`${res.created_games} game dan ${res.created_products} produk dibuat${res.needs_server?.length ? `. ${res.needs_server.length} game perlu diisi server manual` : ''}`);
    setFound(null);
    setPicked({});
    load();
  }

  function uploadPhoto(g, file) {
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) { toast.error('Foto maksimal 3 MB'); return; }
    const reader = new FileReader();
    reader.onload = async () => {
      setUploadingId(g.id);
      const res = await fetch('/api/admin/games', {
        method: 'PUT', credentials: 'include', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: g.id, image_base64: reader.result, image_name: file.name }),
      }).then(r => r.json()).catch(() => null);
      setUploadingId('');
      if (!res?.success) { toast.error(res?.message || 'Gagal upload foto'); return; }
      toast.success('Foto diganti');
      setBust(Date.now());
      load();
    };
    reader.readAsDataURL(file);
  }

  const field = (key, label, hint) => (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <input inputMode="decimal" value={cfg[key]} onChange={e => setCfg(c => ({ ...c, [key]: e.target.value }))} className="input-field mt-1" />
      <span className="text-muted text-xs">{hint}</span>
    </label>
  );

  const t = result?.totals;
  const active = (result?.games || []).filter(g => !g.enabled || g.suggestions?.length || g.stats.up + g.stats.down + g.stats.new + g.stats.deactivated + g.stats.reactivated + g.stats.anomalies > 0);

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-2xl font-bold mb-2">Sinkron Game</h1>
      <p className="text-muted text-sm mb-5">
        Harga dan produk game and voucher mengikuti TokoVoucher otomatis: harga = modal + margin, produk baru ditambah,
        produk yang ditutup dimatikan. Lo cukup atur <b>margin</b> dan <b>foto</b>.
      </p>

      {/* Margin global */}
      <div className="card p-4 space-y-3 mb-4">
        <div className="font-semibold">Margin untuk semua game</div>
        {field('margin_percent', 'Margin (%)', 'Untung berupa persen dari modal. Saran: 2 sampai 3')}
        {field('margin_flat', 'Margin tetap (Rp)', 'Untung rupiah tetap per produk. Saran: 200 sampai 300 (menutup biaya tetap pembayaran)')}
        {field('round_to', 'Pembulatan ke atas (Rp)', 'Harga dibulatkan ke kelipatan ini, mis. 100')}
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" checked={cfg.auto_add} onChange={e => setCfg(c => ({ ...c, auto_add: e.target.checked }))} className="mt-1" />
          <span>Tambah produk baru dari TokoVoucher otomatis<br /><span className="text-muted text-xs">Hanya untuk game yang sudah terhubung ke operator TokoVoucher.</span></span>
        </label>
        <div className="text-xs text-muted bg-card rounded-lg p-3">
          Contoh: modal {rupiah(10000)} → jual <b className="text-white">{rupiah(jual(10000))}</b> · modal {rupiah(100000)} → jual <b className="text-white">{rupiah(jual(100000))}</b>
        </div>
        <button onClick={saveGlobal} disabled={!!busy} className="btn-secondary w-full text-sm py-2">
          {busy === 'save' ? <Loader2 size={14} className="animate-spin mx-auto" /> : 'Simpan margin'}
        </button>
      </div>

      <div className="flex gap-3 mb-4">
        <button onClick={() => run(true)} disabled={!!busy} className="btn-secondary flex-1 flex items-center justify-center gap-2">
          {busy === 'preview' ? <Loader2 size={16} className="animate-spin" /> : <Eye size={16} />} Preview
        </button>
        <button onClick={() => run(false)} disabled={!!busy} className="btn-primary flex-1 flex items-center justify-center gap-2">
          {busy === 'sync' ? <Loader2 size={16} className="animate-spin" /> : <RefreshCw size={16} />} Sinkron sekarang
        </button>
      </div>

      {/* Hasil */}
      {result && !result.totals && <div className="card p-3 text-sm text-red-400 mb-4">{result.message}</div>}
      {t && (
        <div className="card p-4 space-y-3 mb-4">
          <div className="font-semibold">{result.mode === 'sync' ? 'Hasil sinkron' : 'Preview (belum ada yang diubah)'}</div>
          <div className="grid grid-cols-3 gap-2 text-center">
            {[['Harga naik', t.up], ['Harga turun', t.down], ['Produk baru', t.new], ['Dimatikan', t.deactivated], ['Hidup lagi', t.reactivated], ['Ditahan', t.anomalies]].map(([l, v]) => (
              <div key={l} className="bg-card rounded-lg py-2"><div className="font-bold">{v}</div><div className="text-muted text-[11px]">{l}</div></div>
            ))}
          </div>
          {result.errors?.length > 0 && <div className="text-red-400 text-xs">{result.errors.join(' | ')}</div>}
          {t.anomalies > 0 && (
            <div className="text-xs text-muted">
              "Ditahan" = perubahan harga lebih dari {result.anomaly_limit_percent}% (bisa karena harga TokoVoucher error atau harga lama lo jauh beda). Cek daftarnya di bawah.
              <button onClick={() => run(false, true)} disabled={!!busy} className="block mt-2 text-primary-glow underline">Terapkan juga perubahan besar</button>
            </div>
          )}
          <div className="divide-y divide-border">
            {active.map(g => (
              <div key={g.game_id} className="py-2 text-sm">
                <div className="flex justify-between gap-2">
                  <span className="font-medium">{g.name}</span>
                  <span className="text-muted text-xs text-right">
                    {!g.enabled ? 'sinkron dimatikan' : [g.stats.up && `${g.stats.up} naik`, g.stats.down && `${g.stats.down} turun`, g.stats.new && `${g.stats.new} baru`, g.stats.deactivated && `${g.stats.deactivated} dimatikan`, g.stats.reactivated && `${g.stats.reactivated} hidup`, g.stats.anomalies && `${g.stats.anomalies} ditahan`].filter(Boolean).join(' · ')}
                  </span>
                </div>
                {g.operators?.length > 0 && <div className="text-muted text-xs">Operator: {g.operators.join(', ')}</div>}
                {g.samples?.map(s => (
                  <div key={s.code} className="text-xs text-muted flex justify-between gap-3">
                    <span className="truncate">{s.code} · {s.name}</span>
                    <span className="flex-shrink-0">{s.old != null ? `${rupiah(s.old)} → ` : 'baru '}{rupiah(s.new)}</span>
                  </div>
                ))}
                {g.anomalies?.map(a => (
                  <div key={a.code} className="text-xs text-red-300 flex justify-between gap-3">
                    <span className="truncate">Ditahan: {a.code} · {a.name}</span>
                    <span className="flex-shrink-0">{rupiah(a.old)} → {rupiah(a.new)} (modal {rupiah(a.modal)})</span>
                  </div>
                ))}
                {g.suggestions?.length > 0 && (
                  <div className="mt-1 text-xs">
                    <div className="text-muted">Belum terhubung ke TokoVoucher. Pakai operator:</div>
                    {g.suggestions.map(s => (
                      <button key={s.operator_id} onClick={() => useOperator(g.game_id, s.operator_id)} className="mr-2 mt-1 px-2.5 py-1 rounded-full bg-primary/15 text-primary-glow">
                        {s.name} ({s.products} produk)
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="text-muted text-xs">{result.games.length - active.length} game lain tidak ada perubahan.</div>
        </div>
      )}

      {/* Game baru dari TokoVoucher */}
      <div className="card p-4 space-y-3 mb-4">
        <div className="font-semibold">Game baru dari TokoVoucher</div>
        <p className="text-muted text-xs">Cari game (mobile, PC, voucher) di TokoVoucher yang belum ada di toko, lalu impor sekaligus dengan produk dan fotonya. Foto bisa diganti setelahnya.</p>
        <button onClick={findGames} disabled={!!busy} className="btn-secondary w-full text-sm py-2 flex items-center justify-center gap-2">
          {busy === 'find' ? <Loader2 size={14} className="animate-spin" /> : <Search size={14} />} Cari game baru
        </button>

        {found && found.candidates.length === 0 && <div className="text-muted text-sm text-center py-2">Tidak ada game baru. Semua sudah ada di toko.</div>}

        {found && found.candidates.length > 0 && (
          <div className="space-y-3">
            {['mobile', 'pc', 'voucher'].map(cat => {
              const items = found.candidates.filter(c => c.category === cat);
              if (!items.length) return null;
              const allOn = items.every(c => picked[c.operator_id]);
              return (
                <div key={cat}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold uppercase text-muted">{cat} ({items.length})</span>
                    <button onClick={() => setPicked(p => { const n = { ...p }; items.forEach(c => { n[c.operator_id] = !allOn; }); return n; })} className="text-xs text-primary-glow">{allOn ? 'Batal semua' : 'Pilih semua'}</button>
                  </div>
                  <div className="divide-y divide-border">
                    {items.map(c => (
                      <label key={c.operator_id} className="flex items-center gap-3 py-2 cursor-pointer">
                        <input type="checkbox" checked={!!picked[c.operator_id]} onChange={e => setPicked(p => ({ ...p, [c.operator_id]: e.target.checked }))} />
                        <div className="w-9 h-9 rounded-lg bg-card overflow-hidden flex-shrink-0">{c.logo && <img src={c.logo} alt="" className="w-full h-full object-cover" />}</div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm truncate">{c.name}</div>
                          <div className="text-muted text-xs">{c.products} produk · input: {c.fields}{c.needs_server && <span className="text-amber-400"> · server: isi manual</span>}{c.server_options > 0 && <span> · {c.server_options} server dari TokoVoucher</span>}</div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              );
            })}

            <label className="flex items-start gap-2 text-sm">
              <input type="checkbox" checked={activeNow} onChange={e => setActiveNow(e.target.checked)} className="mt-1" />
              <span>Langsung aktifkan di aplikasi<br /><span className="text-muted text-xs">Biarkan mati dulu. TokoVoucher tidak memberi tahu kolom input tiap game (Zone/Server ID), jadi kolomnya tebakan. Cek dulu lalu aktifkan, supaya pesanan tidak gagal.</span></span>
            </label>
            <button onClick={importGames} disabled={!!busy} className="btn-primary w-full flex items-center justify-center gap-2">
              {busy === 'import' ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />} Impor {Object.values(picked).filter(Boolean).length || ''} game terpilih
            </button>
          </div>
        )}

        {found?.similar?.length > 0 && (
          <div className="text-xs text-muted">
            Tidak ditawarkan karena namanya mirip game yang sudah ada (hubungkan lewat tombol "Pakai" di hasil Preview): {found.similar.map(s => `${s.name} ≈ ${s.mirip}`).join(', ')}
          </div>
        )}
        {found?.skipped_categories?.length > 0 && (
          <details>
            <summary className="text-xs text-muted cursor-pointer">Kategori TokoVoucher yang dilewati ({found.skipped_categories.length})</summary>
            <div className="mt-1 text-xs text-muted space-y-0.5">
              {found.skipped_categories.map(c => <div key={c.name} className="flex justify-between"><span>{c.name}</span><span>{c.products} produk</span></div>)}
            </div>
          </details>
        )}
      </div>

      {/* Daftar game: foto & margin khusus */}
      <div className="font-semibold mb-2">Foto & margin per game</div>
      {loading ? (
        <div className="flex justify-center py-8"><Loader2 className="animate-spin text-muted" /></div>
      ) : (
        <div className="space-y-2">
          {games.map(g => {
            const e = edits[g.id];
            const dirty = !!e;
            const pct = e ? e.pct : (g.margin.custom_percent ?? '');
            const flat = e ? e.flat : (g.margin.custom_flat ?? '');
            return (
              <div key={g.id} className="card p-3">
                <div className="flex items-center gap-3">
                  <label className="relative w-14 h-14 rounded-lg bg-card overflow-hidden flex-shrink-0 flex items-center justify-center cursor-pointer">
                    {g.image_url ? <img src={`${g.image_url}${g.image_url.includes('?') ? '&' : '?'}v=${bust}`} alt="" className="w-full h-full object-cover" /> : <Upload size={18} className="text-muted" />}
                    {uploadingId === g.id && <div className="absolute inset-0 bg-black/60 flex items-center justify-center"><Loader2 size={16} className="animate-spin" /></div>}
                    <input type="file" accept="image/*" className="hidden" onChange={ev => { uploadPhoto(g, ev.target.files?.[0]); ev.target.value = ''; }} />
                  </label>
                  <div className="min-w-0 flex-1">
                    <div className="font-medium text-sm truncate">{g.name}</div>
                    <div className="text-muted text-xs">{g.products} produk · {g.category} · tap foto buat ganti</div>
                  </div>
                  <button onClick={() => saveGame(g.id, { enabled: !g.margin.enabled })}
                    title={g.margin.enabled ? 'Sinkron aktif, klik untuk matikan' : 'Sinkron dimatikan, klik untuk aktifkan'}
                    className={`w-10 h-5 rounded-full transition-colors flex-shrink-0 ${g.margin.enabled ? 'bg-primary' : 'bg-border'}`}>
                    <div className={`w-4 h-4 bg-white rounded-full mx-0.5 transition-transform ${g.margin.enabled ? 'translate-x-5' : 'translate-x-0'}`} />
                  </button>
                </div>
                <div className="flex items-end gap-2 mt-3">
                  <label className="flex-1">
                    <span className="text-[11px] text-muted">Margin % khusus</span>
                    <input inputMode="decimal" value={pct} placeholder={String(cfg.margin_percent)}
                      onChange={ev => setEdits(x => ({ ...x, [g.id]: { pct: ev.target.value, flat } }))} className="input-field py-1.5 text-sm" />
                  </label>
                  <label className="flex-1">
                    <span className="text-[11px] text-muted">Margin tetap (Rp) khusus</span>
                    <input inputMode="decimal" value={flat} placeholder={String(cfg.margin_flat)}
                      onChange={ev => setEdits(x => ({ ...x, [g.id]: { pct, flat: ev.target.value } }))} className="input-field py-1.5 text-sm" />
                  </label>
                  {dirty && <button onClick={() => saveGame(g.id, { margin_percent: e.pct === '' ? null : e.pct, margin_flat: e.flat === '' ? null : e.flat })} className="btn-primary text-xs px-3 py-2">Simpan</button>}
                </div>
                <div className="text-[11px] text-muted mt-1">Kosongkan = pakai margin semua game ({g.margin.percent}% + {rupiah(g.margin.flat)})</div>
                {g.server?.needs_list && <div className="text-xs text-amber-400 mt-2">Perlu isi daftar server sebelum game ini diaktifkan.</div>}
                <button onClick={() => openServer(g)} className="text-xs text-primary-glow mt-2 underline block">
                  {g.server?.options?.length ? `Pilihan server (${g.server.options.length})` : 'Atur pilihan server'}
                </button>
                {srvFor === g.id && (
                  <div className="mt-2 space-y-2">
                    <textarea value={srvText} onChange={ev => setSrvText(ev.target.value)} rows={6} placeholder={'Satu pilihan per baris, mis.\nAsia\nEurope\nTW/HK/MO'} className="input-field text-sm w-full font-mono" />
                    <div className="text-[11px] text-muted">Format: <code>nilai</code> atau <code>nilai|Label|Keterangan</code>. "Nilai" ikut dikirim ke TokoVoucher sebagai bagian target pesanan (user_id.nilai), jadi harus persis yang diminta TokoVoucher untuk game ini. Tes 1 order kecil dulu. Kosongkan semua untuk kembali ke kolom teks biasa.</div>
                    <div className="flex gap-2">
                      <button onClick={() => saveServer(g)} disabled={!!busy} className="btn-primary text-xs px-4 py-2">{busy === 'srv' ? <Loader2 size={13} className="animate-spin" /> : 'Simpan pilihan'}</button>
                      <button onClick={() => setSrvFor('')} className="text-muted text-xs">Batal</button>
                    </div>
                  </div>
                )}
                <button onClick={() => { setLinkFor(linkFor === g.id ? '' : g.id); setOpQuery(g.name); setOpResults(null); }} className="text-xs text-primary-glow mt-2 underline">
                  {g.products === 0 ? 'Hubungkan ke operator TokoVoucher' : 'Ganti operator TokoVoucher'}
                </button>
                {linkFor === g.id && (
                  <div className="mt-2 space-y-2">
                    <div className="flex gap-2">
                      <input value={opQuery} onChange={ev => setOpQuery(ev.target.value)} onKeyDown={ev => { if (ev.key === 'Enter') searchOperators(); }} placeholder="Cari nama di TokoVoucher, mis. free fire" className="input-field py-1.5 text-sm flex-1" />
                      <button onClick={searchOperators} disabled={!!busy} className="btn-secondary text-xs px-3">{busy === 'ops' ? <Loader2 size={13} className="animate-spin" /> : 'Cari'}</button>
                    </div>
                    {opResults && opResults.length === 0 && <div className="text-xs text-muted">Tidak ketemu. Coba kata lain (mis. "ff", "garena", "max").</div>}
                    {opResults?.map(o => (
                      <button key={o.id} onClick={() => linkOperator(g.id, o.id)} className="w-full text-left bg-card rounded-lg px-3 py-2 text-sm flex justify-between gap-3">
                        <span className="truncate">{o.name}<span className="text-muted text-xs"> · {o.category}</span></span>
                        <span className="text-muted text-xs flex-shrink-0">{o.products} produk</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function PpobTab() {
  const [view, setView] = useState('produk');
  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-2xl font-bold mb-4">PPOB</h1>
      <div className="flex gap-2 mb-5">
        {[['produk', 'Produk'], ['impor', 'Impor dari TokoVoucher']].map(([id, label]) => (
          <button key={id} onClick={() => setView(id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${view === id ? 'bg-primary text-white' : 'bg-card text-muted hover:text-white'}`}>
            {label}
          </button>
        ))}
      </div>
      {view === 'produk' ? <PpobProducts onGoImport={() => setView('impor')} /> : <PpobImport />}
    </div>
  );
}

function PpobProducts({ onGoImport }) {
  const [groups, setGroups] = useState([]);
  const [group, setGroup] = useState('');
  const [q, setQ] = useState('');
  const [debouncedQ, setDebouncedQ] = useState('');
  const [page, setPage] = useState(1);
  const [data, setData] = useState({ products: [], pagination: { total: 0, pages: 1 } });
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // { id, value }
  const [savingId, setSavingId] = useState('');
  const rupiah = n => 'Rp ' + Number(n || 0).toLocaleString('id-ID');

  useEffect(() => {
    const t = setTimeout(() => { setDebouncedQ(q.trim()); setPage(1); }, 350);
    return () => clearTimeout(t);
  }, [q]);

  async function load(withGroups) {
    setLoading(true);
    const params = new URLSearchParams({ page: String(page), limit: '30' });
    if (group) params.set('group', group);
    if (debouncedQ) params.set('q', debouncedQ);
    if (withGroups) params.set('groups', '1');
    const res = await fetch(`/api/admin/ppob/products?${params}`, { credentials: 'include' }).then(r => r.json()).catch(() => null);
    if (!res?.success) { toast.error(res?.message || 'Gagal memuat produk PPOB'); setLoading(false); return; }
    setData(res);
    if (res.groups) setGroups(res.groups);
    setLoading(false);
  }

  useEffect(() => { load(groups.length === 0); }, [group, debouncedQ, page]);

  async function save(p, patch, force) {
    setSavingId(p.id);
    const res = await fetch('/api/admin/ppob/products', {
      method: 'PUT', credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: p.id, ...patch, ...(force ? { force: true } : {}) }),
    }).then(r => r.json()).catch(() => null);
    setSavingId('');
    if (res?.code === 'below_cost') {
      if (window.confirm(res.message + '\nTetap simpan?')) return save(p, patch, true);
      return;
    }
    if (!res?.success) { toast.error(res?.message || 'Gagal menyimpan'); return; }
    toast.success('Tersimpan');
    setEditing(null);
    load(true);
  }

  const totalAll = groups.reduce((n, g) => n + g.total, 0);
  const { products, pagination } = data;

  return (
    <div>
      {/* Grup */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-3">
        {[{ game_id: '', name: 'Semua', total: totalAll }, ...groups].map(g => (
          <button key={g.game_id || 'all'} onClick={() => { setGroup(g.game_id); setPage(1); }}
            className={`px-3 py-1.5 rounded-full text-xs whitespace-nowrap transition-colors ${group === g.game_id ? 'bg-primary text-white' : 'bg-card text-muted hover:text-white'}`}>
            {g.name} <span className="opacity-70">{g.total}</span>
          </button>
        ))}
      </div>

      {/* Cari */}
      <div className="relative mb-4">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Cari nama atau kode produk..." className="input-field pl-10" />
      </div>

      {loading && products.length === 0 ? (
        <div className="flex justify-center py-10"><Loader2 className="animate-spin text-muted" /></div>
      ) : products.length === 0 ? (
        <div className="card p-6 text-center text-muted text-sm">
          {groups.length === 0 ? (
            <>Belum ada produk PPOB.<br /><button onClick={onGoImport} className="text-primary-glow underline mt-2">Impor dari TokoVoucher dulu</button></>
          ) : 'Tidak ada produk yang cocok.'}
        </div>
      ) : (
        <div className={`space-y-2 ${loading ? 'opacity-60' : ''}`}>
          {products.map(p => {
            const margin = p.modal > 0 ? Math.round(((p.price - p.modal) / p.modal) * 1000) / 10 : null;
            const isEditing = editing?.id === p.id;
            return (
              <div key={p.id} className="card p-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="font-medium text-sm truncate">{p.name}</div>
                    <div className="text-muted text-xs truncate">{p.tv_code} · {p.publisher || '-'}</div>

                    {p.is_postpaid ? (
                      <div className="text-xs text-muted mt-1">Tagihan: nominal dari inquiry, diatur otomatis</div>
                    ) : isEditing ? (
                      <div className="flex items-center gap-2 mt-2">
                        <input inputMode="numeric" autoFocus value={editing.value}
                          onChange={e => setEditing({ id: p.id, value: e.target.value.replace(/[^0-9]/g, '') })}
                          onKeyDown={e => { if (e.key === 'Enter') save(p, { price: Number(editing.value) }); if (e.key === 'Escape') setEditing(null); }}
                          className="input-field w-32 py-1.5" />
                        <button onClick={() => save(p, { price: Number(editing.value) })} disabled={savingId === p.id || !editing.value}
                          className="btn-primary text-xs px-3 py-1.5">{savingId === p.id ? <Loader2 size={13} className="animate-spin" /> : 'Simpan'}</button>
                        <button onClick={() => setEditing(null)} className="text-muted text-xs">Batal</button>
                      </div>
                    ) : (
                      <button onClick={() => setEditing({ id: p.id, value: String(p.price) })} className="text-left mt-1">
                        <span className="text-xs text-muted">Modal {rupiah(p.modal)} → </span>
                        <span className="font-semibold text-sm">{rupiah(p.price)}</span>
                        {margin !== null && <span className={`text-xs ml-1 ${margin < 0 ? 'text-red-400' : 'text-muted'}`}>({margin}%)</span>}
                        <Pencil size={12} className="inline ml-1.5 text-muted" />
                      </button>
                    )}
                    {!p.tv_active && <span className="badge badge-danger mt-1 inline-block">Ditutup TokoVoucher</span>}
                  </div>

                  {!p.is_postpaid && (
                    <button onClick={() => save(p, { is_active: !p.is_active })} disabled={savingId === p.id}
                      title={p.is_active ? 'Aktif, klik untuk matikan' : 'Nonaktif, klik untuk nyalakan'}
                      className={`w-10 h-5 rounded-full transition-colors flex-shrink-0 mt-1 ${p.is_active ? 'bg-primary' : 'bg-border'}`}>
                      <div className={`w-4 h-4 bg-white rounded-full mx-0.5 transition-transform ${p.is_active ? 'translate-x-5' : 'translate-x-0'}`} />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Halaman */}
      {pagination.pages > 1 && (
        <div className="flex items-center justify-between mt-4 text-sm">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page <= 1 || loading} className="btn-secondary px-3 py-1.5 flex items-center gap-1 text-xs"><ChevronLeft size={14} /> Sebelumnya</button>
          <span className="text-muted text-xs">Halaman {page} dari {pagination.pages} · {pagination.total} produk</span>
          <button onClick={() => setPage(p => Math.min(pagination.pages, p + 1))} disabled={page >= pagination.pages || loading} className="btn-secondary px-3 py-1.5 flex items-center gap-1 text-xs">Berikutnya <ChevronRight size={14} /></button>
        </div>
      )}
    </div>
  );
}

function PpobImport() {
  const [form, setForm] = useState({ margin_percent: '3', margin_flat: '0', round_to: '100', update_prices: false });
  const [busy, setBusy] = useState('');
  const [result, setResult] = useState(null);
  const rupiah = n => 'Rp ' + Number(n || 0).toLocaleString('id-ID');

  async function run(preview) {
    if (!preview && !window.confirm('Impor produk ke database sekarang? Produk yang sudah ada tidak dihapus.')) return;
    setBusy(preview ? 'preview' : 'import');
    try {
      const res = await fetch('/api/admin/ppob/import', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, preview }),
      });
      const data = await res.json().catch(() => null);
      if (res.status === 401) toast.error('Sesi admin habis, login lagi');
      else if (!data) toast.error(`Server membalas tidak valid (HTTP ${res.status})`);
      else {
        setResult(data);
        if (!data.success) toast.error(data.message || 'Gagal');
        else toast.success(preview ? 'Preview selesai' : `Impor selesai: ${data.inserted} produk baru`);
      }
    } catch (e) {
      toast.error('Gagal menghubungi server');
    }
    setBusy('');
  }

  const field = (key, label, hint) => (
    <label className="block">
      <span className="text-sm font-medium">{label}</span>
      <input inputMode="decimal" value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} className="input-field mt-1" />
      <span className="text-muted text-xs">{hint}</span>
    </label>
  );

  return (
    <div className="max-w-xl">
      <p className="text-muted text-sm mb-5">
        Impor pulsa, paket data, token PLN, e-wallet, voucher hiburan, dan tagihan dari TokoVoucher ke tabel produk
        (game_id <code>ppob-*</code>). Mulai dari <b>Preview</b> dulu, tidak ada data yang ditulis.
      </p>

      <div className="card p-4 space-y-3 mb-4">
        {field('margin_percent', 'Margin (%)', 'Ditambahkan ke harga modal, mis. 3')}
        {field('margin_flat', 'Margin tetap (Rp)', 'Ditambahkan setelah margin %, mis. 0 atau 500')}
        {field('round_to', 'Pembulatan ke atas (Rp)', 'Harga jual dibulatkan ke kelipatan ini, mis. 100')}
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" checked={form.update_prices} onChange={e => setForm(f => ({ ...f, update_prices: e.target.checked }))} className="mt-1" />
          <span>Perbarui harga produk yang SUDAH ada<br /><span className="text-muted text-xs">Biarkan mati kalau lo pernah ubah harga manual, supaya tidak tertimpa.</span></span>
        </label>
      </div>

      <div className="flex gap-3 mb-4">
        <button onClick={() => run(true)} disabled={!!busy} className="btn-secondary flex-1 flex items-center justify-center gap-2">
          {busy === 'preview' ? <Loader2 size={16} className="animate-spin" /> : <Eye size={16} />} Preview
        </button>
        <button onClick={() => run(false)} disabled={!!busy} className="btn-primary flex-1 flex items-center justify-center gap-2">
          {busy === 'import' ? <Loader2 size={16} className="animate-spin" /> : <Download size={16} />} Impor
        </button>
      </div>

      {result && !result.groups && !result.success && (
        <div className="card p-3 text-sm text-red-400 mb-4">{result.message}</div>
      )}

      {result?.groups && (
        <div className="card p-4 space-y-3">
          <div className="font-semibold">
            {result.mode === 'import'
              ? `Selesai: ${result.inserted} baru, ${result.updated} diperbarui, ${result.unchanged} tetap`
              : `Preview: ${result.to_import} produk siap diimpor (dari ${result.tokovoucher?.total_tv} produk TokoVoucher)`}
          </div>
          {result.errors?.length > 0 && <div className="text-red-400 text-xs">{result.errors.join(' | ')}</div>}
          <div className="divide-y divide-border">
            {Object.entries(result.groups).map(([id, g]) => (
              <div key={id} className="py-2 text-sm">
                <div className="flex justify-between">
                  <span className="font-medium">{g.name}{g.postpaid ? ' (pascabayar)' : ''}</span>
                  <span className="text-muted">{g.total} produk</span>
                </div>
                <div className="text-muted text-xs">{id}</div>
                {g.sample.map(s => (
                  <div key={s.code} className="text-xs text-muted flex justify-between gap-3">
                    <span className="truncate">{s.code} · {s.name}</span>
                    <span className="flex-shrink-0">{g.postpaid ? 'nominal via inquiry' : `${rupiah(s.modal)} → ${rupiah(s.jual)}`}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <details>
            <summary className="text-sm cursor-pointer">Kategori di TokoVoucher ({result.categories_seen?.length})</summary>
            <div className="mt-2 text-xs text-muted space-y-0.5">
              {result.categories_seen?.map(c => (
                <div key={c.nama} className="flex justify-between"><span>{c.nama}</span><span>{c.ppob}/{c.total} masuk PPOB</span></div>
              ))}
            </div>
          </details>
        </div>
      )}
    </div>
  );
}

function ApiTab() {
  const [keys, setKeys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [label, setLabel] = useState('');
  const [saving, setSaving] = useState(false);
  const [newKey, setNewKey] = useState(null); // key yang baru dibuat, ditampilkan sekali
  const [copiedKey, setCopiedKey] = useState('');
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [copiedAll, setCopiedAll] = useState(false);

  const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    const res = await fetch('/api/admin/api-keys', { credentials: 'include' }).then(r => r.json());
    setKeys(res.keys || []);
    setLoading(false);
  }

  async function handleCreate(e) {
    e.preventDefault();
    if (!label.trim()) { toast.error('Nama/label wajib diisi'); return; }
    setSaving(true);
    try {
      const res = await fetch('/api/admin/api-keys', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ label }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success('API key dibuat');
        setNewKey(data.key.key);
        setLabel('');
        setShowAdd(false);
        load();
      } else toast.error(data.message || 'Gagal membuat key');
    } catch (e) { toast.error('Terjadi kesalahan'); }
    finally { setSaving(false); }
  }

  async function toggleActive(k) {
    await fetch('/api/admin/api-keys', {
      method: 'PUT', credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: k.id, is_active: !k.is_active }),
    });
    load();
  }

  async function deleteKey(id) {
    if (!confirm('Hapus API key ini? App yang pakai key ini akan langsung berhenti bisa akses.')) return;
    await fetch(`/api/admin/api-keys?id=${id}`, { method: 'DELETE', credentials: 'include' });
    toast.success('API key dihapus');
    load();
  }

  function copy(text, setter) {
    navigator.clipboard.writeText(text);
    setter(true);
    toast.success('Disalin!');
    setTimeout(() => setter(false), 2000);
  }

  const endpoints = [
    { method: 'GET', path: '/api/app/games', desc: 'List semua game aktif' },
    { method: 'GET', path: '/api/app/products?game_id=xxx', desc: 'List produk sebuah game (kosongkan game_id buat "Produk Lainnya")' },
    { method: 'GET', path: '/api/app/zyarena?category_id=xxx&q=xxx&page=1&limit=20', desc: 'List produk ZyArena (filter kategori, cari judul, paginasi)' },
    { method: 'GET', path: '/api/app/zyarena/xxx', desc: 'Detail satu produk ZyArena + foto-fotonya' },
    { method: 'GET', path: '/api/app/zyarena/categories', desc: 'List kategori ZyArena' },
    { method: 'POST', path: '/api/app/auth/register', desc: 'Daftar akun: kirim OTP WhatsApp (name, email, phone, password, confirmPassword, referral_code?)' },
    { method: 'POST', path: '/api/app/auth/verify-register', desc: 'Verifikasi OTP daftar (phone, code) -> balikin token' },
    { method: 'POST', path: '/api/app/auth/login', desc: 'Login: kirim OTP WhatsApp (identifier nama/email, password, phone)' },
    { method: 'POST', path: '/api/app/auth/verify-login', desc: 'Verifikasi OTP login (phone, code) -> balikin token' },
    { method: 'GET', path: '/api/app/auth/me', desc: 'Profil akun (header Authorization: Bearer <token>)' },
    { method: 'POST', path: '/api/app/auth/pin/setup', desc: 'Buat/ganti PIN 6 digit (pin, current_pin kalau ganti) - butuh Bearer token' },
    { method: 'POST', path: '/api/app/auth/pin/verify', desc: 'Cek PIN (pin) -> balikin saldo. Salah 5x dikunci 15 menit - butuh Bearer token' },
    { method: 'GET', path: '/api/app/leaderboard?type=buyers&period=all&limit=10&only_members=0', desc: 'Peringkat per akun (type=buyers|topups, period=all|month|week, only_members=1 = tanpa tamu)' },
    { method: 'GET', path: '/api/app/vouchers', desc: 'List voucher aktif yang belum kedaluwarsa (is_public=false disembunyikan)' },
    { method: 'GET', path: '/api/app/ppob/tagihan?game_id=ppob-tagihan-pln', desc: 'Daftar produk tagihan pascabayar (game_id opsional) -> id dipakai di inquiry' },
    { method: 'POST', path: '/api/app/ppob/inquiry', desc: 'Cek tagihan pascabayar PLN/PDAM/BPJS/internet (product_id, customer_no). Nominal dihitung server' },
    { method: 'POST', path: '/api/app/ppob/bayar', desc: 'Bayar tagihan dari hasil inquiry (inquiry_id, user_email, payment_method?) -> data pembayaran' },
    { method: 'POST', path: '/api/app/ppob/cek-pelanggan', desc: 'Cek nama pelanggan PLN token / e-wallet (type, number). Belum tersedia: balas supported:false' },
    { method: 'GET', path: '/api/app/flash-sales', desc: 'List ZySale yang lagi aktif' },
    { method: 'GET', path: '/api/app/banners', desc: 'List banner beranda' },
    { method: 'GET', path: '/api/app/notifications', desc: 'List notifikasi terbaru' },
    { method: 'POST', path: '/api/app/orders/create', desc: 'Buat pesanan + transaksi pembayaran Pakasir' },
    { method: 'GET', path: '/api/app/orders/check?id=xxx', desc: 'Cek status pesanan (atau ?email=xxx buat riwayat)' },
    { method: 'POST', path: '/api/app/orders/cancel', desc: 'Batalkan pesanan pending' },
    { method: 'POST', path: '/api/app/cekid-game', desc: 'Cek ID/nickname game' },
    { method: 'POST', path: '/api/app/chat/start', desc: 'Mulai sesi live chat' },
    { method: 'POST', path: '/api/app/chat/send', desc: 'Kirim pesan chat (teks/gambar/VN)' },
    { method: 'GET', path: '/api/app/chat/messages?session_id=xxx', desc: 'Ambil pesan chat (polling)' },
    { method: 'POST', path: '/api/app/chat/upload', desc: 'Upload gambar/voice note buat chat' },
  ];

  // ---- Salin semua endpoint (format rapi, siap ditempel ke catatan / chat / dokumentasi) ----
  async function writeClipboard(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) { /* lanjut ke cara cadangan */ }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '0';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  const GROUP_ORDER = ['Game & Produk', 'ZyArena', 'Akun (Login & Daftar)', 'Peringkat', 'Voucher', 'PPOB', 'Beranda & Info', 'Pesanan', 'Live Chat'];

  function endpointGroup(path) {
    if (path.startsWith('/api/app/auth')) return 'Akun (Login & Daftar)';
    if (path.startsWith('/api/app/zyarena')) return 'ZyArena';
    if (path.startsWith('/api/app/leaderboard')) return 'Peringkat';
    if (path.startsWith('/api/app/vouchers')) return 'Voucher';
    if (path.startsWith('/api/app/ppob')) return 'PPOB';
    if (path.startsWith('/api/app/orders')) return 'Pesanan';
    if (path.startsWith('/api/app/chat')) return 'Live Chat';
    if (/^\/api\/app\/(flash-sales|banners|notifications)/.test(path)) return 'Beranda & Info';
    return 'Game & Produk';
  }

  function buildEndpointText() {
    const lines = [
      'ZYFAY APP API',
      `Base URL : ${baseUrl}`,
      'Header   : x-api-key: <API_KEY>',
      '           Authorization: Bearer <TOKEN>  (khusus endpoint akun yang butuh login)',
      `Total    : ${endpoints.length} endpoint`,
      '',
    ];
    GROUP_ORDER.forEach(group => {
      const items = endpoints.filter(e => endpointGroup(e.path) === group);
      if (!items.length) return;
      lines.push(`== ${group.toUpperCase()} ==`);
      items.forEach(e => {
        lines.push(`${e.method.padEnd(5)} ${e.path}`);
        lines.push(`      ${e.desc}`);
      });
      lines.push('');
    });
    return lines.join('\n').trim() + '\n';
  }

  async function copyAllEndpoints() {
    const ok = await writeClipboard(buildEndpointText());
    if (!ok) { toast.error('Gagal menyalin, coba lagi'); return; }
    setCopiedAll(true);
    toast.success(`${endpoints.length} endpoint disalin!`);
    setTimeout(() => setCopiedAll(false), 2000);
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-2">API & App</h1>
      <p className="text-muted text-sm mb-6">
        Buat API key buat dipakai di aplikasi native kamu (non-webview). Semua endpoint di bawah butuh header <code className="bg-card px-1.5 py-0.5 rounded text-primary-glow">x-api-key</code>.
      </p>

      {/* Base URL */}
      <div className="card p-4 mb-6">
        <div className="text-sm font-semibold mb-2">Base URL</div>
        <div className="flex items-center gap-2 bg-card-hover rounded-xl p-3 border border-border">
          <span className="font-mono text-sm flex-1 truncate">{baseUrl}</span>
          <button onClick={() => copy(baseUrl, setCopiedUrl)} className="text-muted hover:text-white flex-shrink-0">
            {copiedUrl ? <Check size={16} className="text-emerald-400" /> : <Upload size={16} className="rotate-90" />}
          </button>
        </div>
      </div>

      {/* API Keys */}
      <div className="flex items-center justify-between mb-3">
        <div className="font-semibold">API Keys</div>
        <button onClick={() => setShowAdd(true)} className="btn-primary text-sm">
          <Plus size={16} /> Buat Key Baru
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-8"><Loader2 size={24} className="animate-spin text-primary" /></div>
      ) : (
        <div className="space-y-2 mb-8">
          {keys.map(k => (
            <div key={k.id} className="card p-4 flex items-center gap-3">
              <div className="w-9 h-9 bg-primary/15 rounded-lg flex items-center justify-center flex-shrink-0">
                <Key size={15} className="text-primary-glow" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <div className="font-medium text-sm">{k.label}</div>
                  {!k.is_active && <span className="badge badge-danger">Nonaktif</span>}
                </div>
                <div className="font-mono text-xs text-muted truncate">
                  {k.key.slice(0, 12)}••••••••{k.key.slice(-4)}
                </div>
                <div className="text-muted/60 text-[11px] mt-0.5">
                  {k.last_used_at ? `Terakhir dipakai ${new Date(k.last_used_at).toLocaleString('id-ID')}` : 'Belum pernah dipakai'}
                </div>
              </div>
              <div className="flex gap-1.5 flex-shrink-0">
                <button onClick={() => copy(k.key, setCopiedKey)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-primary/20 hover:text-primary-glow transition-colors" title="Salin key">
                  {copiedKey === k.key ? <Check size={14} className="text-emerald-400" /> : <Upload size={14} className="rotate-90" />}
                </button>
                <button onClick={() => toggleActive(k)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-primary/20 hover:text-primary-glow transition-colors" title={k.is_active ? 'Nonaktifkan' : 'Aktifkan'}>
                  {k.is_active ? <Eye size={14} /> : <EyeOff size={14} />}
                </button>
                <button onClick={() => deleteKey(k.id)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-red-500/20 hover:text-red-400 transition-colors" title="Hapus">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
          {keys.length === 0 && (
            <div className="card p-8 text-center text-muted">
              <Key size={32} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">Belum ada API key</p>
            </div>
          )}
        </div>
      )}

      {/* Endpoint docs */}
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="font-semibold flex items-center gap-2"><Code size={16} /> Daftar Endpoint <span className="text-muted text-xs font-normal">({endpoints.length})</span></div>
        <button onClick={copyAllEndpoints} className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-primary/15 text-primary-glow hover:bg-primary/25 transition-colors flex-shrink-0">
          {copiedAll ? <><Check size={14} /> Tersalin</> : <><Copy size={14} /> Salin semua</>}
        </button>
      </div>
      <div className="card overflow-hidden mb-6">
        {endpoints.map((e, i) => (
          <div key={i} className={`p-3.5 flex items-start gap-3 ${i !== endpoints.length - 1 ? 'border-b border-border' : ''}`}>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md flex-shrink-0 mt-0.5 ${
              e.method === 'GET' ? 'bg-emerald-500/15 text-emerald-400' : 'bg-sky-500/15 text-sky-400'
            }`}>
              {e.method}
            </span>
            <div className="min-w-0">
              <div className="font-mono text-xs text-white break-all">{e.path}</div>
              <div className="text-muted text-xs mt-0.5">{e.desc}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="card p-4 bg-primary/5 border-primary/20">
        <div className="text-sm font-semibold mb-2">Contoh Request</div>
        <pre className="bg-card rounded-xl p-3 text-xs text-muted overflow-x-auto font-mono">
{`curl -X GET '${baseUrl}/api/app/games' \\
  -H 'x-api-key: ZYFAY_API_KEY_KAMU'`}
        </pre>
      </div>

      {/* Create key modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={() => setShowAdd(false)}>
          <form onSubmit={handleCreate} className="bg-surface border border-border rounded-2xl w-full max-w-sm overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-border">
              <h3 className="font-display font-bold text-lg">Buat API Key</h3>
              <button type="button" onClick={() => setShowAdd(false)} className="text-muted hover:text-white"><X size={18} /></button>
            </div>
            <div className="p-5">
              <label className="block text-sm font-medium mb-1">Nama / Label</label>
              <input value={label} onChange={e => setLabel(e.target.value)} className="input-field" placeholder="Aplikasi Android Zyfay" autoFocus />
            </div>
            <div className="flex gap-3 p-5 border-t border-border">
              <button type="button" onClick={() => setShowAdd(false)} className="btn-secondary flex-1">Batal</button>
              <button type="submit" disabled={saving} className="btn-primary flex-1">
                {saving ? <Loader2 size={16} className="animate-spin" /> : <><Key size={16} /> Buat</>}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Show newly created key once */}
      {newKey && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={() => setNewKey(null)}>
          <div className="bg-surface border border-primary/40 rounded-2xl w-full max-w-sm overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="p-5 text-center">
              <div className="w-12 h-12 bg-primary/15 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Key size={22} className="text-primary-glow" />
              </div>
              <h3 className="font-display font-bold text-lg mb-1">API Key Dibuat!</h3>
              <p className="text-muted text-sm mb-4">Salin sekarang — key ini akan tersembunyi setelah ditutup.</p>
              <div className="flex items-center gap-2 bg-card-hover rounded-xl p-3 border border-primary/40 mb-4">
                <span className="font-mono text-xs flex-1 break-all text-left">{newKey}</span>
              </div>
              <button onClick={() => copy(newKey, setCopiedKey)} className="btn-primary w-full mb-2">
                {copiedKey === newKey ? <><Check size={16} /> Tersalin</> : <><Upload size={16} className="rotate-90" /> Salin Key</>}
              </button>
              <button onClick={() => setNewKey(null)} className="btn-secondary w-full">Selesai</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// SPONSOR TAB — Sponsor/partner management
// ============================================================
function SponsorTab() {
  const [sponsors, setSponsors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | 'add' | sponsor object

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    const res = await fetch('/api/admin/sponsors', { credentials: 'include' }).then(r => r.json());
    setSponsors(res.sponsors || []);
    setLoading(false);
  }

  async function deleteSponsor(id) {
    if (!confirm('Hapus sponsor ini?')) return;
    await fetch(`/api/admin/sponsors?id=${id}`, { method: 'DELETE', credentials: 'include' });
    toast.success('Sponsor dihapus');
    load();
  }

  async function toggleActive(s) {
    await fetch('/api/admin/sponsors', {
      method: 'PUT', credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: s.id, title: s.title, description: s.description, link_url: s.link_url,
        image_url: s.image_url, sort_order: s.sort_order, is_active: !s.is_active }),
    });
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold">Sponsor</h1>
        <button onClick={() => setModal('add')} className="btn-primary text-sm">
          <Plus size={16} /> Tambah Sponsor
        </button>
      </div>
      <p className="text-muted text-sm mb-6 -mt-4">
        Muncul di beranda sebagai bagian "Didukung & Disponsori Oleh".
      </p>

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 size={28} className="animate-spin text-primary" /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {sponsors.map(s => (
            <div key={s.id} className="card p-4">
              <div className="flex gap-3">
                <div className="w-14 h-14 bg-card-hover rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center">
                  {s.image_url
                    ? <img src={s.image_url} alt={s.title} className="w-full h-full object-cover" />
                    : <Award size={22} className="text-muted" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm truncate">{s.title}</div>
                  {s.description && <div className="text-muted text-xs mt-0.5 line-clamp-2">{s.description}</div>}
                  {s.link_url && (
                    <div className="flex items-center gap-1 text-primary-glow text-xs mt-1 truncate">
                      <LinkIcon size={11} /> <span className="truncate">{s.link_url}</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <span className={s.is_active ? 'badge-success badge' : 'badge-danger badge'}>{s.is_active ? 'Aktif' : 'Nonaktif'}</span>
                <span className="text-muted text-xs">Urutan: {s.sort_order}</span>
              </div>
              <div className="flex gap-2 mt-3">
                <button onClick={() => toggleActive(s)} className="btn-secondary flex-1 text-xs py-2">
                  {s.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                </button>
                <button onClick={() => setModal(s)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-primary/20 hover:text-primary-glow transition-colors flex-shrink-0">
                  <Pencil size={14} />
                </button>
                <button onClick={() => deleteSponsor(s.id)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-red-500/20 hover:text-red-400 transition-colors flex-shrink-0">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
          {sponsors.length === 0 && (
            <div className="col-span-full text-center py-12 text-muted">
              <Award size={40} className="mx-auto mb-3 opacity-30" />
              <p>Belum ada sponsor ditambahkan</p>
            </div>
          )}
        </div>
      )}

      {modal && (
        <SponsorModal
          sponsor={modal === 'add' ? null : modal}
          onClose={() => setModal(null)}
          onSaved={() => { setModal(null); load(); }}
        />
      )}
    </div>
  );
}

function SponsorModal({ sponsor, onClose, onSaved }) {
  const isEdit = !!sponsor;
  const [form, setForm] = useState({
    title: sponsor?.title || '',
    description: sponsor?.description || '',
    link_url: sponsor?.link_url || '',
    sort_order: sponsor?.sort_order || 0,
    is_active: sponsor?.is_active !== false,
    image_url: sponsor?.image_url || '',
  });
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState(sponsor?.image_url || '');
  const [saving, setSaving] = useState(false);

  function handleImageChange(e) {
    const file = e.target.files[0];
    if (!file) return;
    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  }

  function removeImage() {
    setImageFile(null);
    setPreview('');
    setForm(f => ({ ...f, image_url: '' }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) { toast.error('Judul wajib diisi'); return; }
    setSaving(true);
    try {
      const payload = { ...form };
      if (imageFile) {
        payload.image_base64 = await compressImage(imageFile, 500, 500, 0.85);
        payload.image_name = imageFile.name.replace(/\.\w+$/, '') + '.jpg';
      }
      const res = await fetch('/api/admin/sponsors', {
        method: isEdit ? 'PUT' : 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(isEdit ? { ...payload, id: sponsor.id } : payload),
      });
      const data = await res.json();
      if (data.success) { toast.success(isEdit ? 'Sponsor diperbarui' : 'Sponsor ditambahkan'); onSaved(); }
      else toast.error(data.message || 'Gagal menyimpan');
    } catch (e) { toast.error('Terjadi kesalahan'); }
    finally { setSaving(false); }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <form onSubmit={handleSubmit} className="bg-surface border border-border rounded-2xl w-full max-w-md overflow-hidden max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h3 className="font-display font-bold text-lg">{isEdit ? 'Edit Sponsor' : 'Tambah Sponsor'}</h3>
          <button type="button" onClick={onClose} className="text-muted hover:text-white"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Logo / Foto (opsional)</label>
            <div className="flex items-center gap-3">
              <label className="w-16 h-16 bg-card-hover rounded-xl overflow-hidden cursor-pointer flex items-center justify-center border border-dashed border-border hover:border-primary/50 transition-colors flex-shrink-0">
                {preview
                  ? <img src={preview} alt="preview" className="w-full h-full object-cover" />
                  : <Upload size={18} className="text-muted" />}
                <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
              </label>
              <div className="text-muted text-xs flex-1">
                Boleh dikosongkan kalau sponsor gak punya logo.
                {preview && (
                  <button type="button" onClick={removeImage} className="block text-red-400 hover:text-red-300 mt-1">
                    Hapus foto
                  </button>
                )}
              </div>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Judul</label>
            <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="input-field" placeholder="Nama sponsor / partner" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Deskripsi (opsional)</label>
            <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} className="input-field h-20 resize-none" placeholder="Deskripsi singkat tentang sponsor ini" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Link (opsional)</label>
            <input value={form.link_url} onChange={e => setForm(f => ({ ...f, link_url: e.target.value }))} className="input-field" placeholder="https://sponsor.com" />
            <p className="text-muted text-xs mt-1">Kalau diisi, kartu sponsor jadi bisa diklik dan tampil tombol "Kunjungi".</p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Urutan Tampil</label>
            <input type="number" value={form.sort_order} onChange={e => setForm(f => ({ ...f, sort_order: e.target.value }))} className="input-field" />
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setForm(f => ({ ...f, is_active: !f.is_active }))} className={`w-10 h-5 rounded-full transition-colors ${form.is_active ? 'bg-primary' : 'bg-border'}`}>
              <div className={`w-4 h-4 bg-white rounded-full mx-0.5 transition-transform ${form.is_active ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
            <span className="text-sm">Aktif</span>
          </div>
        </div>
        <div className="flex gap-3 p-5 border-t border-border">
          <button type="button" onClick={onClose} className="btn-secondary flex-1">Batal</button>
          <button type="submit" disabled={saving} className="btn-primary flex-1">
            {saving ? <><Loader2 size={16} className="animate-spin" /> Menyimpan...</> : <><Check size={16} /> Simpan</>}
          </button>
        </div>
      </form>
    </div>
  );
}

// ============================================================
// PRODUK LAINNYA TAB — akun game, sosmed, dll (terpisah dari Produk topup)
// ============================================================
function ShopTab() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | 'add' | product object

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    const [pRes, cRes] = await Promise.all([
      fetch('/api/admin/shop-products', { credentials: 'include' }).then(r => r.json()),
      fetch('/api/admin/product-categories', { credentials: 'include' }).then(r => r.json()),
    ]);
    setProducts(pRes.products || []);
    setCategories(cRes.categories || []);
    setLoading(false);
  }

  async function deleteProduct(id) {
    if (!confirm('Hapus produk ini beserta semua fotonya?')) return;
    await fetch(`/api/admin/shop-products?id=${id}`, { method: 'DELETE', credentials: 'include' });
    toast.success('Produk dihapus');
    load();
  }

  async function toggleActive(p) {
    await fetch('/api/admin/shop-products', {
      method: 'PUT', credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: p.id, title: p.title, description: p.description, price: p.price,
        category_id: p.category_id, sort_order: p.sort_order, is_active: !p.is_active }),
    });
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h1 className="font-display text-2xl font-bold">Produk Lainnya</h1>
        <button onClick={() => setModal('add')} className="btn-primary text-sm">
          <Plus size={16} /> Tambah Produk
        </button>
      </div>
      <p className="text-muted text-sm mb-6">
        Akun game, jasa sosial media, dan produk lain di luar top up. Tampil di halaman publik "Produk Zyfay Lainnya", terpisah dari tab Produk (top up).
      </p>

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 size={28} className="animate-spin text-primary" /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {products.map(p => {
            const cover = p.shop_product_images?.[0]?.image_url;
            return (
              <div key={p.id} className="card overflow-hidden">
                <div className="aspect-video bg-card-hover flex items-center justify-center relative">
                  {cover
                    ? <img src={cover} alt={p.title} className="w-full h-full object-cover" />
                    : <Store size={24} className="text-muted" />}
                  {p.shop_product_images?.length > 1 && (
                    <span className="absolute bottom-2 right-2 bg-black/60 text-white text-[10px] font-medium px-2 py-0.5 rounded-full">
                      {p.shop_product_images.length} foto
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <div className="font-semibold text-sm truncate">{p.title}</div>
                  {p.product_categories?.name && (
                    <span className="badge badge-purple mt-1 inline-block">{p.product_categories.name}</span>
                  )}
                  <div className="text-primary-glow font-bold text-sm mt-1.5">Rp {p.price.toLocaleString('id-ID')}</div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={p.is_active ? 'badge-success badge' : 'badge-danger badge'}>{p.is_active ? 'Aktif' : 'Nonaktif'}</span>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button onClick={() => toggleActive(p)} className="btn-secondary flex-1 text-xs py-2">
                      {p.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                    </button>
                    <button onClick={() => setModal(p)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-primary/20 hover:text-primary-glow transition-colors flex-shrink-0">
                      <Pencil size={14} />
                    </button>
                    <button onClick={() => deleteProduct(p.id)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-red-500/20 hover:text-red-400 transition-colors flex-shrink-0">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
          {products.length === 0 && (
            <div className="col-span-full text-center py-12 text-muted">
              <Store size={40} className="mx-auto mb-3 opacity-30" />
              <p>Belum ada produk ditambahkan</p>
            </div>
          )}
        </div>
      )}

      {modal && (
        <ShopProductModal
          product={modal === 'add' ? null : modal}
          categories={categories}
          onCategoriesChange={setCategories}
          onClose={() => setModal(null)}
          onSaved={() => load()}
        />
      )}
    </div>
  );
}

function ShopProductModal({ product, categories, onCategoriesChange, onClose, onSaved }) {
  const [saved, setSaved] = useState(product); // begitu produk baru ke-create, isi ini biar masuk mode galeri
  const isEdit = !!saved;
  const [form, setForm] = useState({
    title: product?.title || '',
    description: product?.description || '',
    price: product?.price || '',
    category_id: product?.category_id || '',
    sort_order: product?.sort_order || 0,
    is_active: product?.is_active !== false,
  });
  const [images, setImages] = useState(product?.shop_product_images || []);
  const [newCatName, setNewCatName] = useState('');
  const [addingCat, setAddingCat] = useState(false);
  const [showManageCat, setShowManageCat] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingImg, setUploadingImg] = useState(false);
  const fileRef = useRef();

  async function handleAddCategory() {
    if (!newCatName.trim()) return;
    setAddingCat(true);
    try {
      const res = await fetch('/api/admin/product-categories', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newCatName.trim() }),
      });
      const data = await res.json();
      if (data.success) {
        onCategoriesChange(c => [...c, data.category]);
        setForm(f => ({ ...f, category_id: data.category.id }));
        setNewCatName('');
        toast.success('Kategori ditambahkan');
      } else toast.error(data.message || 'Gagal menambah kategori');
    } catch (e) { toast.error('Terjadi kesalahan'); }
    finally { setAddingCat(false); }
  }

  async function handleSaveDetails(e) {
    e.preventDefault();
    if (!form.title.trim()) { toast.error('Judul wajib diisi'); return; }
    setSaving(true);
    try {
      const res = await fetch('/api/admin/shop-products', {
        method: isEdit ? 'PUT' : 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(isEdit ? { ...form, id: saved.id } : form),
      });
      const data = await res.json();
      if (data.success) {
        toast.success(isEdit ? 'Detail produk disimpan' : 'Produk dibuat, sekarang tambahkan foto');
        setSaved(data.product);
        onSaved();
      } else toast.error(data.message || 'Gagal menyimpan');
    } catch (e) { toast.error('Terjadi kesalahan'); }
    finally { setSaving(false); }
  }

  async function handleAddImage(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !saved) return;
    setUploadingImg(true);
    try {
      const base64 = await compressImage(file, 1000, 1000, 0.82);
      const res = await fetch('/api/admin/shop-product-images', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product_id: saved.id, image_base64: base64, image_name: 'photo.jpg', sort_order: images.length }),
      });
      const data = await res.json();
      if (data.success) {
        setImages(prev => [...prev, data.image]);
        onSaved();
      } else toast.error(data.message || 'Gagal upload foto');
    } catch (e) { toast.error('Gagal upload foto'); }
    finally { setUploadingImg(false); }
  }

  async function handleDeleteImage(imgId) {
    setImages(prev => prev.filter(i => i.id !== imgId));
    await fetch(`/api/admin/shop-product-images?id=${imgId}`, { method: 'DELETE', credentials: 'include' });
    onSaved();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-surface border border-border rounded-2xl w-full max-w-lg overflow-hidden max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h3 className="font-display font-bold text-lg">{isEdit ? 'Edit Produk' : 'Tambah Produk'}</h3>
          <button type="button" onClick={onClose} className="text-muted hover:text-white"><X size={18} /></button>
        </div>

        <form onSubmit={handleSaveDetails} className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Judul Produk</label>
            <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="input-field" placeholder="Akun Mobile Legends Mythic Full Skin" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Deskripsi (opsional)</label>
            <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} className="input-field h-24 resize-none" placeholder="Rank Mythic, 80 hero, 150 skin, bind email masih bisa diganti, dll." />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium mb-1">Harga (Rp)</label>
              <input type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} className="input-field" placeholder="150000" required />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Urutan Tampil</label>
              <input type="number" value={form.sort_order} onChange={e => setForm(f => ({ ...f, sort_order: e.target.value }))} className="input-field" />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-sm font-medium">Kategori</label>
              <button type="button" onClick={() => setShowManageCat(true)} className="text-xs text-primary-glow hover:underline flex items-center gap-1">
                <Pencil size={11} /> Kelola Kategori
              </button>
            </div>
            <select value={form.category_id} onChange={e => setForm(f => ({ ...f, category_id: e.target.value }))} className="input-field mb-2">
              <option value="">— Tanpa kategori —</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <div className="flex gap-2">
              <input
                value={newCatName}
                onChange={e => setNewCatName(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddCategory(); } }}
                placeholder="Kategori baru, mis. Akun Free Fire"
                className="input-field text-sm flex-1"
              />
              <button type="button" onClick={handleAddCategory} disabled={addingCat || !newCatName.trim()} className="btn-secondary text-sm px-3 flex-shrink-0">
                {addingCat ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />}
              </button>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setForm(f => ({ ...f, is_active: !f.is_active }))} className={`w-10 h-5 rounded-full transition-colors ${form.is_active ? 'bg-primary' : 'bg-border'}`}>
              <div className={`w-4 h-4 bg-white rounded-full mx-0.5 transition-transform ${form.is_active ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
            <span className="text-sm">Aktif</span>
          </div>

          <button type="submit" disabled={saving} className="btn-primary w-full">
            {saving ? <Loader2 size={16} className="animate-spin" /> : <><Check size={16} /> {isEdit ? 'Simpan Detail' : 'Simpan & Lanjut Tambah Foto'}</>}
          </button>
        </form>

        {/* Galeri foto — cuma nongol setelah produknya punya ID (baru dibuat / lagi edit) */}
        {saved && (
          <div className="p-5 border-t border-border">
            <div className="font-semibold text-sm mb-3">Galeri Foto ({images.length})</div>
            <div className="grid grid-cols-3 gap-2 mb-3">
              {images.map(img => (
                <div key={img.id} className="relative aspect-square rounded-xl overflow-hidden group">
                  <img src={img.image_url} alt="" className="w-full h-full object-cover" />
                  <button
                    onClick={() => handleDeleteImage(img.id)}
                    className="absolute top-1 right-1 w-6 h-6 bg-black/60 hover:bg-red-500 rounded-full flex items-center justify-center text-white transition-colors"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
              <label className="aspect-square rounded-xl border-2 border-dashed border-border hover:border-primary/50 flex flex-col items-center justify-center cursor-pointer text-muted transition-colors">
                {uploadingImg ? <Loader2 size={18} className="animate-spin" /> : <><Upload size={18} /><span className="text-[10px] mt-1">Tambah</span></>}
                <input ref={fileRef} type="file" accept="image/*" onChange={handleAddImage} disabled={uploadingImg} className="hidden" />
              </label>
            </div>
            <p className="text-muted text-xs mb-4">Foto pertama jadi cover produk. Tambahkan beberapa foto biar calon pembeli bisa lihat detail akun/produknya.</p>
            <button onClick={onClose} className="btn-primary w-full">Selesai</button>
          </div>
        )}
      </div>

      {showManageCat && (
        <CategoryManagerModal
          categories={categories}
          onCategoriesChange={onCategoriesChange}
          currentCategoryId={form.category_id}
          onCurrentCategoryRemoved={() => setForm(f => ({ ...f, category_id: '' }))}
          onClose={() => setShowManageCat(false)}
        />
      )}
    </div>
  );
}

function CategoryManagerModal({ categories, onCategoriesChange, currentCategoryId, onCurrentCategoryRemoved, onClose }) {
  const [deletingId, setDeletingId] = useState(null);

  async function handleDelete(cat) {
    if (!confirm(`Hapus kategori "${cat.name}"? Produk yang pakai kategori ini akan jadi "Tanpa kategori".`)) return;
    setDeletingId(cat.id);
    try {
      const res = await fetch(`/api/admin/product-categories?id=${cat.id}`, { method: 'DELETE', credentials: 'include' });
      const data = await res.json();
      if (data.success) {
        onCategoriesChange(list => list.filter(c => c.id !== cat.id));
        if (currentCategoryId === cat.id) onCurrentCategoryRemoved();
        toast.success('Kategori dihapus');
      } else {
        toast.error(data.message || 'Gagal menghapus kategori');
      }
    } catch (e) {
      toast.error('Terjadi kesalahan');
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-surface border border-border rounded-2xl w-full max-w-sm overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h3 className="font-display font-bold text-lg">Kelola Kategori</h3>
          <button onClick={onClose} className="text-muted hover:text-white"><X size={18} /></button>
        </div>
        <div className="max-h-80 overflow-y-auto">
          {categories.length === 0 ? (
            <div className="p-6 text-center text-muted text-sm">Belum ada kategori</div>
          ) : (
            categories.map(c => (
              <div key={c.id} className="flex items-center justify-between px-5 py-3 border-b border-border last:border-0">
                <span className="text-sm">{c.name}</span>
                <button
                  onClick={() => handleDelete(c)}
                  disabled={deletingId === c.id}
                  className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-red-500/20 hover:text-red-400 transition-colors flex-shrink-0"
                >
                  {deletingId === c.id ? <Loader2 size={13} className="animate-spin" /> : <Trash2 size={13} />}
                </button>
              </div>
            ))
          )}
        </div>
        <div className="p-4 border-t border-border">
          <button onClick={onClose} className="btn-secondary w-full text-sm">Tutup</button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// VOUCHER TAB — kode diskon, per-akun-game usage limit
// ============================================================
function VoucherTab() {
  const [vouchers, setVouchers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | 'add' | voucher object

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    const res = await fetch('/api/admin/vouchers', { credentials: 'include' }).then(r => r.json());
    setVouchers(res.vouchers || []);
    setLoading(false);
  }

  async function deleteVoucher(id) {
    if (!confirm('Hapus voucher ini?')) return;
    await fetch(`/api/admin/vouchers?id=${id}`, { method: 'DELETE', credentials: 'include' });
    toast.success('Voucher dihapus');
    load();
  }

  async function toggleActive(v) {
    await fetch('/api/admin/vouchers', {
      method: 'PUT', credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: v.id, is_active: !v.is_active }),
    });
    load();
  }

  async function togglePublic(v) {
    const next = v.is_public === false; // false -> tampilkan, selain itu -> sembunyikan
    const res = await fetch('/api/admin/vouchers', {
      method: 'PUT', credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: v.id, is_public: next }),
    }).then(r => r.json()).catch(() => null);
    if (!res?.success) { toast.error(res?.message || 'Gagal mengubah tampilan voucher'); return; }
    toast.success(next ? 'Voucher tampil di app' : 'Voucher disembunyikan dari app');
    load();
  }

  function statusOf(v) {
    if (!v.is_active) return { label: 'Nonaktif', cls: 'badge-danger' };
    if (new Date(v.expires_at) < new Date()) return { label: 'Kedaluwarsa', cls: 'badge-danger' };
    return { label: 'Aktif', cls: 'badge-success' };
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h1 className="font-display text-2xl font-bold">Voucher</h1>
        <button onClick={() => setModal('add')} className="btn-primary text-sm">
          <Plus size={16} /> Tambah Voucher
        </button>
      </div>
      <p className="text-muted text-sm mb-6">
        Satu voucher cuma bisa dipakai sekali per ID game (akun) — bukan sekali per akun toko.
      </p>

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 size={28} className="animate-spin text-primary" /></div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="border-b border-border">
                {['Kode', 'Diskon', 'Berlaku Sampai', 'Terpakai', 'Status', 'Di App', 'Aksi'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-muted text-xs font-medium uppercase whitespace-nowrap">{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {vouchers.map(v => {
                  const st = statusOf(v);
                  return (
                    <tr key={v.id} className="table-row">
                      <td className="px-4 py-3 font-mono text-sm font-semibold text-primary-glow whitespace-nowrap">{v.code}</td>
                      <td className="px-4 py-3 text-sm whitespace-nowrap">{v.discount_percent}%</td>
                      <td className="px-4 py-3 text-xs text-muted whitespace-nowrap">{new Date(v.expires_at).toLocaleString('id-ID')}</td>
                      <td className="px-4 py-3 text-sm whitespace-nowrap">{v.usage_count}x</td>
                      <td className="px-4 py-3"><span className={`badge ${st.cls}`}>{st.label}</span></td>
                      <td className="px-4 py-3">
                        <button
                          onClick={() => togglePublic(v)}
                          title={v.is_public === false ? 'Disembunyikan dari app, klik untuk tampilkan' : 'Tampil di app, klik untuk sembunyikan'}
                          className={`w-10 h-5 rounded-full transition-colors ${v.is_public !== false ? 'bg-primary' : 'bg-border'}`}
                        >
                          <div className={`w-4 h-4 bg-white rounded-full mx-0.5 transition-transform ${v.is_public !== false ? 'translate-x-5' : 'translate-x-0'}`} />
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1.5">
                          <button onClick={() => toggleActive(v)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-primary/20 hover:text-primary-glow transition-colors" title={v.is_active ? 'Nonaktifkan' : 'Aktifkan'}>
                            {v.is_active ? <Eye size={14} /> : <EyeOff size={14} />}
                          </button>
                          <button onClick={() => setModal(v)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-primary/20 hover:text-primary-glow transition-colors">
                            <Pencil size={14} />
                          </button>
                          <button onClick={() => deleteVoucher(v.id)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-red-500/20 hover:text-red-400 transition-colors">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {vouchers.length === 0 && (
                  <tr><td colSpan={7} className="px-4 py-10 text-center text-muted">Belum ada voucher</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {modal && (
        <VoucherModal
          voucher={modal === 'add' ? null : modal}
          onClose={() => setModal(null)}
          onSaved={() => { setModal(null); load(); }}
        />
      )}
    </div>
  );
}

function VoucherModal({ voucher, onClose, onSaved }) {
  const isEdit = !!voucher;
  const [form, setForm] = useState({
    code: voucher?.code || '',
    discount_percent: voucher?.discount_percent || '',
    valid_days: 7,
    is_active: voucher?.is_active !== false,
    is_public: voucher?.is_public !== false,
  });
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.code.trim()) { toast.error('Kode voucher wajib diisi'); return; }
    if (!form.discount_percent || form.discount_percent < 1 || form.discount_percent > 100) {
      toast.error('Persentase diskon harus 1-100'); return;
    }
    setSaving(true);
    try {
      const res = await fetch('/api/admin/vouchers', {
        method: isEdit ? 'PUT' : 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(isEdit ? { ...form, id: voucher.id } : form),
      });
      const data = await res.json();
      if (data.success) { toast.success(isEdit ? 'Voucher diperbarui' : 'Voucher ditambahkan'); onSaved(); }
      else toast.error(data.message || 'Gagal menyimpan');
    } catch (e) { toast.error('Terjadi kesalahan'); }
    finally { setSaving(false); }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <form onSubmit={handleSubmit} className="bg-surface border border-border rounded-2xl w-full max-w-sm overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h3 className="font-display font-bold text-lg">{isEdit ? 'Edit Voucher' : 'Tambah Voucher'}</h3>
          <button type="button" onClick={onClose} className="text-muted hover:text-white"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Kode Voucher</label>
            <input
              value={form.code}
              onChange={e => setForm(f => ({ ...f, code: e.target.value.toUpperCase() }))}
              className="input-field uppercase font-mono"
              placeholder="ZYWARSEPTEMBER"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Diskon (%)</label>
            <input
              type="number" min="1" max="100"
              value={form.discount_percent}
              onChange={e => setForm(f => ({ ...f, discount_percent: e.target.value }))}
              className="input-field"
              placeholder="10"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Masa Berlaku (hari)</label>
            <input
              type="number" min="1"
              value={form.valid_days}
              onChange={e => setForm(f => ({ ...f, valid_days: e.target.value }))}
              className="input-field"
            />
            <p className="text-muted text-xs mt-1">
              {isEdit
                ? 'Kalau diisi, masa berlaku dihitung ulang mulai hari ini.'
                : `Voucher berlaku ${form.valid_days || 0} hari dari sekarang.`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setForm(f => ({ ...f, is_active: !f.is_active }))} className={`w-10 h-5 rounded-full transition-colors ${form.is_active ? 'bg-primary' : 'bg-border'}`}>
              <div className={`w-4 h-4 bg-white rounded-full mx-0.5 transition-transform ${form.is_active ? 'translate-x-5' : 'translate-x-0'}`} />
            </button>
            <span className="text-sm">Aktif</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setForm(f => ({ ...f, is_public: !f.is_public }))} className={`w-10 h-5 rounded-full transition-colors ${form.is_public ? 'bg-primary' : 'bg-border'}`}>
                <div className={`w-4 h-4 bg-white rounded-full mx-0.5 transition-transform ${form.is_public ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
              <span className="text-sm">Tampil di app</span>
            </div>
            <p className="text-muted text-xs mt-1">Matikan buat voucher khusus. Kodenya nggak muncul di daftar voucher app, tapi tetap bisa dipakai kalau kodenya dimasukkan manual.</p>
          </div>
        </div>
        <div className="flex gap-3 p-5 border-t border-border">
          <button type="button" onClick={onClose} className="btn-secondary flex-1">Batal</button>
          <button type="submit" disabled={saving} className="btn-primary flex-1">
            {saving ? <Loader2 size={16} className="animate-spin" /> : <><Check size={16} /> Simpan</>}
          </button>
        </div>
      </form>
    </div>
  );
}

// ============================================================
// WHATSAPP TAB — bot self-host (Baileys), pairing code
// ============================================================
function WhatsAppTab() {
  const [loading, setLoading] = useState(true);
  const [log, setLog] = useState([]); // live status log, kayak terminal — read-only, no exec
  const [messages, setMessages] = useState([]); // log pesan yang DIKIRIM bot (notif order)
  const [rules, setRules] = useState([]); // auto-reply rules
  const [newKeyword, setNewKeyword] = useState('');
  const [newMatchType, setNewMatchType] = useState('exact');
  const [newReply, setNewReply] = useState('');
  const [savingRule, setSavingRule] = useState(false);
  const lastStatusRef = useRef(null);

  function pushLog(text) {
    setLog((prev) => [...prev.slice(-49), { ts: Date.now(), text }]); // keep last 50 lines
  }

  async function loadMessages() {
    try {
      const res = await fetch('/api/admin/whatsapp/messages', { credentials: 'include' }).then(r => r.json());
      if (res.success) setMessages(res.messages);
    } catch (e) { /* diem aja, biar panel status utama yang kasih tau kalau ada masalah */ }
  }

  async function loadRules() {
    try {
      const res = await fetch('/api/admin/whatsapp/autoreply', { credentials: 'include' }).then(r => r.json());
      if (res.success) setRules(res.rules);
    } catch (e) { /* diem aja */ }
  }

  async function handleAddRule(e) {
    e.preventDefault();
    if (!newKeyword.trim() || !newReply.trim()) { toast.error('Keyword & balasan wajib diisi'); return; }
    setSavingRule(true);
    try {
      const res = await fetch('/api/admin/whatsapp/autoreply', {
        method: 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keyword: newKeyword, match_type: newMatchType, reply: newReply }),
      }).then(r => r.json());
      if (!res.success) throw new Error(res.message);
      toast.success('Auto-reply ditambahkan');
      setNewKeyword(''); setNewReply(''); setNewMatchType('exact');
      loadRules();
    } catch (e) {
      toast.error(e.message || 'Gagal nambah auto-reply');
    } finally {
      setSavingRule(false);
    }
  }

  async function handleToggleRule(rule) {
    await fetch('/api/admin/whatsapp/autoreply', {
      method: 'PATCH', credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: rule.id, is_active: !rule.is_active }),
    });
    loadRules();
  }

  async function handleDeleteRule(id) {
    if (!confirm('Hapus auto-reply ini?')) return;
    await fetch(`/api/admin/whatsapp/autoreply?id=${id}`, { method: 'DELETE', credentials: 'include' });
    toast.success('Auto-reply dihapus');
    loadRules();
  }

  useEffect(() => {
    loadFonnteStatus();
    loadMessages();
    loadRules();
    pushLog('Memantau status bot (via Fonnte)...');
    // Fonnte ngasih tau endpoint /device itu dibatasi (rate-limited) kalau
    // dipanggil terlalu sering — makanya status di-cek tiap 30 detik aja,
    // sementara log pesan tetep bisa lebih sering (5 detik) karena itu cuma baca Supabase sendiri.
    const statusInterval = setInterval(loadFonnteStatus, 30000);
    const messagesInterval = setInterval(loadMessages, 5000);
    return () => { clearInterval(statusInterval); clearInterval(messagesInterval); };
  }, []);

  // Status & QR sekarang diambil dari Fonnte (bukan pairing Baileys sendiri)
  const [fonnteStatus, setFonnteStatus] = useState(null);
  const [qrImage, setQrImage] = useState(null);
  const [loadingQr, setLoadingQr] = useState(false);

  // Selama QR tampil, cek status tiap 6 detik supaya begitu di-scan langsung ketahuan terhubung.
  useEffect(() => {
    if (!qrImage) return;
    const t = setInterval(loadFonnteStatus, 6000);
    return () => clearInterval(t);
  }, [qrImage]);

  useEffect(() => {
    if (fonnteStatus?.status === 'connect' && qrImage) {
      setQrImage(null);
      toast.success('WhatsApp berhasil terhubung');
    }
  }, [fonnteStatus?.status]);

  async function loadFonnteStatus() {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/whatsapp/fonnte-status', { credentials: 'include' }).then(r => r.json());
      if (res.success) {
        setFonnteStatus(res);
        if (lastStatusRef.current !== null && lastStatusRef.current !== res.status) {
          pushLog(res.status === 'connect' ? `Bot terhubung (${res.device || '-'})` : 'Bot terputus dari Fonnte');
        }
        lastStatusRef.current = res.status;
      } else {
        // Tampilin alasan aslinya (misal rate limit / token invalid), bukan pesan generic
        pushLog(`Gagal cek status Fonnte: ${res.message || 'unknown'}`);
      }
    } catch (e) {
      pushLog(`Gagal cek status Fonnte: ${e.message}`);
    }
    setLoading(false);
  }

  async function handleShowQr() {
    setLoadingQr(true);
    setQrImage(null);
    try {
      const res = await fetch('/api/admin/whatsapp/fonnte-qr', { method: 'POST', credentials: 'include' }).then(r => r.json());
      if (res.success && res.qr) {
        setQrImage(res.qr);
      } else {
        toast.error(res.message || 'Gagal ambil QR dari Fonnte');
        loadFonnteStatus();
      }
    } catch (e) {
      toast.error('Gagal ambil QR dari Fonnte');
    } finally {
      setLoadingQr(false);
    }
  }

  const isConnected = fonnteStatus?.status === 'connect';

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-2">WhatsApp Bot</h1>
      <p className="text-muted text-sm mb-6">
        Dikelola via Fonnte — koneksi WA, kirim notif, dan terima pesan masuk semua lewat Fonnte (bukan Baileys self-host lagi).
      </p>

      {loading && !fonnteStatus ? (
        <div className="flex justify-center py-8"><Loader2 size={24} className="animate-spin text-primary" /></div>
      ) : (
        <div className="card p-5 mb-6">
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${isConnected ? 'bg-emerald-500/15' : 'bg-red-500/15'}`}>
              {isConnected ? <Wifi size={20} className="text-emerald-400" /> : <WifiOff size={20} className="text-red-400" />}
            </div>
            <div className="flex-1">
              <div className="font-semibold">{isConnected ? 'Terhubung' : 'Belum Terhubung'}</div>
              {fonnteStatus?.device && (
                <div className="text-muted text-sm">{fonnteStatus.device} · kuota {fonnteStatus.quota}</div>
              )}
            </div>
            {!isConnected && (
              <button onClick={handleShowQr} disabled={loadingQr} className="btn-primary text-sm">
                {loadingQr ? <Loader2 size={16} className="animate-spin" /> : 'Tampilkan QR'}
              </button>
            )}
          </div>
          {qrImage && (
            <div className="mt-4 flex flex-col items-center gap-2">
              <div className="bg-white p-2.5 rounded-xl">
                <img src={qrImage} alt="QR Code WhatsApp" className="w-56 h-56 object-contain" />
              </div>
              <p className="text-muted text-xs text-center">Scan pakai WhatsApp → Perangkat Tertaut → Tautkan Perangkat. Menunggu terhubung...</p>
              <button onClick={handleShowQr} disabled={loadingQr} className="text-primary-glow text-xs hover:underline">
                {loadingQr ? 'Memuat...' : 'QR kedaluwarsa? Muat ulang QR'}
              </button>
            </div>
          )}
        </div>
      )}

      <WhatsAppConsole log={log} messages={messages} isConnected={isConnected} />

      {/* Auto-reply rules — dikelola di sini, dibaca sama bot standalone (listener 24/7) */}
      <div className="card p-5 mt-6">
        <div className="font-semibold mb-1">Auto-Reply</div>
        <p className="text-muted text-sm mb-4">
          Kata kunci & balasan otomatis. Dipakai sama bot listener yang jalan 24 jam (bukan Vercel) — bot bakal baca daftar ini tiap ada pesan masuk.
        </p>

        <form onSubmit={handleAddRule} className="grid gap-2 sm:grid-cols-[1fr_auto] mb-4">
          <input
            type="text" value={newKeyword} onChange={e => setNewKeyword(e.target.value)}
            placeholder="Kata kunci (misal: ping)" className="input-field" disabled={savingRule}
          />
          <select value={newMatchType} onChange={e => setNewMatchType(e.target.value)} className="input-field" disabled={savingRule}>
            <option value="exact">Cocok persis</option>
            <option value="contains">Mengandung kata</option>
          </select>
          <textarea
            value={newReply} onChange={e => setNewReply(e.target.value)}
            placeholder="Balasan otomatis..." className="input-field sm:col-span-2" rows={2} disabled={savingRule}
          />
          <button type="submit" disabled={savingRule} className="btn-primary sm:col-span-2">
            {savingRule ? <Loader2 size={16} className="animate-spin" /> : <><Plus size={16} className="inline mr-1" />Tambah Auto-Reply</>}
          </button>
        </form>

        <div className="space-y-2">
          {rules.length === 0 ? (
            <p className="text-muted text-sm text-center py-4">Belum ada auto-reply.</p>
          ) : (
            rules.map((rule) => (
              <div key={rule.id} className="flex items-start gap-3 p-3 rounded-xl bg-card-hover">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-sm">"{rule.keyword}"</span>
                    <span className="text-xs text-muted">({rule.match_type === 'contains' ? 'mengandung' : 'persis'})</span>
                    {!rule.is_active && <span className="text-xs text-red-400">nonaktif</span>}
                  </div>
                  <div className="text-muted text-sm mt-0.5 truncate">{rule.reply}</div>
                </div>
                <button onClick={() => handleToggleRule(rule)} className="btn-secondary text-xs px-2 py-1 flex-shrink-0">
                  {rule.is_active ? 'Matikan' : 'Aktifkan'}
                </button>
                <button onClick={() => handleDeleteRule(rule.id)} className="text-red-400 flex-shrink-0 p-1">
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// DEPOSIT TAB — pantau deposit customer (Pakasir, otomatis) + konfirmasi manual cadangan
// ============================================================
function DepositsTab() {
  const [deposits, setDeposits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('pending');
  const [busyId, setBusyId] = useState(null);

  useEffect(() => { load(); }, [filter]);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/deposits?status=${filter}`, { credentials: 'include' }).then(r => r.json());
      if (res.success) setDeposits(res.deposits);
      else toast.error(res.message || 'Gagal memuat deposit');
    } catch (e) {
      toast.error('Gagal memuat deposit');
    }
    setLoading(false);
  }

  async function act(dep, action) {
    const nominal = `Rp${(dep.nominal || 0).toLocaleString('id-ID')}`;
    const msg = action === 'confirm'
      ? `Konfirmasi MANUAL deposit ${nominal} dari ${dep.customers?.name || 'customer'}?\n\nNormalnya saldo masuk otomatis lewat Pakasir. Lanjutkan HANYA kalau uangnya sudah terlihat masuk di dashboard Pakasir tapi saldo customer belum bertambah. Saldo langsung bertambah dan tidak bisa dibatalkan.`
      : `Batalkan tiket deposit ${nominal}?`;
    if (!confirm(msg)) return;

    setBusyId(dep.id);
    try {
      const res = await fetch('/api/admin/deposits', {
        method: 'PATCH', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: dep.id, action }),
      }).then(r => r.json());
      if (!res.success) throw new Error(res.message);
      toast.success(action === 'confirm' ? 'Saldo customer sudah ditambah' : 'Tiket dibatalkan');
      load();
    } catch (e) {
      toast.error(e.message || 'Gagal memproses');
    }
    setBusyId(null);
  }

  const FILTERS = [
    { id: 'pending', label: 'Menunggu' },
    { id: 'success', label: 'Berhasil' },
    { id: 'cancelled', label: 'Dibatalkan' },
    { id: 'all', label: 'Semua' },
  ];
  const BADGE = { pending: 'badge-warning', success: 'badge-success', cancelled: 'badge-danger' };
  const LABEL = { pending: 'Menunggu', success: 'Berhasil', cancelled: 'Dibatalkan' };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-1">Deposit</h1>
      <p className="text-muted text-sm mb-5">
        Deposit customer via Pakasir. Saldo bertambah <b>otomatis</b> begitu pembayaran dikonfirmasi Pakasir, jadi biasanya kamu tidak perlu berbuat apa-apa di sini.
        Tombol konfirmasi manual hanya untuk cadangan: pakai kalau uang sudah benar-benar masuk di dashboard Pakasir tapi saldo customer belum bertambah.
      </p>

      <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
        {FILTERS.map((f) => (
          <button
            key={f.id} onClick={() => setFilter(f.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap border transition-all ${
              filter === f.id ? 'bg-primary border-primary text-white' : 'bg-card border-border text-muted hover:text-white'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center py-10"><Loader2 size={24} className="animate-spin text-primary" /></div>
      ) : deposits.length === 0 ? (
        <div className="card p-8 text-center text-muted text-sm">Tidak ada deposit di kategori ini.</div>
      ) : (
        <div className="space-y-3">
          {deposits.map((d) => (
            <div key={d.id} className="card p-4">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="min-w-0">
                  <div className="font-semibold truncate">{d.customers?.name || '(akun dihapus)'}</div>
                  <div className="text-muted text-xs truncate">{d.customers?.phone} · {d.customers?.email}</div>
                </div>
                <div className="flex flex-col items-end gap-1 flex-shrink-0">
                  <span className={BADGE[d.status] || 'badge-purple'}>{LABEL[d.status] || d.status}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs mb-3">
                <div><span className="text-muted">Saldo masuk</span><div className="font-semibold text-sm">Rp{(d.nominal || 0).toLocaleString('id-ID')}</div></div>
                <div><span className="text-muted">Harus dibayar</span><div className="font-semibold text-sm text-primary-glow">Rp{(d.total_transfer || 0).toLocaleString('id-ID')}</div></div>
                <div><span className="text-muted">Metode</span><div>{d.method_name}</div></div>
                <div><span className="text-muted">Dibuat</span><div>{new Date(d.created_at).toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' })}</div></div>
                <div className="col-span-2"><span className="text-muted">ID tiket</span><div className="font-mono">{d.id}</div></div>
              </div>

              {d.status === 'pending' && (
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => act(d, 'confirm')} disabled={busyId === d.id} className="btn-primary text-sm py-2">
                    {busyId === d.id ? <Loader2 size={14} className="animate-spin" /> : <><Check size={14} /> Konfirmasi Manual</>}
                  </button>
                  <button onClick={() => act(d, 'cancel')} disabled={busyId === d.id} className="btn-secondary text-sm py-2 text-red-400">
                    <X size={14} /> Batalkan
                  </button>
                </div>
              )}
              {d.status === 'success' && d.confirmed_by && (
                <div className="text-muted text-xs">Dikonfirmasi {d.confirmed_by}{d.confirmed_at ? ` · ${new Date(d.confirmed_at).toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' })}` : ''}</div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================
// PELANGGAN TAB — kelola akun customer (cari, ubah saldo, reset PIN)
// ============================================================
function CustomersTab() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeId, setActiveId] = useState(null); // customer yang form ubah saldonya lagi kebuka
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const t = setTimeout(load, 300); // debounce pencarian
    return () => clearTimeout(t);
  }, [search]);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/customers?q=${encodeURIComponent(search)}`, { credentials: 'include' }).then(r => r.json());
      if (res.success) setCustomers(res.customers);
      else toast.error(res.message || 'Gagal memuat pelanggan');
    } catch (e) {
      toast.error('Gagal memuat pelanggan');
    }
    setLoading(false);
  }

  async function patch(body) {
    const res = await fetch('/api/admin/customers', {
      method: 'PATCH', credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }).then(r => r.json());
    if (!res.success) throw new Error(res.message);
    return res;
  }

  async function handleAdjust(customer, sign) {
    const value = parseInt(amount, 10);
    if (!value || value <= 0) { toast.error('Isi nominal dulu (angka positif)'); return; }
    const signed = value * sign;
    const verb = sign > 0 ? 'TAMBAH' : 'KURANGI';
    if (!confirm(`${verb} saldo ${customer.name} sebesar Rp${value.toLocaleString('id-ID')}?`)) return;
    setSaving(true);
    try {
      await patch({ id: customer.id, action: 'adjust_balance', amount: signed, note });
      toast.success('Saldo berhasil diubah');
      setAmount(''); setNote(''); setActiveId(null);
      load();
    } catch (e) {
      toast.error(e.message || 'Gagal ubah saldo');
    }
    setSaving(false);
  }

  async function handleResetPin(customer) {
    if (!confirm(`Reset PIN ${customer.name}? Dia akan diminta bikin PIN baru pas login berikutnya.`)) return;
    try {
      await patch({ id: customer.id, action: 'reset_pin' });
      toast.success('PIN direset');
      load();
    } catch (e) {
      toast.error(e.message || 'Gagal reset PIN');
    }
  }

  async function handleBan(customer) {
    let reason = '';
    if (customer.is_banned) {
      if (!confirm(`Buka blokir ${customer.name}?`)) return;
    } else {
      reason = prompt(`Ban ${customer.name}? Dia langsung keluar dan tidak bisa login.\nAlasan (opsional):`);
      if (reason === null) return;
    }
    try {
      await patch({ id: customer.id, action: customer.is_banned ? 'unban' : 'ban', reason });
      toast.success(customer.is_banned ? 'Blokir dibuka' : 'User diban');
    } catch (e) {
      toast.error(e.message || 'Gagal mengubah status ban');
    }
    load();
  }

  const totalBalance = customers.reduce((sum, c) => sum + (c.balance || 0), 0);

  return (
    <div>
      <h1 className="font-display text-2xl font-bold mb-1">Pelanggan</h1>
      <p className="text-muted text-sm mb-6">
        Akun yang daftar lewat /akun. Di sini kamu bisa isi/kurangi saldo dan reset PIN kalau customer lapor lupa PIN lewat CS.
      </p>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="card p-4">
          <div className="text-muted text-xs mb-1">Total pelanggan</div>
          <div className="font-display text-xl font-bold">{customers.length}</div>
        </div>
        <div className="card p-4">
          <div className="text-muted text-xs mb-1">Total saldo beredar</div>
          <div className="font-display text-xl font-bold">Rp{totalBalance.toLocaleString('id-ID')}</div>
        </div>
      </div>

      <div className="relative mb-4">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Cari nama / email / no HP..." className="input-field pl-9"
        />
      </div>

      {loading ? (
        <div className="flex justify-center py-10"><Loader2 size={24} className="animate-spin text-primary" /></div>
      ) : customers.length === 0 ? (
        <div className="card p-8 text-center text-muted text-sm">Belum ada pelanggan{search ? ' yang cocok' : ''}.</div>
      ) : (
        <div className="space-y-3">
          {customers.map((c) => (
            <div key={c.id} className="card p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-semibold truncate">{c.name}</div>
                  {c.is_banned && <div className="text-xs text-red-400">Diban{c.ban_reason ? `: ${c.ban_reason}` : ''}</div>}
                  <div className="text-muted text-xs truncate">{c.email}</div>
                  <div className="text-muted text-xs">{c.phone} · daftar {new Date(c.created_at).toLocaleDateString('id-ID')}</div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="font-display font-bold">Rp{(c.balance || 0).toLocaleString('id-ID')}</div>
                  <div className={`text-xs ${c.has_pin ? 'text-emerald-400' : 'text-amber-400'}`}>
                    {c.has_pin ? 'PIN aktif' : 'Belum ada PIN'}
                  </div>
                </div>
              </div>

              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => { setActiveId(activeId === c.id ? null : c.id); setAmount(''); setNote(''); }}
                  className="btn-secondary text-xs px-3 py-1.5"
                >
                  Ubah Saldo
                </button>
                {c.has_pin && (
                  <button onClick={() => handleResetPin(c)} className="btn-secondary text-xs px-3 py-1.5 text-red-400">
                    Reset PIN
                  </button>
                )}
                <button onClick={() => handleBan(c)} className={`btn-secondary text-xs px-3 py-1.5 ${c.is_banned ? 'text-emerald-400' : 'text-red-400'}`}>
                  {c.is_banned ? 'Buka Blokir' : 'Ban User'}
                </button>
              </div>

              {activeId === c.id && (
                <div className="mt-3 pt-3 border-t border-white/5 space-y-2">
                  <input
                    type="text" inputMode="numeric" value={amount}
                    onChange={e => setAmount(e.target.value.replace(/\D/g, ''))}
                    placeholder="Nominal (Rp), misal 50000" className="input-field" disabled={saving}
                  />
                  <input
                    type="text" value={note} onChange={e => setNote(e.target.value)}
                    placeholder="Catatan (opsional), misal: topup manual via transfer" className="input-field" disabled={saving}
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => handleAdjust(c, 1)} disabled={saving} className="btn-primary text-sm">
                      {saving ? <Loader2 size={14} className="animate-spin" /> : '+ Tambah'}
                    </button>
                    <button onClick={() => handleAdjust(c, -1)} disabled={saving} className="btn-secondary text-sm text-red-400">
                      − Kurangi
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================
// WHATSAPP CONSOLE — satu timeline gabungan (status koneksi + pesan),
// gaya console/terminal. Read-only monitor, auto-refresh tiap 5 detik
// lewat data yang udah di-fetch di WhatsAppTab (bukan shell/exec).
// ============================================================
function WhatsAppConsole({ log, messages, isConnected }) {
  const bottomRef = useRef(null);

  // Gabungin 2 sumber data (status koneksi + pesan) jadi satu timeline,
  // diurutin dari paling lama ke paling baru.
  const entries = [
    ...log.map((l) => ({ ts: l.ts, kind: 'conn', text: l.text })),
    ...messages.map((m) => {
      const isIncoming = m.message?.startsWith('[MASUK]');
      const isAutoReply = m.message?.startsWith('[AUTO-REPLY]');
      const kind = m.status === 'failed' ? 'fail' : isIncoming ? 'in' : isAutoReply ? 'bot' : 'out';
      const cleanText = m.message?.replace(/^\[(MASUK|AUTO-REPLY)\]\s*/, '');
      return {
        ts: new Date(m.created_at).getTime(),
        kind,
        text: kind === 'fail'
          ? `Gagal kirim ke ${m.phone}: ${m.error || 'unknown error'}`
          : `${isIncoming ? m.phone : isAutoReply ? 'bot → ' + m.phone : 'notif → ' + m.phone}: ${cleanText}`,
      };
    }),
  ].sort((a, b) => a.ts - b.ts).slice(-80); // 80 baris terakhir gabungan

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: 'nearest' });
  }, [entries.length]);

  const TAG = {
    conn: { label: 'CONN', color: 'text-sky-400', dot: 'bg-sky-400' },
    in: { label: 'IN', color: 'text-amber-400', dot: 'bg-amber-400' },
    bot: { label: 'BOT', color: 'text-violet-400', dot: 'bg-violet-400' },
    out: { label: 'NOTIF', color: 'text-emerald-400', dot: 'bg-emerald-400' },
    fail: { label: 'FAIL', color: 'text-red-400', dot: 'bg-red-400' },
  };

  return (
    <div className="rounded-2xl overflow-hidden border border-white/10 mb-6 bg-[#0a0a0c] shadow-xl">
      {/* Title bar, gaya jendela terminal */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-white/[0.04] border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
          </div>
          <span className="text-muted text-xs font-mono">zyfay-wa — console</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-mono">
          <span className={`w-1.5 h-1.5 rounded-full ${isConnected ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`} />
          <span className={isConnected ? 'text-emerald-400' : 'text-red-400'}>
            {isConnected ? 'LIVE' : 'OFFLINE'}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 font-mono text-[12px] leading-relaxed max-h-80 overflow-y-auto">
        {entries.length === 0 ? (
          <div className="text-white/30">Menunggu aktivitas...</div>
        ) : (
          entries.map((e, i) => {
            const tag = TAG[e.kind];
            const time = new Date(e.ts).toLocaleTimeString('id-ID', { hour12: false });
            return (
              <div key={i} className="flex gap-2.5 py-0.5 hover:bg-white/[0.03] px-1 -mx-1 rounded">
                <span className="text-white/25 flex-shrink-0">{time}</span>
                <span className={`flex-shrink-0 font-semibold ${tag.color}`}>
                  <span className={`inline-block w-1.5 h-1.5 rounded-full mr-1.5 ${tag.dot}`} />
                  {tag.label.padEnd(5)}
                </span>
                <span className="text-white/70 break-all">{e.text}</span>
              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}

// ============================================================
// ULASAN TAB — kelola review buat carousel homepage
// ============================================================
function ReviewsTab() {
  const [reviews, setReviews] = useState([]);
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);

  useEffect(() => { load(); }, []);

  async function load() {
    setLoading(true);
    const [rRes, gRes] = await Promise.all([
      fetch('/api/admin/reviews', { credentials: 'include' }).then(r => r.json()),
      fetch('/api/admin/games', { credentials: 'include' }).then(r => r.json()).catch(() => ({ games: [] })),
    ]);
    setReviews(rRes.reviews || []);
    setGames(gRes.games || []);
    setLoading(false);
  }

  async function deleteReview(id) {
    if (!confirm('Hapus ulasan ini?')) return;
    await fetch(`/api/admin/reviews?id=${id}`, { method: 'DELETE', credentials: 'include' });
    toast.success('Ulasan dihapus');
    load();
  }

  async function toggleActive(r) {
    await fetch('/api/admin/reviews', {
      method: 'PUT', credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...r, is_active: !r.is_active }),
    });
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-bold">Ulasan Pembeli</h1>
        <button onClick={() => setModal('add')} className="btn-primary text-sm"><Plus size={16} /> Tambah Ulasan</button>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 size={28} className="animate-spin text-primary" /></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {reviews.map(r => (
            <div key={r.id} className="card p-4">
              <div className="flex items-center gap-1 mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} size={12} className={i < r.rating ? 'text-amber-400' : 'text-border'} fill="currentColor" />)}
              </div>
              <p className="text-sm mb-3 line-clamp-3">"{r.comment}"</p>
              <div className="text-xs font-semibold">{r.reviewer_name}</div>
              {r.games?.name && <div className="text-xs text-muted">{r.games.name}</div>}
              <div className="flex items-center gap-2 mt-3">
                <span className={r.is_active ? 'badge-success badge' : 'badge-danger badge'}>{r.is_active ? 'Aktif' : 'Nonaktif'}</span>
              </div>
              <div className="flex gap-2 mt-3">
                <button onClick={() => toggleActive(r)} className="btn-secondary flex-1 text-xs py-2">{r.is_active ? 'Nonaktifkan' : 'Aktifkan'}</button>
                <button onClick={() => setModal(r)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-primary/20 hover:text-primary-glow"><Pencil size={14} /></button>
                <button onClick={() => deleteReview(r.id)} className="w-8 h-8 bg-card-hover rounded-lg flex items-center justify-center hover:bg-red-500/20 hover:text-red-400"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
          {reviews.length === 0 && <div className="col-span-full text-center py-12 text-muted"><Quote size={40} className="mx-auto mb-3 opacity-30" /><p>Belum ada ulasan</p></div>}
        </div>
      )}

      {modal && <ReviewModal review={modal === 'add' ? null : modal} games={games} onClose={() => setModal(null)} onSaved={() => { setModal(null); load(); }} />}
    </div>
  );
}

function ReviewModal({ review, games, onClose, onSaved }) {
  const isEdit = !!review;
  const [form, setForm] = useState({
    game_id: review?.game_id || '',
    reviewer_name: review?.reviewer_name || '',
    rating: review?.rating || 5,
    comment: review?.comment || '',
    is_active: review?.is_active !== false,
    sort_order: review?.sort_order || 0,
  });
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.reviewer_name.trim() || !form.comment.trim()) { toast.error('Nama & komentar wajib diisi'); return; }
    setSaving(true);
    try {
      const res = await fetch('/api/admin/reviews', {
        method: isEdit ? 'PUT' : 'POST', credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(isEdit ? { ...form, id: review.id } : form),
      });
      const data = await res.json();
      if (data.success) { toast.success('Tersimpan'); onSaved(); } else toast.error(data.message || 'Gagal');
    } catch { toast.error('Terjadi kesalahan'); }
    finally { setSaving(false); }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <form onSubmit={handleSubmit} className="bg-surface border border-border rounded-2xl w-full max-w-sm overflow-hidden" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h3 className="font-display font-bold text-lg">{isEdit ? 'Edit' : 'Tambah'} Ulasan</h3>
          <button type="button" onClick={onClose} className="text-muted hover:text-white"><X size={18} /></button>
        </div>
        <div className="p-5 space-y-3">
          <input value={form.reviewer_name} onChange={e => setForm(f => ({ ...f, reviewer_name: e.target.value }))} className="input-field" placeholder="Nama pembeli" required />
          <select value={form.game_id} onChange={e => setForm(f => ({ ...f, game_id: e.target.value }))} className="input-field">
            <option value="">— Tanpa game —</option>
            {games.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
          </select>
          <select value={form.rating} onChange={e => setForm(f => ({ ...f, rating: e.target.value }))} className="input-field">
            {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} Bintang</option>)}
          </select>
          <textarea value={form.comment} onChange={e => setForm(f => ({ ...f, comment: e.target.value }))} className="input-field h-24 resize-none" placeholder="Isi ulasan" required />
        </div>
        <div className="flex gap-3 p-5 border-t border-border">
          <button type="button" onClick={onClose} className="btn-secondary flex-1">Batal</button>
          <button type="submit" disabled={saving} className="btn-primary flex-1">{saving ? <Loader2 size={16} className="animate-spin" /> : 'Simpan'}</button>
        </div>
      </form>
    </div>
  );
}
