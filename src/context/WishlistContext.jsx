import { createContext, useState, useContext } from 'react';
import { useToast } from './ToastContext';

const WishlistContext = createContext();

export const useWishlist = () => useContext(WishlistContext);

export default function WishlistProvider({ children }) {
    const [wishlist, setWishlist] = useState([]);
    const { addToast } = useToast();

    const toggleWishlist = (product) => {
        const exists = wishlist.find(item => item.id === product.id);

        if (exists) {
            addToast(`Removed ${product.name} from wishlist`, 'info');
            setWishlist(prev => prev.filter(item => item.id !== product.id));
        } else {
            addToast(`Added ${product.name} to wishlist`, 'success');
            setWishlist(prev => [...prev, product]);
        }
    };

    const isInWishlist = (id) => {
        return wishlist.some(item => item.id === id);
    };

    return (
        <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
            {children}
        </WishlistContext.Provider>
    );
}
