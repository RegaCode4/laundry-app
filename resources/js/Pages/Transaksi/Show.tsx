import { Head, Link, useForm } from '@inertiajs/react';
import AppLayout from '@/components/AppLayout';
import StatusBadge from '@/components/StatusBadge';
import { Transaksi } from '@/types';

interface Props {
    transaksi: Transaksi;
}

const STATUS_OPTIONS = ['diproses', 'dicuci', 'disetrika', 'selesai', 'diambil'] as const;

function formatRupiah(n: number) {
    return 'Rp ' + n.toLocaleString('id-ID');
}

export default function TransaksiShow({ transaksi }: Props) {
    const { data, setData, patch, processing } = useForm({
        status: transaksi.status,
    });

    const handleStatusUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        patch(`/transaksi/${transaksi.id}/status`);
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <AppLayout title={`Transaksi #${transaksi.id}`}>
            <Head title={`Transaksi #${transaksi.id}`} />

            <div className="max-w-2xl space-y-4">
                {/* Header card */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                                Nota #{transaksi.id}
                            </h2>
                            <p className="text-sm text-slate-500 mt-0.5">{transaksi.tanggal}</p>
                        </div>
                        <StatusBadge status={transaksi.status} />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <p className="text-slate-500 dark:text-slate-400">Pelanggan</p>
                            <p className="font-medium text-slate-800 dark:text-white">{transaksi.pelanggan}</p>
                        </div>
                        {transaksi.no_hp && (
                            <div>
                                <p className="text-slate-500 dark:text-slate-400">No HP</p>
                                <p className="font-medium text-slate-800 dark:text-white font-mono">{transaksi.no_hp}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Detail items */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700">
                        <h3 className="font-semibold text-slate-800 dark:text-white">Detail Layanan</h3>
                    </div>
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="text-left text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider bg-slate-50 dark:bg-slate-700/50">
                                <th className="px-6 py-3">Layanan</th>
                                <th className="px-6 py-3 text-right">Berat</th>
                                <th className="px-6 py-3 text-right">Subtotal</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                            {transaksi.detail?.map((d, i) => (
                                <tr key={i}>
                                    <td className="px-6 py-3 text-slate-800 dark:text-white">{d.nama_layanan}</td>
                                    <td className="px-6 py-3 text-right text-slate-600 dark:text-slate-400">{d.berat} kg</td>
                                    <td className="px-6 py-3 text-right font-medium text-slate-800 dark:text-white">{formatRupiah(d.subtotal)}</td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr className="bg-slate-50 dark:bg-slate-700/50">
                                <td colSpan={2} className="px-6 py-3 font-semibold text-slate-700 dark:text-slate-300 text-right">
                                    Total
                                </td>
                                <td className="px-6 py-3 text-right font-bold text-indigo-600 dark:text-indigo-400 text-base">
                                    {formatRupiah(transaksi.total)}
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                </div>

                {/* Pembayaran info */}
                {transaksi.pembayaran && (
                    <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl border border-emerald-200 dark:border-emerald-800 p-5">
                        <h3 className="font-semibold text-emerald-800 dark:text-emerald-400 mb-3">✅ Sudah Dibayar</h3>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                            <div>
                                <p className="text-emerald-600 dark:text-emerald-500">Metode</p>
                                <p className="font-medium text-emerald-800 dark:text-emerald-300">{transaksi.pembayaran.metode}</p>
                            </div>
                            <div>
                                <p className="text-emerald-600 dark:text-emerald-500">Tanggal Bayar</p>
                                <p className="font-medium text-emerald-800 dark:text-emerald-300">{transaksi.pembayaran.tanggal_bayar}</p>
                            </div>
                        </div>
                        {transaksi.pembayaran.bukti && (
                            <a
                                href={transaksi.pembayaran.bukti}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-3 inline-flex items-center gap-1 text-sm text-emerald-700 dark:text-emerald-400 hover:underline"
                            >
                                📎 Lihat Bukti Pembayaran
                            </a>
                        )}
                    </div>
                )}

                {/* Update status */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
                    <h3 className="font-semibold text-slate-800 dark:text-white mb-4">Update Status</h3>
                    <form onSubmit={handleStatusUpdate} className="flex gap-3 items-center">
                        <select
                            value={data.status}
                            onChange={(e) => setData('status', e.target.value as typeof data.status)}
                            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                        >
                            {STATUS_OPTIONS.map((s) => (
                                <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                            ))}
                        </select>
                        <button
                            type="submit"
                            disabled={processing}
                            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-white text-sm font-medium transition-colors"
                        >
                            Update
                        </button>
                    </form>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                    <Link
                        href="/transaksi"
                        className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                    >
                        ← Kembali
                    </Link>
                    <button
                        onClick={handlePrint}
                        className="px-4 py-2.5 rounded-xl bg-slate-800 dark:bg-slate-600 hover:bg-slate-700 text-white text-sm font-medium transition-colors"
                    >
                        🖨️ Cetak Nota
                    </button>
                    {!transaksi.pembayaran && (
                        <Link
                            href={`/pembayaran/create?id_transaksi=${transaksi.id}`}
                            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition-colors"
                        >
                            💰 Catat Pembayaran
                        </Link>
                    )}
                </div>
            </div>

            {/* Print styles */}
            <style>{`
                @media print {
                    .sidebar, header, form, .flex.gap-3 { display: none !important; }
                    .main { margin: 0 !important; }
                }
            `}</style>
        </AppLayout>
    );
}
