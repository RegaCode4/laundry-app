import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/components/AppLayout';
import { Pembayaran } from '@/types';

interface Props {
    pembayaran: Pembayaran[];
}

function formatRupiah(n: number) {
    return 'Rp ' + n.toLocaleString('id-ID');
}

export default function PembayaranIndex({ pembayaran }: Props) {
    return (
        <AppLayout title="Pembayaran">
            <Head title="Pembayaran" />

            <div className="flex justify-end mb-6">
                <Link
                    href="/pembayaran/create"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors shadow-sm"
                >
                    + Catat Pembayaran
                </Link>
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="text-left text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider bg-slate-50 dark:bg-slate-700/50">
                                <th className="px-6 py-3">No</th>
                                <th className="px-6 py-3">ID Transaksi</th>
                                <th className="px-6 py-3">Pelanggan</th>
                                <th className="px-6 py-3">Total</th>
                                <th className="px-6 py-3">Metode</th>
                                <th className="px-6 py-3">Tanggal Bayar</th>
                                <th className="px-6 py-3">Bukti</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                            {pembayaran.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-10 text-center text-slate-400">
                                        Belum ada data pembayaran.
                                    </td>
                                </tr>
                            ) : (
                                pembayaran.map((p, i) => (
                                    <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                                        <td className="px-6 py-3 text-slate-500">{i + 1}</td>
                                        <td className="px-6 py-3">
                                            <Link
                                                href={`/transaksi/${p.id_transaksi}`}
                                                className="font-mono text-indigo-600 hover:underline dark:text-indigo-400"
                                            >
                                                #{p.id_transaksi}
                                            </Link>
                                        </td>
                                        <td className="px-6 py-3 font-medium text-slate-800 dark:text-white">{p.pelanggan}</td>
                                        <td className="px-6 py-3 font-medium text-slate-800 dark:text-white">{formatRupiah(p.total)}</td>
                                        <td className="px-6 py-3 text-slate-600 dark:text-slate-400">{p.metode}</td>
                                        <td className="px-6 py-3 text-slate-600 dark:text-slate-400">{p.tanggal_bayar}</td>
                                        <td className="px-6 py-3">
                                            {p.bukti ? (
                                                <a
                                                    href={p.bukti}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="text-indigo-600 hover:underline dark:text-indigo-400 text-xs"
                                                >
                                                    Lihat
                                                </a>
                                            ) : (
                                                <span className="text-slate-400 text-xs">—</span>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
