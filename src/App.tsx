import { useEffect } from 'react';
import { ShoppingCart, CheckCircle2, Store, MapPin, ShieldCheck, Star, Plus, Minus, MessageCircle, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { PRODUCTS, FEATURES } from './data';
import { useCart } from './hooks/useCart';
import { trackEvent } from './analytics';
import { LiveToast } from './components/LiveToast';
import { CountdownTimer } from './components/CountdownTimer';

// --- Helper ---
const formatRupiah = (number: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(number);
};

export default function App() {
  const { 
    cart, 
    isCartOpen, 
    setIsCartOpen, 
    addToCart, 
    removeFromCart, 
    totalItems, 
    totalPrice 
  } = useCart();

  // Analytics: Track Page View
  useEffect(() => {
    trackEvent('page_view', { page_title: 'Landing Page' });
  }, []);

  const handleCheckoutWA = () => {
    trackEvent('begin_checkout', { total_price: totalPrice, total_items: totalItems });
    
    let message = 'Halo, saya ingin memesan ayam segar:\n\n';
    Object.entries(cart).forEach(([id, qty]) => {
      const product = PRODUCTS.find((p) => p.id === Number(id));
      if (product) {
        message += `- ${product.name} (${qty}x) = ${formatRupiah(product.price * qty)}\n`;
      }
    });
    
    message += `\n*Total Belanja: ${formatRupiah(totalPrice)}*`;
    message += `\n*(Pengambilan Langsung di Lokasi)*`;
    
    message += `\n\nMohon info ketersediaan pesanan saya untuk diambil hari ini. Terima kasih!`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/6281234567890?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-zinc-50 font-sans text-zinc-900 overflow-x-hidden">
      <LiveToast />
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-white/70 backdrop-blur-xl border-b border-zinc-100 z-40 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-rose-600 rounded-lg flex items-center justify-center shadow-sm">
                <span className="text-white font-bold text-xl">P</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-zinc-900">Putra<span className="text-rose-600">Mandiri</span></span>
            </div>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 text-zinc-600 hover:text-rose-600 transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute top-0 right-0 bg-rose-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center transform translate-x-1 -translate-y-1"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <CountdownTimer />
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tighter text-zinc-900 mb-6 drop-shadow-sm">
              PUTRA <span className="text-rose-600">MANDIRI</span>
            </h1>
            <p className="text-lg sm:text-xl text-zinc-500 mb-8 font-medium tracking-wide drop-shadow-sm uppercase">
              JUAL AYAM SETIAP HARI
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#produk" 
                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-2xl text-white bg-rose-600 hover:bg-rose-700 transition-colors shadow-lg shadow-rose-200"
              >
                Pesan Sekarang
              </motion.a>
              <a href="#keunggulan" className="inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-2xl text-zinc-700 bg-white border border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 transition-colors shadow-sm">
                Pelajari Lebih Lanjut
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="keunggulan" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center text-center p-8 rounded-3xl bg-zinc-50 border border-zinc-100 hover:shadow-md transition-shadow group"
              >
                <div className="mb-6 p-4 bg-white rounded-2xl shadow-sm border border-zinc-100 group-hover:scale-110 transition-transform">
                  {index === 0 && <ShieldCheck className="w-8 h-8 text-rose-600" />}
                  {index === 1 && <CheckCircle2 className="w-8 h-8 text-rose-600" />}
                  {index === 2 && <Store className="w-8 h-8 text-rose-600" />}
                </div>
                <h3 className="text-xl font-bold mb-3 text-zinc-900 tracking-tight">{feature.title}</h3>
                <p className="text-zinc-500">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Section */}
      <section id="produk" className="py-16 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-zinc-900 mb-4 tracking-tight">Pilihan Produk Segar Kami</h2>
            <p className="text-zinc-500 max-w-2xl mx-auto">
              Pilih potongan ayam sesuai kebutuhan Anda. Harga terjangkau dengan kualitas restoran bintang lima.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.map((product, index) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl shadow-sm border border-zinc-100 overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col"
              >
                <div className="aspect-w-4 aspect-h-3 bg-zinc-100 relative overflow-hidden">
                  <motion.img 
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-48 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {product.badge && (
                    <div className="absolute top-3 left-3 bg-rose-600 text-white px-2 py-1 rounded-lg text-xs font-bold flex items-center gap-1 shadow-md">
                      <Flame className="w-3 h-3" /> {product.badge}
                    </div>
                  )}
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-emerald-600 flex items-center gap-1 shadow-sm border border-emerald-100/50">
                    <CheckCircle2 className="w-3 h-3" /> Ready
                  </div>
                </div>
                <div className="p-5 flex flex-col h-[200px]">
                  <h3 className="text-lg font-bold text-zinc-900 mb-1">{product.name}</h3>
                  <p className="text-sm text-zinc-500 mb-4 line-clamp-2">{product.description}</p>
                  <div className="mt-auto">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xl font-extrabold text-zinc-900">{formatRupiah(product.price)}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-zinc-400 line-through">{formatRupiah(product.originalPrice)}</span>
                      )}
                    </div>
                    
                    {cart[product.id] ? (
                      <div className="flex items-center justify-between bg-zinc-50 border border-zinc-100 rounded-xl p-1">
                        <button 
                          onClick={() => removeFromCart(product)}
                          className="w-9 h-9 flex items-center justify-center bg-white rounded-lg text-zinc-600 hover:text-rose-600 shadow-sm border border-zinc-200"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="text-base font-bold w-8 text-center text-zinc-900">{cart[product.id]}</span>
                        <button 
                          onClick={() => addToCart(product)}
                          className="w-9 h-9 flex items-center justify-center bg-white rounded-lg text-zinc-600 hover:text-rose-600 shadow-sm border border-zinc-200"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <motion.button 
                        whileTap={{ scale: 0.95 }}
                        onClick={() => addToCart(product)}
                        className="w-full flex items-center justify-center gap-2 bg-zinc-900 text-white hover:bg-zinc-800 px-4 py-3 rounded-xl text-sm font-bold transition-colors shadow-sm"
                      >
                        <Plus className="w-4 h-4" /> Tambah ke Keranjang
                      </motion.button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-900 rounded-[2rem] p-8 sm:p-14 text-center text-white relative overflow-hidden shadow-2xl"
          >
            <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-rose-500/40 via-zinc-900 to-transparent"></div>
            <div className="relative z-10">
              <div className="flex justify-center gap-1.5 mb-8">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-current text-rose-500" />
                ))}
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold mb-6 tracking-tight">"Ayamnya benar-benar segar karena diambil langsung!"</h2>
              <p className="text-zinc-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-medium">
                "Semenjak langganan di sini, saya bisa ambil daging langsung ke lokasi dan cek sendiri kualitasnya. Pelayanannya sangat ramah dan efisien."
              </p>
              <div className="inline-flex items-center gap-3">
                <div className="w-10 h-10 bg-rose-600 rounded-full flex items-center justify-center font-bold text-lg">R</div>
                <div className="text-left">
                  <p className="font-bold text-zinc-100">Ibu Rina</p>
                  <p className="text-sm text-zinc-500">Pelanggan Setia</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-50 border-t border-zinc-200 text-zinc-500 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">P</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-zinc-900">Putra Mandiri</span>
          </div>
          <p className="mb-8 max-w-sm mx-auto font-medium text-zinc-600">Menyediakan daging ayam segar berkualitas tinggi untuk keluarga Indonesia.</p>
          <div className="w-16 h-1 bg-zinc-200 mx-auto rounded-full mb-8"></div>
          <p className="text-sm font-medium tracking-wide">© 2026 Putra Mandiri. All rights reserved.</p>
        </div>
      </footer>

      {/* Cart Sidebar Overlay */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative bg-white w-full max-w-md h-full flex flex-col shadow-2xl"
            >
              <div className="p-5 border-b border-zinc-100 flex justify-between items-center bg-white/80 backdrop-blur-md z-10">
                <h2 className="text-lg font-bold text-zinc-900 flex items-center gap-2 tracking-tight">
                  <ShoppingCart className="w-5 h-5 text-zinc-900" />
                  Keranjang Belanja
                </h2>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 rounded-full transition-all"
                >
                  ✕
                </button>
              </div>
              
              {/* Gamification/Info: Pickup Location */}
              <div className="bg-rose-50/50 p-5 border-b border-rose-100 flex items-start gap-4">
                <div className="bg-rose-100 p-2 rounded-xl text-rose-600 shrink-0">
                   <Store className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-zinc-900 mb-1">Ambil & Bayar di Tempat</p>
                  <p className="text-sm text-zinc-600">Pesanan dapat diambil langsung di lokasi kami setelah konfirmasi via WhatsApp.</p>
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 bg-white">
                {totalItems === 0 ? (
                  <div className="text-center text-zinc-400 mt-20 flex flex-col items-center">
                    <div className="w-20 h-20 bg-zinc-50 rounded-full flex items-center justify-center mb-4">
                      <ShoppingCart className="w-10 h-10 text-zinc-300" />
                    </div>
                    <p className="font-medium text-zinc-600">Keranjang Anda masih kosong.</p>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      className="mt-6 font-bold flex items-center gap-2 text-zinc-900 bg-zinc-100 px-4 py-2 rounded-xl hover:bg-zinc-200 transition-colors"
                    >
                      Mulai Belanja
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <AnimatePresence>
                      {Object.entries(cart).map(([id, qty]) => {
                        const product = PRODUCTS.find((p) => p.id === Number(id));
                        if (!product) return null;
                        return (
                          <motion.div 
                            key={id} 
                            layout
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="flex gap-4 items-center border border-zinc-100 rounded-2xl p-3 shadow-sm bg-zinc-50/50"
                          >
                            <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded-xl" />
                            <div className="flex-1">
                              <h4 className="font-bold text-zinc-900 line-clamp-1">{product.name}</h4>
                              <p className="text-rose-600 font-bold">{formatRupiah(product.price)}</p>
                            </div>
                            <div className="flex items-center gap-3 bg-white border border-zinc-200 rounded-xl px-2 py-1 shadow-sm">
                              <button onClick={() => removeFromCart(product)} className="w-7 h-7 flex items-center justify-center rounded-lg text-zinc-500 hover:text-rose-600 hover:bg-zinc-50 transition-colors"><Minus className="w-3 h-3" /></button>
                              <span className="text-sm font-bold w-4 text-center text-zinc-900">{qty}</span>
                              <button onClick={() => addToCart(product)} className="w-7 h-7 flex items-center justify-center rounded-lg text-zinc-500 hover:text-rose-600 hover:bg-zinc-50 transition-colors"><Plus className="w-3 h-3" /></button>
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>
                )}
              </div>

              {totalItems > 0 && (
                <div className="p-5 border-t border-zinc-100 bg-white shadow-[0_-10px_30px_-10px_rgba(0,0,0,0.05)] z-10">
                  <div className="flex justify-between items-center mb-5">
                    <span className="text-zinc-500 font-medium">Total Pembayaran</span>
                    <span className="text-2xl font-extrabold text-zinc-900 tracking-tight">{formatRupiah(totalPrice)}</span>
                  </div>
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCheckoutWA}
                    className="w-full flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white py-4 rounded-2xl font-bold text-lg transition-all shadow-lg shadow-emerald-200"
                  >
                    <MessageCircle className="w-6 h-6" />
                    Kirim Pesanan ke WA
                  </motion.button>
                  <p className="text-xs text-center text-zinc-400 mt-4 font-medium">
                    Lanjutkan ke WhatsApp untuk konfirmasi pesanan.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
