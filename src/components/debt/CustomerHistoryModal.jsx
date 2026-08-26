import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  X,
  History,
  Calendar,
  ArrowDownCircle,
  ArrowUpCircle,
  PlusCircle,
  CheckCircle2,
  Send,
  Phone,
  Wallet,
  Receipt,
  FileText,
} from 'lucide-react';

export const CustomerHistoryModal = () => {
  const { modalState, closeModal, debtTransactions, openModal } = useApp();
  const isOpen = modalState.customerHistory;
  const customer = modalState.selectedCustomer;

  const [filterType, setFilterType] = useState('all'); // 'all', 'hutang', 'bayar'

  if (!isOpen || !customer) return null;

  const formatRupiah = (val) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val || 0);

  // Filter transactions for this specific customer
  const customerTxs = debtTransactions
    .filter((tx) => tx.customer_id === customer.id)
    .sort((a, b) => new Date(b.date || b.created_at) - new Date(a.date || a.created_at));

  const filteredTxs = customerTxs.filter((tx) => {
    if (filterType === 'hutang') return tx.type === 'hutang';
    if (filterType === 'bayar') return tx.type === 'bayar';
    return true;
  });

  const totalHutangRecorded = customerTxs
    .filter((t) => t.type === 'hutang')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalBayarRecorded = customerTxs
    .filter((t) => t.type === 'bayar')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const handlePayNow = () => {
    closeModal('customerHistory');
    openModal('payDebt', customer);
  };

  const handleAddDebtNow = () => {
    closeModal('customerHistory');
    openModal('addDebt', 'debt');
  };

  const handleSendWA = () => {
    closeModal('customerHistory');
    openModal('waReminder', customer);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in duration-150 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-slate-50/70 shrink-0">
          <div className="flex items-center gap-3.5">
            <div className={`w-11 h-11 rounded-2xl ${customer.avatar_color || 'bg-brand-500'} text-white font-black text-sm flex items-center justify-center shadow-sm`}>
              {customer.customer_name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base text-slate-800">{customer.customer_name}</h3>
                <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                  customer.debt_status === 'active'
                    ? 'bg-rose-50 text-rose-600 border border-rose-100'
                    : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                }`}>
                  {customer.debt_status === 'active' ? 'Hutang Aktif' : 'Lunas'}
                </span>
              </div>
              <p className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                <Phone className="w-3 h-3" />
                <span>{customer.phone || 'No HP tidak tersedia'}</span>
              </p>
            </div>
          </div>

          <button
            onClick={() => closeModal('customerHistory')}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Balance Snapshot Summary */}
        <div className="grid grid-cols-3 gap-3 p-5 bg-slate-50 border-b border-slate-100 shrink-0">
          <div className="bg-white p-3 rounded-2xl border border-slate-200/70 shadow-sm">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Sisa Hutang Saat Ini</span>
            <span className="text-sm font-black text-rose-600 block mt-0.5">
              {formatRupiah(customer.total_debt)}
            </span>
          </div>

          <div className="bg-white p-3 rounded-2xl border border-slate-200/70 shadow-sm">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total Bon Tercatat</span>
            <span className="text-sm font-extrabold text-slate-700 block mt-0.5">
              {formatRupiah(totalHutangRecorded)}
            </span>
          </div>

          <div className="bg-white p-3 rounded-2xl border border-slate-200/70 shadow-sm">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total Sudah Dicicil</span>
            <span className="text-sm font-extrabold text-emerald-600 block mt-0.5">
              {formatRupiah(totalBayarRecorded)}
            </span>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex items-center justify-between px-6 py-3 border-b border-slate-100 bg-white shrink-0">
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setFilterType('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                filterType === 'all' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500'
              }`}
            >
              Semua ({customerTxs.length})
            </button>
            <button
              onClick={() => setFilterType('hutang')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                filterType === 'hutang' ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-500'
              }`}
            >
              Hutang Bon
            </button>
            <button
              onClick={() => setFilterType('bayar')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                filterType === 'bayar' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500'
              }`}
            >
              Cicilan / Bayar
            </button>
          </div>

          {customer.phone && customer.debt_status === 'active' && (
            <button
              onClick={handleSendWA}
              className="flex items-center gap-1.5 text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-xl transition"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Reminder WA</span>
            </button>
          )}
        </div>

        {/* Timeline Log List */}
        <div className="p-6 overflow-y-auto space-y-3 flex-1">
          {filteredTxs.length === 0 ? (
            <div className="text-center py-10 text-slate-400 text-xs">
              Belum ada riwayat transaksi yang tercatat untuk kategori ini.
            </div>
          ) : (
            filteredTxs.map((tx) => {
              const isDebt = tx.type === 'hutang';
              return (
                <div
                  key={tx.id}
                  className={`p-4 rounded-2xl border transition flex items-start justify-between gap-4 ${
                    isDebt
                      ? 'bg-rose-50/40 border-rose-100 hover:bg-rose-50/70'
                      : 'bg-emerald-50/40 border-emerald-100 hover:bg-emerald-50/70'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 ${
                        isDebt ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'
                      }`}
                    >
                      {isDebt ? <ArrowUpCircle className="w-5 h-5" /> : <ArrowDownCircle className="w-5 h-5" />}
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-bold ${isDebt ? 'text-rose-700' : 'text-emerald-700'}`}>
                          {isDebt ? '+ Tambah Hutang (Bon)' : '✓ Pembayaran / Cicilan'}
                        </span>
                        <span className="text-[10px] text-slate-400 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          <span>
                            {new Date(tx.date || tx.created_at).toLocaleDateString('id-ID', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </span>
                        </span>
                      </div>

                      <p className="text-xs text-slate-600 mt-1 font-medium">
                        {tx.notes || (isDebt ? 'Bon belanja sembako' : 'Pembayaran tunai kasir')}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className={`text-sm font-black ${isDebt ? 'text-rose-600' : 'text-emerald-600'}`}>
                      {isDebt ? '+' : '-'} {formatRupiah(tx.amount)}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={() => closeModal('customerHistory')}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-200 transition"
          >
            Tutup
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleAddDebtNow}
              className="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-200 hover:bg-slate-300 text-slate-700 transition flex items-center gap-1.5"
            >
              <PlusCircle className="w-4 h-4" />
              <span>+ Bon Baru</span>
            </button>

            {customer.debt_status === 'active' && (
              <button
                onClick={handlePayNow}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Bayar / Cicil Sekarang</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
