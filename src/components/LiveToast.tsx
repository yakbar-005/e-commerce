import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin } from 'lucide-react';

const BUYERS = ['Budi', 'Siti', 'Andi', 'Rina', 'Dewi', 'Agus', 'Lestari'];
const LOCATIONS = ['Jakarta Selatan', 'Depok', 'Tangerang', 'Bekasi', 'Jakarta Barat', 'Bogor'];
const ITEMS = ['2kg Dada Fillet', '1 Ekor Ayam Broiler', '3kg Paha Bawah', 'Sayap Ayam 1kg', 'Paket Keluarga'];

export const LiveToast = () => {
  const [toast, setToast] = useState<{ name: string; loc: string; item: string; time: string } | null>(null);

  useEffect(() => {
    // Show a fake live purchase every 12 seconds to create FOMO / Social Proof
    const interval = setInterval(() => {
      if (Math.random() > 0.3) {
        setToast({
          name: BUYERS[Math.floor(Math.random() * BUYERS.length)],
          loc: LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)],
          item: ITEMS[Math.floor(Math.random() * ITEMS.length)],
          time: `${Math.floor(Math.random() * 10) + 1} menit yang lalu`
        });
        
        // Hide after 5 seconds
        setTimeout(() => setToast(null), 5000);
      }
    }, 12000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-6 left-6 bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-zinc-100 p-4 z-50 flex items-start gap-3 max-w-sm"
        >
          <div className="bg-rose-50 p-2 rounded-xl text-rose-600 mt-1 border border-rose-100">
            <MapPin className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm text-zinc-600">
              <span className="font-bold text-zinc-900">{toast.name}</span> dari {toast.loc} baru saja membeli
            </p>
            <p className="text-sm font-bold text-rose-600 truncate max-w-[200px]">{toast.item}</p>
            <p className="text-xs text-zinc-400 mt-1 font-medium">{toast.time}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

