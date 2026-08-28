import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, PackagePlus, PackageMinus, Check, ArrowDownCircle, ArrowUpCircle } from 'lucide-react';

export const AdjustStockModal = () => {
  const { modalState, closeModal, adjustStock } = useApp();
  const isOpen = modalState.adjustStock;
  const item = modalState.selectedInventory;

  const [type, setType] = useState('in'); // 'in' (masuk/restock), 'out' (keluar/penjualan/rusak)
  const [quantity, setQuantity] = useState('');
  const [notes, setNotes] = useState('');

  if (!isOpen || !item) return null;

  const currentQty = item.quantity;
  const changeVal = parseInt(quantity, 10) || 0;
  const resultQty = type === 'in' ? currentQty + changeVal : Math.max(0, currentQty - changeVal);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!quantity || parseInt(quantity, 10) <= 0) {
      alert('Masukkan jumlah penyesuaian yang valid.');
      return;
    }

    adjustStock(item.id, type, quantity, notes);
    setQuantity('');
    setNotes('');
    closeModal('adjustStock');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in duration-150">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold">
              <PackagePlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-800">Sesuaikan Stok Barang</h3>
              <p className="text-xs text-slate-400">{item.item_name}</p>
            </div>
          </div>
          <button
            onClick={() => closeModal('adjustStock')}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current State */}
        <div className="p-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Stok Saat Ini</span>
            <h4 className="text-xl font-extrabold text-slate-800">
              {currentQty} {item.unit}
            </h4>
            {item.barcode && (
              <span className="text-[10px] font-mono text-slate-500 bg-slate-200/80 px-2 py-0.5 rounded-md mt-1 inline-block">
                Barcode: {item.barcode}
              </span>
            )}
          </div>
          <div className="text-right">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Batas Minimum</span>
            <p className="text-sm font-extrabold text-rose-500">
              {item.min_quantity} {item.unit}
            </p>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Type Toggle: Masuk vs Keluar */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Jenis Perubahan Stok *
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setType('in')}
                className={`py-2.5 px-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition ${
                  type === 'in'
                    ? 'bg-emerald-500 text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <ArrowDownCircle className="w-4 h-4" />
                <span>+ Stok Masuk (Restock)</span>
              </button>

              <button
                type="button"
                onClick={() => setType('out')}
                className={`py-2.5 px-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition ${
                  type === 'out'
                    ? 'bg-rose-500 text-white shadow-md'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <ArrowUpCircle className="w-4 h-4" />
                <span>- Stok Keluar / Terjual</span>
              </button>
            </div>
          </div>

          {/* Qty Input */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Jumlah ({item.unit}) *
            </label>
            <input
              type="number"
              required
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder="Contoh: 10"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
            />
          </div>

          {/* Preview Hasil */}
          <div className="p-3 bg-brand-50/60 rounded-2xl border border-brand-100 flex items-center justify-between text-xs">
            <span className="font-semibold text-brand-900">Hasil Stok Akhir:</span>
            <span className="font-black text-brand-700 text-sm">
              {resultQty} {item.unit}
            </span>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Keterangan / Catatan
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Contoh: Kulakan pasar / Barang rusak"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
            />
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => closeModal('adjustStock')}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100 transition"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl text-xs font-bold bg-brand-600 hover:bg-brand-700 text-white shadow-glow transition flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              <span>Simpan Perubahan</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
