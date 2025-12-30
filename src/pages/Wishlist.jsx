import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';

export default function Wishlist() {
    const { wishlist } = useWishlist();

    if (wishlist.length === 0) {
        return (
            <div className="container" style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
                <h2 className="title" style={{ fontSize: '2rem', marginBottom: '1rem' }}>Your Wishlist IS Empty</h2>
                <p style={{ color: 'var(--text-muted)' }}>Save items you love here.</p>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '2rem 1.5rem' }}>
            <Link
                to="/shop"
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '1rem',
                    color: 'var(--text-muted)',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: 500
                }}
            >
                <FaArrowLeft /> Back to Shop
            </Link>
            <h1 className="title" style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>Your Wishlist</h1>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '2.5rem'
            }}>
                {wishlist.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    );
}
