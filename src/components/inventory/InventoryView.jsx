import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  PackageCheck,
  Search,
  PackagePlus,
  AlertTriangle,
  SlidersHorizontal,
  Package,
  ArrowDownCircle,
  ArrowUpCircle,
  TrendingDown,
  Layers,
  Camera,
  Barcode,
} from 'lucide-react';
import { BarcodeScannerModal } from '../common/BarcodeScannerModal';

export const InventoryView = () => {
  const { inventory, lowStockItems, suppliers, openModal, findProductByBarcode } = useApp();

  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [searchFilter, setSearchFilter] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const formatRupiah = (val) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val || 0);

  const categories = ['Semua', ...new Set(inventory.map((i) => i.category))];

  const filteredInventory = inventory.filter((item) => {
    const matchSearch =
      item.item_name.toLowerCase().includes(searchFilter.toLowerCase()) ||
      (item.barcode && item.barcode.includes(searchFilter));
    const matchCategory = selectedCategory === 'Semua' || item.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  const totalInventoryValue = inventory.reduce(
    (sum, item) => sum + item.quantity * item.sell_price,
    0
  );

  const handleScanRestockSuccess = (scannedBarcode) => {
    const product = findProductByBarcode(scannedBarcode);
    if (product) {
      openModal('adjustStock', product);
    } else {
      if (confirm(`Barcode "${scannedBarcode}" belum terdaftar. Buka form Registrasi Barang Baru?`)) {
        openModal('addProduct');
      }
    }
  };

  return (
    <div className="space-y-6 pb-8">
      {/* 3 Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="soft-card p-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Total Jenis Barang
          </p>
          <h3 className="text-xl font-extrabold text-slate-800 truncate">
            {inventory.length} Varian
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5 font-medium">
            Tersimpan di gudang toko
          </p>
        </div>

        <div className="soft-card p-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Stok Perlu Restock
          </p>
          <h3 className="text-xl font-extrabold text-rose-600 truncate">
            {lowStockItems.length} Produk Kritis
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5 font-medium">
            Di bawah batas minimum
          </p>
        </div>

        <div className="soft-card p-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Estimasi Nilai Barang
          </p>
          <h3 className="text-xl font-extrabold text-brand-600 truncate">
            {formatRupiah(totalInventoryValue)}
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5 font-medium">
            Total aset inventaris
          </p>
        </div>
      </div>

      {/* Main Inventory Card */}
      <div className="soft-card p-6">
        {/* Controls Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto py-1 max-w-xl">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${
                  selectedCategory === cat
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search, Scan Restock & Add Button */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <input
                type="text"
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                placeholder="Cari barang atau barcode..."
                className="bg-slate-50 border border-slate-200/80 rounded-full pl-9 pr-4 py-2 text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition w-52"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            </div>

            <button
              onClick={() => setIsScannerOpen(true)}
              className="flex items-center gap-1.5 bg-slate-100 hover:bg-brand-50 hover:text-brand-600 text-slate-700 px-3.5 py-2 rounded-full font-bold text-xs border border-slate-200 transition"
              title="Scan Barcode untuk Restock Cepat"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Scan Restock</span>
            </button>

            <button
              onClick={() => openModal('addProduct')}
              className="flex items-center gap-1.5 bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-full font-bold text-xs shadow-md transition"
            >
              <PackagePlus className="w-3.5 h-3.5" />
              <span>+ Barang Baru</span>
            </button>
          </div>
        </div>

        {/* Table list */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="pb-3 px-3">Nama Produk</th>
                <th className="pb-3 px-3">Kategori</th>
                <th className="pb-3 px-3">Sisa Stok</th>
                <th className="pb-3 px-3">Harga Modal</th>
                <th className="pb-3 px-3">Harga Jual</th>
                <th className="pb-3 px-3">Status</th>
                <th className="pb-3 px-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredInventory.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-10 text-slate-400">
                    Tidak ada produk yang sesuai filter.
                  </td>
                </tr>
              ) : (
                filteredInventory.map((item) => {
                  const isLow = item.quantity <= item.min_quantity;
                  const supplier = suppliers.find((s) => s.id === item.supplier_id);

                  return (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition group">
                      <td className="py-4 px-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`p-2.5 rounded-2xl ${
                              isLow ? 'bg-rose-50 text-rose-600' : 'bg-brand-50 text-brand-600'
                            }`}
                          >
                            <Package className="w-4 h-4" />
                          </div>
                          <div>
                            <span className="font-bold text-slate-800 block group-hover:text-brand-600 transition">
                              {item.item_name}
                            </span>
                            <span className="text-[10px] text-slate-400">
                              Barcode: {item.barcode} • {supplier?.supplier_name || 'Agen'}
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-3 text-slate-600 font-semibold">
                        <span className="bg-slate-100 px-2 py-1 rounded-lg text-[10px]">
                          {item.category}
                        </span>
                      </td>

                      <td className="py-4 px-3">
                        <span className={`font-black ${isLow ? 'text-rose-600' : 'text-slate-800'}`}>
                          {item.quantity} {item.unit}
                        </span>
                        <span className="text-[10px] text-slate-400 block">
                          Min: {item.min_quantity} {item.unit}
                        </span>
                      </td>

                      <td className="py-4 px-3 text-slate-500 font-medium">
                        {formatRupiah(item.unit_price)}
                      </td>

                      <td className="py-4 px-3 font-extrabold text-emerald-700">
                        {formatRupiah(item.sell_price)}
                      </td>

                      <td className="py-4 px-3">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            isLow
                              ? 'bg-rose-50 text-rose-600 border border-rose-100'
                              : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                          }`}
                        >
                          {isLow ? '⚠️ Stok Kritis' : '✅ Aman'}
                        </span>
                      </td>

                      <td className="py-4 px-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openModal('adjustStock', item)}
                            className="bg-brand-50 hover:bg-brand-100 text-brand-600 px-3 py-1.5 rounded-xl font-bold transition flex items-center gap-1"
                          >
                            <span>Sesuaikan Stok</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Barcode Scanner Modal for Quick Restock */}
      <BarcodeScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        onScanSuccess={handleScanRestockSuccess}
        title="Scan Barcode untuk Restock"
      />
    </div>
  );
};
