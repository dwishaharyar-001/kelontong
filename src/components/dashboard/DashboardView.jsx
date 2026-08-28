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
    <div className="space-y-6 pb-8">
      {/* 1. TOP CARDS (Folder-like card design from screenshot) */}
      <div>
        <div className="flex items-center justify-between mb-3.5">
          <h3 className="font-extrabold text-sm text-slate-800 tracking-tight">
            Ringkasan Cepat
          </h3>
          <span className="text-xs text-slate-400 font-medium">Hari ini</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: Piutang Aktif (Purple Hero Card) */}
          <div className="folder-card-primary p-4 text-white relative flex flex-col justify-between min-h-[160px] overflow-hidden">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-100/90 truncate mr-2">
                  Total Piutang Belum Lunas
                </span>
                <span className="bg-white/20 px-2 py-0.5 rounded-full text-[9px] font-extrabold backdrop-blur-sm shrink-0">
                  {activeDebts.length} Pembeli
                </span>
              </div>

              <h4 className="text-xl font-extrabold tracking-tight drop-shadow-sm truncate mt-1">
                {formatRupiah(totalActiveDebt)}
              </h4>
            </div>

            {/* Bottom avatars & action */}
            <div className="flex items-center justify-between pt-2 border-t border-white/20 mt-2">
              <div className="flex -space-x-1.5 overflow-hidden">
                {activeDebts.slice(0, 3).map((cust, i) => (
                  <div
                    key={cust.id}
                    className="inline-block h-6 w-6 rounded-full ring-2 ring-indigo-600 bg-white/90 text-indigo-800 text-[9px] font-extrabold flex items-center justify-center shadow"
                    title={cust.customer_name}
                  >
                    {cust.customer_name.charAt(0)}
                  </div>
                ))}
                {activeDebts.length > 3 && (
                  <div className="inline-block h-6 w-6 rounded-full ring-2 ring-indigo-600 bg-indigo-900/80 text-white text-[9px] font-bold flex items-center justify-center">
                    +{activeDebts.length - 3}
                  </div>
                )}
              </div>

              <button
                onClick={() => setActiveTab('debt')}
                className="text-[11px] font-bold bg-white text-brand-700 px-2.5 py-1 rounded-xl hover:bg-indigo-50 transition shadow-sm flex items-center gap-1 shrink-0"
              >
                <span>Kelola</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Card 2: Stok Kritis / Alert (White Folder Card) */}
          <div className="folder-card-light p-4 flex flex-col justify-between min-h-[160px] hover:shadow-soft-lg transition">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 truncate mr-2">
                  Peringatan Stok
                </span>
                {lowStockItems.length > 0 ? (
                  <span className="bg-rose-50 text-rose-600 px-2 py-0.5 rounded-full text-[9px] font-extrabold border border-rose-100 flex items-center gap-1 shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                    {lowStockItems.length} Kritis
                  </span>
                ) : (
                  <span className="bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full text-[9px] font-bold shrink-0">
                    Stok Aman
                  </span>
                )}
              </div>

              <h4 className="text-xl font-extrabold text-slate-800 tracking-tight truncate mt-1">
                {lowStockItems.length > 0 ? `${lowStockItems.length} Produk` : 'Semua Aman'}
              </h4>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug line-clamp-1">
                {lowStockItems.length > 0
                  ? 'Jumlah sisa di bawah stok minimum'
                  : 'Inventaris toko dalam batas aman'}
              </p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 mt-2">
              <span className="text-[10px] text-slate-400 font-semibold truncate mr-2">
                Total {inventory.length} varian barang
              </span>
              <button
                onClick={() => openModal('quickOrder')}
                className="text-[11px] font-bold text-brand-600 hover:text-brand-700 bg-brand-50 hover:bg-brand-100 px-2.5 py-1 rounded-xl transition flex items-center gap-1 shrink-0"
              >
                <span>Restock</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Card 3: Ringkasan Kas Hari Ini (White Folder Card) */}
          <div className="folder-card-light p-4 flex flex-col justify-between min-h-[160px] hover:shadow-soft-lg transition">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 truncate mr-2">
                  Arus Kas Hari Ini
                </span>
                <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full shrink-0 ${
                  netDailyCash >= 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                }`}>
                  {netDailyCash >= 0 ? '+ Surplus' : '- Defisit'}
                </span>
              </div>

              <h4 className="text-xl font-extrabold text-slate-800 tracking-tight truncate mt-1">
                {formatRupiah(netDailyCash)}
              </h4>

              <div className="flex items-center justify-between text-[10px] font-bold mt-1 text-slate-600">
                <span className="text-emerald-600 truncate">Masuk: {formatRupiah(todayCash.cash_in)}</span>
                <span className="text-rose-500 truncate text-right">Keluar: {formatRupiah(todayCash.cash_out)}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 mt-2">
              <span className="text-[10px] text-slate-400 font-semibold truncate mr-2">
                Saldo: {formatRupiah(todayCash.closing_balance)}
              </span>
              <button
                onClick={() => setActiveTab('finance')}
                className="text-[11px] font-bold text-brand-600 hover:text-brand-700 bg-brand-50 hover:bg-brand-100 px-2.5 py-1 rounded-xl transition flex items-center gap-1 shrink-0"
              >
                <span>Laporan</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MIDDLE SECTION: DAFTAR HUTANG / TRANSAKSI TERBARU (Clean Structured Grid) */}
      <div className="soft-card p-5">
        <div className="flex items-center justify-between mb-3.5">
          <div>
            <h3 className="font-extrabold text-sm text-slate-800 tracking-tight">
              Daftar Catatan Hutang Aktif
            </h3>
            <p className="text-[11px] text-slate-400">Daftar pelanggan yang masih memiliki tagihan bon</p>
          </div>

          <button
            onClick={() => setActiveTab('debt')}
            className="text-[11px] font-bold text-brand-600 hover:text-brand-700 bg-brand-50 px-3 py-1.5 rounded-xl transition"
          >
            LIHAT SEMUA ({customers.length})
          </button>
        </div>

        {/* Table Rows using strict Grid */}
        <div className="divide-y divide-slate-100">
          {recentDebts.length === 0 ? (
            <div className="text-center py-6 text-slate-400 text-xs">
              Tidak ada catatan hutang aktif saat ini. Semua lunas! 🎉
            </div>
          ) : (
            recentDebts.map((cust) => (
              <div
                key={cust.id}
                className="grid grid-cols-12 items-center py-3 hover:bg-slate-50/80 px-2 rounded-2xl transition group gap-2"
              >
                {/* Col 1: Customer Info (4 cols) */}
                <div className="col-span-4 flex items-center gap-2.5 min-w-0">
                  <div className={`w-8 h-8 rounded-xl ${cust.avatar_color || 'bg-brand-500'} text-white font-bold flex items-center justify-center text-xs shadow-sm shrink-0`}>
                    {cust.customer_name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <h5 className="text-xs font-bold text-slate-800 group-hover:text-brand-600 transition truncate">
                      {cust.customer_name}
                    </h5>
                    <p className="text-[10px] text-slate-400 truncate">
                      {cust.notes || 'Catatan belanja sembako'}
                    </p>
                  </div>
                </div>

                {/* Col 2: Total Debt (3 cols) */}
                <div className="col-span-3 min-w-0">
                  <span className="text-xs font-extrabold text-slate-800 block truncate">
                    {formatRupiah(cust.total_debt)}
                  </span>
                  <p className="text-[10px] text-slate-400 truncate">
                    {cust.phone ? `HP: ${cust.phone}` : 'No HP -'}
                  </p>
                </div>

                {/* Col 3: Date (2 cols) */}
                <div className="col-span-2 text-[10px] text-slate-400 font-medium truncate">
                  {new Date(cust.last_payment_date).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </div>

                {/* Col 4: Action Buttons (3 cols) */}
                <div className="col-span-3 flex items-center justify-end gap-1.5 shrink-0">
                  <button
                    onClick={() => openModal('customerHistory', cust)}
                    className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition text-[11px] font-bold shrink-0"
                    title="Lihat Riwayat Transaksi"
                  >
                    Riwayat
                  </button>

                  {cust.phone && (
                    <button
                      onClick={() => openModal('waReminder', cust)}
                      className="px-2 py-1 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition text-[11px] font-bold flex items-center gap-0.5 shrink-0"
                      title="Kirim Reminder via WhatsApp"
                    >
                      <Send className="w-3 h-3" />
                      <span>WA</span>
                    </button>
                  )}

                  <button
                    onClick={() => openModal('payDebt', cust)}
                    className="bg-brand-50 hover:bg-brand-100 text-brand-600 px-2.5 py-1 rounded-lg text-[11px] font-bold transition shrink-0"
                  >
                    Bayar
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* 3. BOTTOM SECTION: MONITORING STOK CEPAT */}
      <div>
        <div className="flex items-center justify-between mb-3.5">
          <div>
            <h3 className="font-extrabold text-sm text-slate-800 tracking-tight">
              Katalog Stok Cepat
            </h3>
            <p className="text-[11px] text-slate-400">Pantau ketersediaan barang dan batas minimum</p>
          </div>

          <button
            onClick={() => setActiveTab('inventory')}
            className="text-[11px] font-bold text-brand-600 hover:text-brand-700 bg-brand-50 px-3 py-1.5 rounded-xl transition"
          >
            KELOLA INVENTARIS
          </button>
        </div>

        {/* Horizontal Mini Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {displayInventory.map((item) => {
            const isLow = item.quantity <= item.min_quantity;
            return (
              <div
                key={item.id}
                onClick={() => openModal('adjustStock', item)}
                className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-soft hover:shadow-soft-lg hover:-translate-y-0.5 transition cursor-pointer flex flex-col justify-between min-h-[130px]"
              >
                <div className="flex items-start justify-between">
                  <div className={`p-1.5 rounded-lg text-xs font-bold ${
                    isLow ? 'bg-rose-50 text-rose-600' : 'bg-brand-50 text-brand-600'
                  }`}>
                    <Package className="w-3.5 h-3.5" />
                  </div>
                  <span className={`text-[8px] font-extrabold px-1.5 py-0.5 rounded-md ${
                    isLow ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {isLow ? '⚠️ Low' : 'Aman'}
                  </span>
                </div>

                <div className="mt-1.5">
                  <h6 className="font-bold text-[11px] text-slate-800 line-clamp-2 leading-tight">
                    {item.item_name}
                  </h6>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {formatRupiah(item.sell_price)}
                  </p>
                </div>

                <div className="pt-1.5 border-t border-slate-100 flex items-center justify-between text-[10px] font-extrabold mt-1">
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
