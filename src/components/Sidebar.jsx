import { FaTimes, FaUserCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function Sidebar({ isOpen, onClose }) {
    return (
        <>
            {/* Overlay */}
            {isOpen && (
                <div
                    onClick={onClose}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        backgroundColor: 'rgba(0,0,0,0.7)',
                        zIndex: 1000
                    }}
                />
            )}

            {/* Sidebar */}
            <div style={{
                position: 'fixed',
                top: 0,
                left: 0,
                bottom: 0,
                width: '350px',
                backgroundColor: 'white',
                zIndex: 1001,
                transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
                transition: 'transform 0.3s ease',
                overflowY: 'auto'
            }}>
                {/* Header */}
                <div style={{ padding: '1rem 2rem', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <FaUserCircle size={28} />
                    <span style={{ fontWeight: 700, fontSize: '1.2rem' }}>Hello, Sign In</span>
                    <button onClick={onClose} style={{ marginLeft: 'auto', color: 'white' }}>
                        <FaTimes size={24} />
                    </button>
                </div>

                {/* Content */}
                <div style={{ padding: '2rem 0' }}>
                    <div className="sidebar-section">
                        <h3 style={{ padding: '0 2rem 1rem', fontSize: '1.1rem', fontWeight: 700 }}>Shop By Department</h3>
                        <Link to="/shop?category=Electronics" onClick={onClose} className="sidebar-link">Electronics</Link>
                        <Link to="/shop?category=Apparel" onClick={onClose} className="sidebar-link">Computers</Link>
                        <Link to="/shop?category=Home" onClick={onClose} className="sidebar-link">Smart Home</Link>
                        <Link to="/shop?category=Beauty" onClick={onClose} className="sidebar-link">Arts & Crafts</Link>
                    </div>

                    <div style={{ height: '1px', backgroundColor: '#ddd', margin: '1rem 0' }} />

                    <div className="sidebar-section">
                        <h3 style={{ padding: '0 2rem 1rem', fontSize: '1.1rem', fontWeight: 700 }}>Settings & Help</h3>
                        <Link to="/account" onClick={onClose} className="sidebar-link">Your Account</Link>
                        <Link to="/orders" onClick={onClose} className="sidebar-link">Your Orders</Link>
                        <Link to="/help" onClick={onClose} className="sidebar-link">Customer Service</Link>
                    </div>
                </div>
            </div>

            <style>{`
        .sidebar-link {
          display: block;
          padding: 1rem 2rem;
          color: var(--text);
          text-decoration: none;
        }
        .sidebar-link:hover {
          background-color: #f3f4f6;
        }
      `}</style>
        </>
    );
}
