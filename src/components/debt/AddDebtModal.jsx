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
  Barcode,
  Camera,
  Plus,
  Minus,
  Trash2,
  ShoppingCart,
  Package,
} from 'lucide-react';
import { BarcodeScannerModal } from '../common/BarcodeScannerModal';

export const AddDebtModal = () => {
  const {
    modalState,
    closeModal,
    recordDebt,
    recordCashFlow,
    customers,
    inventory,
    findProductByBarcode,
  } = useApp();

  const isOpen = modalState.addDebt;

  // Active sub-tab: 'debt' (Catat Hutang) or 'cash' (Catat Transaksi Kasir)
  const [activeType, setActiveType] = useState('debt');

  // Scanner modal
  const [isScannerOpen, setIsScannerOpen] = useState(false);

  // Cart / Itemized items: Array of { id, item_name, sell_price, unit, qty }
  const [cartItems, setCartItems] = useState([]);

  // Form State - Hutang
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [customDebtAmount, setCustomDebtAmount] = useState('');
  const [debtNotes, setDebtNotes] = useState('');

  // Form State - Transaksi Kasir / Tunai
  const [customCashAmount, setCustomCashAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Tunai'); // 'Tunai', 'QRIS / Transfer'
  const [cashNotes, setCashNotes] = useState('');

  const formatRupiah = (val) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val || 0);

  // Calculate cart total
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + (Number(item.sell_price) || 0) * (Number(item.qty) || 1),
    0
  );

  // Synchronize initialTab when modal opens
  useEffect(() => {
    if (isOpen) {
      if (modalState.initialTab === 'transaction' || modalState.initialTab === 'cash') {
        setActiveType('cash');
      } else {
        setActiveType('debt');
      }
      setCartItems([]);
      setCustomDebtAmount('');
      setCustomCashAmount('');
      setDebtNotes('');
      setCashNotes('');
    }
  }, [isOpen, modalState.initialTab]);

  // Update notes summary automatically when cart changes
  useEffect(() => {
    if (cartItems.length > 0) {
      const summary = cartItems.map((item) => `${item.item_name} (${item.qty} ${item.unit})`).join(', ');
      if (activeType === 'debt') {
        setDebtNotes(summary);
      } else {
        setCashNotes(summary);
      }
    }
  }, [cartItems, activeType]);

  if (!isOpen) return null;

  const handleSelectExisting = (cust) => {
    setCustomerName(cust.customer_name);
    setPhone(cust.phone || '');
  };

  // Add product to cart (from scanner or picker)
  const addProductToCart = (product) => {
    if (!product) return;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: Number(item.qty) + 1 } : item
        );
      } else {
        return [
          ...prev,
          {
            id: product.id,
            item_name: product.item_name,
            sell_price: product.sell_price,
            unit: product.unit || 'Pcs',
            qty: 1,
          },
        ];
      }
    });
  };

  // Barcode scanned callback
  const handleBarcodeScanned = (scannedBarcode) => {
    const product = findProductByBarcode(scannedBarcode);
    if (product) {
      addProductToCart(product);
    } else {
      // If product not found, ask if user wants to add as custom item
      const customName = prompt(
        `Barcode "${scannedBarcode}" belum terdaftar di stok. Masukkan nama barang untuk menambahkan:`
      );
      if (customName) {
        const customPrice = prompt(`Masukkan harga jual untuk "${customName}":`, '10000');
        const customUnit = prompt(`Masukkan satuan barang (cth: Pcs / Kg / Bungkus):`, 'Pcs');
        if (customName && customPrice) {
          setCartItems((prev) => [
            ...prev,
            {
              id: Date.now(),
              item_name: customName,
              sell_price: Number(customPrice) || 0,
              unit: customUnit || 'Pcs',
              qty: 1,
            },
          ]);
        }
      }
    }
  };

  const updateItemQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = Math.max(1, Number(item.qty) + delta);
            return { ...item, qty: newQty };
          }
          return item;
        })
        .filter((item) => item.qty > 0)
    );
  };

  const setItemExactQty = (id, val) => {
    const num = parseInt(val, 10);
    if (isNaN(num) || num < 1) return;
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: num } : item))
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Total nominal used for submission
  const finalDebtAmount = cartItems.length > 0 ? cartTotal : Number(customDebtAmount) || 0;
  const finalCashAmount = cartItems.length > 0 ? cartTotal : Number(customCashAmount) || 0;

  const handleSaveDebt = (e) => {
    e.preventDefault();
    if (!customerName) {
      alert('Mohon isi nama pelanggan.');
      return;
    }
    if (finalDebtAmount <= 0) {
      alert('Mohon isi nominal hutang atau scan/pilih barang belanjaan.');
      return;
    }

    recordDebt({
      customerName,
      phone,
      amount: finalDebtAmount,
      notes: debtNotes || 'Bon belanja sembako',
      items: cartItems,
    });

    closeModal('addDebt');
  };

  const handleSaveCashTransaction = (e) => {
    e.preventDefault();
    if (finalCashAmount <= 0) {
      alert('Mohon isi nominal total transaksi atau scan/pilih barang belanjaan.');
      return;
    }

    recordCashFlow({
      type: 'in',
      amount: finalCashAmount,
      notes: `Penjualan Kasir (${paymentMethod}): ${cashNotes || 'Belanja sembako tunai'}`,
      items: cartItems,
    });

    closeModal('addDebt');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in duration-150 flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/70 shrink-0">
          <div>
            <h3 className="font-extrabold text-base text-slate-800">
              Pilih Jenis Pencatatan
            </h3>
            <p className="text-xs text-slate-400">
              Pilih apakah mencatat bon hutang atau transaksi kasir langsung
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
        <div className="p-5 pb-2 shrink-0">
          <div className="grid grid-cols-2 gap-3 p-1.5 bg-slate-100/90 rounded-2xl">
            <button
              type="button"
              onClick={() => setActiveType('debt')}
              className={`py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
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
              className={`py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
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

        {/* Scrollable Form Content */}
        <div className="p-5 pt-2 overflow-y-auto space-y-4 flex-1">
          {/* --- COMMON SECTION: ITEM SCANNER & SHOPPING CART --- */}
          <div className="bg-slate-50/80 p-4 rounded-2xl border border-slate-200/70 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <ShoppingCart className="w-4 h-4 text-brand-600" />
                <span>Barang Belanjaan (Scan Barcode / Pilih)</span>
              </span>

              {/* Action buttons: Scan & Pick */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsScannerOpen(true)}
                  className="px-3 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs transition shadow-sm flex items-center gap-1.5"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>Scan Barcode</span>
                </button>

                {/* Quick Add from Inventory dropdown */}
                <select
                  onChange={(e) => {
                    const found = inventory.find((it) => it.id === Number(e.target.value));
                    if (found) addProductToCart(found);
                    e.target.value = '';
                  }}
                  defaultValue=""
                  className="bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-xl px-2.5 py-1.5 focus:outline-none"
                >
                  <option value="" disabled>
                    + Pilih dari Stok...
                  </option>
                  {inventory.map((inv) => (
                    <option key={inv.id} value={inv.id}>
                      {inv.item_name} ({formatRupiah(inv.sell_price)} / {inv.unit})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Cart Items List */}
            {cartItems.length > 0 ? (
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-slate-200/80 shadow-xs"
                  >
                    <div className="min-w-0 flex-1 mr-2">
                      <p className="text-xs font-bold text-slate-800 truncate">{item.item_name}</p>
                      <p className="text-[10px] text-slate-400">
                        {formatRupiah(item.sell_price)} / {item.unit}
                      </p>
                    </div>

                    {/* Qty Controls */}
                    <div className="flex items-center gap-1.5 shrink-0 mr-3">
                      <button
                        type="button"
                        onClick={() => updateItemQty(item.id, -1)}
                        className="w-6 h-6 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-xs"
                      >
                        <Minus className="w-3 h-3" />
                      </button>

                      <input
                        type="number"
                        min="1"
                        value={item.qty}
                        onChange={(e) => setItemExactQty(item.id, e.target.value)}
                        className="w-10 bg-slate-50 border border-slate-200 rounded-md text-xs font-bold text-center py-0.5"
                      />

                      <button
                        type="button"
                        onClick={() => updateItemQty(item.id, 1)}
                        className="w-6 h-6 rounded-lg bg-brand-50 hover:bg-brand-100 text-brand-600 flex items-center justify-center font-bold text-xs"
                      >
                        <Plus className="w-3 h-3" />
                      </button>

                      <span className="text-[10px] text-slate-400 ml-1 font-medium">{item.unit}</span>
                    </div>

                    {/* Subtotal & Delete */}
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-extrabold text-slate-800">
                        {formatRupiah(item.sell_price * item.qty)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="p-1 text-slate-300 hover:text-rose-500 transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}

                {/* Subtotal Auto Calculation Banner */}
                <div className="flex items-center justify-between p-2.5 bg-brand-50 rounded-xl border border-brand-100 text-xs">
                  <span className="font-bold text-brand-900">
                    Total Otomatis ({cartItems.reduce((s, i) => s + i.qty, 0)} barang):
                  </span>
                  <span className="font-black text-brand-700 text-sm">{formatRupiah(cartTotal)}</span>
                </div>
              </div>
            ) : (
              <div className="text-center py-4 text-slate-400 text-xs border border-dashed border-slate-200 rounded-xl">
                Belum ada barang di keranjang. Klik <b>Scan Barcode</b> atau <b>Pilih dari Stok</b> di atas.
              </div>
            )}
          </div>

          {/* --- OPTION 1 FORM: CATAT HUTANG (BON) --- */}
          {activeType === 'debt' && (
            <form id="debt-form" onSubmit={handleSaveDebt} className="space-y-3.5">
              {/* Quick Select Existing Customers */}
              {customers.length > 0 && (
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Pilih Pelanggan Tersimpan
                  </label>
                  <div className="flex flex-wrap gap-1.5 max-h-16 overflow-y-auto">
                    {customers.slice(0, 6).map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleSelectExisting(c)}
                        className="text-[11px] bg-slate-100 hover:bg-rose-50 hover:text-rose-600 px-2.5 py-1 rounded-xl font-semibold transition"
                      >
                        + {c.customer_name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Customer Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nama Pembeli / Pelanggan *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Contoh: Bu Ani / Pak Joko"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nomor WhatsApp (Opsional, untuk reminder otomatis)
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Contoh: 081234567890"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-9 pr-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition"
                  />
                  <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                </div>
              </div>

              {/* Nominal Hutang (Auto from cart if cartItems > 0) */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nominal Hutang (Rp) *
                </label>
                <input
                  type="number"
                  required
                  min="500"
                  step="500"
                  value={cartItems.length > 0 ? cartTotal : customDebtAmount}
                  onChange={(e) => setCustomDebtAmount(e.target.value)}
                  placeholder="Contoh: 50000"
                  disabled={cartItems.length > 0}
                  className={`w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs font-bold text-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition ${
                    cartItems.length > 0 ? 'bg-rose-50/50' : ''
                  }`}
                />
                {cartItems.length > 0 && (
                  <p className="text-[10px] text-slate-400 mt-1">
                    * Terhitung otomatis dari daftar barang belanjaan di atas
                  </p>
                )}
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Catatan / Keterangan Barang yang Dibon
                </label>
                <input
                  type="text"
                  value={debtNotes}
                  onChange={(e) => setDebtNotes(e.target.value)}
                  placeholder="Contoh: Beras 5kg, Minyak 2L, Telur 1kg"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition"
                />
              </div>
            </form>
          )}

          {/* --- OPTION 2 FORM: TRANSAKSI KASIR (TUNAI) --- */}
          {activeType === 'cash' && (
            <form id="cash-form" onSubmit={handleSaveCashTransaction} className="space-y-3.5">
              {/* Total Belanja */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Total Nominal Belanja Kasir (Rp) *
                </label>
                <input
                  type="number"
                  required
                  min="500"
                  step="500"
                  value={cartItems.length > 0 ? cartTotal : customCashAmount}
                  onChange={(e) => setCustomCashAmount(e.target.value)}
                  placeholder="Contoh: 125000"
                  disabled={cartItems.length > 0}
                  className={`w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs font-black text-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition ${
                    cartItems.length > 0 ? 'bg-emerald-50/50' : ''
                  }`}
                />
                {cartItems.length > 0 && (
                  <p className="text-[10px] text-slate-400 mt-1">
                    * Terhitung otomatis dari daftar barang belanjaan di atas
                  </p>
                )}
              </div>

              {/* Metode Pembayaran */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Metode Pembayaran
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('Tunai')}
                    className={`py-2 px-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition ${
                      paymentMethod === 'Tunai'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <Banknote className="w-3.5 h-3.5" />
                    <span>Tunai (Cash Kasir)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('QRIS / Transfer')}
                    className={`py-2 px-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition ${
                      paymentMethod === 'QRIS / Transfer'
                        ? 'bg-emerald-600 text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    <span>QRIS / Transfer</span>
                  </button>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Keterangan Barang / Nota Belanja
                </label>
                <input
                  type="text"
                  value={cashNotes}
                  onChange={(e) => setCashNotes(e.target.value)}
                  placeholder="Contoh: Belanja gula 2kg, mie 5 bks, kopi"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition"
                />
              </div>

              {/* Info Box */}
              <div className="p-2.5 bg-emerald-50 rounded-2xl border border-emerald-100 text-xs text-emerald-800 flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span className="text-[11px]">
                  Otomatis tercatat sebagai <b>Kas Masuk</b> dan memotong stok barang yang dibeli.
                </span>
              </div>
            </form>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={() => closeModal('addDebt')}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-200 transition"
          >
            Batal
          </button>

          {activeType === 'debt' ? (
            <button
              type="button"
              onClick={handleSaveDebt}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white shadow-md transition flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              <span>Simpan Catatan Hutang ({formatRupiah(finalDebtAmount)})</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSaveCashTransaction}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition flex items-center gap-2"
            >
              <Check className="w-4 h-4" />
              <span>Simpan Transaksi Kasir ({formatRupiah(finalCashAmount)})</span>
            </button>
          )}
        </div>
      </div>

      {/* Embedded Barcode Scanner Camera Modal */}
      <BarcodeScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        onScanSuccess={handleBarcodeScanned}
        title="Scan Barcode Barang Belanjaan"
      />
    </div>
  );
};
