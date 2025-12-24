import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useLanguage } from '../context/LanguageContext';
import { FaPlus, FaHeart, FaRegHeart } from 'react-icons/fa';

export default function ProductCard({ product }) {
    const { addToCart } = useCart();
    const { isInWishlist, toggleWishlist } = useWishlist();
    const { translateProduct } = useLanguage();

    // Applying translation to product copy
    const translatedProduct = translateProduct(product);

    const isWishlisted = isInWishlist(product.id);

    return (
        <div className="product-card" style={{
            border: '1px solid var(--border)',
            borderRadius: '0.5rem',
            overflow: 'hidden',
            backgroundColor: 'var(--surface)',
            transition: 'transform 0.2s',
            position: 'relative'
        }}>
            <button
                onClick={(e) => {
                    e.preventDefault();
                    toggleWishlist(product);
                }}
                style={{
                    position: 'absolute',
                    top: '0.5rem',
                    right: '0.5rem',
                    zIndex: 10,
                    backgroundColor: 'white',
                    borderRadius: '50%',
                    width: '32px',
                    height: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'var(--shadow-sm)',
                    color: isWishlisted ? 'red' : '#ccc',
                    cursor: 'pointer',
                    border: 'none'
                }}
                className="wishlist-btn"
            >
                {isWishlisted ? <FaHeart /> : <FaRegHeart />}
            </button>
            <Link to={`/product/${product.id}`} style={{ display: 'block' }}>
                <div style={{ aspectRatio: '1/1', overflow: 'hidden' }}>
                    <img
                        src={translatedProduct.image}
                        alt={translatedProduct.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
                        onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                    />
                </div>
            </Link>

            <div style={{ padding: '1rem' }}>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>
                    {translatedProduct.category}
                </div>
                <Link to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text)' }}>
                        {translatedProduct.name}
                    </h3>
                </Link>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '1.25rem' }}>${product.price.toFixed(2)}</span>
                    <button
                        className="btn btn-primary"
                        onClick={() => addToCart(product)}
                        style={{ padding: '0.5rem', borderRadius: '50%' }}
                        aria-label="Add to cart"
                    >
                        <FaPlus />
                    </button>
                </div>
            </div>
        </div>
    );
}
