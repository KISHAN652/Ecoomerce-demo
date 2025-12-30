import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { FaShoppingCart, FaSearch, FaBars, FaMapMarkerAlt, FaMoon, FaSun, FaUser, FaArrowLeft } from 'react-icons/fa';
import Logo from './Logo';
import Sidebar from './Sidebar';
import { useState } from 'react';

export default function Navbar() {
    const { cartItems } = useCart();
    const { isDark, toggleTheme } = useTheme();
    const { t } = useLanguage();
    const navigate = useNavigate();
    const location = useLocation();
    const [search, setSearch] = useState('');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const handleSearch = (e) => {
        e.preventDefault();
        navigate(`/shop?search=${encodeURIComponent(search)}`);
    };

    return (
        <>
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

            <header style={{ backgroundColor: 'var(--primary)', color: 'white', position: 'sticky', top: 0, zIndex: 1000 }}>
                {/* Top Row */}
                <div className="container nav-top-row" style={{
                    paddingTop: '0.5rem',
                    paddingBottom: '0.5rem'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        {location.pathname !== '/' ? (
                            <button
                                onClick={() => navigate(-1)}
                                className="show-mobile"
                                style={{ color: 'white', padding: '0.5rem', display: 'flex', alignItems: 'center' }}
                            >
                                <FaArrowLeft size={20} />
                            </button>
                        ) : (
                            <button
                                onClick={() => setIsSidebarOpen(true)}
                                className="show-mobile"
                                style={{ color: 'white', padding: '0.5rem', display: 'flex', alignItems: 'center' }}
                            >
                                <FaBars size={20} />
                            </button>
                        )}
                        <Link to="/" style={{ textDecoration: 'none', color: 'white', display: 'flex' }}>
                            <Logo />
                        </Link>
                    </div>

                    <div style={{ alignItems: 'center', gap: '0.25rem', fontSize: '0.875rem' }} className="hide-mobile">
                        <FaMapMarkerAlt />
                        <div style={{ lineHeight: 1.2 }}>
                            <div style={{ opacity: 0.8, fontSize: '0.75rem' }}>{t('nav.deliverTo')}</div>
                            <div style={{ fontWeight: 700 }}>New York</div>
                        </div>
                    </div>

                    <form onSubmit={handleSearch} style={{ flexGrow: 1, display: 'flex', maxWidth: '600px', height: '40px' }} className="hide-mobile">
                        <div style={{
                            display: 'flex',
                            width: '100%',
                            backgroundColor: 'white',
                            borderRadius: '4px',
                            overflow: 'hidden'
                        }}>
                            <input
                                type="text"
                                placeholder={t('nav.searchPlaceholder')}
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                style={{
                                    flexGrow: 1,
                                    border: 'none',
                                    padding: '0 1rem',
                                    outline: 'none',
                                    minWidth: 0,
                                    color: 'black'
                                }}
                            />
                            <button type="submit" style={{
                                backgroundColor: '#febd69',
                                border: 'none',
                                padding: '0 1rem',
                                cursor: 'pointer',
                                color: '#333'
                            }}>
                                <FaSearch />
                            </button>
                        </div>
                    </form>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <button onClick={toggleTheme} style={{ color: 'white', padding: '0.5rem' }}>
                            {isDark ? <FaSun /> : <FaMoon />}
                        </button>

                        <Link to="/account" style={{ color: 'white' }} className="show-mobile">
                            <FaUser size={20} />
                        </Link>

                        <Link to="/account" style={{ lineHeight: 1.2, textDecoration: 'none', color: 'white' }} className="hide-mobile">
                            <div style={{ fontSize: '0.75rem' }}>{t('nav.signin')}</div>
                            <div style={{ fontWeight: 700 }}>{t('nav.account')}</div>
                        </Link>

                        <Link to="/cart" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'white', position: 'relative', textDecoration: 'none' }}>
                            <div style={{ position: 'relative' }}>
                                <FaShoppingCart size={24} />
                                <span style={{
                                    position: 'absolute',
                                    top: -8,
                                    right: -8,
                                    backgroundColor: '#f08804',
                                    color: 'white',
                                    borderRadius: '50%',
                                    width: '18px',
                                    height: '18px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '0.75rem',
                                    fontWeight: 700
                                }}>{cartItems.length}</span>
                            </div>
                            <span style={{ fontWeight: 700 }} className="hide-mobile">{t('nav.cart')}</span>
                        </Link>
                    </div>
                </div>

                {/* Mobile Search Row */}
                <div className="container show-mobile" style={{ paddingBottom: '0.5rem' }}>
                    <form onSubmit={handleSearch} style={{ width: '100%', display: 'flex', height: '40px' }}>
                        <div style={{
                            display: 'flex',
                            width: '100%',
                            backgroundColor: 'white',
                            borderRadius: '4px',
                            overflow: 'hidden'
                        }}>
                            <input
                                type="text"
                                placeholder={t('nav.searchPlaceholder')}
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                style={{ flexGrow: 1, border: 'none', padding: '0 1rem', outline: 'none', color: 'black' }}
                            />
                            <button type="submit" style={{ backgroundColor: '#febd69', border: 'none', padding: '0 1rem', color: '#333' }}>
                                <FaSearch />
                            </button>
                        </div>
                    </form>
                </div>

                {/* Bottom Row - Categories */}
                <div style={{ backgroundColor: '#232f3e', padding: '0.5rem 0' }}>
                    <div className="container nav-bottom-row" style={{ fontSize: '0.85rem', whiteSpace: 'nowrap', alignItems: 'center' }}>
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 700, color: 'white' }}
                        >
                            <FaBars size={16} /> {t('nav.all')}
                        </button>
                        <Link to="/shop?category=Deals" style={{ color: 'white' }}>{t('nav.deals')}</Link>
                        <Link to="/help" style={{ color: 'white' }}>{t('nav.service')}</Link>
                        <Link to="/wishlist" style={{ color: 'white' }}>{t('nav.wishlist')}</Link>
                        <Link to="/shop?category=Gifts" style={{ color: 'white' }}>{t('nav.giftCards')}</Link>
                        <Link to="/shop?category=Sell" style={{ color: 'white' }}>{t('nav.sell')}</Link>
                        <Link to="/shop?sort=new" style={{ color: 'white', fontWeight: 700 }}>{t('nav.newReleases')}</Link>
                        <Link to="/shop?category=Electronics" style={{ color: 'white', fontWeight: 700 }}>{t('nav.electronics')}</Link>
                    </div>
                </div>
            </header>
        </>
    );
}
