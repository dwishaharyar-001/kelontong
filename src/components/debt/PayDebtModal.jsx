import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, CheckCircle, Wallet, CreditCard } from 'lucide-react';

export const PayDebtModal = () => {
  const { modalState, closeModal, payDebt } = useApp();
  const isOpen = modalState.payDebt;
  const customer = modalState.selectedCustomer;

  const [paymentAmount, setPaymentAmount] = useState('');
  const [notes, setNotes] = useState('Bayar tunai kasir');

  if (!isOpen || !customer) return null;

  const totalDebt = Number(customer.total_debt);
  const remaining = Math.max(0, totalDebt - (Number(paymentAmount) || 0));

  const formatRupiah = (val) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val || 0);

  const handlePayFull = () => {
    setPaymentAmount(totalDebt.toString());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payVal = Number(paymentAmount);
    if (!payVal || payVal <= 0) {
      alert('Masukkan nominal pembayaran yang valid.');
      return;
    }

    payDebt(customer.id, payVal, notes);
    closeModal('payDebt');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in duration-150">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-800">Bayar / Cicil Hutang</h3>
              <p className="text-xs text-slate-400">{customer.customer_name}</p>
            </div>
          </div>
          <button
            onClick={() => closeModal('payDebt')}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Debt Snapshot */}
        <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Hutang Saat Ini</p>
            <h4 className="text-xl font-black text-slate-800">{formatRupiah(totalDebt)}</h4>
          </div>
          <button
            type="button"
            onClick={handlePayFull}
            className="text-xs font-bold text-emerald-700 bg-emerald-100 hover:bg-emerald-200 px-3 py-1.5 rounded-xl transition"
          >
            Bayar Lunas
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Nominal Bayar */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Nominal yang Dibayarkan (Rp) *
            </label>
            <input
              type="number"
              required
              max={totalDebt}
              min="1000"
              step="500"
              value={paymentAmount}
              onChange={(e) => setPaymentAmount(e.target.value)}
              placeholder="Contoh: 50000"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition"
            />
          </div>

          {/* Sisa Hutang Kalkulasi */}
          <div className="bg-emerald-50/60 p-3 rounded-2xl border border-emerald-100/80 flex items-center justify-between text-xs">
            <span className="font-semibold text-emerald-900">Sisa Hutang Setelah Bayar:</span>
            <span className="font-extrabold text-emerald-700">{formatRupiah(remaining)}</span>
          </div>

          {/* Catatan / Keterangan */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Keterangan Pembayaran
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Contoh: Bayar lunas / Cicilan ke-2"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
            />
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => closeModal('payDebt')}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100 transition"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition flex items-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Simpan Pembayaran</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
