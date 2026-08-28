import React, { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { X, Camera, Barcode, Check, AlertCircle, RefreshCw, Sparkles, Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const BarcodeScannerModal = ({ isOpen, onClose, onScanSuccess, title = 'Scan Barcode Barang' }) => {
  const { inventory } = useApp();
  const [manualInput, setManualInput] = useState('');
  const [cameraError, setCameraError] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const scannerRef = useRef(null);
  const html5QrCodeRef = useRef(null);

  // Play beep sound on scan success
  const playBeep = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      oscillator.type = 'sine';
      oscillator.frequency.value = 1200; // Beep pitch in Hz
      gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
      oscillator.start();
      setTimeout(() => {
        oscillator.stop();
        audioCtx.close();
      }, 100);
    } catch (e) {
      // AudioContext might be restricted until user interaction
    }
  };

  useEffect(() => {
    if (!isOpen) {
      stopCamera();
      return;
    }

    startCamera();

    return () => {
      stopCamera();
    };
  }, [isOpen]);

  const startCamera = async () => {
    setCameraError(null);
    setIsScanning(true);

    try {
      // Small timeout to ensure DOM container #reader is mounted
      setTimeout(async () => {
        const readerElement = document.getElementById('barcode-reader');
        if (!readerElement) return;

        try {
          if (html5QrCodeRef.current) {
            try {
              await html5QrCodeRef.current.stop();
            } catch (e) {}
          }

          const html5QrCode = new Html5Qrcode('barcode-reader');
          html5QrCodeRef.current = html5QrCode;

          const config = {
            fps: 15,
            qrbox: { width: 250, height: 160 },
            aspectRatio: 1.333334,
          };

          await html5QrCode.start(
            { facingMode: 'environment' },
            config,
            (decodedText) => {
              playBeep();
              stopCamera();
              onScanSuccess(decodedText);
              onClose();
            },
            (errorMessage) => {
              // Ignore frame decode errors as it scans continuously
            }
          );
        } catch (err) {
          console.warn('Camera start error:', err);
          setCameraError(
            'Kamera tidak dapat diakses atau izin ditolak. Anda tetap dapat menggunakan input manual atau pilih barang di bawah.'
          );
          setIsScanning(false);
        }
      }, 150);
    } catch (err) {
      setCameraError('Gagal menginisialisasi kamera.');
      setIsScanning(false);
    }
  };

  const stopCamera = async () => {
    if (html5QrCodeRef.current && html5QrCodeRef.current.isScanning) {
      try {
        await html5QrCodeRef.current.stop();
        html5QrCodeRef.current.clear();
      } catch (e) {
        console.warn('Error stopping camera:', e);
      }
      html5QrCodeRef.current = null;
    }
    setIsScanning(false);
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!manualInput.trim()) return;
    playBeep();
    stopCamera();
    onScanSuccess(manualInput.trim());
    onClose();
  };

  const handleQuickPickSample = (barcode) => {
    playBeep();
    stopCamera();
    onScanSuccess(barcode);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[120] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in duration-150 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/70 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-brand-600 text-white flex items-center justify-center font-bold shadow-sm">
              <Barcode className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-800">{title}</h3>
              <p className="text-xs text-slate-400">Arahkan kamera ke barcode fisik atau input nomor barcode</p>
            </div>
          </div>
          <button
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scanner Container */}
        <div className="p-5 space-y-4 overflow-y-auto flex-1">
          {/* Camera Viewport */}
          <div className="relative rounded-2xl overflow-hidden bg-slate-950 border-2 border-brand-500/40 shadow-inner flex flex-col items-center justify-center min-h-[220px]">
            <div id="barcode-reader" className="w-full h-full" />

            {/* Target Viewfinder Overlay */}
            <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center p-4">
              <div className="w-64 h-32 border-2 border-dashed border-brand-400 rounded-2xl relative animate-pulse flex items-center justify-center bg-brand-500/5">
                <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                <span className="absolute bottom-2 text-[10px] font-bold text-white/90 bg-slate-900/80 px-2 py-0.5 rounded-full">
                  Posisikan Barcode di Kotak
                </span>
              </div>
            </div>

            {cameraError && (
              <div className="absolute inset-0 bg-slate-900/90 flex flex-col items-center justify-center p-4 text-center">
                <AlertCircle className="w-8 h-8 text-amber-400 mb-2" />
                <p className="text-xs text-slate-200 font-medium leading-relaxed max-w-xs mb-3">
                  {cameraError}
                </p>
                <button
                  onClick={startCamera}
                  className="px-3.5 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold transition flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Coba Buka Kamera Lagi</span>
                </button>
              </div>
            )}
          </div>

          {/* Manual Input / Hardware USB Scanner Input */}
          <div>
            <form onSubmit={handleManualSubmit} className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={manualInput}
                  onChange={(e) => setManualInput(e.target.value)}
                  placeholder="Ketik/Scan Barcode manual (cth: 899...)"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2.5 text-xs font-mono font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
                  autoFocus
                />
                <Barcode className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              </div>
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs transition shadow-sm shrink-0"
              >
                Pilih
              </button>
            </form>
          </div>

          {/* Quick Click Sample Barcodes from Inventory */}
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
              Contoh Barcode Barang Toko (Klik Cepat):
            </span>
            <div className="grid grid-cols-2 gap-2 max-h-36 overflow-y-auto pr-1">
              {inventory.slice(0, 8).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleQuickPickSample(item.barcode)}
                  className="p-2 rounded-xl bg-slate-50 hover:bg-brand-50 hover:border-brand-200 border border-slate-200/70 text-left transition group"
                >
                  <p className="text-xs font-bold text-slate-800 group-hover:text-brand-600 truncate">
                    {item.item_name}
                  </p>
                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                    {item.barcode || '-'}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between shrink-0">
          <span className="text-[11px] text-slate-400 flex items-center gap-1 font-medium">
            <Volume2 className="w-3.5 h-3.5 text-slate-400" />
            <span>Bunyi beep otomatis saat barcode terdeteksi</span>
          </span>
          <button
            type="button"
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-200 transition"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
