import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Search,
  Cloud,
  RefreshCw,
  TrendingUp,
  AlertTriangle,
  ArrowUpRight,
  ShieldCheck,
  Zap,
} from 'lucide-react';

export const RightSidebar = () => {
  const {
    globalSearch,
    setGlobalSearch,
    collectionRate,
    stockHealthRate,
    debtTransactions,
    inventory,
    lowStockItems,
    openModal,
    exportBackupJson,
  } = useApp();

  const totalTransactionsCount = debtTransactions.length + 28; // simulate active sales count

  return (
    <aside className="w-80 bg-[#F8F9FD] border-l border-slate-200/80 p-6 flex flex-col justify-between h-screen shrink-0 overflow-y-auto select-none">
      <div className="space-y-6">
        {/* Search Bar matching design (rounded pill search with icon button) */}
        <div className="relative flex items-center">
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Cari data toko..."
            className="w-full bg-white border border-slate-200/80 rounded-full pl-4 pr-11 py-2.5 text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 shadow-sm transition"
          />
          <button className="absolute right-1.5 p-2 rounded-full bg-brand-500 text-white hover:bg-brand-600 transition shadow-sm">
            <Search className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Section Header */}
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-sm text-slate-800 tracking-tight">Statistik Toko</h3>
          <span className="text-[11px] text-brand-600 font-semibold bg-brand-50 px-2 py-0.5 rounded-full">Realtime</span>
        </div>

        {/* Stat Widgets (Matching Circular Gauge Design from Screenshot) */}
        <div className="space-y-3.5">
          {/* Card 1: Penagihan Hutang */}
          <div className="bg-white p-4 rounded-3xl border border-slate-200/70 shadow-soft flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-800">Hutang Tertagih</p>
              <p className="text-[11px] text-slate-400 font-medium">Bulan berjalan</p>
            </div>

            {/* Circular Gauge */}
            <div className="relative w-12 h-12 flex items-center justify-center">
              <svg className="w-12 h-12 transform -rotate-90">
                <circle
                  cx="24"
                  cy="24"
                  r="18"
                  stroke="#E2E8F0"
                  strokeWidth="3.5"
                  fill="transparent"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="18"
                  stroke="#5B68DF"
                  strokeWidth="3.5"
                  strokeDasharray="113.1"
                  strokeDashoffset={113.1 - (113.1 * collectionRate) / 100}
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
              <span className="absolute text-[11px] font-extrabold text-brand-600">
                {collectionRate}%
              </span>
            </div>
          </div>

          {/* Card 2: Kesehatan Stok */}
          <div className="bg-white p-4 rounded-3xl border border-slate-200/70 shadow-soft flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-800">Ketersediaan Stok</p>
              <p className="text-[11px] text-slate-400 font-medium">
                {lowStockItems.length > 0 ? `${lowStockItems.length} perlu restock` : 'Semua stok aman'}
              </p>
            </div>

            {/* Circular Gauge */}
            <div className="relative w-12 h-12 flex items-center justify-center">
              <svg className="w-12 h-12 transform -rotate-90">
                <circle
                  cx="24"
                  cy="24"
                  r="18"
                  stroke="#E2E8F0"
                  strokeWidth="3.5"
                  fill="transparent"
                />
                <circle
                  cx="24"
                  cy="24"
                  r="18"
                  stroke="#10B981"
                  strokeWidth="3.5"
                  strokeDasharray="113.1"
                  strokeDashoffset={113.1 - (113.1 * stockHealthRate) / 100}
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
              <span className="absolute text-[11px] font-extrabold text-emerald-600">
                {stockHealthRate}%
              </span>
            </div>
          </div>

          {/* Card 3: Aktivitas Hari Ini */}
          <div className="bg-white p-4 rounded-3xl border border-slate-200/70 shadow-soft flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-800">Total Transaksi</p>
              <p className="text-[11px] text-slate-400 font-medium">Hari ini tercatat</p>
            </div>

            {/* Circular Badge */}
            <div className="w-12 h-12 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center">
              <span className="text-xs font-extrabold text-indigo-600">
                {totalTransactionsCount}
              </span>
            </div>
          </div>
        </div>

        {/* Low Stock Warning Alert if any */}
        {lowStockItems.length > 0 && (
          <div className="bg-rose-50 border border-rose-200/80 p-3.5 rounded-2xl">
            <div className="flex items-center gap-2 text-rose-800 font-bold text-xs mb-1">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <span>Perhatian Stok Kritis!</span>
            </div>
            <p className="text-[11px] text-rose-700 leading-relaxed mb-2">
              Ada <b>{lowStockItems.length} produk</b> yang sudah berada di bawah batas minimum.
            </p>
            <button
              onClick={() => openModal('quickOrder')}
              className="w-full text-center bg-rose-600 text-white text-xs font-bold py-1.5 rounded-xl hover:bg-rose-700 transition"
            >
              Pesan ke Supplier Sekarang
            </button>
          </div>
        )}
      </div>

      {/* Promo / Backup & Sync Card at Bottom (matching design's bottom illustration card) */}
      <div className="bg-gradient-to-b from-brand-50 to-white p-4 rounded-3xl border border-brand-100/80 shadow-soft text-center mt-6">
        <div className="w-12 h-12 mx-auto bg-brand-500 text-white rounded-2xl flex items-center justify-center shadow-glow mb-3">
          <Cloud className="w-6 h-6" />
        </div>
        <h4 className="font-extrabold text-xs text-slate-800 mb-1">
          Backup Data Lokal & Cloud
        </h4>
        <p className="text-[11px] text-slate-500 leading-relaxed mb-3">
          Simpan salinan database toko kelontong Anda secara aman agar data tidak hilang.
        </p>

        <button
          onClick={exportBackupJson}
          className="w-full bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow-md transition flex items-center justify-center gap-2"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Backup Data Sekarang</span>
        </button>
      </div>
    </aside>
  );
};
