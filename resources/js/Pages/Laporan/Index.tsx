import { Head } from '@inertiajs/react';
import { useEffect, useRef } from 'react';
import AppLayout from '@/components/AppLayout';

interface ChartPoint {
    tanggal: string;
    omzet: number;
}

interface Props {
    chart_data: ChartPoint[];
}

function formatRupiah(n: number) {
    return 'Rp ' + n.toLocaleString('id-ID');
}

export default function LaporanIndex({ chart_data }: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const labels = chart_data.map((d) => d.tanggal);
        const values = chart_data.map((d) => d.omzet);
        const maxVal = Math.max(...values, 1);

        const W = canvas.width;
        const H = canvas.height;
        const padL = 70, padR = 20, padT = 20, padB = 40;
        const chartW = W - padL - padR;
        const chartH = H - padT - padB;

        ctx.clearRect(0, 0, W, H);

        // Grid lines
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 4; i++) {
            const y = padT + (chartH / 4) * i;
            ctx.beginPath();
            ctx.moveTo(padL, y);
            ctx.lineTo(W - padR, y);
            ctx.stroke();

            // Y labels
            const val = maxVal - (maxVal / 4) * i;
            ctx.fillStyle = '#94a3b8';
            ctx.font = '11px system-ui';
            ctx.textAlign = 'right';
            ctx.fillText(
                val >= 1000 ? `${(val / 1000).toFixed(0)}k` : val.toFixed(0),
                padL - 8,
                y + 4
            );
        }

        // Area fill
        const gradient = ctx.createLinearGradient(0, padT, 0, padT + chartH);
        gradient.addColorStop(0, 'rgba(99,102,241,0.3)');
        gradient.addColorStop(1, 'rgba(99,102,241,0)');

        ctx.beginPath();
        values.forEach((v, i) => {
            const x = padL + (chartW / (values.length - 1)) * i;
            const y = padT + chartH - (v / maxVal) * chartH;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.lineTo(padL + chartW, padT + chartH);
        ctx.lineTo(padL, padT + chartH);
        ctx.closePath();
        ctx.fillStyle = gradient;
        ctx.fill();

        // Line
        ctx.beginPath();
        ctx.strokeStyle = '#6366f1';
        ctx.lineWidth = 2.5;
        ctx.lineJoin = 'round';
        values.forEach((v, i) => {
            const x = padL + (chartW / (values.length - 1)) * i;
            const y = padT + chartH - (v / maxVal) * chartH;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.stroke();

        // Dots + X labels
        values.forEach((v, i) => {
            const x = padL + (chartW / (values.length - 1)) * i;
            const y = padT + chartH - (v / maxVal) * chartH;

            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fillStyle = '#6366f1';
            ctx.fill();
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 2;
            ctx.stroke();

            ctx.fillStyle = '#94a3b8';
            ctx.font = '11px system-ui';
            ctx.textAlign = 'center';
            ctx.fillText(labels[i], x, H - 8);
        });
    }, [chart_data]);

    const totalOmzet = chart_data.reduce((s, d) => s + d.omzet, 0);
    const maxOmzet = Math.max(...chart_data.map((d) => d.omzet));

    return (
        <AppLayout title="Laporan">
            <Head title="Laporan" />

            {/* Summary cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm">
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Total Omzet (7 Hari)</p>
                    <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{formatRupiah(totalOmzet)}</p>
                </div>
                <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm">
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">Omzet Tertinggi</p>
                    <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{formatRupiah(maxOmzet)}</p>
                </div>
            </div>

            {/* Chart */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm mb-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="font-semibold text-slate-800 dark:text-white">Omzet 7 Hari Terakhir</h2>
                </div>
                <canvas
                    ref={canvasRef}
                    width={700}
                    height={280}
                    className="w-full"
                    style={{ maxHeight: 280 }}
                />
            </div>

            {/* Table */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden mb-6">
                <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700">
                    <h2 className="font-semibold text-slate-800 dark:text-white">Rincian Per Hari</h2>
                </div>
                <table className="w-full text-sm">
                    <thead>
                        <tr className="text-left text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider bg-slate-50 dark:bg-slate-700/50">
                            <th className="px-6 py-3">Tanggal</th>
                            <th className="px-6 py-3 text-right">Omzet</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                        {chart_data.map((d, i) => (
                            <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                                <td className="px-6 py-3 text-slate-700 dark:text-slate-300">{d.tanggal}</td>
                                <td className="px-6 py-3 text-right font-medium text-slate-800 dark:text-white">
                                    {formatRupiah(d.omzet)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Export */}
            <a
                href="/laporan/export"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium transition-colors shadow-sm"
            >
                📥 Download Excel
            </a>
        </AppLayout>
    );
}
