import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/components/AppLayout';
import StatusBadge from '@/components/StatusBadge';

interface Stats {
    total_pelanggan: number;
    total_transaksi: number;
    omzet_hari_ini: number;
}

interface TransaksiRow {
    id: number;
    pelanggan: string;
    tanggal: string;
    total: number;
    status: string;
}

interface Props {
    stats: Stats;
    transaksi_terakhir: TransaksiRow[];
}

function formatRupiah(n: number) {
    return 'Rp ' + n.toLocaleString('id-ID');
}

const statCards = (stats: Stats) => [
    {
        label: 'Total Pelanggan',
        value: stats.total_pelanggan,
        icon: '👥',
        color: 'from-blue-500 to-blue-600',
        href: '/pelanggan',
    },
    {
        label: 'Total Transaksi',
        value: stats.total_transaksi,
        icon: '🧾',
        color: 'from-emerald-500 to-emerald-600',
        href: '/transaksi',
    },
    {
        label: 'Omzet Hari Ini',
        value: formatRupiah(stats.omzet_hari_ini),
        icon: '💰',
        color: 'from-amber-500 to-orange-500',
        href: '/laporan',
    },
];

export default function Dashboard({ stats, transaksi_terakhir }: Props) {
    return (
        <AppLayout title="Dashboard">
            <Head title="Dashboard" />

            {/* Stat cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                {statCards(stats).map((card) => (
                    <Link
                        key={card.label}
                        href={card.href}
                        className="group block"
                    >
                        <div className={`bg-gradient-to-br ${card.color} rounded-2xl p-5 text-white shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-200`}>
                            <div className="flex items-center justify-between mb-3">
                                <span className="text-3xl">{card.icon}</span>
                                <span className="text-white/60 text-xs group-hover:text-white/80 transition-colors">→</span>
                            </div>
                            <p className="text-white/80 text-sm mb-1">{card.label}</p>
                            <p className="text-2xl font-bold">{card.value}</p>
                        </div>
                    </Link>
                ))}
            </div>

            {/* Recent transactions */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-700">
                    <h2 className="font-semibold text-slate-800 dark:text-white">Transaksi Terakhir</h2>
                    <Link
                        href="/transaksi"
                        className="text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 font-medium"
                    >
                        Lihat semua →
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="text-left text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                                <th className="px-6 py-3">ID</th>
                                <th className="px-6 py-3">Pelanggan</th>
                                <th className="px-6 py-3">Tanggal</th>
                                <th className="px-6 py-3">Total</th>
                                <th className="px-6 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                            {transaksi_terakhir.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-slate-400">
                                        Belum ada transaksi
                                    </td>
                                </tr>
                            ) : (
                                transaksi_terakhir.map((t) => (
                                    <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                                        <td className="px-6 py-3 font-mono text-slate-500">#{t.id}</td>
                                        <td className="px-6 py-3 font-medium text-slate-800 dark:text-white">{t.pelanggan}</td>
                                        <td className="px-6 py-3 text-slate-600 dark:text-slate-400">{t.tanggal}</td>
                                        <td className="px-6 py-3 font-medium text-slate-800 dark:text-white">{formatRupiah(t.total)}</td>
                                        <td className="px-6 py-3">
                                            <StatusBadge status={t.status} />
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
