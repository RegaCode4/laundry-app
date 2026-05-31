import { Head, useForm, Link } from '@inertiajs/react';
import { useEffect } from 'react';
import AppLayout from '@/components/AppLayout';

interface TransaksiOption {
    id: number;
    label: string;
    total: number;
}

interface Props {
    transaksi: TransaksiOption[];
}

export default function PembayaranForm({ transaksi }: Props) {
    // Pre-select from query param if coming from transaksi show page
    const params = new URLSearchParams(window.location.search);
    const preselect = params.get('id_transaksi') ?? transaksi[0]?.id?.toString() ?? '';

    const { data, setData, post, processing, errors } = useForm<{
        id_transaksi: string;
        metode: string;
        tanggal_bayar: string;
        bukti: File | null;
    }>({
        id_transaksi:  preselect,
        metode:        'Tunai',
        tanggal_bayar: new Date().toISOString().split('T')[0],
        bukti:         null,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/pembayaran', {
            forceFormData: true,
        });
    };

    const selectedTransaksi = transaksi.find((t) => t.id.toString() === data.id_transaksi);

    return (
        <AppLayout title="Catat Pembayaran">
            <Head title="Catat Pembayaran" />

            <div className="max-w-lg">
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
                    {transaksi.length === 0 ? (
                        <div className="text-center py-8">
                            <p className="text-slate-500 dark:text-slate-400 mb-4">
                                Semua transaksi sudah memiliki pembayaran.
                            </p>
                            <Link
                                href="/pembayaran"
                                className="text-indigo-600 hover:underline text-sm"
                            >
                                ← Kembali ke Riwayat Pembayaran
                            </Link>
                        </div>
                    ) : (
                        <form onSubmit={submit} className="space-y-4">
                            {/* Transaksi */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                                    Transaksi <span className="text-red-500">*</span>
                                </label>
                                <select
                                    value={data.id_transaksi}
                                    onChange={(e) => setData('id_transaksi', e.target.value)}
                                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                >
                                    {transaksi.map((t) => (
                                        <option key={t.id} value={t.id}>{t.label}</option>
                                    ))}
                                </select>
                                {errors.id_transaksi && <p className="mt-1 text-xs text-red-500">{errors.id_transaksi}</p>}
                            </div>

                            {/* Metode */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                                    Metode Pembayaran <span className="text-red-500">*</span>
                                </label>
                                <select
                                    value={data.metode}
                                    onChange={(e) => setData('metode', e.target.value)}
                                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                >
                                    <option>Tunai</option>
                                    <option>Transfer Bank</option>
                                    <option>QRIS</option>
                                    <option>GoPay</option>
                                    <option>OVO</option>
                                    <option>Dana</option>
                                </select>
                                {errors.metode && <p className="mt-1 text-xs text-red-500">{errors.metode}</p>}
                            </div>

                            {/* Tanggal bayar */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                                    Tanggal Bayar <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="date"
                                    value={data.tanggal_bayar}
                                    onChange={(e) => setData('tanggal_bayar', e.target.value)}
                                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                />
                                {errors.tanggal_bayar && <p className="mt-1 text-xs text-red-500">{errors.tanggal_bayar}</p>}
                            </div>

                            {/* Bukti */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                                    Bukti Pembayaran <span className="text-slate-400 font-normal">(opsional)</span>
                                </label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setData('bukti', e.target.files?.[0] ?? null)}
                                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:bg-indigo-100 file:text-indigo-700"
                                />
                                {errors.bukti && <p className="mt-1 text-xs text-red-500">{errors.bukti}</p>}
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3 pt-2">
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-sm font-medium transition-colors"
                                >
                                    {processing ? 'Menyimpan...' : 'Simpan Pembayaran'}
                                </button>
                                <Link
                                    href="/pembayaran"
                                    className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                                >
                                    Batal
                                </Link>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}
