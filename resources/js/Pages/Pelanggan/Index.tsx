import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import ConfirmDialog from '@/components/ConfirmDialog';
import { Pelanggan } from '@/types';

interface Props {
    pelanggan: Pelanggan[];
}

export default function PelangganIndex({ pelanggan }: Props) {
    const [search, setSearch] = useState('');
    const [deleteTarget, setDeleteTarget] = useState<Pelanggan | null>(null);

    const filtered = pelanggan.filter(
        (p) =>
            p.nama.toLowerCase().includes(search.toLowerCase()) ||
            p.no_hp.includes(search)
    );

    const handleDelete = () => {
        if (!deleteTarget) return;
        router.delete(`/pelanggan/${deleteTarget.id}`);
        setDeleteTarget(null);
    };

    return (
        <AppLayout title="Pelanggan">
            <Head title="Pelanggan" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <input
                    type="text"
                    placeholder="Cari nama atau no HP..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full sm:w-72 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <Link
                    href="/pelanggan/create"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors shadow-sm"
                >
                    + Tambah Pelanggan
                </Link>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="text-left text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider bg-slate-50 dark:bg-slate-700/50">
                                <th className="px-6 py-3">No</th>
                                <th className="px-6 py-3">Nama</th>
                                <th className="px-6 py-3">No HP</th>
                                <th className="px-6 py-3">Alamat</th>
                                <th className="px-6 py-3 text-right">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-10 text-center text-slate-400">
                                        {search ? 'Tidak ada hasil pencarian.' : 'Belum ada data pelanggan.'}
                                    </td>
                                </tr>
                            ) : (
                                filtered.map((p, i) => (
                                    <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                                        <td className="px-6 py-3 text-slate-500">{i + 1}</td>
                                        <td className="px-6 py-3 font-medium text-slate-800 dark:text-white">{p.nama}</td>
                                        <td className="px-6 py-3 text-slate-600 dark:text-slate-400 font-mono">{p.no_hp}</td>
                                        <td className="px-6 py-3 text-slate-600 dark:text-slate-400 max-w-xs truncate">{p.alamat}</td>
                                        <td className="px-6 py-3">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link
                                                    href={`/pelanggan/${p.id}/edit`}
                                                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-100 text-amber-700 hover:bg-amber-200 dark:bg-amber-900/30 dark:text-amber-400 transition-colors"
                                                >
                                                    Edit
                                                </Link>
                                                <button
                                                    onClick={() => setDeleteTarget(p)}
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
                message={`Hapus pelanggan "${deleteTarget?.nama}"? Tindakan ini tidak bisa dibatalkan.`}
                onConfirm={handleDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </AppLayout>
    );
}
