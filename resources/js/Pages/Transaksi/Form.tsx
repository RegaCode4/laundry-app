import { Head, useForm, Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import AppLayout from '@/components/AppLayout';
import { Pelanggan, Layanan } from '@/types';

interface Props {
    pelanggan: Pick<Pelanggan, 'id' | 'nama'>[];
    layanan: Pick<Layanan, 'id' | 'nama_layanan' | 'harga'>[];
}

interface Item {
    id_layanan: string;
    berat: string;
    harga: number;
    subtotal: number;
}

function formatRupiah(n: number) {
    return 'Rp ' + n.toLocaleString('id-ID');
}

export default function TransaksiForm({ pelanggan, layanan }: Props) {
    const [items, setItems] = useState<Item[]>([
        { id_layanan: layanan[0]?.id?.toString() ?? '', berat: '', harga: layanan[0]?.harga ?? 0, subtotal: 0 },
    ]);

    const { data, setData, post, processing, errors } = useForm<{
        id_pelanggan: string;
        tanggal: string;
        items: { id_layanan: string; berat: string }[];
    }>({
        id_pelanggan: pelanggan[0]?.id?.toString() ?? '',
        tanggal: new Date().toISOString().split('T')[0],
        items: [],
    });

    // Sync items to form data
    useEffect(() => {
        setData('items', items.map((i) => ({ id_layanan: i.id_layanan, berat: i.berat })));
    }, [items]);

    const total = items.reduce((sum, i) => sum + i.subtotal, 0);

    const updateItem = (index: number, field: keyof Item, value: string) => {
        setItems((prev) => {
            const next = [...prev];
            const item = { ...next[index] };

            if (field === 'id_layanan') {
                item.id_layanan = value;
                const found = layanan.find((l) => l.id.toString() === value);
                item.harga = found?.harga ?? 0;
            } else if (field === 'berat') {
                item.berat = value;
            }

            item.subtotal = Math.round(parseFloat(item.berat || '0') * item.harga);
            next[index] = item;
            return next;
        });
    };

    const addItem = () => {
        setItems((prev) => [
            ...prev,
            { id_layanan: layanan[0]?.id?.toString() ?? '', berat: '', harga: layanan[0]?.harga ?? 0, subtotal: 0 },
        ]);
    };

    const removeItem = (index: number) => {
        setItems((prev) => prev.filter((_, i) => i !== index));
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/transaksi');
    };

    return (
        <AppLayout title="Tambah Transaksi">
            <Head title="Tambah Transaksi" />

            <div className="max-w-2xl">
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
                    <form onSubmit={submit} className="space-y-5">
                        {/* Pelanggan */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                                Pelanggan <span className="text-red-500">*</span>
                            </label>
                            <select
                                value={data.id_pelanggan}
                                onChange={(e) => setData('id_pelanggan', e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                            >
                                {pelanggan.map((p) => (
                                    <option key={p.id} value={p.id}>{p.nama}</option>
                                ))}
                            </select>
                            {errors.id_pelanggan && <p className="mt-1 text-xs text-red-500">{errors.id_pelanggan}</p>}
                        </div>

                        {/* Tanggal */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                                Tanggal <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="date"
                                value={data.tanggal}
                                onChange={(e) => setData('tanggal', e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                            />
                            {errors.tanggal && <p className="mt-1 text-xs text-red-500">{errors.tanggal}</p>}
                        </div>

                        {/* Items */}
                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                                    Detail Layanan <span className="text-red-500">*</span>
                                </label>
                                <button
                                    type="button"
                                    onClick={addItem}
                                    className="text-xs text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 font-medium"
                                >
                                    + Tambah Item
                                </button>
                            </div>

                            {(errors as any).items && (
                                <p className="mb-2 text-xs text-red-500">{(errors as any).items}</p>
                            )}

                            <div className="space-y-3">
                                {items.map((item, index) => (
                                    <div key={index} className="flex gap-2 items-start p-3 rounded-xl bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600">
                                        {/* Layanan select */}
                                        <div className="flex-1">
                                            <select
                                                value={item.id_layanan}
                                                onChange={(e) => updateItem(index, 'id_layanan', e.target.value)}
                                                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                            >
                                                {layanan.map((l) => (
                                                    <option key={l.id} value={l.id}>
                                                        {l.nama_layanan} — {formatRupiah(l.harga)}/kg
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        {/* Berat */}
                                        <div className="w-28">
                                            <input
                                                type="number"
                                                step="0.01"
                                                min="0.01"
                                                placeholder="Berat kg"
                                                value={item.berat}
                                                onChange={(e) => updateItem(index, 'berat', e.target.value)}
                                                className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                            />
                                        </div>

                                        {/* Subtotal */}
                                        <div className="w-32 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-600 text-sm text-slate-600 dark:text-slate-300 text-right">
                                            {formatRupiah(item.subtotal)}
                                        </div>

                                        {/* Remove */}
                                        {items.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removeItem(index)}
                                                className="p-2 rounded-lg text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                                            >
                                                ✕
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Total */}
                        <div className="flex items-center justify-between p-4 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800">
                            <span className="font-semibold text-slate-700 dark:text-slate-300">Total</span>
                            <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
                                {formatRupiah(total)}
                            </span>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3">
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-sm font-medium transition-colors"
                            >
                                {processing ? 'Menyimpan...' : 'Simpan Transaksi'}
                            </button>
                            <Link
                                href="/transaksi"
                                className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
                            >
                                Batal
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
