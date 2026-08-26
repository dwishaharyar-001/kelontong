import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ArrowLeft,
  ArrowRight,
  Plus,
  PlusCircle,
  PackagePlus,
  WalletCards,
  Receipt,
  ChevronDown,
} from 'lucide-react';

export const TopHeader = ({ title = 'Dashboard Ringkasan' }) => {
  const { activeTab, openModal } = useApp();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleOpenAction = (tab) => {
    setDropdownOpen(false);
    openModal('addDebt', tab);
  };

  return (
    <header className="flex items-center justify-between py-5 px-8 bg-transparent">
      {/* Left nav controls & title */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-slate-400">
          <button className="p-2 rounded-xl bg-white border border-slate-200/80 hover:text-slate-700 hover:bg-slate-50 transition shadow-sm">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-xl bg-white border border-slate-200/80 hover:text-slate-700 hover:bg-slate-50 transition shadow-sm">
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div>
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">
            {title}
          </h2>
        </div>
      </div>

      {/* Right Primary Action CTA Pill (with quick menu dropdown) */}
      <div className="flex items-center gap-3">
        {activeTab === 'inventory' ? (
          <button
            onClick={() => openModal('addProduct')}
            className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white px-5 py-2.5 rounded-full font-bold text-xs tracking-wide shadow-glow transition transform active:scale-95"
          >
            <PackagePlus className="w-4 h-4" />
            <span>+ TAMBAH BARANG BARU</span>
          </button>
        ) : (
          <div className="relative" ref={dropdownRef}>
            <div className="inline-flex rounded-full shadow-glow">
              <button
                onClick={() => openModal('addDebt', 'debt')}
                className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white pl-5 pr-3 py-2.5 rounded-l-full font-bold text-xs tracking-wide transition border-r border-brand-500/40"
              >
                <PlusCircle className="w-4 h-4" />
                <span>+ CATAT HUTANG / TRANSAKSI</span>
              </button>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="bg-brand-600 hover:bg-brand-700 text-white px-2.5 py-2.5 rounded-r-full transition"
                title="Pilih Opsi Catat"
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Dropdown Menu */}
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-60 bg-white rounded-2xl shadow-xl border border-slate-100 p-1.5 z-40 animate-in fade-in zoom-in-95 duration-100">
                <button
                  onClick={() => handleOpenAction('debt')}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-rose-50 text-slate-700 hover:text-rose-600 text-xs font-bold transition text-left"
                >
                  <div className="w-7 h-7 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center">
                    <WalletCards className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span>Catat Hutang (Bon)</span>
                    <span className="block text-[10px] font-normal text-slate-400">
                      Piutang belanja pelanggan
                    </span>
                  </div>
                </button>

                <button
                  onClick={() => handleOpenAction('transaction')}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-emerald-50 text-slate-700 hover:text-emerald-600 text-xs font-bold transition text-left mt-1"
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <Receipt className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span>Transaksi Kasir (Tunai)</span>
                    <span className="block text-[10px] font-normal text-slate-400">
                      Penjualan langsung & kas masuk
                    </span>
                  </div>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
