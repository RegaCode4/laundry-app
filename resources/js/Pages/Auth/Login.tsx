import { useEffect, useRef } from 'react';
import { Head, useForm } from '@inertiajs/react';
import LiquidChrome from '@/components/LiquidChrome';

export default function Login({ status }: { status?: string }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        username: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => reset('password');
    }, []);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <>
            <Head title="Login" />

            <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
                {/* LiquidChrome background */}
                <div className="absolute inset-0">
                    <LiquidChrome
                        baseColor={[0.05, 0.05, 0.12]}
                        speed={0.8}
                        amplitude={0.4}
                        interactive={true}
                    />
                </div>

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 via-transparent to-purple-900/40 pointer-events-none" />

                {/* Card */}
                <div className="relative z-10 w-full max-w-md mx-4">
                    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8">
                        {/* Logo */}
                        <div className="text-center mb-8">
                            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-600 shadow-lg shadow-indigo-500/40 mb-4">
                                <span className="text-3xl">💧</span>
                            </div>
                            <h1 className="text-2xl font-bold text-white">Kinclong Laundry</h1>
                            <p className="text-slate-300 text-sm mt-1">Masuk ke panel admin</p>
                        </div>

                        {status && (
                            <div className="mb-4 p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-sm text-center">
                                {status}
                            </div>
                        )}

                        <form onSubmit={submit} className="space-y-4">
                            {/* Username */}
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                                    Username
                                </label>
                                <input
                                    type="text"
                                    value={data.username}
                                    onChange={(e) => setData('username', e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                    placeholder="Masukkan username"
                                    autoFocus
                                    required
                                />
                                {errors.username && (
                                    <p className="mt-1.5 text-xs text-red-400">{errors.username}</p>
                                )}
                            </div>

                            {/* Password */}
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    value={data.password}
                                    onChange={(e) => setData('password', e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                                    placeholder="Masukkan password"
                                    required
                                />
                                {errors.password && (
                                    <p className="mt-1.5 text-xs text-red-400">{errors.password}</p>
                                )}
                            </div>

                            {/* Remember */}
                            <div className="flex items-center gap-2">
                                <input
                                    id="remember"
                                    type="checkbox"
                                    checked={data.remember}
                                    onChange={(e) => setData('remember', e.target.checked)}
                                    className="w-4 h-4 rounded border-white/30 bg-white/10 text-indigo-600 focus:ring-indigo-500"
                                />
                                <label htmlFor="remember" className="text-sm text-slate-300">
                                    Ingat saya
                                </label>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold transition-all duration-200 shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:-translate-y-0.5"
                            >
                                {processing ? 'Memproses...' : 'Masuk'}
                            </button>
                        </form>

                        {/* Portal link */}
                        <div className="mt-6 text-center">
                            <a
                                href="/portal"
                                className="text-sm text-slate-400 hover:text-white transition-colors"
                            >
                                ← Kembali ke Portal Pelanggan
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
