import { useState, useEffect } from 'react';

export interface CartItem {
  id: number;
  name: string;
  price: string;
  image: string;
  quantity: number;
  spiceLevel?: string;
  selectedSpiceLevel?: string;
  region?: string;
  description?: string;
}

export function useCart() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (item: any, quantity: number = 1) => {
    const cartItem: CartItem = {
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      quantity,
      spiceLevel: item.selectedSpiceLevel || item.spiceLevel,
      selectedSpiceLevel: item.selectedSpiceLevel || item.spiceLevel,
      region: item.region,
      description: item.description
    };

    setCartItems(prevItems => {
      const existingItem = prevItems.find(
        cartItem => cartItem.id === item.id && 
        cartItem.selectedSpiceLevel === (item.selectedSpiceLevel || item.spiceLevel)
      );

      if (existingItem) {
        return prevItems.map(cartItem =>
          cartItem.id === item.id && 
          cartItem.selectedSpiceLevel === (item.selectedSpiceLevel || item.spiceLevel)
            ? { ...cartItem, quantity: cartItem.quantity + quantity }
            : cartItem
        );
      } else {
        return [...prevItems, cartItem];
      }
    });
  };

  const removeFromCart = (id: number, spiceLevel?: string) => {
    setCartItems(prevItems => 
      prevItems.filter(item => 
        !(item.id === id && item.selectedSpiceLevel === spiceLevel)
      )
    );
  };

  const updateQuantity = (id: number, spiceLevel: string | undefined, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(id, spiceLevel);
      return;
    }

    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id && item.selectedSpiceLevel === spiceLevel
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.price.replace('$', ''));
      return total + (price * item.quantity);
    }, 0);
  };

  const getCartItemsCount = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  return {
    cartItems,
    isCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount,
    openCart,
    closeCart
  };
}