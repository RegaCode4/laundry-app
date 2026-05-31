import { Head, Link } from '@inertiajs/react';
import StatusBadge from '@/components/StatusBadge';

interface DetailItem {
    nama_layanan: string;
    berat: number | string;
    subtotal: number;
}

interface TransaksiDetail {
    id: number;
    pelanggan: string;
    tanggal: string;
    total: number;
    status: string;
    detail: DetailItem[];
}

interface Props {
    transaksi: TransaksiDetail;
}

function formatRupiah(n: number) {
    return 'Rp ' + n.toLocaleString('id-ID');
}

export default function PortalDetail({ transaksi }: Props) {
    return (
        <>
            <Head title={`Detail Transaksi #${transaksi.id}`} />

            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 dark:from-slate-900 dark:to-slate-800">
                <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700 sticky top-0 z-10">
                    <div className="max-w-2xl mx-auto px-4 py-3 flex items-center gap-3">
                        <Link href="/portal" className="text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white">
                            ←
                        </Link>
                        <span className="font-bold text-slate-800 dark:text-white">Detail Transaksi</span>
                    </div>
                </header>

                <div className="max-w-2xl mx-auto px-4 py-8 space-y-4">
                    {/* Header */}
                    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
                        <div className="flex items-start justify-between mb-4">
                            <div>
                                <h1 className="text-xl font-bold text-slate-800 dark:text-white">
                                    Transaksi #{transaksi.id}
                                </h1>
                                <p className="text-sm text-slate-500 mt-0.5">{transaksi.tanggal}</p>
                            </div>
                            <StatusBadge status={transaksi.status} />
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            Pelanggan: <span className="font-medium text-slate-800 dark:text-white">{transaksi.pelanggan}</span>
                        </p>
                    </div>

                    {/* Detail items */}
                    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
                        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700">
                            <h2 className="font-semibold text-slate-800 dark:text-white">Detail Layanan</h2>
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
                                {transaksi.detail.map((d, i) => (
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

                    {/* Print struk */}
                    <button
                        onClick={() => window.print()}
                        className="w-full py-3 rounded-xl bg-slate-800 dark:bg-slate-600 hover:bg-slate-700 text-white text-sm font-medium transition-colors"
                    >
                        🖨️ Cetak Struk
                    </button>
                </div>
            </div>

            <style>{`
                @media print {
                    header, button { display: none !important; }
                    body { background: white; }
                }
            `}</style>
        </>
    );
}
