import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Lock, Delete, ArrowRight, Store, ShieldCheck } from 'lucide-react';

export const PinAuthModal = () => {
  const { isAuthenticated, verifyPin, storeInfo } = useApp();
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  if (isAuthenticated) return null;

  const handleKeyClick = (digit) => {
    if (pin.length < 4) {
      const nextPin = pin + digit;
      setPin(nextPin);
      setError(false);

      if (nextPin.length === 4) {
        setTimeout(() => {
          const ok = verifyPin(nextPin);
          if (!ok) {
            setError(true);
            setPin('');
          }
        }, 100);
      }
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
    setError(false);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/90 backdrop-blur-md flex items-center justify-center p-4 select-none">
      <div className="bg-white rounded-4xl w-full max-w-sm p-8 shadow-2xl border border-slate-100 text-center animate-in fade-in zoom-in duration-200">
        {/* Brand */}
        <div className="w-14 h-14 mx-auto mb-4 rounded-3xl bg-brand-500 text-white flex items-center justify-center shadow-glow">
          <Store className="w-7 h-7" />
        </div>

        <h3 className="font-extrabold text-xl text-slate-800 tracking-tight mb-1">
          {storeInfo.store_name}
        </h3>
        <p className="text-xs text-slate-400 mb-6">
          Masukkan 4 digit PIN kasir untuk membuka
        </p>

        {/* PIN Circles Display */}
        <div className="flex items-center justify-center gap-4 mb-6">
          {[0, 1, 2, 3].map((index) => {
            const isFilled = pin.length > index;
            return (
              <div
                key={index}
                className={`w-4 h-4 rounded-full transition-all duration-150 ${
                  isFilled
                    ? 'bg-brand-600 scale-125 shadow-glow'
                    : 'bg-slate-200'
                } ${error ? 'bg-rose-500 animate-bounce' : ''}`}
              />
            );
          })}
        </div>

        {error && (
          <p className="text-xs text-rose-500 font-bold mb-4">
            PIN Salah! Coba lagi (Default PIN: {storeInfo.pin})
          </p>
        )}

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => (
            <button
              key={digit}
              type="button"
              onClick={() => handleKeyClick(digit.toString())}
              className="h-14 rounded-2xl bg-slate-50 hover:bg-brand-50 active:bg-brand-100 text-slate-800 hover:text-brand-600 font-extrabold text-lg transition shadow-sm"
            >
              {digit}
            </button>
          ))}
          <div />
          <button
            type="button"
            onClick={() => handleKeyClick('0')}
            className="h-14 rounded-2xl bg-slate-50 hover:bg-brand-50 active:bg-brand-100 text-slate-800 hover:text-brand-600 font-extrabold text-lg transition shadow-sm"
          >
            0
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="h-14 rounded-2xl bg-slate-50 hover:bg-rose-50 text-slate-400 hover:text-rose-600 font-bold flex items-center justify-center transition shadow-sm"
          >
            <Delete className="w-5 h-5" />
          </button>
        </div>

        <p className="text-[10px] text-slate-400">
          PIN default toko: <span className="font-bold text-slate-600">1234</span>
        </p>
      </div>
    </div>
  );
};
