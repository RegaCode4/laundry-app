import { Head, useForm, Link } from '@inertiajs/react';
import StatusBadge from '@/components/StatusBadge';

interface PelangganInfo {
    nama: string;
    no_hp: string;
    alamat: string;
}

interface TransaksiRow {
    id: number;
    tanggal: string;
    total: number;
    status: string;
}

interface Props {
    phone?: string;
    pelanggan?: PelangganInfo | null;
    transaksi?: TransaksiRow[];
}

function formatRupiah(n: number) {
    return 'Rp ' + n.toLocaleString('id-ID');
}

export default function PortalIndex({ phone, pelanggan, transaksi }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        phone: phone ?? '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/portal/cari');
    };

    const searched = phone !== undefined;

    return (
        <>
            <Head title="Portal Pelanggan" />

            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 dark:from-slate-900 dark:to-slate-800">
                {/* Header */}
                <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700 sticky top-0 z-10">
                    <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span className="text-xl">💧</span>
                            <span className="font-bold text-slate-800 dark:text-white">Kinclong Laundry</span>
                        </div>
                        <Link
                            href="/login"
                            className="text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 font-medium"
                        >
                            Login Staff →
                        </Link>
                    </div>
                </header>

                <div className="max-w-3xl mx-auto px-4 py-10">
                    {/* Search card */}
                    <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-lg border border-slate-200 dark:border-slate-700 p-8 mb-6">
                        <div className="text-center mb-6">
                            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-100 dark:bg-indigo-900/30 text-3xl mb-3">
                                🔍
                            </div>
                            <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Cek Status Laundry</h1>
                            <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
                                Masukkan nomor HP yang terdaftar untuk melihat status cucian Anda
                            </p>
                        </div>

                        <form onSubmit={submit} className="flex gap-3">
                            <input
                                type="text"
                                value={data.phone}
                                onChange={(e) => setData('phone', e.target.value)}
                                placeholder="Contoh: 08123456789"
                                className="flex-1 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                required
                            />
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-sm font-medium transition-colors"
                            >
                                {processing ? '...' : 'Cari'}
                            </button>
                        </form>
                        {errors.phone && <p className="mt-2 text-xs text-red-500">{errors.phone}</p>}
                    </div>

                    {/* Not found */}
                    {searched && !pelanggan && (
                        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-5 text-center">
                            <p className="text-amber-700 dark:text-amber-400">
                                Pelanggan dengan nomor <strong>{phone}</strong> tidak ditemukan.
                            </p>
                        </div>
                    )}

                    {/* Results */}
                    {pelanggan && (
                        <>
                            {/* Pelanggan info */}
                            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 mb-4 shadow-sm">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center font-bold text-indigo-600 dark:text-indigo-400">
                                        {pelanggan.nama[0]?.toUpperCase()}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-800 dark:text-white">{pelanggan.nama}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">
                                            {pelanggan.no_hp} · {pelanggan.alamat}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Transaksi list */}
                            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
                                <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700">
                                    <h2 className="font-semibold text-slate-800 dark:text-white">Daftar Transaksi</h2>
                                </div>

                                {!transaksi || transaksi.length === 0 ? (
                                    <div className="px-6 py-10 text-center text-slate-400">
                                        Belum ada transaksi.
                                    </div>
                                ) : (
                                    <div className="divide-y divide-slate-100 dark:divide-slate-700">
                                        {transaksi.map((t) => (
                                            <div key={t.id} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                                                <div>
                                                    <p className="font-medium text-slate-800 dark:text-white">
                                                        #{t.id} · {t.tanggal}
                                                    </p>
                                                    <p className="text-sm text-slate-500 dark:text-slate-400">
                                                        {formatRupiah(t.total)}
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <StatusBadge status={t.status} />
                                                    <Link
                                                        href={`/portal/transaksi/${t.id}`}
                                                        className="text-xs text-indigo-600 hover:underline dark:text-indigo-400"
                                                    >
                                                        Detail →
                                                    </Link>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </>
    );
}
