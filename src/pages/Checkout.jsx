import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
    const { cartItems, clearCart } = useCart();
    const { addToast } = useToast();
    const navigate = useNavigate();

    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            clearCart();
            addToast('Order placed successfully! 🎉', 'success');
            navigate('/orders');
        }, 1500);
    };

    useEffect(() => {
        if (cartItems.length === 0) {
            navigate('/cart');
        }
    }, [cartItems, navigate]);

    if (cartItems.length === 0) {
        return null;
    }

    return (
        <div className="container" style={{ padding: '4rem 1.5rem', maxWidth: '800px' }}>
            <h1 className="title" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Checkout</h1>

            <div className="checkout-grid">
                <form id="checkout-form" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                    {/* Shipping Info */}
                    <section style={{ backgroundColor: 'var(--surface)', padding: '2rem', borderRadius: '1rem', border: '1px solid var(--border)' }}>
                        <h2 style={{ marginBottom: '1.5rem' }}>Shipping Address</h2>
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <input required type="text" placeholder="First Name" style={inputStyle} />
                                <input required type="text" placeholder="Last Name" style={inputStyle} />
                            </div>
                            <input required type="text" placeholder="Address" style={inputStyle} />
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                                <input required type="text" placeholder="City" style={inputStyle} />
                                <input required type="text" placeholder="State/Province" style={inputStyle} />
                                <input required type="text" placeholder="ZIP Code" style={inputStyle} />
                            </div>
                        </div>
                    </section>

                    {/* Payment Info */}
                    <section style={{ backgroundColor: 'var(--surface)', padding: '2rem', borderRadius: '1rem', border: '1px solid var(--border)' }}>
                        <h2 style={{ marginBottom: '1.5rem' }}>Payment Details</h2>
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            <input required type="text" placeholder="Card Number" style={inputStyle} />
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <input required type="text" placeholder="MM/YY" style={inputStyle} />
                                <input required type="text" placeholder="CVC" style={inputStyle} />
                            </div>
                        </div>
                    </section>

                    <button type="submit" className="btn btn-primary" style={{ padding: '1rem', fontSize: '1.25rem' }}>
                        Place Order (${total.toFixed(2)})
                    </button>
                </form>
            </div>
        </div>
    );
}

const inputStyle = {
    width: '100%',
    padding: '0.75rem',
    borderRadius: '0.5rem',
    border: '1px solid var(--border)',
    backgroundColor: 'var(--background)',
    color: 'var(--text)'
};
