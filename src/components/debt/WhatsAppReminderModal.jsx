import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Send, Phone, MessageSquare, ExternalLink, Check, Copy } from 'lucide-react';

export const WhatsAppReminderModal = () => {
  const { modalState, closeModal, storeInfo, getWhatsAppLink } = useApp();
  const isOpen = modalState.waReminder;
  const customer = modalState.selectedCustomer;

  const [copied, setCopied] = useState(false);

  if (!isOpen || !customer) return null;

  const formatRupiah = (val) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val || 0);

  const messageText = `Halo Kak ${customer.customer_name},\n\nKami dari *${storeInfo.store_name}* ingin menginfokan catatan tagihan/bon belanja sebesar *${formatRupiah(customer.total_debt)}*.\n\nPembayaran dapat dilakukan langsung di kasir toko atau melalui transfer. Terima kasih banyak atas kerjasamanya! 🙏`;

  const waUrl = getWhatsAppLink(customer.phone, customer.customer_name, customer.total_debt);

  const handleCopy = () => {
    navigator.clipboard.writeText(messageText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSend = () => {
    if (waUrl) {
      window.open(waUrl, '_blank');
      closeModal('waReminder');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in duration-150">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-emerald-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-white flex items-center justify-center font-bold shadow-sm">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-800">Kirim WhatsApp Reminder</h3>
              <p className="text-xs text-slate-500">Pengingat sopan tagihan piutang</p>
            </div>
          </div>
          <button
            onClick={() => closeModal('waReminder')}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          {/* Customer info */}
          <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-2xl border border-slate-200/60">
            <div>
              <p className="text-xs font-bold text-slate-800">{customer.customer_name}</p>
              <p className="text-[11px] text-slate-400">No. HP: {customer.phone || 'Belum diisi'}</p>
            </div>
            <div className="text-right">
              <span className="text-xs font-extrabold text-rose-600">
                {formatRupiah(customer.total_debt)}
              </span>
            </div>
          </div>

          {/* Message Preview */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 flex items-center justify-between">
              <span>Preview Pesan WhatsApp:</span>
              <button
                type="button"
                onClick={handleCopy}
                className="text-[11px] text-brand-600 hover:text-brand-700 font-semibold flex items-center gap-1"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Tersalin' : 'Salin Teks'}</span>
              </button>
            </label>

            <div className="bg-emerald-50/70 border border-emerald-200/80 p-4 rounded-2xl text-xs text-slate-800 whitespace-pre-line leading-relaxed font-mono">
              {messageText}
            </div>
          </div>

          {!customer.phone && (
            <p className="text-xs text-rose-500 bg-rose-50 p-2.5 rounded-xl border border-rose-100">
              ⚠️ Pelanggan ini belum memiliki nomor telepon tersimpan. Anda dapat menyalin teks di atas secara manual.
            </p>
          )}

          {/* Buttons */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => closeModal('waReminder')}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100 transition"
            >
              Tutup
            </button>

            {customer.phone && (
              <button
                type="button"
                onClick={handleSend}
                className="px-6 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Buka WhatsApp</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
