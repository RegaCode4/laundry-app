import { Head, Link } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import LiquidChrome from '@/components/LiquidChrome';

const features = [
    { icon: '⚡', title: 'Express', desc: 'Selesai dalam 3 jam untuk kebutuhan mendesak.' },
    { icon: '🧺', title: 'Kiloan', desc: 'Harga terjangkau per kilogram, cocok untuk pakaian harian.' },
    { icon: '👟', title: 'Satuan', desc: 'Perawatan khusus untuk sepatu, tas, dan item spesial.' },
    { icon: '✅', title: 'Higienis', desc: 'Standar kebersihan tinggi dengan deterjen premium.' },
    { icon: '📱', title: 'Notifikasi WA', desc: 'Dapat notifikasi WhatsApp saat cucian selesai.' },
    { icon: '🔍', title: 'Cek Status', desc: 'Pantau status cucian kapan saja via portal pelanggan.' },
];

export default function LandingIndex() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handler);
        return () => window.removeEventListener('scroll', handler);
    }, []);

    return (
        <>
            <Head title="Kinclong Laundry" />

            {/* Navbar */}
            <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
                scrolled
                    ? 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-sm border-b border-slate-200 dark:border-slate-700'
                    : 'bg-transparent'
            }`}>
                <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-xl">💧</span>
                        <span className={`font-bold ${scrolled ? 'text-slate-800 dark:text-white' : 'text-white'}`}>
                            Kinclong Laundry
                        </span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link
                            href="/portal"
                            className={`text-sm font-medium transition-colors ${
                                scrolled
                                    ? 'text-slate-600 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
                                    : 'text-white/80 hover:text-white'
                            }`}
                        >
                            Cek Status
                        </Link>
                        <Link
                            href="/login"
                            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors"
                        >
                            Login Staff
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0">
                    <LiquidChrome
                        baseColor={[0.04, 0.04, 0.12]}
                        speed={0.6}
                        amplitude={0.35}
                        interactive={true}
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40 pointer-events-none" />

                <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/80 text-sm mb-6">
                        <span>✨</span> Laundry Profesional Padang
                    </div>
                    <h1 className="text-5xl sm:text-6xl font-bold text-white leading-tight mb-4">
                        Bersih, Wangi,<br />
                        <span className="text-indigo-400">Tepat Waktu</span>
                    </h1>
                    <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
                        Layanan laundry modern dengan standar kebersihan tinggi. Kiloan, express, dan satuan tersedia.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <Link
                            href="/portal"
                            className="px-8 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all hover:-translate-y-0.5 shadow-lg shadow-indigo-500/30"
                        >
                            🔍 Cek Status Laundry
                        </Link>
                        <a
                            href="#layanan"
                            className="px-8 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white font-semibold transition-all"
                        >
                            Lihat Layanan
                        </a>
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 animate-bounce">
                    ↓
                </div>
            </section>

            {/* Features */}
            <section id="layanan" className="py-20 bg-white dark:bg-slate-900">
                <div className="max-w-5xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-3">Layanan Kami</h2>
                        <p className="text-slate-500 dark:text-slate-400">Pilihan layanan lengkap untuk semua kebutuhan laundry Anda</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((f) => (
                            <div
                                key={f.title}
                                className="p-6 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-lg transition-all duration-200 group"
                            >
                                <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform">
                                    {f.icon}
                                </div>
                                <h3 className="font-semibold text-slate-800 dark:text-white mb-2">{f.title}</h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-slate-50 dark:bg-slate-800">
                <div className="max-w-2xl mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-4">
                        Sudah punya transaksi?
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 mb-8">
                        Cek status cucian Anda kapan saja dengan nomor HP yang terdaftar.
                    </p>
                    <Link
                        href="/portal"
                        className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-all hover:-translate-y-0.5 shadow-lg shadow-indigo-500/30"
                    >
                        🔍 Cek Status Sekarang
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-slate-900 text-slate-400 py-8">
                <div className="max-w-5xl mx-auto px-4 text-center text-sm">
                    <div className="flex items-center justify-center gap-2 mb-2">
                        <span>💧</span>
                        <span className="font-semibold text-white">Kinclong Laundry</span>
                    </div>
                    <p>© {new Date().getFullYear()} Kinclong Laundry. All rights reserved.</p>
                </div>
            </footer>
        </>
    );
}
