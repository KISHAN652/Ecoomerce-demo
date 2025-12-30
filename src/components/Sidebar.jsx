import { FaTimes, FaUserCircle } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function Sidebar({ isOpen, onClose }) {
    const { t, translateProduct } = useLanguage();

    // Helper to translate a simple category string
    const tc = (category) => translateProduct({ category }).category;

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
                width: 'min(350px, 85vw)',
                backgroundColor: 'white',
                zIndex: 1001,
                transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
                transition: 'transform 0.3s ease',
                overflowY: 'auto'
            }}>
                {/* Header */}
                <div style={{ padding: '1rem 1.5rem', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <FaUserCircle size={24} />
                    <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>{t('nav.signin')}</span>
                    <button onClick={onClose} style={{ marginLeft: 'auto', color: 'white', display: 'flex' }}>
                        <FaTimes size={20} />
                    </button>
                </div>

                {/* Content */}
                <div style={{ padding: '1rem 0' }}>
                    <div className="sidebar-section">
                        <h3 style={{ padding: '0.75rem 1.5rem', fontSize: '1rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{t('home.popular')}</h3>
                        <Link to="/shop?category=Electronics" onClick={onClose} className="sidebar-link">{tc('Electronics')}</Link>
                        <Link to="/shop?category=Computers" onClick={onClose} className="sidebar-link">{tc('Computers')}</Link>
                        <Link to="/shop?category=Smart Home" onClick={onClose} className="sidebar-link">{tc('Smart Home')}</Link>
                        <Link to="/shop?category=Arts & Crafts" onClick={onClose} className="sidebar-link">{tc('Arts & Crafts')}</Link>
                    </div>

                    <div style={{ height: '1px', backgroundColor: 'var(--border)', margin: '1rem 0' }} />

                    <div className="sidebar-section">
                        <h3 style={{ padding: '0.75rem 1.5rem', fontSize: '1rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{t('common.footer.help')}</h3>
                        <Link to="/account" onClick={onClose} className="sidebar-link">{t('common.footer.yourAccount')}</Link>
                        <Link to="/orders" onClick={onClose} className="sidebar-link">{t('common.footer.yourOrders')}</Link>
                        <Link to="/help" onClick={onClose} className="sidebar-link">{t('common.footer.helpCenter')}</Link>
                    </div>
                </div>
            </div>

            <style>{`
        .sidebar-link {
          display: block;
          padding: 0.75rem 1.5rem;
          color: var(--text);
          text-decoration: none;
          font-weight: 500;
        }
        .sidebar-link:hover {
          background-color: #f3f4f6;
        }
      `}</style>
        </>
    );
}
