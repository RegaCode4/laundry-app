export interface User {
    id: number;
    name: string;
    username: string;
    role: 'admin' | 'kasir';
}

export interface Pelanggan {
    id: number;
    nama: string;
    no_hp: string;
    alamat: string;
}

export interface Layanan {
    id: number;
    nama_layanan: string;
    harga: number;
}

export interface TransaksiDetail {
    id?: number;
    nama_layanan: string;
    berat: number | string;
    subtotal: number;
}

export interface Transaksi {
    id: number;
    pelanggan: string;
    no_hp?: string | null;
    tanggal: string;
    total: number;
    status: 'diproses' | 'dicuci' | 'disetrika' | 'selesai' | 'diambil';
    detail?: TransaksiDetail[];
    pembayaran?: {
        metode: string;
        tanggal_bayar: string;
        bukti: string | null;
    } | null;
}

export interface Pembayaran {
    id: number;
    id_transaksi: number;
    pelanggan: string;
    total: number;
    metode: string;
    tanggal_bayar: string;
    bukti: string | null;
}

export type PageProps<T extends Record<string, unknown> = Record<string, unknown>> = T & {
    auth: {
        user: User | null;
    };
    flash: {
        success?: string | null;
        error?: string | null;
    };
};
