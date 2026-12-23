// components/LegalLayout.js
// Kerangka halaman dokumen hukum: judul, daftar isi, bagian bernomor, dan tautan ke dokumen lain.
import Head from 'next/head';
import Link from 'next/link';
import { ChevronLeft, MessageCircle, Send } from 'lucide-react';
import HomeNav from './HomeNav';
import LiveChat from './LiveChat';
import { LEGAL } from '../lib/legal';

const DOCS = [
  { href: '/syarat-ketentuan', label: 'Syarat & Ketentuan' },
  { href: '/kebijakan-privasi', label: 'Kebijakan Privasi' },
  { href: '/kebijakan-refund', label: 'Refund & Komplain' },
];

export const P = ({ children }) => <p className="text-[14px] sm:text-[15px] leading-7 text-white/70 mb-3">{children}</p>;
export const UL = ({ items }) => (
  <ul className="list-disc pl-5 space-y-1.5 mb-3 text-[14px] sm:text-[15px] leading-7 text-white/70 marker:text-primary-glow">
    {items.map((t, i) => <li key={i}>{t}</li>)}
  </ul>
);
export const B = ({ children }) => <strong className="text-white font-semibold">{children}</strong>;

export default function LegalLayout({ path, title, description, sections }) {
  return (
    <>
      <Head>
        <title>{`${title} | ${LEGAL.brand}`}</title>
        <meta name="description" content={description} />
        <meta name="robots" content="index,follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={`${LEGAL.siteUrl}${path}`} />
      </Head>

      <div className="min-h-screen bg-[#08060f] text-white">
        <HomeNav />
        <main className="max-w-3xl mx-auto px-4 pt-6 sm:pt-10 pb-16">
          <Link href="/" className="inline-flex items-center gap-1 text-sm text-white/50 hover:text-white mb-5">
            <ChevronLeft size={15} /> Beranda
          </Link>

          <h1 className="font-display font-bold sm:font-extrabold tracking-tight text-[1.6rem] sm:text-4xl leading-tight">{title}</h1>
          <p className="text-white/45 text-sm mt-2">Terakhir diperbarui: {LEGAL.updatedAt}</p>

          <nav aria-label="Daftar isi" className="mt-6 rounded-2xl bg-white/[0.035] border border-white/10 p-4 sm:p-5">
            <div className="text-sm font-semibold mb-2">Isi halaman ini</div>
            <ol className="space-y-1.5 text-sm">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-white/60 hover:text-primary-glow">{i + 1}. {s.title}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="mt-8 space-y-9">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-24">
                <h2 className="font-display font-bold text-lg sm:text-xl mb-3">{i + 1}. {s.title}</h2>
                {s.body}
              </section>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-gradient-to-br from-primary/15 to-transparent border border-primary/25 p-5">
            <div className="font-display font-bold mb-1">Butuh bantuan?</div>
            <p className="text-white/60 text-sm mb-3">Tim {LEGAL.brand} menangani semua pertanyaan dan komplain pembeli.</p>
            <div className="flex flex-wrap gap-2.5 text-sm">
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/10"><MessageCircle size={15} className="text-primary-glow" /> Live chat di pojok kanan bawah</span>
              <a href={LEGAL.telegramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.06] border border-white/10 hover:border-primary-glow/60"><Send size={15} className="text-primary-glow" /> Telegram {LEGAL.telegram}</a>
            </div>
          </div>

          <nav aria-label="Dokumen lainnya" className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/50">
            {DOCS.filter((d) => d.href !== path).map((d) => <Link key={d.href} href={d.href} className="hover:text-white underline underline-offset-4 decoration-white/20">{d.label}</Link>)}
          </nav>
        </main>
        <LiveChat />
      </div>
    </>
  );
}
