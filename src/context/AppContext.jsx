import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  initialStore,
  initialCustomers,
  initialDebtTransactions,
  initialSuppliers,
  initialInventory,
  initialCashSummary,
} from '../data/initialData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Helper to load from localStorage with fallback
  const loadStored = (key, fallback) => {
    try {
      const stored = localStorage.getItem(`tk_${key}`);
      return stored ? JSON.parse(stored) : fallback;
    } catch (e) {
      console.error(`Error loading ${key} from storage:`, e);
      return fallback;
    }
  };

  // State
  const [storeInfo, setStoreInfo] = useState(() => loadStored('store', initialStore));
  const [customers, setCustomers] = useState(() => loadStored('customers', initialCustomers));
  const [debtTransactions, setDebtTransactions] = useState(() => loadStored('debt_transactions', initialDebtTransactions));
  const [inventory, setInventory] = useState(() => loadStored('inventory', initialInventory));
  const [suppliers, setSuppliers] = useState(() => loadStored('suppliers', initialSuppliers));
  const [cashSummary, setCashSummary] = useState(() => loadStored('cash_summary', initialCashSummary));

  // Navigation & UI States
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'debt', 'inventory', 'supplier', 'finance', 'settings'
  const [globalSearch, setGlobalSearch] = useState('');
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isAuthenticated, setIsAuthenticated] = useState(true); // default unlocked for smooth dev/demo
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);

  // Modals state
  const [modalState, setModalState] = useState({
    addDebt: false,
    payDebt: false,
    selectedCustomer: null,
    waReminder: false,
    adjustStock: false,
    selectedInventory: null,
    addProduct: false,
    quickOrder: false,
    selectedSupplier: null,
    addCash: false,
  });

  // Listen to online/offline network events
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Save changes to localStorage automatically (Offline First)
  useEffect(() => {
    localStorage.setItem('tk_store', JSON.stringify(storeInfo));
  }, [storeInfo]);

  useEffect(() => {
    localStorage.setItem('tk_customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem('tk_debt_transactions', JSON.stringify(debtTransactions));
  }, [debtTransactions]);

  useEffect(() => {
    localStorage.setItem('tk_inventory', JSON.stringify(inventory));
  }, [inventory]);

  useEffect(() => {
    localStorage.setItem('tk_suppliers', JSON.stringify(suppliers));
  }, [suppliers]);

  useEffect(() => {
    localStorage.setItem('tk_cash_summary', JSON.stringify(cashSummary));
  }, [cashSummary]);

  // Modal helpers
  const openModal = (name, data = null) => {
    setModalState(prev => ({
      ...prev,
      [name]: true,
      ...(name === 'addDebt' ? { initialTab: typeof data === 'string' ? data : 'debt' } : {}),
      ...(name === 'payDebt' || name === 'waReminder' || name === 'customerHistory' ? { selectedCustomer: data } : {}),
      ...(name === 'adjustStock' ? { selectedInventory: data } : {}),
      ...(name === 'quickOrder' ? { selectedSupplier: data } : {}),
    }));
  };

  const closeModal = (name) => {
    setModalState(prev => ({ ...prev, [name]: false }));
  };

  // --- ACTIONS ---

  // Helper: Find product by barcode
  const findProductByBarcode = (barcode) => {
    if (!barcode) return null;
    const clean = barcode.toString().trim().toLowerCase();
    return inventory.find(i => (i.barcode && i.barcode.toString().trim().toLowerCase() === clean) || (i.item_name && i.item_name.toLowerCase() === clean));
  };

  // Helper: Deduct stock when items are sold or loaned
  const deductInventoryStock = (items) => {
    if (!Array.isArray(items) || items.length === 0) return;
    setInventory(prev =>
      prev.map(invItem => {
        const matched = items.find(it => it.id === invItem.id);
        if (matched) {
          const qtyToDeduct = Number(matched.quantity || matched.qty) || 0;
          return {
            ...invItem,
            quantity: Math.max(0, invItem.quantity - qtyToDeduct),
            last_updated: new Date().toISOString(),
          };
        }
        return invItem;
      })
    );
  };

  // 1. Catat Hutang Baru
  const recordDebt = ({ customerName, phone, amount, notes, items = [] }) => {
    const numAmount = Number(amount);
    let existingCust = customers.find(
      c => c.customer_name.trim().toLowerCase() === customerName.trim().toLowerCase()
    );

    let customerId;
    let updatedCusts = [...customers];

    if (existingCust) {
      customerId = existingCust.id;
      updatedCusts = updatedCusts.map(c => {
        if (c.id === customerId) {
          return {
            ...c,
            phone: phone || c.phone,
            total_debt: Number(c.total_debt) + numAmount,
            debt_status: 'active',
            notes: notes || c.notes,
            last_payment_date: new Date().toISOString(),
          };
        }
        return c;
      });
    } else {
      customerId = Date.now();
      const newCust = {
        id: customerId,
        customer_name: customerName,
        phone: phone || '',
        total_debt: numAmount,
        debt_status: 'active',
        last_payment_date: new Date().toISOString(),
        created_at: new Date().toISOString(),
        notes: notes || 'Hutang baru',
        avatar_color: ['bg-blue-500', 'bg-purple-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500'][
          Math.floor(Math.random() * 5)
        ],
      };
      updatedCusts.unshift(newCust);
    }

    setCustomers(updatedCusts);

    // Deduct stock if items were provided
    if (Array.isArray(items) && items.length > 0) {
      deductInventoryStock(items);
    }

    // Add transaction log
    const newTx = {
      id: Date.now(),
      customer_id: customerId,
      amount: numAmount,
      type: 'hutang',
      date: new Date().toISOString(),
      notes: notes || 'Hutang barang sembako',
      created_at: new Date().toISOString(),
    };
    setDebtTransactions(prev => [newTx, ...prev]);

    return true;
  };

  // 2. Bayar / Cicil Hutang
  const payDebt = (customerId, amount, notes = 'Pembayaran hutang') => {
    const numAmount = Number(amount);
    setCustomers(prev =>
      prev.map(c => {
        if (c.id === customerId) {
          const newTotal = Math.max(0, Number(c.total_debt) - numAmount);
          return {
            ...c,
            total_debt: newTotal,
            debt_status: newTotal === 0 ? 'settled' : 'active',
            last_payment_date: new Date().toISOString(),
          };
        }
        return c;
      })
    );

    // Record transaction
    const newTx = {
      id: Date.now(),
      customer_id: customerId,
      amount: numAmount,
      type: 'bayar',
      date: new Date().toISOString(),
      notes: notes,
      created_at: new Date().toISOString(),
    };
    setDebtTransactions(prev => [newTx, ...prev]);

    // Also update today's cash summary (as cash in)
    recordCashFlow({
      type: 'in',
      amount: numAmount,
      notes: `Pelunasan hutang: ${notes}`,
    });
  };

  // 3. Adjust Stock
  const adjustStock = (inventoryId, type, quantity, notes = '') => {
    const qtyNum = parseInt(quantity, 10);
    setInventory(prev =>
      prev.map(item => {
        if (item.id === inventoryId) {
          const currentQty = parseInt(item.quantity, 10);
          const newQty = type === 'in' ? currentQty + qtyNum : Math.max(0, currentQty - qtyNum);
          return {
            ...item,
            quantity: newQty,
            last_updated: new Date().toISOString(),
          };
        }
        return item;
      })
    );
  };

  // 4. Tambah Produk Baru
  const addProduct = (productData) => {
    const newProduct = {
      id: Date.now(),
      item_name: productData.item_name,
      barcode: productData.barcode || `899${Math.floor(1000000000 + Math.random() * 9000000000)}`,
      category: productData.category || 'Sembako',
      quantity: Number(productData.quantity) || 0,
      min_quantity: Number(productData.min_quantity) || 5,
      unit_price: Number(productData.unit_price) || 0,
      sell_price: Number(productData.sell_price) || 0,
      supplier_id: Number(productData.supplier_id) || 1,
      unit: productData.unit || 'Pcs',
      last_updated: new Date().toISOString(),
    };
    setInventory(prev => [newProduct, ...prev]);
    return newProduct;
  };

  // 5. Catat Arus Kas Masuk / Keluar
  const recordCashFlow = ({ type, amount, notes, items = [] }) => {
    const numAmount = Number(amount);
    const todayStr = new Date().toISOString().split('T')[0];

    // Deduct stock if selling items for cash
    if (type === 'in' && Array.isArray(items) && items.length > 0) {
      deductInventoryStock(items);
    }

    setCashSummary(prev => {
      const todayIndex = prev.findIndex(item => item.date === todayStr);
      if (todayIndex >= 0) {
        const todayItem = prev[todayIndex];
        const cash_in = type === 'in' ? todayItem.cash_in + numAmount : todayItem.cash_in;
        const cash_out = type === 'out' ? todayItem.cash_out + numAmount : todayItem.cash_out;
        const closing_balance = todayItem.opening_balance + cash_in - cash_out;

        const updated = [...prev];
        updated[todayIndex] = {
          ...todayItem,
          cash_in,
          cash_out,
          closing_balance,
        };
        return updated;
      } else {
        const lastClosing = prev.length > 0 ? prev[0].closing_balance : 500000;
        const cash_in = type === 'in' ? numAmount : 0;
        const cash_out = type === 'out' ? numAmount : 0;
        const newDay = {
          id: Date.now(),
          date: todayStr,
          opening_balance: lastClosing,
          cash_in,
          cash_out,
          closing_balance: lastClosing + cash_in - cash_out,
          notes: notes || 'Arus kas harian',
          created_at: new Date().toISOString(),
        };
        return [newDay, ...prev];
      }
    });
  };

  // 6. WhatsApp Reminder generator
  const getWhatsAppLink = (phone, customerName, totalDebt) => {
    if (!phone) return null;
    let cleanPhone = phone.replace(/[^0-9]/g, '');
    if (cleanPhone.startsWith('0')) {
      cleanPhone = '62' + cleanPhone.slice(1);
    } else if (cleanPhone.startsWith('+62')) {
      cleanPhone = cleanPhone.slice(1);
    }

    const formattedAmount = new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(totalDebt);

    const message = encodeURIComponent(
      `Halo Kak *${customerName}*,\n\nKami dari *${storeInfo.store_name}* ingin menginfokan catatan tagihan/bon belanja sebesar *${formattedAmount}*.\n\nPembayaran dapat dilakukan langsung di toko atau transfer. Terima kasih banyak atas kerjasamanya! 🙏`
    );

    return `https://wa.me/${cleanPhone}?text=${message}`;
  };

  // 7. Supplier Quick Order WhatsApp generator
  const getSupplierOrderLink = (supplier, selectedItems) => {
    if (!supplier || !supplier.phone) return null;
    let cleanPhone = supplier.phone.replace(/[^0-9]/g, '');
    if (cleanPhone.startsWith('0')) {
      cleanPhone = '62' + cleanPhone.slice(1);
    }

    const itemListText = selectedItems
      .map((item, idx) => `${idx + 1}. ${item.name} (${item.qty} ${item.unit || 'pcs'})`)
      .join('\n');

    const message = encodeURIComponent(
      `Halo *${supplier.supplier_name}*,\n\nSaya mau pesan barang restock untuk *${storeInfo.store_name}*:\n\n${itemListText}\n\nMohon konfirmasi ketersediaan dan total tagihannya ya. Terima kasih!`
    );

    return `https://wa.me/${cleanPhone}?text=${message}`;
  };

  // 8. Supplier Management
  const updateSupplier = (supplierId, updatedData) => {
    setSuppliers(prev =>
      prev.map(sup => {
        if (sup.id === supplierId) {
          return {
            ...sup,
            ...updatedData,
            items_supplied: typeof updatedData.items_supplied === 'string'
              ? updatedData.items_supplied.split(',').map(s => s.trim()).filter(Boolean)
              : (updatedData.items_supplied || sup.items_supplied),
          };
        }
        return sup;
      })
    );
  };

  const addSupplier = (supplierData) => {
    const newSup = {
      id: Date.now(),
      supplier_name: supplierData.supplier_name,
      phone: supplierData.phone,
      email: supplierData.email || '',
      address: supplierData.address || '',
      payment_term: supplierData.payment_term || 'Cash on Delivery',
      status: 'active',
      items_supplied: typeof supplierData.items_supplied === 'string'
        ? supplierData.items_supplied.split(',').map(s => s.trim()).filter(Boolean)
        : (supplierData.items_supplied || []),
    };
    setSuppliers(prev => [...prev, newSup]);
  };

  const deleteSupplier = (supplierId) => {
    setSuppliers(prev => prev.filter(s => s.id !== supplierId));
  };

  // 9. Auth & PIN
  const verifyPin = (pinInput) => {
    if (pinInput === storeInfo.pin) {
      setIsAuthenticated(true);
      setIsPinModalOpen(false);
      return true;
    }
    return false;
  };

  const lockApp = () => {
    setIsAuthenticated(false);
    setIsPinModalOpen(true);
  };

  const updatePin = (newPin) => {
    setStoreInfo(prev => ({ ...prev, pin: newPin }));
  };

  // 10. Export & Import Backup Data
  const exportBackupJson = () => {
    const fullData = {
      storeInfo,
      customers,
      debtTransactions,
      inventory,
      suppliers,
      cashSummary,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(fullData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup_tokokelontong_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetToDefault = () => {
    setStoreInfo(initialStore);
    setCustomers(initialCustomers);
    setDebtTransactions(initialDebtTransactions);
    setInventory(initialInventory);
    setSuppliers(initialSuppliers);
    setCashSummary(initialCashSummary);
    localStorage.clear();
  };

  // Calculate High-level Dashboard Statistics
  const activeDebts = customers.filter(c => c.debt_status === 'active');
  const totalActiveDebt = activeDebts.reduce((sum, c) => sum + Number(c.total_debt), 0);
  const lowStockItems = inventory.filter(i => i.quantity <= i.min_quantity);
  const todayCash = cashSummary[0] || { opening_balance: 0, cash_in: 0, cash_out: 0, closing_balance: 0 };
  const netDailyCash = todayCash.cash_in - todayCash.cash_out;

  // Collection rate & Stock health rate
  const settledCount = customers.filter(c => c.debt_status === 'settled').length;
  const collectionRate = customers.length > 0 ? Math.round((settledCount / customers.length) * 100) : 100;
  const stockHealthRate = inventory.length > 0 ? Math.round(((inventory.length - lowStockItems.length) / inventory.length) * 100) : 100;

  return (
    <AppContext.Provider
      value={{
        storeInfo,
        setStoreInfo,
        customers,
        debtTransactions,
        inventory,
        suppliers,
        cashSummary,
        activeTab,
        setActiveTab,
        globalSearch,
        setGlobalSearch,
        isOnline,
        isAuthenticated,
        isPinModalOpen,
        setIsPinModalOpen,
        modalState,
        openModal,
        closeModal,
        recordDebt,
        payDebt,
        adjustStock,
        addProduct,
        findProductByBarcode,
        deductInventoryStock,
        updateSupplier,
        addSupplier,
        deleteSupplier,
        recordCashFlow,
        getWhatsAppLink,
        getSupplierOrderLink,
        verifyPin,
        lockApp,
        updatePin,
        exportBackupJson,
        resetToDefault,
        // Computed stats
        activeDebts,
        totalActiveDebt,
        lowStockItems,
        todayCash,
        netDailyCash,
        collectionRate,
        stockHealthRate,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
