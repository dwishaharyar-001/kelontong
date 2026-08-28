import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, PackagePlus, Barcode, Tag, Layers, Check, Camera, Sparkles } from 'lucide-react';
import { BarcodeScannerModal } from '../common/BarcodeScannerModal';

export const AddProductModal = () => {
  const { modalState, closeModal, addProduct, suppliers } = useApp();
  const isOpen = modalState.addProduct;

  const [isScannerOpen, setIsScannerOpen] = useState(false);

  const [formData, setFormData] = useState({
    item_name: '',
    barcode: '',
    category: 'Sembako',
    quantity: '',
    min_quantity: '5',
    unit_price: '',
    sell_price: '',
    unit: 'Pcs',
    supplier_id: suppliers.length > 0 ? suppliers[0].id : 1,
  });

  if (!isOpen) return null;

  const categories = [
    'Sembako',
    'Minyak & Bumbu',
    'Makanan Instan',
    'Minuman',
    'Susu & Olahan',
    'Kebersihan',
    'Rokok & Tembakau',
    'Lainnya',
  ];

  const units = ['Pcs', 'Bungkus', 'Kg', 'Liter', 'Kaleng', 'Karung', 'Renteng', 'Dus', 'Pouch'];

  const handleBarcodeScanned = (scanned) => {
    setFormData((prev) => ({
      ...prev,
      barcode: scanned,
    }));
  };

  const handleGenerateRandomBarcode = () => {
    const randomEan = `899${Math.floor(1000000000 + Math.random() * 9000000000)}`;
    setFormData((prev) => ({ ...prev, barcode: randomEan }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.item_name || !formData.sell_price) {
      alert('Nama barang dan harga jual wajib diisi!');
      return;
    }

    addProduct(formData);
    closeModal('addProduct');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in duration-150 flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/50 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold">
              <PackagePlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-800">Registrasi Barang Baru</h3>
              <p className="text-xs text-slate-400">Daftarkan produk dan barcode ke inventaris toko</p>
            </div>
          </div>
          <button
            onClick={() => closeModal('addProduct')}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-3.5 overflow-y-auto flex-1">
          {/* Barcode Input & Scanner Button */}
          <div className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Barcode className="w-4 h-4 text-brand-600" />
                <span>Barcode Produk (EAN-13 / UPC / QR)</span>
              </label>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsScannerOpen(true)}
                  className="px-3 py-1 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold transition shadow-sm flex items-center gap-1"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Scan Barcode</span>
                </button>

                <button
                  type="button"
                  onClick={handleGenerateRandomBarcode}
                  className="px-2.5 py-1 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-[11px] font-semibold transition"
                  title="Generate Barcode Otomatis"
                >
                  Otomatis
                </button>
              </div>
            </div>

            <input
              type="text"
              value={formData.barcode}
              onChange={(e) => setFormData({ ...formData, barcode: e.target.value })}
              placeholder="Contoh: 8991234567890 (atau klik Scan)"
              className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-mono font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
            />
          </div>

          {/* Item Name */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Nama Produk / Barang *
            </label>
            <input
              type="text"
              required
              value={formData.item_name}
              onChange={(e) => setFormData({ ...formData, item_name: e.target.value })}
              placeholder="Contoh: Beras Rojo Lele 5kg / Indomie Soto"
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
            />
          </div>

          {/* Category & Unit */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Kategori
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Satuan
              </label>
              <select
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
              >
                {units.map((u) => (
                  <option key={u} value={u}>
                    {u}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Initial Stock & Min Stock */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Stok Awal
              </label>
              <input
                type="number"
                min="0"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                placeholder="Contoh: 20"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Batas Minimum Stok (Alert)
              </label>
              <input
                type="number"
                min="1"
                value={formData.min_quantity}
                onChange={(e) => setFormData({ ...formData, min_quantity: e.target.value })}
                placeholder="Contoh: 5"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
              />
            </div>
          </div>

          {/* Harga Beli / Kulakan & Harga Jual */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Harga Modal / Kulak (Rp)
              </label>
              <input
                type="number"
                min="0"
                step="500"
                value={formData.unit_price}
                onChange={(e) => setFormData({ ...formData, unit_price: e.target.value })}
                placeholder="Contoh: 12000"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Harga Jual (Rp) *
              </label>
              <input
                type="number"
                required
                min="500"
                step="500"
                value={formData.sell_price}
                onChange={(e) => setFormData({ ...formData, sell_price: e.target.value })}
                placeholder="Contoh: 14000"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs font-bold text-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
              />
            </div>
          </div>

          {/* Supplier Select */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Pemasok / Supplier
            </label>
            <select
              value={formData.supplier_id}
              onChange={(e) => setFormData({ ...formData, supplier_id: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
            >
              {suppliers.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.supplier_name} ({s.payment_term})
                </option>
              ))}
            </select>
          </div>
        </form>

        {/* Action buttons footer */}
        <div className="flex items-center justify-between p-4 border-t border-slate-100 bg-slate-50 shrink-0">
          <button
            type="button"
            onClick={() => closeModal('addProduct')}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-200 transition"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="px-6 py-2.5 rounded-xl text-xs font-bold bg-brand-600 hover:bg-brand-700 text-white shadow-md transition flex items-center gap-2"
          >
            <Check className="w-4 h-4" />
            <span>Simpan Produk Baru</span>
          </button>
        </div>
      </div>

      {/* Barcode Scanner Modal */}
      <BarcodeScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        onScanSuccess={handleBarcodeScanned}
        title="Scan Barcode untuk Registrasi"
      />
    </div>
  );
};
