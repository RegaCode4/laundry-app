import { Link, usePage } from '@inertiajs/react';
import { ReactNode, useState, useEffect } from 'react';
import { PageProps } from '@/types';

interface NavItem {
    href: string;
    label: string;
    icon: string;
    adminOnly?: boolean;
}

const navItems: NavItem[] = [
    { href: '/dashboard',   label: 'Dashboard',   icon: '📊' },
    { href: '/pelanggan',   label: 'Pelanggan',   icon: '👥' },
    { href: '/layanan',     label: 'Layanan',     icon: '🧺' },
    { href: '/transaksi',   label: 'Transaksi',   icon: '🧾' },
    { href: '/pembayaran',  label: 'Pembayaran',  icon: '💰' },
    { href: '/laporan',     label: 'Laporan',     icon: '📈' },
    { href: '/users',       label: 'Users',       icon: '⚙️', adminOnly: true },
];

interface Props {
    children: ReactNode;
    title?: string;
}

export default function AppLayout({ children, title }: Props) {
    const { auth, flash } = usePage<PageProps>().props;
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null);
    const currentPath = window.location.pathname;

    useEffect(() => {
        if (flash?.success) setToast({ msg: flash.success, type: 'success' });
        else if (flash?.error) setToast({ msg: flash.error, type: 'error' });
    }, [flash]);

    useEffect(() => {
        if (!toast) return;
        const t = setTimeout(() => setToast(null), 3500);
        return () => clearTimeout(t);
    }, [toast]);

    const visibleNav = navItems.filter(
        (item) => !item.adminOnly || auth.user?.role === 'admin'
    );

    return (
        <div className="flex h-screen bg-slate-50 dark:bg-slate-900 overflow-hidden">
            {/* Overlay mobile */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-20 bg-black/50 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
                    fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 text-white flex flex-col
                    transform transition-transform duration-300 ease-in-out
                    ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                    lg:relative lg:translate-x-0 lg:flex
                `}
            >
                {/* Logo */}
                <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-700">
                    <span className="text-2xl">💧</span>
                    <div>
                        <p className="font-bold text-white leading-tight">Kinclong</p>
                        <p className="text-xs text-slate-400">Laundry</p>
                    </div>
                </div>

                {/* Nav */}
                <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                    {visibleNav.map((item) => {
                        const isActive = currentPath.startsWith(item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`
                                    flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium
                                    transition-all duration-200
                                    ${isActive
                                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                                        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                    }
                                `}
                            >
                                <span className="text-base">{item.icon}</span>
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* User info */}
                <div className="px-4 py-4 border-t border-slate-700">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-sm font-bold">
                            {auth.user?.name?.[0]?.toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">{auth.user?.name}</p>
                            <p className="text-xs text-slate-400 capitalize">{auth.user?.role}</p>
                        </div>
                    </div>
                    <Link
                        href="/logout"
                        method="post"
                        as="button"
                        className="w-full text-left text-xs text-slate-400 hover:text-red-400 transition-colors px-1"
                    >
                        🚪 Logout
                    </Link>
                </div>
            </aside>

            {/* Main */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Topbar */}
                <header className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-4 lg:px-6 py-3 flex items-center gap-4 shrink-0">
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100"
                    >
                        ☰
                    </button>
                    <h1 className="text-lg font-semibold text-slate-800 dark:text-white">
                        {title}
                    </h1>
                </header>

                {/* Content */}
                <main className="flex-1 overflow-y-auto p-4 lg:p-6">
                    {children}
                </main>
            </div>

            {/* Toast */}
            {toast && (
                <div
                    className={`
                        fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl shadow-xl text-white text-sm font-medium
                        transition-all duration-300 animate-fade-in
                        ${toast.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'}
                    `}
                >
                    {toast.type === 'success' ? '✅' : '❌'} {toast.msg}
                </div>
            )}
        </div>
    );
}
