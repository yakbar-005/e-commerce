import { useState } from 'react';
import { Product } from '../types';
import { PRODUCTS } from '../data';
import { trackEvent } from '../analytics';

export const useCart = () => {
  const [cart, setCart] = useState<{ [key: number]: number }>({});
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: Product) => {
    setCart((prev) => ({ ...prev, [product.id]: (prev[product.id] || 0) + 1 }));
    
    // Analytics: Track Add to Cart
    trackEvent('add_to_cart', { 
      product_id: product.id, 
      product_name: product.name, 
      price: product.price 
    });
    
    // Gamification/Conversion: Auto open cart to drive checkout
    setIsCartOpen(true); 
  };

  const removeFromCart = (product: Product) => {
    setCart((prev) => {
      const newCart = { ...prev };
      if (newCart[product.id] > 1) {
        newCart[product.id] -= 1;
      } else {
        delete newCart[product.id];
      }
      return newCart;
    });
    
    // Analytics: Track Remove from Cart
    trackEvent('remove_from_cart', { 
      product_id: product.id, 
      product_name: product.name 
    });
  };

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
  
  const totalPrice = Object.entries(cart).reduce((total, [id, qty]) => {
    const product = PRODUCTS.find((p) => p.id === Number(id));
    return total + (product?.price || 0) * qty;
  }, 0);

  return {
    cart,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    removeFromCart,
    totalItems,
    totalPrice
  };
};
