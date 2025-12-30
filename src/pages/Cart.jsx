import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { FaTrash, FaArrowRight, FaArrowLeft } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

export default function Cart() {
    const { cartItems, removeFromCart } = useCart();
    const { t, translateProduct } = useLanguage();

    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (cartItems.length === 0) {
        return (
            <div className="container" style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
                <h2 className="title" style={{ fontSize: '2rem', marginBottom: '1rem' }}>{t('cart.empty')}</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>{t('cart.emptySub')}</p>
                <Link to="/shop" className="btn btn-primary">{t('cart.startShopping')}</Link>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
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
                <FaArrowLeft /> {t('cart.startShopping')}
            </Link>
            <h1 className="title" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>{t('cart.title')}</h1>

            <div className="checkout-grid">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {cartItems.map(item => {
                        const translatedItem = translateProduct(item);
                        return (
                            <div key={item.id} style={{
                                display: 'flex',
                                gap: '1rem',
                                padding: '1rem',
                                backgroundColor: 'var(--surface)',
                                borderRadius: '0.75rem',
                                border: '1px solid var(--border)',
                                flexWrap: 'wrap'
                            }}>
                                <div style={{ width: '80px', height: '80px', flexShrink: 0, borderRadius: '0.5rem', overflow: 'hidden' }}>
                                    <img src={item.image} alt={translatedItem.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>

                                <div style={{ flexGrow: 1, minWidth: '150px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                                        <h3 style={{ fontWeight: 600, fontSize: '1rem' }}>{translatedItem.name}</h3>
                                        <span style={{ fontWeight: 600 }}>${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Qty: {item.quantity}</p>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        style={{
                                            color: 'var(--error)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            fontSize: '0.85rem',
                                            marginTop: '0.5rem',
                                        }}
                                    >
                                        <FaTrash /> {t('cart.remove')}
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div style={{ position: 'sticky', top: '90px', height: 'fit-content' }}>
                    <div style={{
                        backgroundColor: 'var(--surface)',
                        padding: '1.5rem',
                        borderRadius: '1rem',
                        border: '1px solid var(--border)',
                        boxShadow: 'var(--shadow-sm)'
                    }}>
                        <h3 className="title" style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>{t('cart.proceed')}</h3>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', color: 'var(--text-muted)' }}>
                            <span>{t('cart.subtotal')}</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', color: 'var(--text-muted)' }}>
                            <span>{t('cart.shipping')}</span>
                            <span>{t('cart.free')}</span>
                        </div>
                        <div style={{ height: '1px', backgroundColor: 'var(--border)', margin: '1rem 0' }}></div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1.15rem', fontWeight: 700 }}>
                            <span>{t('cart.total')}</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <Link to="/checkout" className="btn btn-primary" style={{ width: '100%', gap: '0.5rem', textDecoration: 'none', display: 'flex', justifyContent: 'center' }}>
                            {t('cart.proceed')} <FaArrowRight />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
