import { createContext, useState, useContext } from 'react';
import { useToast } from './ToastContext';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export default function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([]);
    const { addToast } = useToast();

    const addToCart = (product) => {
        const existing = cartItems.find(item => item.id === product.id);

        if (existing) {
            addToast(`Increased quantity of ${product.name}`, 'info');
            setCartItems(prev => prev.map(item =>
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            ));
        } else {
            addToast(`Added ${product.name} to cart`, 'success');
            setCartItems(prev => [...prev, { ...product, quantity: 1 }]);
        }
    };

    const removeFromCart = (productId) => {
        setCartItems(prev => prev.filter(item => item.id !== productId));
        addToast('Removed item from cart', 'info');
    };

    const clearCart = () => {
        setCartItems([]);
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
}
