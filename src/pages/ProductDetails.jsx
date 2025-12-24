import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';
import { useReviews } from '../context/ReviewsContext';
import { FaShoppingCart, FaArrowLeft, FaStar } from 'react-icons/fa';
import ProductCard from '../components/ProductCard';

export default function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const { translateProduct, t } = useLanguage();
    const { getReviews, addReview } = useReviews();
    const [newReview, setNewReview] = useState({ rating: 5, comment: '', user: '' });
    const { addToast } = useToast();

    const rawProduct = products.find(p => p.id === parseInt(id));
    const product = rawProduct ? translateProduct(rawProduct) : null;

    // Find related products (same category, excluding current)
    const relatedProducts = products
        .filter(p => p.category === rawProduct?.category && p.id !== rawProduct?.id)
        .slice(0, 3);

    if (!product) {
        return (
            <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
                <h2>Product not found</h2>
                <button onClick={() => navigate('/shop')} className="btn btn-primary" style={{ marginTop: '1rem' }}>
                    Back to Shop
                </button>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '4rem 1.5rem' }}>
            <button
                onClick={() => navigate(-1)}
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--text-muted)' }}
            >
                <FaArrowLeft /> Back
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'start', marginBottom: '6rem' }}>
                <div style={{ borderRadius: '1rem', overflow: 'hidden', backgroundColor: 'white', border: '1px solid var(--border)' }}>
                    <img src={product.image} alt={product.name} style={{ width: '100%', height: 'auto' }} />
                </div>

                <div>
                    <div style={{ textTransform: 'uppercase', color: 'var(--accent)', fontWeight: 600, fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                        {product.category}
                    </div>
                    <h1 className="title" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{product.name}</h1>
                    <div style={{ display: 'flex', gap: '0.25rem', color: '#fbbf24', marginBottom: '1.5rem', alignItems: 'center' }}>
                        {[...Array(5)].map((_, i) => (
                            <FaStar key={i} style={{ opacity: i < 4 ? 1 : 0.3 }} />
                        ))}
                        <span style={{ color: 'var(--text-muted)', marginLeft: '0.5rem', fontSize: '0.875rem' }}>
                            ({getReviews(product.id).length} reviews)
                        </span>
                    </div>

                    <p style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--primary)', marginBottom: '2rem' }}>
                        ${product.price.toFixed(2)}
                    </p>

                    <p style={{ fontSize: '1.125rem', lineHeight: 1.7, color: 'var(--text-muted)', marginBottom: '2.5rem' }}>
                        {product.description}
                    </p>

                    <button
                        className="btn btn-primary"
                        onClick={() => addToCart(product)}
                        style={{ width: '100%', padding: '1rem', fontSize: '1.125rem', display: 'flex', gap: '0.75rem' }}
                    >
                        <FaShoppingCart /> {t('common.addToCart')}
                    </button>
                </div>
            </div>

            {/* Reviews Section */}
            <div style={{ marginBottom: '6rem' }}>
                <h2 className="title" style={{ fontSize: '2rem', marginBottom: '2rem' }}>Customer Reviews</h2>

                {/* Review List */}
                <div style={{ display: 'grid', gap: '1.5rem', marginBottom: '3rem' }}>
                    {getReviews(product.id).length > 0 ? (
                        getReviews(product.id).map(review => (
                            <div key={review.id} style={{ padding: '1.5rem', border: '1px solid var(--border)', borderRadius: '0.5rem', backgroundColor: 'var(--surface)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <div>
                                        <strong style={{ display: 'block' }}>{review.user || 'Anonymous'}</strong>
                                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{review.date}</span>
                                    </div>
                                    <div style={{ display: 'flex', color: '#fbbf24' }}>
                                        {[...Array(5)].map((_, i) => (
                                            <FaStar key={i} style={{ opacity: i < review.rating ? 1 : 0.3 }} />
                                        ))}
                                    </div>
                                </div>
                                <p style={{ color: 'var(--text-muted)' }}>{review.comment}</p>
                            </div>
                        ))
                    ) : (
                        <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>No reviews yet. Be the first to review!</p>
                    )}
                </div>

                {/* Add Review Form */}
                <div style={{ backgroundColor: '#f8fafc', padding: '2rem', borderRadius: '1rem', border: '1px solid var(--border)' }}>
                    <h3 style={{ marginBottom: '1.5rem' }}>Write a Review</h3>
                    <form onSubmit={(e) => {
                        e.preventDefault();
                        if (!newReview.comment) return;
                        addReview(product.id, newReview);
                        setNewReview({ rating: 5, comment: '', user: '' });
                        addToast('Review submitted successfully!', 'success');
                    }} style={{ display: 'grid', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Name (Optional)</label>
                            <input
                                type="text"
                                value={newReview.user}
                                onChange={e => setNewReview({ ...newReview, user: e.target.value })}
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #ddd' }}
                                placeholder="Your Name"
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Rating</label>
                            <div style={{ display: 'flex', gap: '0.5rem', cursor: 'pointer' }}>
                                {[1, 2, 3, 4, 5].map(star => (
                                    <FaStar
                                        key={star}
                                        size={24}
                                        color={star <= newReview.rating ? '#fbbf24' : '#cbd5e1'}
                                        onClick={() => setNewReview({ ...newReview, rating: star })}
                                    />
                                ))}
                            </div>
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Review</label>
                            <textarea
                                required
                                value={newReview.comment}
                                onChange={e => setNewReview({ ...newReview, comment: e.target.value })}
                                style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #ddd', minHeight: '100px' }}
                                placeholder="Share your thoughts..."
                            />
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ justifySelf: 'start' }}>
                            Submit Review
                        </button>
                    </form>
                </div>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <section>
                    <h2 className="title" style={{ fontSize: '2rem', marginBottom: '2rem' }}>You Might Also Like</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
                        {relatedProducts.map(p => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
}
