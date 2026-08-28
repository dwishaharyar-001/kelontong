import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Truck,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  PlusCircle,
  ShoppingCart,
  CheckCircle,
} from 'lucide-react';

export const SupplierView = () => {
  const { suppliers, openModal } = useApp();

  return (
    <div className="space-y-6 pb-8">
      {/* 3 Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="soft-card p-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Total Pemasok Aktif
          </p>
          <h3 className="text-xl font-extrabold text-slate-800 truncate">
            {suppliers.length} Supplier
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5 font-medium">
            Terhubung dan siap order
          </p>
        </div>

        <div className="soft-card p-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Metode Pembayaran
          </p>
          <h3 className="text-xl font-extrabold text-brand-600 truncate">
            Tempo & COD
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5 font-medium">
            Sistem pembayaran fleksibel
          </p>
        </div>

        <div className="soft-card p-4">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
            Aksi Restock Cepat
          </p>
          <h3 className="text-xl font-extrabold text-emerald-600 truncate">
            1-Click WA
          </h3>
          <p className="text-[11px] text-slate-400 mt-0.5 font-medium">
            Format pesan otomatis tersusun
          </p>
        </div>
      </div>

      {/* Main Supplier Grid */}
      <div className="soft-card p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-extrabold text-base text-slate-800 tracking-tight">
              Daftar Kontak & Sales Supplier
            </h3>
            <p className="text-xs text-slate-400">Hubungi distributor dan agen untuk kulakan barang sembako</p>
          </div>

          <button
            onClick={() => openModal('quickOrder')}
            className="flex items-center gap-1.5 bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-full font-bold text-xs shadow-md transition"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>+ Buat Pesanan Baru</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {suppliers.map((sup) => (
            <div
              key={sup.id}
              className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-soft hover:shadow-soft-lg transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center font-bold">
                    <Truck className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-extrabold px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100">
                    {sup.payment_term}
                  </span>
                </div>

                <h4 className="font-extrabold text-sm text-slate-800 mb-1">
                  {sup.supplier_name}
                </h4>

                <div className="space-y-1.5 text-xs text-slate-500 my-3">
                  <p className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-slate-400" />
                    <span>+{sup.phone}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span className="truncate">{sup.address}</span>
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Barang yang Disuplai:
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {sup.items_supplied.map((item, idx) => (
                      <span
                        key={idx}
                        className="bg-slate-100 text-slate-600 text-[10px] font-semibold px-2 py-0.5 rounded-lg"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-2">
                <button
                  onClick={() => openModal('quickOrder', sup)}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2 rounded-xl transition flex items-center justify-center gap-1.5 shadow-sm"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Order via WhatsApp</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
