import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Settings,
  Store,
  KeyRound,
  Download,
  RotateCcw,
  Check,
  ShieldCheck,
  Smartphone,
  MapPin,
  Lock,
  Truck,
  Edit,
  Phone,
  PlusCircle,
  X,
  Trash2,
} from 'lucide-react';

export const SettingsView = () => {
  const {
    storeInfo,
    setStoreInfo,
    updatePin,
    exportBackupJson,
    resetToDefault,
    lockApp,
    suppliers,
    updateSupplier,
    addSupplier,
    deleteSupplier,
  } = useApp();

  // Store Profile State
  const [storeName, setStoreName] = useState(storeInfo.store_name);
  const [ownerName, setOwnerName] = useState(storeInfo.owner_name);
  const [phone, setPhone] = useState(storeInfo.phone);
  const [address, setAddress] = useState(storeInfo.address || '');

  // PIN State
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [pinSaved, setPinSaved] = useState(false);
  const [infoSaved, setInfoSaved] = useState(false);

  // Supplier Edit Modal State
  const [isEditingSupplier, setIsEditingSupplier] = useState(false);
  const [supplierFormData, setSupplierFormData] = useState({
    id: null,
    supplier_name: '',
    phone: '',
    address: '',
    payment_term: 'Tempo 7 Hari',
    items_supplied: '',
  });
  const [supplierSaved, setSupplierSaved] = useState(false);

  const handleSaveInfo = (e) => {
    e.preventDefault();
    setStoreInfo((prev) => ({
      ...prev,
      store_name: storeName,
      owner_name: ownerName,
      phone: phone,
      address: address,
    }));
    setInfoSaved(true);
    setTimeout(() => setInfoSaved(false), 2500);
  };

  const handleChangePin = (e) => {
    e.preventDefault();
    if (currentPin !== storeInfo.pin) {
      alert('PIN lama salah!');
      return;
    }
    if (newPin.length !== 4 || isNaN(newPin)) {
      alert('PIN baru harus 4 digit angka!');
      return;
    }
    if (newPin !== confirmPin) {
      alert('Konfirmasi PIN tidak cocok!');
      return;
    }

    updatePin(newPin);
    setCurrentPin('');
    setNewPin('');
    setConfirmPin('');
    setPinSaved(true);
    setTimeout(() => setPinSaved(false), 2500);
  };

  const handleOpenEditSupplier = (sup) => {
    setSupplierFormData({
      id: sup.id,
      supplier_name: sup.supplier_name,
      phone: sup.phone,
      address: sup.address || '',
      payment_term: sup.payment_term || 'Tempo 7 Hari',
      items_supplied: Array.isArray(sup.items_supplied) ? sup.items_supplied.join(', ') : (sup.items_supplied || ''),
    });
    setIsEditingSupplier(true);
  };

  const handleOpenAddSupplier = () => {
    setSupplierFormData({
      id: null,
      supplier_name: '',
      phone: '',
      address: '',
      payment_term: 'Tempo 7 Hari',
      items_supplied: '',
    });
    setIsEditingSupplier(true);
  };

  const handleSaveSupplier = (e) => {
    e.preventDefault();
    if (!supplierFormData.supplier_name || !supplierFormData.phone) {
      alert('Nama supplier dan nomor WhatsApp wajib diisi!');
      return;
    }

    if (supplierFormData.id) {
      // Update existing
      updateSupplier(supplierFormData.id, supplierFormData);
    } else {
      // Add new
      addSupplier(supplierFormData);
    }

    setIsEditingSupplier(false);
    setSupplierSaved(true);
    setTimeout(() => setSupplierSaved(false), 2500);
  };

  const handleDeleteSupplier = (id, name) => {
    if (window.confirm(`Hapus kontak supplier "${name}"?`)) {
      deleteSupplier(id);
    }
  };

  const handleReset = () => {
    if (window.confirm('Apakah Anda yakin ingin mereset seluruh data toko ke default awal? Data yang belum di-backup akan terhapus.')) {
      resetToDefault();
      alert('Data berhasil direset ke pengaturan awal.');
    }
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl">
      {/* 1. Store Profile Info */}
      <div className="soft-card p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold">
            <Store className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-slate-800">Informasi Toko Kelontong</h3>
            <p className="text-xs text-slate-400">Identitas toko pada pesan pengingat hutang dan nota</p>
          </div>
        </div>

        <form onSubmit={handleSaveInfo} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Nama Toko
              </label>
              <input
                type="text"
                required
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Nama Pemilik / Kasir
              </label>
              <input
                type="text"
                required
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Nomor WhatsApp Toko
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Alamat Toko
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Jl. Raya No..."
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            {infoSaved && (
              <span className="text-xs font-bold text-emerald-600 flex items-center gap-1.5">
                <Check className="w-4 h-4" /> Informasi toko berhasil disimpan!
              </span>
            )}
            <div className="ml-auto">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl text-xs font-bold bg-brand-600 hover:bg-brand-700 text-white shadow-glow transition"
              >
                Simpan Profil
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* 2. KELOLA KONTAK SUPPLIER (FITUR BARU) */}
      <div className="soft-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-800">Kelola Kontak & Data Supplier</h3>
              <p className="text-xs text-slate-400">Edit nomor WhatsApp, alamat, dan syarat pembayaran supplier kulakan</p>
            </div>
          </div>

          <button
            onClick={handleOpenAddSupplier}
            className="flex items-center gap-1.5 text-xs font-bold bg-brand-50 hover:bg-brand-100 text-brand-600 px-4 py-2 rounded-xl transition"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Tambah Supplier</span>
          </button>
        </div>

        {supplierSaved && (
          <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs font-bold text-emerald-700 flex items-center gap-2">
            <Check className="w-4 h-4" />
            <span>Kontak supplier berhasil diperbarui!</span>
          </div>
        )}

        {/* Supplier List */}
        <div className="divide-y divide-slate-100">
          {suppliers.map((sup) => (
            <div
              key={sup.id}
              className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/60 px-3 rounded-2xl transition"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  {sup.supplier_name.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h5 className="text-xs font-bold text-slate-800">{sup.supplier_name}</h5>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-600 rounded-md">
                      {sup.payment_term}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-1 font-medium">
                    <Phone className="w-3.5 h-3.5 text-emerald-600" />
                    <span>+{sup.phone}</span>
                    {sup.address && (
                      <>
                        <span className="text-slate-300">•</span>
                        <span className="truncate max-w-[240px]">{sup.address}</span>
                      </>
                    )}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Barang: {Array.isArray(sup.items_supplied) ? sup.items_supplied.join(', ') : sup.items_supplied}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 self-end sm:self-center">
                <button
                  onClick={() => handleOpenEditSupplier(sup)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-brand-50 hover:text-brand-600 text-slate-700 text-xs font-bold transition"
                >
                  <Edit className="w-3.5 h-3.5" />
                  <span>Edit Kontak</span>
                </button>
                <button
                  onClick={() => handleDeleteSupplier(sup.id, sup.supplier_name)}
                  className="p-1.5 text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition"
                  title="Hapus Supplier"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Security PIN */}
      <div className="soft-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-800">Keamanan & PIN Masuk</h3>
              <p className="text-xs text-slate-400">PIN 4 digit untuk mengunci akses kasir dan buku hutang</p>
            </div>
          </div>

          <button
            onClick={lockApp}
            className="flex items-center gap-1.5 text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 px-3.5 py-2 rounded-xl transition"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Kunci Aplikasi Sekarang</span>
          </button>
        </div>

        <form onSubmit={handleChangePin} className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                PIN Lama
              </label>
              <input
                type="password"
                maxLength={4}
                required
                value={currentPin}
                onChange={(e) => setCurrentPin(e.target.value)}
                placeholder="4 digit"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm tracking-widest text-center font-bold focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                PIN Baru
              </label>
              <input
                type="password"
                maxLength={4}
                required
                value={newPin}
                onChange={(e) => setNewPin(e.target.value)}
                placeholder="4 digit baru"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm tracking-widest text-center font-bold focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Ulangi PIN Baru
              </label>
              <input
                type="password"
                maxLength={4}
                required
                value={confirmPin}
                onChange={(e) => setConfirmPin(e.target.value)}
                placeholder="Konfirmasi PIN"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm tracking-widest text-center font-bold focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            {pinSaved && (
              <span className="text-xs font-bold text-emerald-600 flex items-center gap-1.5">
                <Check className="w-4 h-4" /> PIN Keamanan berhasil diperbarui!
              </span>
            )}
            <div className="ml-auto">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-900 text-white transition"
              >
                Ubah PIN
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* 4. Backup & Danger Zone */}
      <div className="soft-card p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <Download className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-slate-800">Manajemen Database & Backup</h3>
            <p className="text-xs text-slate-400">Unduh data offline atau kembalikan ke data awal</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div>
            <h5 className="text-xs font-bold text-slate-800">Unduh Backup Data (JSON)</h5>
            <p className="text-[11px] text-slate-400">Simpan salinan offline seluruh hutang, stok, dan kas toko</p>
          </div>
          <button
            onClick={exportBackupJson}
            className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition"
          >
            <Download className="w-4 h-4" />
            <span>Download Backup</span>
          </button>
        </div>

        <div className="flex items-center justify-between pt-6 mt-6 border-t border-slate-100">
          <div>
            <h5 className="text-xs font-bold text-rose-600">Reset Seluruh Data Toko</h5>
            <p className="text-[11px] text-slate-400">Kembalikan seluruh data ke awal. Tindakan ini tidak dapat dibatalkan.</p>
          </div>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-xs px-4 py-2.5 rounded-xl border border-rose-200 transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Data</span>
          </button>
        </div>
      </div>

      {/* --- MODAL EDIT / TAMBAH SUPPLIER --- */}
      {isEditingSupplier && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in duration-150">
            <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                  <Truck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-slate-800">
                    {supplierFormData.id ? 'Edit Kontak Supplier' : 'Tambah Supplier Baru'}
                  </h3>
                  <p className="text-xs text-slate-400">Kelola nomor WhatsApp & syarat pembayaran</p>
                </div>
              </div>
              <button
                onClick={() => setIsEditingSupplier(false)}
                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSupplier} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Nama Supplier / Distributor *
                </label>
                <input
                  type="text"
                  required
                  value={supplierFormData.supplier_name}
                  onChange={(e) => setSupplierFormData({ ...supplierFormData, supplier_name: e.target.value })}
                  placeholder="Contoh: Agen Sembako Maju Jaya"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Nomor WhatsApp / HP *
                  </label>
                  <input
                    type="tel"
                    required
                    value={supplierFormData.phone}
                    onChange={(e) => setSupplierFormData({ ...supplierFormData, phone: e.target.value })}
                    placeholder="Contoh: 081234567890"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Syarat Pembayaran
                  </label>
                  <select
                    value={supplierFormData.payment_term}
                    onChange={(e) => setSupplierFormData({ ...supplierFormData, payment_term: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
                  >
                    <option value="Tempo 7 Hari">Tempo 7 Hari</option>
                    <option value="Tempo 14 Hari">Tempo 14 Hari</option>
                    <option value="Tempo 30 Hari">Tempo 30 Hari</option>
                    <option value="Cash on Delivery (COD)">Cash on Delivery (COD)</option>
                    <option value="Transfer Langsung">Transfer Langsung</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Alamat / Kios Supplier
                </label>
                <input
                  type="text"
                  value={supplierFormData.address}
                  onChange={(e) => setSupplierFormData({ ...supplierFormData, address: e.target.value })}
                  placeholder="Contoh: Pasar Induk Kramat Jati Kios B-12"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Barang yang Disuplai (Pisahkan dengan koma)
                </label>
                <input
                  type="text"
                  value={supplierFormData.items_supplied}
                  onChange={(e) => setSupplierFormData({ ...supplierFormData, items_supplied: e.target.value })}
                  placeholder="Contoh: Beras Rojo Lele, Minyak Bimoli, Gula Pasir"
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsEditingSupplier(false)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100 transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-xs font-bold bg-brand-600 hover:bg-brand-700 text-white shadow-glow transition flex items-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  <span>Simpan Supplier</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
