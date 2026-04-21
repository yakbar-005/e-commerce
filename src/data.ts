import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Ayam Broiler Utuh',
    description: 'Ayam utuh segar tanpa jeroan. Berat 800-900g.',
    price: 35000,
    originalPrice: 40000,
    image: 'https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&q=80&w=800',
    stock: 15,
    badge: 'Terlaris'
  },
  {
    id: 2,
    name: 'Dada Ayam Fillet',
    description: 'Dada ayam tanpa tulang dan kulit. Tinggi protein. Berat 500g.',
    price: 28000,
    image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&q=80&w=800',
    stock: 12,
  },
  {
    id: 3,
    name: 'Paha Bawah (Drumstick)',
    description: 'Paha bawah ayam segar, super juicy cocok untuk digoreng. Berat 500g.',
    price: 25000,
    originalPrice: 28000,
    image: 'https://images.unsplash.com/photo-1623653387945-2fd25214f8fc?auto=format&fit=crop&q=80&w=800',
    stock: 3,
    badge: 'Sisa 3!'
  },
  {
    id: 4,
    name: 'Sayap Ayam',
    description: 'Sayap ayam segar pilihan. Cocok untuk spicy wings. Berat 500g.',
    price: 24000,
    image: 'https://images.unsplash.com/photo-1608039755401-74207bf5e629?auto=format&fit=crop&q=80&w=800',
    stock: 8,
  },
];

export const FEATURES = [
  {
    title: '100% Halal',
    description: 'Disembelih sesuai syariat Islam dengan sertifikasi resmi.',
  },
  {
    title: 'Potong Hari Ini',
    description: 'Ayam dipotong di hari yang sama untuk menjamin kesegaran maksimal.',
  },
  {
    title: 'Ambil di Tempat',
    description: 'Pesanan dapat diambil langsung di lokasi kami. Bebas biaya kirim dan lebih cepat!',
  },
];
