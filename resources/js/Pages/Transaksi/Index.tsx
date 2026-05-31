import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import StatusBadge from '@/components/StatusBadge';
import ConfirmDialog from '@/components/ConfirmDialog';
import { Transaksi } from '@/types';

interface Props {
    transaksi: Transaksi[];
}

function formatRupiah(n: number) {
    return 'Rp ' + n.toLocaleString('id-ID');
}

function buildWaLink(t: Transaksi): string {
    const noWa = '62' + (t.no_hp ?? '').replace(/^0/, '');
    const harga = t.total.toLocaleString('id-ID');
    const pesan = `Halo ${t.pelanggan} 👋\n\n✅ Transaksi laundry Anda *SUDAH SELESAI*\n🧾 ID Transaksi : ${t.id}\n💰 Total Bayar  : Rp ${harga}\n\nSilakan lakukan pembayaran ya 🙏\nTerima kasih 😊`;
    return `https://wa.me/${noWa}?text=${encodeURIComponent(pesan)}`;
}

export default function TransaksiIndex({ transaksi }: Props) {
    const [search, setSearch] = useState('');
    const [deleteTarget, setDeleteTarget] = useState<Transaksi | null>(null);

    const filtered = transaksi.filter(
        (t) =>
            t.pelanggan.toLowerCase().includes(search.toLowerCase()) ||
            String(t.id).includes(search)
    );

    const handleDelete = () => {
        if (!deleteTarget) return;
        router.delete(`/transaksi/${deleteTarget.id}`);
        setDeleteTarget(null);
    };

    return (
        <AppLayout title="Transaksi">
            <Head title="Transaksi" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <input
                    type="text"
                    placeholder="Cari ID atau nama pelanggan..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full sm:w-72 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <Link
                    href="/transaksi/create"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors shadow-sm"
                >
                    + Tambah Transaksi
                </Link>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="text-left text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider bg-slate-50 dark:bg-slate-700/50">
                                <th className="px-6 py-3">ID</th>
                                <th className="px-6 py-3">Pelanggan</th>
                                <th className="px-6 py-3">Tanggal</th>
                                <th className="px-6 py-3">Total</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-10 text-center text-slate-400">
                                        {search ? 'Tidak ada hasil.' : 'Belum ada transaksi.'}
                                    </td>
                                </tr>
                            ) : (
                                filtered.map((t) => (
                                    <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                                        <td className="px-6 py-3 font-mono text-slate-500">#{t.id}</td>
                                        <td className="px-6 py-3 font-medium text-slate-800 dark:text-white">{t.pelanggan}</td>
                                        <td className="px-6 py-3 text-slate-600 dark:text-slate-400">{t.tanggal}</td>
                                        <td className="px-6 py-3 font-medium text-slate-800 dark:text-white">{formatRupiah(t.total)}</td>
                                        <td className="px-6 py-3">
                                            <StatusBadge status={t.status} />
                                        </td>
                                        <td className="px-6 py-3">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link
                                                    href={`/transaksi/${t.id}`}
                                                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-100 text-indigo-700 hover:bg-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-400 transition-colors"
                                                >
                                                    Lihat
                                                </Link>
                                                {t.status === 'selesai' && t.no_hp && (
                                                    <a
                                                        href={buildWaLink(t)}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-100 text-emerald-700 hover:bg-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 transition-colors"
                                                    >
                                                        WA
                                                    </a>
                                                )}
                                                <button
                                                    onClick={() => setDeleteTarget(t)}
                                                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 transition-colors"
                                                >
                                                    Hapus
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <ConfirmDialog
                open={!!deleteTarget}
                message={`Hapus transaksi #${deleteTarget?.id} (${deleteTarget?.pelanggan})? Semua detail akan ikut terhapus.`}
                onConfirm={handleDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </AppLayout>
    );
}
