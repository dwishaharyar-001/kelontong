import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Send, Truck, CheckSquare, Square, ShoppingCart, MessageSquare } from 'lucide-react';

export const QuickOrderModal = () => {
  const {
    modalState,
    closeModal,
    suppliers,
    inventory,
    lowStockItems,
    getSupplierOrderLink,
  } = useApp();

  const isOpen = modalState.quickOrder;
  const initialSupplier = modalState.selectedSupplier || (suppliers.length > 0 ? suppliers[0] : null);

  const [selectedSupplierId, setSelectedSupplierId] = useState(initialSupplier?.id || 1);
  const [selectedItems, setSelectedItems] = useState({});

  // Sync selectedSupplierId when modal opens or when selectedSupplier in modalState changes
  useEffect(() => {
    if (isOpen) {
      if (modalState.selectedSupplier?.id) {
        setSelectedSupplierId(modalState.selectedSupplier.id);
      } else if (suppliers.length > 0) {
        setSelectedSupplierId(suppliers[0].id);
      }
    }
  }, [isOpen, modalState.selectedSupplier, suppliers]);

  // When modal opens or supplier changes, pre-select low stock items matching this supplier or general low stock
  useEffect(() => {
    if (isOpen) {
      const activeSup = suppliers.find((s) => s.id === Number(selectedSupplierId));
      const initialMap = {};

      inventory.forEach((item) => {
        const isSuppliedByActive = item.supplier_id === Number(selectedSupplierId) ||
          (activeSup?.items_supplied && Array.isArray(activeSup.items_supplied) &&
            activeSup.items_supplied.some(name => item.item_name.toLowerCase().includes(name.toLowerCase())));

        const isLow = item.quantity <= item.min_quantity;

        // Auto check if low stock and supplied by this supplier
        if (isLow && isSuppliedByActive) {
          const orderQty = Math.max(10, item.min_quantity * 2 - item.quantity);
          initialMap[item.id] = {
            selected: true,
            name: item.item_name,
            qty: orderQty,
            unit: item.unit,
          };
        }
      });

      // If no item auto-matched, check all low stock items
      if (Object.keys(initialMap).length === 0) {
        lowStockItems.forEach((item) => {
          const orderQty = Math.max(10, item.min_quantity * 2 - item.quantity);
          initialMap[item.id] = {
            selected: true,
            name: item.item_name,
            qty: orderQty,
            unit: item.unit,
          };
        });
      }

      setSelectedItems(initialMap);
    }
  }, [isOpen, selectedSupplierId, lowStockItems, inventory, suppliers]);

  if (!isOpen) return null;

  const currentSupplier = suppliers.find((s) => s.id === Number(selectedSupplierId)) || suppliers[0];

  const handleToggleItem = (item) => {
    setSelectedItems((prev) => {
      const exists = prev[item.id];
      if (exists && exists.selected) {
        return { ...prev, [item.id]: { ...exists, selected: false } };
      } else {
        const orderQty = exists?.qty || 10;
        return {
          ...prev,
          [item.id]: {
            selected: true,
            name: item.item_name,
            qty: orderQty,
            unit: item.unit,
          },
        };
      }
    });
  };

  const handleQtyChange = (itemId, qty) => {
    setSelectedItems((prev) => ({
      ...prev,
      [itemId]: {
        ...prev[itemId],
        qty: parseInt(qty, 10) || 1,
      },
    }));
  };

  const activeSelectedList = Object.values(selectedItems).filter((item) => item.selected);

  const handleSendWA = () => {
    if (activeSelectedList.length === 0) {
      alert('Pilih minimal satu barang yang ingin diorder!');
      return;
    }

    const waLink = getSupplierOrderLink(currentSupplier, activeSelectedList);
    if (waLink) {
      window.open(waLink, '_blank');
      closeModal('quickOrder');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in duration-150">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-brand-50/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-brand-600 text-white flex items-center justify-center font-bold shadow-sm">
              <ShoppingCart className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-800">Quick Order ke Supplier</h3>
              <p className="text-xs text-slate-400">Pesan restock barang via WhatsApp dengan cepat</p>
            </div>
          </div>
          <button
            onClick={() => closeModal('quickOrder')}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {/* Choose Supplier */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Pilih Supplier Tujuan *
            </label>
            <select
              value={selectedSupplierId}
              onChange={(e) => setSelectedSupplierId(Number(e.target.value))}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
            >
              {suppliers.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.supplier_name} ({s.payment_term}) • {s.phone}
                </option>
              ))}
            </select>
          </div>

          {/* Checklist Items to restock */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-bold text-slate-700">
                Pilih Barang yang Mau Dipesan:
              </label>
              <span className="text-[11px] font-bold text-brand-600">
                {activeSelectedList.length} Barang Dipilih
              </span>
            </div>

            <div className="space-y-2 border border-slate-200/80 rounded-2xl p-3 bg-slate-50/50 max-h-56 overflow-y-auto">
              {inventory.map((item) => {
                const isChecked = selectedItems[item.id]?.selected;
                const isLow = item.quantity <= item.min_quantity;
                const isSuppliedByThis = item.supplier_id === Number(selectedSupplierId) ||
                  (currentSupplier?.items_supplied && Array.isArray(currentSupplier.items_supplied) &&
                    currentSupplier.items_supplied.some(name => item.item_name.toLowerCase().includes(name.toLowerCase())));

                return (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between p-2.5 rounded-xl border transition ${
                      isChecked
                        ? 'bg-white border-brand-300 shadow-sm'
                        : isSuppliedByThis
                        ? 'bg-emerald-50/40 border-emerald-200/60 hover:bg-white'
                        : 'bg-white/60 border-slate-200/70 hover:bg-white'
                    }`}
                  >
                    <div
                      onClick={() => handleToggleItem(item)}
                      className="flex items-center gap-3 cursor-pointer flex-1"
                    >
                      <div className="text-brand-600">
                        {isChecked ? (
                          <CheckSquare className="w-4 h-4 fill-brand-600 text-white" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-300" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-xs font-bold text-slate-800">{item.item_name}</p>
                          {isSuppliedByThis && (
                            <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700">
                              Disuplai
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-400">
                          Sisa: {item.quantity} {item.unit}{' '}
                          {isLow && <span className="text-rose-500 font-bold">• ⚠️ Kritis</span>}
                        </p>
                      </div>
                    </div>

                    {isChecked && (
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[10px] text-slate-400 font-bold">Qty:</span>
                        <input
                          type="number"
                          min="1"
                          value={selectedItems[item.id]?.qty || 10}
                          onChange={(e) => handleQtyChange(item.id, e.target.value)}
                          className="w-14 bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-xs font-bold text-slate-800 text-center"
                        />
                        <span className="text-[10px] text-slate-500 font-medium">{item.unit}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Message Preview */}
          <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-100 text-xs text-emerald-800 leading-relaxed">
            <p className="font-bold flex items-center gap-1.5 mb-1">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Otomatis dikirim ke WhatsApp:</span>
            </p>
            <p className="text-[11px] text-emerald-700 font-mono">
              "Halo {currentSupplier?.supplier_name}, Saya mau pesan barang restock... ({activeSelectedList.length} item)"
            </p>
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => closeModal('quickOrder')}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-100 transition"
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleSendWA}
              className="px-6 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Kirim Pesanan ke WA</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
