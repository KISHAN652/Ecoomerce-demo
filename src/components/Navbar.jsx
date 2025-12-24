import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { FaShoppingCart, FaSearch, FaBars, FaMapMarkerAlt, FaMoon, FaSun } from 'react-icons/fa';
import Logo from './Logo';
import Sidebar from './Sidebar';
import { useState } from 'react';

export default function Navbar() {
    const { cartItems } = useCart();
    const { isDark, toggleTheme } = useTheme();
    const { t } = useLanguage();
    const navigate = useNavigate();
    const [search, setSearch] = useState('');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const handleSearch = (e) => {
        e.preventDefault();
        navigate(`/shop?search=${encodeURIComponent(search)}`);
    };

    return (
        <>
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

            <header style={{ backgroundColor: 'var(--primary)', color: 'white' }}>
                {/* Top Row */}
                <div className="container nav-top-row" style={{
                    alignItems: 'center',
                    paddingTop: '0.75rem',
                    paddingBottom: '0.75rem',
                    flexWrap: 'nowrap'
                }}>
                    <Link to="/" style={{ textDecoration: 'none', color: 'white', flexShrink: 0 }}>
                        <Logo />
                    </Link>

                    <div style={{ alignItems: 'center', gap: '0.25rem', fontSize: '0.875rem' }} className="hide-mobile">
                        <FaMapMarkerAlt />
                        <div style={{ lineHeight: 1.2 }}>
                            <div style={{ opacity: 0.8, fontSize: '0.75rem' }}>{t('nav.deliverTo')}</div>
                            <div style={{ fontWeight: 700 }}>New York</div>
                        </div>
                    </div>

                    <form onSubmit={handleSearch} style={{ flexGrow: 1, display: 'flex', maxWidth: '800px', height: '40px' }}>
                        <div style={{
                            display: 'flex',
                            width: '100%',
                            backgroundColor: 'white',
                            borderRadius: '4px',
                            overflow: 'hidden'
                        }}>
                            <select style={{
                                backgroundColor: '#f3f4f6',
                                border: 'none',
                                borderRight: '1px solid #ddd',
                                padding: '0 0.5rem',
                                fontSize: '0.875rem',
                                color: '#333',
                                maxWidth: '60px',
                                cursor: 'pointer'
                            }}>
                                <option>All</option>
                            </select>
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
                                padding: '0 1.25rem',
                                cursor: 'pointer',
                                color: '#333',
                                display: 'flex',
                                alignItems: 'center'
                            }}>
                                <FaSearch />
                            </button>
                        </div>
                    </form>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexShrink: 0 }}>
                        <button onClick={toggleTheme} style={{ color: 'white', backgroundColor: 'transparent', border: 'none', cursor: 'pointer', fontSize: '1.2rem', display: 'flex' }}>
                            {isDark ? <FaSun /> : <FaMoon />}
                        </button>

                        <Link to="/account" style={{ lineHeight: 1.2, cursor: 'pointer', textDecoration: 'none', color: 'white' }} className="hide-mobile">
                            <div style={{ fontSize: '0.75rem' }}>Hello, sign in</div>
                            <div style={{ fontWeight: 700 }}>{t('nav.account')}</div>
                        </Link>

                        <Link to="/orders" style={{ lineHeight: 1.2, cursor: 'pointer', textDecoration: 'none', color: 'white' }} className="hide-mobile">
                            <div style={{ fontSize: '0.75rem' }}>Returns</div>
                            <div style={{ fontWeight: 700 }}>{t('nav.returns')}</div>
                        </Link>

                        <Link to="/cart" style={{ display: 'flex', alignItems: 'end', gap: '0.25rem', color: 'white', position: 'relative', textDecoration: 'none' }}>
                            <div style={{ position: 'relative' }}>
                                <FaShoppingCart size={28} />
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
                            <span style={{ fontWeight: 700, marginBottom: '2px' }}>{t('nav.cart')}</span>
                        </Link>
                    </div>
                </div>

                {/* Bottom Row - Categories */}
                <div style={{ backgroundColor: '#232f3e', padding: '0.5rem 0' }}>
                    <div className="container nav-bottom-row" style={{ fontSize: '0.9rem', whiteSpace: 'nowrap', alignItems: 'center' }}>
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontWeight: 700, color: 'white', background: 'none', border: 'none', cursor: 'pointer' }}
                        >
                            <FaBars size={18} /> {t('nav.all')}
                        </button>
                        <Link to="/shop?category=Deals" style={{ color: 'white', textDecoration: 'none' }}>{t('nav.deals')}</Link>
                        <Link to="/help" style={{ color: 'white', textDecoration: 'none' }}>{t('nav.service')}</Link>
                        <Link to="/wishlist" style={{ color: 'white', textDecoration: 'none' }}>Wishlist</Link>
                        <Link to="/shop?category=Gifts" style={{ color: 'white', textDecoration: 'none' }}>{t('nav.giftCards')}</Link>
                        <Link to="/shop?category=Sell" style={{ color: 'white', textDecoration: 'none' }}>{t('nav.sell')}</Link>
                        <Link to="/shop?sort=new" style={{ color: 'white', fontWeight: 700, marginLeft: 'auto', textDecoration: 'none' }}>New Releases</Link>
                        <Link to="/shop?category=Electronics" style={{ color: 'white', fontWeight: 700, textDecoration: 'none' }}>Electronics</Link>
                    </div>
                </div>
            </header>
        </>
    );
}
