import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  WalletCards,
  PackageCheck,
  Truck,
  TrendingUp,
  Settings,
  Lock,
  Wifi,
  WifiOff,
  Store,
} from 'lucide-react';

export const Sidebar = () => {
  const { activeTab, setActiveTab, storeInfo, isOnline, lockApp } = useApp();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'debt', label: 'Buku Hutang', icon: WalletCards, badge: 'Piutang' },
    { id: 'inventory', label: 'Stok Barang', icon: PackageCheck },
    { id: 'supplier', label: 'Supplier & Order', icon: Truck },
    { id: 'finance', label: 'Laporan Kas', icon: TrendingUp },
    { id: 'settings', label: 'Pengaturan', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-[#F8F9FD] border-r border-slate-200/80 flex flex-col justify-between p-6 shrink-0 h-screen select-none">
      <div>
        {/* Brand / Logo */}
        <div className="flex items-center gap-3 mb-8 px-2">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center text-white shadow-glow">
            <Store className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-extrabold text-lg text-slate-800 tracking-tight flex items-center gap-1.5">
              TokoKelontong<span className="text-brand-500 text-xl leading-none">.</span>
            </h1>
            <p className="text-[11px] font-medium text-slate-400">Kasir & Catatan Pintar</p>
          </div>
        </div>

        {/* Section Title */}
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-3">
          Menu Utama
        </div>

        {/* Nav list */}
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-brand-600 shadow-soft font-bold'
                    : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100/60'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-brand-600' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    isActive ? 'bg-brand-50 text-brand-600' : 'bg-slate-200 text-slate-600'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* User Profile & Lock */}
      <div className="pt-4 border-t border-slate-200/60 space-y-3">
        {/* Offline / Online Status Pill */}
        <div className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold ${
          isOnline ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
        }`}>
          <div className="flex items-center gap-2">
            {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
            <span>{isOnline ? 'Mode: Online (Auto Sync)' : 'Mode: Offline (SQLite)'}</span>
          </div>
          <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
        </div>

        {/* Profile Card */}
        <div className="flex items-center justify-between bg-white p-3 rounded-2xl border border-slate-200/70 shadow-sm">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-500 to-purple-500 text-white font-bold flex items-center justify-center text-xs shrink-0 shadow-sm">
              {storeInfo.owner_name ? storeInfo.owner_name.charAt(0) : 'T'}
            </div>
            <div className="truncate">
              <p className="text-xs font-bold text-slate-800 truncate">{storeInfo.store_name}</p>
              <p className="text-[11px] text-slate-400 truncate">{storeInfo.owner_name} (Owner)</p>
            </div>
          </div>

          <button
            onClick={lockApp}
            title="Kunci Aplikasi (PIN)"
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition"
          >
            <Lock className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
