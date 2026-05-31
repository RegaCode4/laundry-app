import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import ConfirmDialog from '@/components/ConfirmDialog';
import { Layanan } from '@/types';

interface Props {
    layanan: Layanan[];
}

function formatRupiah(n: number) {
    return 'Rp ' + n.toLocaleString('id-ID');
}

export default function LayananIndex({ layanan }: Props) {
    const [deleteTarget, setDeleteTarget] = useState<Layanan | null>(null);

    const handleDelete = () => {
        if (!deleteTarget) return;
        router.delete(`/layanan/${deleteTarget.id}`);
        setDeleteTarget(null);
    };

    return (
        <AppLayout title="Layanan">
            <Head title="Layanan" />

            <div className="flex justify-end mb-6">
                <Link
                    href="/layanan/create"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors shadow-sm"
                >
                    + Tambah Layanan
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {layanan.length === 0 ? (
                    <div className="col-span-3 py-16 text-center text-slate-400">
                        Belum ada layanan. Tambahkan layanan pertama.
                    </div>
                ) : (
                    layanan.map((l) => (
                        <div
                            key={l.id}
                            className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm hover:shadow-md transition-shadow"
                        >
                            <div className="flex items-start justify-between mb-3">
                                <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-xl">
                                    🧺
                                </div>
                                <div className="flex gap-2">
                                    <Link
                                        href={`/layanan/${l.id}/edit`}
                                        className="px-3 py-1 rounded-lg text-xs font-medium bg-amber-100 text-amber-700 hover:bg-amber-200 dark:bg-amber-900/30 dark:text-amber-400 transition-colors"
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        onClick={() => setDeleteTarget(l)}
                                        className="px-3 py-1 rounded-lg text-xs font-medium bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 transition-colors"
                                    >
                                        Hapus
                                    </button>
                                </div>
                            </div>
                            <h3 className="font-semibold text-slate-800 dark:text-white">{l.nama_layanan}</h3>
                            <p className="text-indigo-600 dark:text-indigo-400 font-bold mt-1">
                                {formatRupiah(l.harga)} <span className="text-xs font-normal text-slate-400">/ kg</span>
                            </p>
                        </div>
                    ))
                )}
            </div>

            <ConfirmDialog
                open={!!deleteTarget}
                message={`Hapus layanan "${deleteTarget?.nama_layanan}"?`}
                onConfirm={handleDelete}
                onCancel={() => setDeleteTarget(null)}
            />
        </AppLayout>
    );
}
