import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  X,
  UserPlus,
  Phone,
  FileText,
  Check,
  WalletCards,
  Receipt,
  CreditCard,
  Banknote,
  QrCode,
  ArrowRight,
} from 'lucide-react';

export const AddDebtModal = () => {
  const { modalState, closeModal, recordDebt, recordCashFlow, customers } = useApp();
  const isOpen = modalState.addDebt;

  // Active sub-tab: 'debt' (Catat Hutang) or 'cash' (Catat Transaksi Kasir)
  const [activeType, setActiveType] = useState('debt');

  // Form State - Hutang
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [debtAmount, setDebtAmount] = useState('');
  const [debtNotes, setDebtNotes] = useState('');

  // Form State - Transaksi Kasir / Tunai
  const [cashAmount, setCashAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Tunai'); // 'Tunai', 'QRIS / Transfer'
  const [cashNotes, setCashNotes] = useState('');

  // Synchronize initialTab when modal opens
  useEffect(() => {
    if (isOpen) {
      if (modalState.initialTab === 'transaction' || modalState.initialTab === 'cash') {
        setActiveType('cash');
      } else {
        setActiveType('debt');
      }
    }
  }, [isOpen, modalState.initialTab]);

  if (!isOpen) return null;

  const handleSelectExisting = (cust) => {
    setCustomerName(cust.customer_name);
    setPhone(cust.phone || '');
  };

  const handleSaveDebt = (e) => {
    e.preventDefault();
    if (!customerName || !debtAmount || Number(debtAmount) <= 0) {
      alert('Mohon isi nama pelanggan dan nominal hutang yang valid.');
      return;
    }

    recordDebt({
      customerName,
      phone,
      amount: debtAmount,
      notes: debtNotes || 'Bon belanja sembako',
    });

    setCustomerName('');
    setPhone('');
    setDebtAmount('');
    setDebtNotes('');
    closeModal('addDebt');
  };

  const handleSaveCashTransaction = (e) => {
    e.preventDefault();
    if (!cashAmount || Number(cashAmount) <= 0) {
      alert('Mohon isi nominal total transaksi yang valid.');
      return;
    }

    recordCashFlow({
      type: 'in',
      amount: cashAmount,
      notes: `Penjualan Kasir (${paymentMethod}): ${cashNotes || 'Belanja sembako tunai'}`,
    });

    setCashAmount('');
    setCashNotes('');
    closeModal('addDebt');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in duration-150">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-slate-50/70">
          <div>
            <h3 className="font-extrabold text-base text-slate-800">
              Pilih Jenis Pencatatan
            </h3>
            <p className="text-xs text-slate-400">
              Pilih apakah mencatat bon hutang atau transaksi penjualan tunai
            </p>
          </div>
          <button
            onClick={() => closeModal('addDebt')}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 2 Big Choice Tabs */}
        <div className="p-6 pb-2">
          <div className="grid grid-cols-2 gap-3 p-1.5 bg-slate-100/90 rounded-2xl">
            <button
              type="button"
              onClick={() => setActiveType('debt')}
              className={`py-3 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
                activeType === 'debt'
                  ? 'bg-white text-rose-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <WalletCards className="w-4 h-4" />
              <span>1. Catat Hutang (Bon)</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveType('cash')}
              className={`py-3 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
                activeType === 'cash'
                  ? 'bg-white text-emerald-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Receipt className="w-4 h-4" />
              <span>2. Transaksi Kasir (Tunai)</span>
            </button>
          </div>
        </div>

        {/* --- OPTION 1: CATAT HUTANG (BON) --- */}
        {activeType === 'debt' && (
          <form onSubmit={handleSaveDebt} className="p-6 pt-3 space-y-4">
            {/* Quick Select Existing Customers */}
            {customers.length > 0 && (
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Pilih Pelanggan Tersimpan
                </label>
                <div className="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto">
                  {customers.slice(0, 6).map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => handleSelectExisting(c)}
                      className="text-xs bg-slate-100 hover:bg-rose-50 hover:text-rose-600 px-3 py-1.5 rounded-xl font-semibold transition"
                    >
                      + {c.customer_name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Customer Name */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Nama Pembeli / Pelanggan *
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Contoh: Bu Ani / Pak Joko"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Nomor WhatsApp (Opsional, untuk reminder otomatis)
              </label>
              <div className="relative">
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Contoh: 081234567890"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition"
                />
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* Nominal */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Nominal Hutang (Rp) *
              </label>
              <input
                type="number"
                required
                min="500"
                step="500"
                value={debtAmount}
                onChange={(e) => setDebtAmount(e.target.value)}
                placeholder="Contoh: 50000"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition"
              />
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Catatan / Barang yang Dibon
              </label>
              <input
                type="text"
                value={debtNotes}
                onChange={(e) => setDebtNotes(e.target.value)}
                placeholder="Contoh: Beras 5kg, Minyak 2L, Telur 1kg"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition"
              />
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => closeModal('addDebt')}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100 transition"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white shadow-md transition flex items-center gap-2"
              >
                <Check className="w-4 h-4" />
                <span>Simpan Catatan Hutang</span>
              </button>
            </div>
          </form>
        )}

        {/* --- OPTION 2: TRANSAKSI KASIR (TUNAI / LANGSUNG LUNAS) --- */}
        {activeType === 'cash' && (
          <form onSubmit={handleSaveCashTransaction} className="p-6 pt-3 space-y-4">
            {/* Total Belanja */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Total Nominal Belanja Kasir (Rp) *
              </label>
              <input
                type="number"
                required
                min="500"
                step="500"
                value={cashAmount}
                onChange={(e) => setCashAmount(e.target.value)}
                placeholder="Contoh: 125000"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-black text-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition"
              />
            </div>

            {/* Metode Pembayaran */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Metode Pembayaran
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('Tunai')}
                  className={`py-2.5 px-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition ${
                    paymentMethod === 'Tunai'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <Banknote className="w-4 h-4" />
                  <span>Tunai (Cash Kasir)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('QRIS / Transfer')}
                  className={`py-2.5 px-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition ${
                    paymentMethod === 'QRIS / Transfer'
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  <QrCode className="w-4 h-4" />
                  <span>QRIS / Transfer</span>
                </button>
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Keterangan Barang / Nota Belanja
              </label>
              <input
                type="text"
                value={cashNotes}
                onChange={(e) => setCashNotes(e.target.value)}
                placeholder="Contoh: Belanja gula 2kg, mie 5 bks, kopi"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition"
              />
            </div>

            {/* Info Box */}
            <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-100 text-xs text-emerald-800 flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Otomatis tercatat sebagai <b>Kas Masuk</b> hari ini dan menambah statistik transaksi toko.</span>
            </div>

            {/* Buttons */}
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => closeModal('addDebt')}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100 transition"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition flex items-center gap-2"
              >
                <Check className="w-4 h-4" />
                <span>Simpan Transaksi Kasir</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
