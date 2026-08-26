import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/layout/Sidebar';
import { RightSidebar } from './components/layout/RightSidebar';
import { TopHeader } from './components/layout/TopHeader';

// Views
import { DashboardView } from './components/dashboard/DashboardView';
import { DebtView } from './components/debt/DebtView';
import { InventoryView } from './components/inventory/InventoryView';
import { SupplierView } from './components/supplier/SupplierView';
import { FinanceView } from './components/finance/FinanceView';
import { SettingsView } from './components/settings/SettingsView';

// Modals
import { AddDebtModal } from './components/debt/AddDebtModal';
import { PayDebtModal } from './components/debt/PayDebtModal';
import { WhatsAppReminderModal } from './components/debt/WhatsAppReminderModal';
import { CustomerHistoryModal } from './components/debt/CustomerHistoryModal';
import { AdjustStockModal } from './components/inventory/AdjustStockModal';
import { AddProductModal } from './components/inventory/AddProductModal';
import { QuickOrderModal } from './components/supplier/QuickOrderModal';
import { AddCashModal } from './components/finance/AddCashModal';
import { PinAuthModal } from './components/auth/PinAuthModal';

const MainLayout = () => {
  const { activeTab } = useApp();

  const getTabTitle = () => {
    switch (activeTab) {
      case 'dashboard':
        return 'Dashboard Ringkasan';
      case 'debt':
        return 'Buku Catatan Hutang (Piutang)';
      case 'inventory':
        return 'Inventaris & Stok Barang';
      case 'supplier':
        return 'Supplier & Quick Order Restock';
      case 'finance':
        return 'Buku Kas & Keuangan';
      case 'settings':
        return 'Pengaturan Toko & Keamanan';
      default:
        return 'Dashboard Toko Kelontong';
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#F3F5FA]">
      {/* 1. Left Sidebar Navigation */}
      <Sidebar />

      {/* 2. Central Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Bar with actions */}
        <TopHeader title={getTabTitle()} />

        {/* Scrollable Content View */}
        <div className="flex-1 overflow-y-auto px-8 py-2">
          {activeTab === 'dashboard' && <DashboardView />}
          {activeTab === 'debt' && <DebtView />}
          {activeTab === 'inventory' && <InventoryView />}
          {activeTab === 'supplier' && <SupplierView />}
          {activeTab === 'finance' && <FinanceView />}
          {activeTab === 'settings' && <SettingsView />}
        </div>
      </main>

      {/* 3. Right Sidebar Statistics & Utilities */}
      <RightSidebar />

      {/* --- ALL APP MODALS --- */}
      <AddDebtModal />
      <PayDebtModal />
      <WhatsAppReminderModal />
      <CustomerHistoryModal />
      <AdjustStockModal />
      <AddProductModal />
      <QuickOrderModal />
      <AddCashModal />
      <PinAuthModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
