import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  TrendingUp,
  ArrowDownCircle,
  ArrowUpCircle,
  PlusCircle,
  Calendar,
  Wallet,
} from 'lucide-react';

export const FinanceView = () => {
  const { cashSummary, todayCash, netDailyCash, openModal } = useApp();

  const formatRupiah = (val) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val || 0);

  return (
    <div className="space-y-6 pb-8">
      {/* 3 Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="soft-card p-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Total Kas Masuk Hari Ini
            </span>
            <ArrowDownCircle className="w-4 h-4 text-emerald-500" />
          </div>
          <h3 className="text-xl font-extrabold text-emerald-600 truncate">
            {formatRupiah(todayCash.cash_in)}
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5 font-medium">
            Penjualan tunai & pelunasan hutang
          </p>
        </div>

        <div className="soft-card p-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Total Kas Keluar Hari Ini
            </span>
            <ArrowUpCircle className="w-4 h-4 text-rose-500" />
          </div>
          <h3 className="text-xl font-extrabold text-rose-600 truncate">
            {formatRupiah(todayCash.cash_out)}
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5 font-medium">
            Belanja kulakan & biaya operasional
          </p>
        </div>

        <div className="soft-card p-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Saldo Akhir Kasir
            </span>
            <Wallet className="w-4 h-4 text-brand-500" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-800 truncate">
            {formatRupiah(todayCash.closing_balance)}
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5 font-medium">
            Saldo fisik laci kasir saat ini
          </p>
        </div>
      </div>

      {/* Daily Cash Log Table */}
      <div className="soft-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-extrabold text-base text-slate-800 tracking-tight">
              Rekapitulasi Buku Kas Harian
            </h3>
            <p className="text-xs text-slate-400">Riwayat pembukuan dan arus kas masuk/keluar per tanggal</p>
          </div>

          <button
            onClick={() => openModal('addCash')}
            className="flex items-center gap-1.5 bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-full font-bold text-xs shadow-md transition"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>+ Catat Kas Masuk/Keluar</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="pb-3 px-3">Tanggal</th>
                <th className="pb-3 px-3">Saldo Awal</th>
                <th className="pb-3 px-3">Kas Masuk (In)</th>
                <th className="pb-3 px-3">Kas Keluar (Out)</th>
                <th className="pb-3 px-3">Net Bersih</th>
                <th className="pb-3 px-3">Saldo Akhir</th>
                <th className="pb-3 px-3">Keterangan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {cashSummary.map((day) => {
                const net = day.cash_in - day.cash_out;
                return (
                  <tr key={day.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-4 px-3 font-bold text-slate-800 flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{day.date}</span>
                    </td>

                    <td className="py-4 px-3 text-slate-500 font-medium">
                      {formatRupiah(day.opening_balance)}
                    </td>

                    <td className="py-4 px-3 font-bold text-emerald-600">
                      +{formatRupiah(day.cash_in)}
                    </td>

                    <td className="py-4 px-3 font-bold text-rose-600">
                      -{formatRupiah(day.cash_out)}
                    </td>

                    <td className="py-4 px-3">
                      <span
                        className={`font-black ${
                          net >= 0 ? 'text-emerald-700' : 'text-rose-600'
                        }`}
                      >
                        {formatRupiah(net)}
                      </span>
                    </td>

                    <td className="py-4 px-3 font-black text-slate-800">
                      {formatRupiah(day.closing_balance)}
                    </td>

                    <td className="py-4 px-3 text-slate-400 truncate max-w-[220px]">
                      {day.notes || '-'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
