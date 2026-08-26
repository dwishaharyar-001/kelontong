import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Wallet,
  AlertTriangle,
  Coins,
  ArrowUpRight,
  TrendingUp,
  MessageCircle,
  Clock,
  MoreVertical,
  CheckCircle2,
  Package,
  ChevronRight,
  Send,
  CreditCard,
} from 'lucide-react';

export const DashboardView = () => {
  const {
    customers,
    activeDebts,
    totalActiveDebt,
    lowStockItems,
    todayCash,
    netDailyCash,
    inventory,
    setActiveTab,
    openModal,
  } = useApp();

  const formatRupiah = (val) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val || 0);
  };

  // Top 5 active debts for the middle list
  const recentDebts = activeDebts.slice(0, 5);
  // Top 6 inventory items for bottom horizontal row
  const displayInventory = inventory.slice(0, 6);

  return (
    <div className="space-y-7 pb-8">
      {/* 1. TOP CARDS (Folder-like card design from screenshot) */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-extrabold text-sm text-slate-800 tracking-tight">
            Ringkasan Cepat
          </h3>
          <span className="text-xs text-slate-400 font-medium">Hari ini</span>
        </div>

        <div className="grid grid-cols-3 gap-5">
          {/* Card 1: Piutang Aktif (Purple Hero Card matching the screenshot folder) */}
          <div className="folder-card-primary p-5 text-white relative flex flex-col justify-between h-44 overflow-hidden">
            {/* Top avatar preview */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-100/90">
                  Total Piutang Belum Lunas
                </span>
                <span className="bg-white/20 px-2 py-0.5 rounded-full text-[10px] font-extrabold backdrop-blur-sm">
                  {activeDebts.length} Pembeli
                </span>
              </div>

              <h4 className="text-2xl font-black tracking-tight drop-shadow-sm">
                {formatRupiah(totalActiveDebt)}
              </h4>
            </div>

            {/* Bottom avatars & action */}
            <div className="flex items-center justify-between pt-2 border-t border-white/20">
              <div className="flex -space-x-2 overflow-hidden">
                {activeDebts.slice(0, 3).map((cust, i) => (
                  <div
                    key={cust.id}
                    className="inline-block h-7 w-7 rounded-full ring-2 ring-indigo-600 bg-white/90 text-indigo-800 text-[10px] font-extrabold flex items-center justify-center shadow"
                    title={cust.customer_name}
                  >
                    {cust.customer_name.charAt(0)}
                  </div>
                ))}
                {activeDebts.length > 3 && (
                  <div className="inline-block h-7 w-7 rounded-full ring-2 ring-indigo-600 bg-indigo-900/80 text-white text-[10px] font-bold flex items-center justify-center">
                    +{activeDebts.length - 3}
                  </div>
                )}
              </div>

              <button
                onClick={() => setActiveTab('debt')}
                className="text-xs font-bold bg-white text-brand-700 px-3 py-1.5 rounded-xl hover:bg-indigo-50 transition shadow-sm flex items-center gap-1"
              >
                <span>Kelola</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card 2: Stok Kritis / Alert (White Folder Card) */}
          <div className="folder-card-light p-5 flex flex-col justify-between h-44 hover:shadow-soft-lg transition">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Peringatan Stok
                </span>
                {lowStockItems.length > 0 ? (
                  <span className="bg-rose-50 text-rose-600 px-2 py-0.5 rounded-full text-[10px] font-extrabold border border-rose-100 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                    {lowStockItems.length} Kritis
                  </span>
                ) : (
                  <span className="bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full text-[10px] font-bold">
                    Stok Aman
                  </span>
                )}
              </div>

              <h4 className="text-2xl font-black text-slate-800 tracking-tight">
                {lowStockItems.length > 0 ? `${lowStockItems.length} Produk` : 'Semua Aman'}
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                {lowStockItems.length > 0
                  ? 'Jumlah sisa di bawah stok minimum'
                  : 'Inventaris toko dalam batas aman'}
              </p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <span className="text-[11px] text-slate-400 font-semibold">
                Total {inventory.length} varian barang
              </span>
              <button
                onClick={() => openModal('quickOrder')}
                className="text-xs font-bold text-brand-600 hover:text-brand-700 bg-brand-50 hover:bg-brand-100 px-3 py-1.5 rounded-xl transition flex items-center gap-1"
              >
                <span>Restock</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card 3: Ringkasan Kas Hari Ini (White Folder Card) */}
          <div className="folder-card-light p-5 flex flex-col justify-between h-44 hover:shadow-soft-lg transition">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Arus Kas Hari Ini
                </span>
                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                  netDailyCash >= 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                }`}>
                  {netDailyCash >= 0 ? '+ Surplus' : '- Defisit'}
                </span>
              </div>

              <h4 className="text-2xl font-black text-slate-800 tracking-tight">
                {formatRupiah(netDailyCash)}
              </h4>

              <div className="flex items-center gap-3 text-xs mt-1.5 font-semibold">
                <span className="text-emerald-600">Masuk: {formatRupiah(todayCash.cash_in)}</span>
                <span className="text-slate-300">•</span>
                <span className="text-rose-500">Keluar: {formatRupiah(todayCash.cash_out)}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <span className="text-[11px] text-slate-400 font-semibold">
                Saldo: {formatRupiah(todayCash.closing_balance)}
              </span>
              <button
                onClick={() => setActiveTab('finance')}
                className="text-xs font-bold text-brand-600 hover:text-brand-700 bg-brand-50 hover:bg-brand-100 px-3 py-1.5 rounded-xl transition flex items-center gap-1"
              >
                <span>Laporan</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MIDDLE SECTION: DAFTAR HUTANG / TRANSAKSI TERBARU (Matching "New Files" in screenshot) */}
      <div className="soft-card p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-extrabold text-base text-slate-800 tracking-tight">
              Daftar Catatan Hutang Aktif
            </h3>
            <p className="text-xs text-slate-400">Daftar pelanggan yang masih memiliki tagihan bon</p>
          </div>

          <button
            onClick={() => setActiveTab('debt')}
            className="text-xs font-bold text-brand-600 hover:text-brand-700 bg-brand-50 px-3.5 py-2 rounded-xl transition"
          >
            LIHAT SEMUA ({customers.length})
          </button>
        </div>

        {/* Table Rows */}
        <div className="divide-y divide-slate-100">
          {recentDebts.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs">
              Tidak ada catatan hutang aktif saat ini. Semua lunas! 🎉
            </div>
          ) : (
            recentDebts.map((cust) => (
              <div
                key={cust.id}
                className="flex items-center justify-between py-3.5 hover:bg-slate-50/80 px-2 rounded-2xl transition group"
              >
                {/* Left: Customer Info */}
                <div className="flex items-center gap-3.5 min-w-[200px]">
                  <div className={`w-9 h-9 rounded-2xl ${cust.avatar_color || 'bg-brand-500'} text-white font-bold flex items-center justify-center text-xs shadow-sm`}>
                    {cust.customer_name.charAt(0)}
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-800 group-hover:text-brand-600 transition">
                      {cust.customer_name}
                    </h5>
                    <p className="text-[11px] text-slate-400 truncate max-w-[180px]">
                      {cust.notes || 'Catatan belanja sembako'}
                    </p>
                  </div>
                </div>

                {/* Center: Total Debt */}
                <div className="text-left">
                  <span className="text-xs font-extrabold text-slate-800">
                    {formatRupiah(cust.total_debt)}
                  </span>
                  <p className="text-[10px] text-slate-400">
                    HP: {cust.phone || 'Tidak ada no HP'}
                  </p>
                </div>

                {/* Center Right: Date */}
                <div className="text-right text-[11px] text-slate-400 font-medium">
                  <span>
                    {new Date(cust.last_payment_date).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>

                {/* Right: Quick Action Buttons */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => openModal('customerHistory', cust)}
                    className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition text-xs font-bold flex items-center gap-1"
                    title="Lihat Riwayat Transaksi"
                  >
                    <span>Riwayat</span>
                  </button>

                  {cust.phone && (
                    <button
                      onClick={() => openModal('waReminder', cust)}
                      className="p-2 text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-xl transition text-xs font-bold flex items-center gap-1"
                      title="Kirim Reminder via WhatsApp"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline text-[11px]">WA</span>
                    </button>
                  )}

                  <button
                    onClick={() => openModal('payDebt', cust)}
                    className="bg-brand-50 hover:bg-brand-100 text-brand-600 px-3 py-1.5 rounded-xl text-xs font-bold transition"
                  >
                    Bayar / Cicil
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* 3. BOTTOM SECTION: MONITORING STOK CEPAT (Matching "Shared with me" cards in screenshot) */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-extrabold text-base text-slate-800 tracking-tight">
              Katalog Stok Cepat
            </h3>
            <p className="text-xs text-slate-400">Pantau ketersediaan barang dan batas minimum</p>
          </div>

          <button
            onClick={() => setActiveTab('inventory')}
            className="text-xs font-bold text-brand-600 hover:text-brand-700 bg-brand-50 px-3.5 py-2 rounded-xl transition"
          >
            KELOLA INVENTARIS
          </button>
        </div>

        {/* Horizontal Mini Cards Grid */}
        <div className="grid grid-cols-6 gap-3.5">
          {displayInventory.map((item) => {
            const isLow = item.quantity <= item.min_quantity;
            return (
              <div
                key={item.id}
                onClick={() => openModal('adjustStock', item)}
                className="bg-white p-3.5 rounded-3xl border border-slate-200/80 shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 transition cursor-pointer flex flex-col justify-between h-36"
              >
                <div className="flex items-start justify-between">
                  <div className={`p-2 rounded-xl text-xs font-bold ${
                    isLow ? 'bg-rose-50 text-rose-600' : 'bg-brand-50 text-brand-600'
                  }`}>
                    <Package className="w-4 h-4" />
                  </div>
                  <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md ${
                    isLow ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {isLow ? '⚠️ Low' : 'Aman'}
                  </span>
                </div>

                <div className="mt-2">
                  <h6 className="font-bold text-[11px] text-slate-800 line-clamp-2 leading-tight">
                    {item.item_name}
                  </h6>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {formatRupiah(item.sell_price)}
                  </p>
                </div>

                <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between text-[10px] font-extrabold">
                  <span className="text-slate-400">Sisa:</span>
                  <span className={isLow ? 'text-rose-600' : 'text-slate-800'}>
                    {item.quantity} {item.unit}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
