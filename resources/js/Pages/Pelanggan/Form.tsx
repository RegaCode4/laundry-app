import { Head, useForm, Link } from '@inertiajs/react';
import AppLayout from '@/components/AppLayout';
import { Pelanggan } from '@/types';

interface Props {
    pelanggan?: Pelanggan;
}

export default function PelangganForm({ pelanggan }: Props) {
    const isEdit = !!pelanggan;

    const { data, setData, post, put, processing, errors } = useForm({
        nama:   pelanggan?.nama   ?? '',
        no_hp:  pelanggan?.no_hp  ?? '',
        alamat: pelanggan?.alamat ?? '',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isEdit) {
            put(`/pelanggan/${pelanggan!.id}`);
        } else {
            post('/pelanggan');
        }
    };

    return (
        <AppLayout title={isEdit ? 'Edit Pelanggan' : 'Tambah Pelanggan'}>
            <Head title={isEdit ? 'Edit Pelanggan' : 'Tambah Pelanggan'} />

            <div className="max-w-lg">
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
                    <form onSubmit={submit} className="space-y-4">
                        {/* Nama */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                                Nama Pelanggan <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={data.nama}
                                onChange={(e) => setData('nama', e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                                placeholder="Nama lengkap pelanggan"
                            />
                            {errors.nama && <p className="mt-1 text-xs text-red-500">{errors.nama}</p>}
                        </div>

                        {/* No HP */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                                No HP <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={data.no_hp}
                                onChange={(e) => setData('no_hp', e.target.value)}
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm font-mono"
                                placeholder="08xxxxxxxxxx"
                            />
                            {errors.no_hp && <p className="mt-1 text-xs text-red-500">{errors.no_hp}</p>}
                        </div>

                        {/* Alamat */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                                Alamat <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                value={data.alamat}
                                onChange={(e) => setData('alamat', e.target.value)}
                                rows={3}
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm resize-none"
                                placeholder="Alamat lengkap"
                            />
                            {errors.alamat && <p className="mt-1 text-xs text-red-500">{errors.alamat}</p>}
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3 pt-2">
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white text-sm font-medium transition-colors"
                            >
                                {processing ? 'Menyimpan...' : isEdit ? 'Update' : 'Simpan'}
                            </button>
                            <Link
                                href="/pelanggan"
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
