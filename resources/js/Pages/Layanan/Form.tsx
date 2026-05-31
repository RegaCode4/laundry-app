import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '@/components/AppLayout';
import { Layanan } from '@/types';

interface Props {
    layanan?: Layanan;
}

export default function LayananForm({ layanan }: Props) {
    const isEdit = !!layanan;

    const { data, setData, post, put, processing, errors } = useForm({
        nama_layanan: layanan?.nama_layanan ?? '',
        harga:        layanan?.harga?.toString() ?? '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isEdit) {
            put(`/layanan/${layanan!.id}`);
        } else {
            post('/layanan');
        }
    };

    return (
        <AppLayout title={isEdit ? 'Edit Layanan' : 'Tambah Layanan'}>
            <Head title={isEdit ? 'Edit Layanan' : 'Tambah Layanan'} />

            <div className="max-w-md">
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
                    <form onSubmit={submit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                                Nama Layanan <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={data.nama_layanan}
                                onChange={(e) => setData('nama_layanan', e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                placeholder="Contoh: Kiloan, Express, Satuan"
                            />
                            {errors.nama_layanan && <p className="mt-1 text-xs text-red-500">{errors.nama_layanan}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                                Harga per kg (Rp) <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="number"
                                min="0"
                                value={data.harga}
                                onChange={(e) => setData('harga', e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                placeholder="8000"
                            />
                            {errors.harga && <p className="mt-1 text-xs text-red-500">{errors.harga}</p>}
                        </div>

                        <div className="flex gap-3 pt-2">
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-sm font-medium transition-colors"
                            >
                                {processing ? 'Menyimpan...' : isEdit ? 'Update' : 'Simpan'}
                            </button>
                            <Link
                                href="/layanan"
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
