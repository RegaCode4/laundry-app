type Status = 'diproses' | 'dicuci' | 'disetrika' | 'selesai' | 'diambil';

const config: Record<Status, { label: string; className: string }> = {
    diproses:  { label: 'Diproses',  className: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' },
    dicuci:    { label: 'Dicuci',    className: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' },
    disetrika: { label: 'Disetrika', className: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400' },
    selesai:   { label: 'Selesai',   className: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' },
    diambil:   { label: 'Diambil',   className: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300' },
};

export default function StatusBadge({ status }: { status: string }) {
    const s = status as Status;
    const c = config[s] ?? { label: status, className: 'bg-slate-100 text-slate-700' };
    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${c.className}`}>
            {c.label}
        </span>
    );
}
