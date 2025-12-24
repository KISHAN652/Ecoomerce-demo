import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { FaTrash, FaArrowRight } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

export default function Cart() {
    const { cartItems, removeFromCart } = useCart();
    const { t } = useLanguage();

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
        <div className="container" style={{ padding: '4rem 1.5rem' }}>
            <h1 className="title" style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>{t('cart.title')}</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '4rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {cartItems.map(item => (
                        <div key={item.id} style={{
                            display: 'flex',
                            gap: '1.5rem',
                            padding: '1.5rem',
                            backgroundColor: 'var(--surface)',
                            borderRadius: '0.75rem',
                            border: '1px solid var(--border)'
                        }}>
                            <div style={{ width: '100px', height: '100px', flexShrink: 0, borderRadius: '0.5rem', overflow: 'hidden' }}>
                                <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>

                            <div style={{ flexGrow: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <h3 style={{ fontWeight: 600 }}>{item.name}</h3>
                                    <span style={{ fontWeight: 600 }}>${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Quantity: {item.quantity}</p>
                                <button
                                    onClick={() => removeFromCart(item.id)}
                                    style={{
                                        color: 'var(--error)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        fontSize: '0.875rem',
                                        marginTop: '1rem',
                                    }}
                                >
                                    <FaTrash /> {t('cart.remove')}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div style={{ position: 'sticky', top: '2rem', height: 'fit-content' }}>
                    <div style={{
                        backgroundColor: 'var(--surface)',
                        padding: '2rem',
                        borderRadius: '1rem',
                        border: '1px solid var(--border)'
                    }}>
                        <h3 className="title" style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Order Summary</h3>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--text-muted)' }}>
                            <span>{t('cart.subtotal')}</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', color: 'var(--text-muted)' }}>
                            <span>{t('cart.shipping')}</span>
                            <span>{t('cart.free')}</span>
                        </div>
                        <div style={{ height: '1px', backgroundColor: 'var(--border)', margin: '1.5rem 0' }}></div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem', fontSize: '1.25rem', fontWeight: 600 }}>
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
