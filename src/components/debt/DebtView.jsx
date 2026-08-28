import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  WalletCards,
  Search,
  PlusCircle,
  Send,
  CheckCircle2,
  Clock,
  User,
  Phone,
  Filter,
  History,
  ArrowDownCircle,
  ArrowUpCircle,
  Calendar,
  Eye,
} from 'lucide-react';

export const DebtView = () => {
  const {
    customers,
    debtTransactions,
    openModal,
    totalActiveDebt,
    activeDebts,
  } = useApp();

  const [mainTab, setMainTab] = useState('customers'); // 'customers' or 'transactions'
  const [searchFilter, setSearchFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all', 'active', 'settled'

  const formatRupiah = (val) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val || 0);

  const filteredCustomers = customers.filter((c) => {
    const matchSearch =
      c.customer_name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      (c.phone && c.phone.includes(searchFilter)) ||
      (c.notes && c.notes.toLowerCase().includes(searchFilter.toLowerCase()));

    if (statusFilter === 'active') return matchSearch && c.debt_status === 'active';
    if (statusFilter === 'settled') return matchSearch && c.debt_status === 'settled';
    return matchSearch;
  });

  const settledCount = customers.filter((c) => c.debt_status === 'settled').length;

  // Filtered all transactions log
  const filteredTransactions = debtTransactions
    .map((tx) => {
      const cust = customers.find((c) => c.id === tx.customer_id) || {
        customer_name: 'Pelanggan Toko',
        phone: '',
      };
      return { ...tx, customer_name: cust.customer_name, customer_phone: cust.phone };
    })
    .filter((tx) => {
      return (
        tx.customer_name.toLowerCase().includes(searchFilter.toLowerCase()) ||
        (tx.notes && tx.notes.toLowerCase().includes(searchFilter.toLowerCase())) ||
        (tx.customer_phone && tx.customer_phone.includes(searchFilter))
      );
    })
    .sort((a, b) => new Date(b.date || b.created_at) - new Date(a.date || a.created_at));

  return (
    <div className="space-y-6 pb-8">
      {/* 3 Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="soft-card p-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Total Piutang Belum Lunas
          </p>
          <h3 className="text-xl font-extrabold text-rose-600 truncate">
            {formatRupiah(totalActiveDebt)}
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5 font-medium">
            Dari {activeDebts.length} pelanggan aktif
          </p>
        </div>

        <div className="soft-card p-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Pelanggan Lunas
          </p>
          <h3 className="text-xl font-extrabold text-emerald-600 truncate">
            {settledCount} Pelanggan
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5 font-medium">
            Tagihan terselesaikan
          </p>
        </div>

        <div className="soft-card p-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Total Record Transaksi
          </p>
          <h3 className="text-xl font-extrabold text-slate-800 truncate">
            {debtTransactions.length} Log
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5 font-medium">
            Riwayat hutang & cicilan
          </p>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="soft-card p-6">
        {/* Main Tabs (Daftar Pelanggan vs Log Semua Transaksi) */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setMainTab('customers')}
              className={`px-4 py-2 rounded-2xl text-xs font-extrabold transition ${
                mainTab === 'customers'
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              📋 Daftar Buku Pelanggan ({customers.length})
            </button>
            <button
              onClick={() => setMainTab('transactions')}
              className={`px-4 py-2 rounded-2xl text-xs font-extrabold transition flex items-center gap-1.5 ${
                mainTab === 'transactions'
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <History className="w-3.5 h-3.5" />
              <span>Log Riwayat Hutang & Cicilan ({debtTransactions.length})</span>
            </button>
          </div>

          {/* Quick CTA */}
          <button
            onClick={() => openModal('addDebt', 'debt')}
            className="flex items-center gap-1.5 bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-full font-bold text-xs shadow-md transition"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>+ Catat Hutang / Transaksi</span>
          </button>
        </div>

        {/* Controls Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          {mainTab === 'customers' ? (
            <div className="flex items-center gap-1.5 bg-slate-100/80 p-1 rounded-2xl w-fit">
              <button
                onClick={() => setStatusFilter('all')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                  statusFilter === 'all'
                    ? 'bg-white text-slate-800 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Semua ({customers.length})
              </button>
              <button
                onClick={() => setStatusFilter('active')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                  statusFilter === 'active'
                    ? 'bg-white text-rose-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Hutang Aktif ({activeDebts.length})
              </button>
              <button
                onClick={() => setStatusFilter('settled')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                  statusFilter === 'settled'
                    ? 'bg-white text-emerald-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Lunas ({settledCount})
              </button>
            </div>
          ) : (
            <div className="text-xs font-bold text-slate-500">
              Menampilkan seluruh riwayat pencatatan hutang dan cicilan pelanggan
            </div>
          )}

          {/* Search box */}
          <div className="relative">
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Cari nama atau keterangan..."
              className="bg-slate-50 border border-slate-200/80 rounded-full pl-9 pr-4 py-2 text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition w-64"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
          </div>
        </div>

        {/* VIEW 1: DAFTAR PELANGGAN */}
        {mainTab === 'customers' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="pb-3 px-3">Nama Pelanggan</th>
                  <th className="pb-3 px-3">Nomor WhatsApp</th>
                  <th className="pb-3 px-3">Catatan Terakhir</th>
                  <th className="pb-3 px-3">Total Hutang</th>
                  <th className="pb-3 px-3">Status</th>
                  <th className="pb-3 px-3 text-right">Aksi & Riwayat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredCustomers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center py-10 text-slate-400">
                      Tidak ada data pelanggan yang sesuai dengan pencarian.
                    </td>
                  </tr>
                ) : (
                  filteredCustomers.map((cust) => {
                    const isActive = cust.debt_status === 'active';
                    return (
                      <tr key={cust.id} className="hover:bg-slate-50/80 transition group">
                        <td className="py-4 px-3">
                          <div
                            onClick={() => openModal('customerHistory', cust)}
                            className="flex items-center gap-3 cursor-pointer"
                          >
                            <div
                              className={`w-8 h-8 rounded-xl ${cust.avatar_color || 'bg-brand-500'} text-white font-bold flex items-center justify-center text-xs shadow-sm`}
                            >
                              {cust.customer_name.charAt(0)}
                            </div>
                            <div>
                              <span className="font-bold text-slate-800 block group-hover:text-brand-600 transition flex items-center gap-1">
                                {cust.customer_name}
                                <Eye className="w-3 h-3 text-slate-300 group-hover:text-brand-500" />
                              </span>
                              <span className="text-[10px] text-slate-400">
                                Terdaftar: {new Date(cust.created_at).toLocaleDateString('id-ID')}
                              </span>
                            </div>
                          </div>
                        </td>

                        <td className="py-4 px-3 text-slate-600 font-medium">
                          {cust.phone ? cust.phone : <span className="text-slate-300">-</span>}
                        </td>

                        <td className="py-4 px-3 text-slate-500 max-w-[180px] truncate">
                          {cust.notes || '-'}
                        </td>

                        <td className="py-4 px-3">
                          <span className={`font-black ${isActive ? 'text-rose-600' : 'text-slate-400'}`}>
                            {formatRupiah(cust.total_debt)}
                          </span>
                        </td>

                        <td className="py-4 px-3">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                              isActive
                                ? 'bg-rose-50 text-rose-600 border border-rose-100'
                                : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                            }`}
                          >
                            {isActive ? 'Hutang Aktif' : 'Lunas'}
                          </span>
                        </td>

                        <td className="py-4 px-3 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {/* Tombol Lihat Riwayat Transaksi */}
                            <button
                              onClick={() => openModal('customerHistory', cust)}
                              className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition text-xs font-bold flex items-center gap-1"
                              title="Lihat Riwayat Hutang & Cicilan"
                            >
                              <History className="w-3.5 h-3.5 text-brand-600" />
                              <span>Riwayat</span>
                            </button>

                            {cust.phone && isActive && (
                              <button
                                onClick={() => openModal('waReminder', cust)}
                                className="p-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-xl transition text-xs font-bold flex items-center gap-1"
                                title="Kirim Reminder via WhatsApp"
                              >
                                <Send className="w-3.5 h-3.5" />
                                <span>WA</span>
                              </button>
                            )}

                            {isActive ? (
                              <button
                                onClick={() => openModal('payDebt', cust)}
                                className="bg-brand-50 hover:bg-brand-100 text-brand-600 px-3 py-1.5 rounded-xl font-bold transition"
                              >
                                Bayar / Cicil
                              </button>
                            ) : (
                              <button
                                onClick={() => openModal('addDebt', 'debt')}
                                className="bg-slate-100 hover:bg-slate-200 text-slate-600 px-3 py-1.5 rounded-xl font-bold transition"
                              >
                                + Bon Baru
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* VIEW 2: LOG SEMUA TRANSAKSI HUTANG & CICILAN */}
        {mainTab === 'transactions' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="pb-3 px-3">Tanggal & Waktu</th>
                  <th className="pb-3 px-3">Nama Pelanggan</th>
                  <th className="pb-3 px-3">Jenis Transaksi</th>
                  <th className="pb-3 px-3">Keterangan / Rincian</th>
                  <th className="pb-3 px-3 text-right">Nominal (Rp)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredTransactions.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-10 text-slate-400">
                      Tidak ada catatan riwayat transaksi yang sesuai.
                    </td>
                  </tr>
                ) : (
                  filteredTransactions.map((tx) => {
                    const isDebt = tx.type === 'hutang';
                    return (
                      <tr key={tx.id} className="hover:bg-slate-50/80 transition">
                        <td className="py-4 px-3 font-semibold text-slate-600 flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          <span>
                            {new Date(tx.date || tx.created_at).toLocaleDateString('id-ID', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </span>
                        </td>

                        <td className="py-4 px-3 font-bold text-slate-800">
                          {tx.customer_name}
                        </td>

                        <td className="py-4 px-3">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold ${
                              isDebt
                                ? 'bg-rose-50 text-rose-600 border border-rose-100'
                                : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                            }`}
                          >
                            {isDebt ? <ArrowUpCircle className="w-3 h-3" /> : <ArrowDownCircle className="w-3 h-3" />}
                            {isDebt ? 'Tambah Hutang (Bon)' : 'Pembayaran / Cicilan'}
                          </span>
                        </td>

                        <td className="py-4 px-3 text-slate-600 max-w-[280px] truncate">
                          {tx.notes || '-'}
                        </td>

                        <td className="py-4 px-3 text-right">
                          <span className={`font-black ${isDebt ? 'text-rose-600' : 'text-emerald-600'}`}>
                            {isDebt ? '+' : '-'} {formatRupiah(tx.amount)}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
