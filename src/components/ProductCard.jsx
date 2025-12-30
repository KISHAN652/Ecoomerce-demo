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
            borderRadius: '0.75rem',
            overflow: 'hidden',
            backgroundColor: 'var(--surface)',
            transition: 'all 0.3s ease',
            position: 'relative',
            height: '100%',
            display: 'flex',
            flexDirection: 'column'
        }}>
            <button
                onClick={(e) => {
                    e.preventDefault();
                    toggleWishlist(product);
                }}
                style={{
                    position: 'absolute',
                    top: '0.75rem',
                    right: '0.75rem',
                    zIndex: 10,
                    backgroundColor: 'white',
                    borderRadius: '50%',
                    width: '36px',
                    height: '36px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'var(--shadow-md)',
                    color: isWishlisted ? 'red' : '#94a3b8',
                    cursor: 'pointer',
                    border: 'none',
                    transition: 'transform 0.2s'
                }}
                onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                className="wishlist-btn"
                aria-label="Toggle wishlist"
            >
                {isWishlisted ? <FaHeart size={18} /> : <FaRegHeart size={18} />}
            </button>
            <Link to={`/product/${product.id}`} style={{ display: 'block' }}>
                <div style={{ aspectRatio: '1/1', overflow: 'hidden', backgroundColor: '#f1f5f9' }}>
                    <img
                        src={translatedProduct.image}
                        alt={translatedProduct.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                        onMouseOver={e => e.currentTarget.style.transform = 'scale(1.1)'}
                        onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                    />
                </div>
            </Link>

            <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', trackingColor: '0.05em', color: 'var(--accent)', marginBottom: '0.5rem' }}>
                    {translatedProduct.category}
                </div>
                <Link to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
                    <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.75rem', color: 'var(--text)', lineHeight: 1.4 }}>
                        {translatedProduct.name}
                    </h3>
                </Link>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                    <span style={{ fontWeight: 700, fontSize: '1.15rem', color: 'var(--text)' }}>${product.price.toFixed(2)}</span>
                    <button
                        className="btn btn-primary"
                        onClick={() => addToCart(product)}
                        style={{ padding: '0.6rem', borderRadius: '50%', minWidth: '40px', minHeight: '40px' }}
                        aria-label="Add to cart"
                    >
                        <FaPlus />
                    </button>
                </div>
            </div>
        </div>
    );
}
