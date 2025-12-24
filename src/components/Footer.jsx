import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaGlobe } from 'react-icons/fa';
import { useToast } from '../context/ToastContext';
import { useLanguage } from '../context/LanguageContext';
import Logo from './Logo';

export default function Footer() {
    const { addToast } = useToast();
    const { currentLang, changeLanguage, t } = useLanguage();

    const languages = [
        'English - EN',
        'Español - ES',
        'Français - FR',
        'Deutsch - DE',
        'Italiano - IT',
        'Português - PT',
        '中文 - ZH',
        '日本語 - JA',
        '한국어 - KO'
    ];

    const handleLanguageChange = () => {
        const currentIndex = languages.indexOf(currentLang);
        const nextIndex = (currentIndex + 1) % languages.length;
        const newLang = languages[nextIndex];
        changeLanguage(newLang);
        addToast(`Language changed to ${newLang.split(' - ')[0]}`, 'info');
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer style={{ marginTop: 'auto', backgroundColor: '#232f3e', color: 'white' }}>
            {/* Back to Top */}
            <div
                onClick={scrollToTop}
                style={{
                    backgroundColor: '#37475a',
                    padding: '1rem',
                    textAlign: 'center',
                    fontSize: '0.875rem',
                    cursor: 'pointer',
                    fontWeight: 600
                }}
                onMouseOver={e => e.currentTarget.style.backgroundColor = '#485769'}
                onMouseOut={e => e.currentTarget.style.backgroundColor = '#37475a'}
            >
                {t('common.footer.backToTop')}
            </div>

            {/* Main Footer Links */}
            <div className="container" style={{ padding: '3rem 1.5rem', borderBottom: '1px solid #3a4553' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>{t('common.footer.getKnown')}</h3>
                        <FooterLink to="/info/careers">Careers</FooterLink>
                        <FooterLink to="/info/about-us">About LuxeStore</FooterLink>
                        <FooterLink to="/info/sustainability">Sustainability</FooterLink>
                        <FooterLink to="/info/press">Press Center</FooterLink>
                        <FooterLink to="/info/investors">Investor Relations</FooterLink>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>Make Money with Us</h3>
                        <FooterLink to="/info/sell">Sell on LuxeStore</FooterLink>
                        <FooterLink to="/info/sell-apps">Sell apps on LuxeStore</FooterLink>
                        <FooterLink to="/info/supply">Supply to LuxeStore</FooterLink>
                        <FooterLink to="/info/affiliate">Become an Affiliate</FooterLink>
                        <FooterLink to="/info/advertise">Advertise Your Products</FooterLink>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>LuxeStore Payment</h3>
                        <FooterLink to="/info/business-card">LuxeStore Business Card</FooterLink>
                        <FooterLink to="/info/points">Shop with Points</FooterLink>
                        <FooterLink to="/info/reload">Reload Your Balance</FooterLink>
                        <FooterLink to="/info/currency">Currency Converter</FooterLink>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>Let Us Help You</h3>
                        <FooterLink to="/account">Your Account</FooterLink>
                        <FooterLink to="/orders">Your Orders</FooterLink>
                        <FooterLink to="/info/shipping">Shipping Rates & Policies</FooterLink>
                        <FooterLink to="/info/returns">Returns & Replacements</FooterLink>
                        <FooterLink to="/help">Help Center</FooterLink>
                    </div>

                </div>
            </div>

            {/* Bottom Row */}
            <div style={{ padding: '2rem 1.5rem', backgroundColor: '#131921' }}>
                <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                        <Logo />
                        <button
                            onClick={handleLanguageChange}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                background: 'transparent',
                                border: '1px solid #848688',
                                padding: '0.5rem 1rem',
                                borderRadius: '4px',
                                fontSize: '0.875rem',
                                color: 'white',
                                cursor: 'pointer'
                            }}
                            onMouseOver={e => e.currentTarget.style.borderColor = 'white'}
                            onMouseOut={e => e.currentTarget.style.borderColor = '#848688'}
                        >
                            <FaGlobe /> {currentLang}
                        </button>
                    </div>

                    <div style={{ display: 'flex', gap: '1.5rem', fontSize: '1.25rem' }}>
                        <SocialIcon><FaFacebook /></SocialIcon>
                        <SocialIcon><FaTwitter /></SocialIcon>
                        <SocialIcon><FaInstagram /></SocialIcon>
                        <SocialIcon><FaLinkedin /></SocialIcon>
                    </div>

                    <div style={{ fontSize: '0.75rem', color: '#999', textAlign: 'center', marginTop: '1rem' }}>
                        <div style={{ marginBottom: '0.5rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link to="/info/conditions" style={{ color: '#999', textDecoration: 'none', cursor: 'pointer' }}>Conditions of Use</Link>
                            <Link to="/info/privacy" style={{ color: '#999', textDecoration: 'none', cursor: 'pointer' }}>Privacy Notice</Link>
                            <Link to="/info/privacy-choices" style={{ color: '#999', textDecoration: 'none', cursor: 'pointer' }}>Your Ads Privacy Choices</Link>
                        </div>
                        &copy; 1996-2024, LuxeStore.com, Inc. or its affiliates
                    </div>
                </div>
            </div>
        </footer>
    );
}

function FooterLink({ to, children }) {
    return (
        <Link to={to} style={{ color: '#DDD', textDecoration: 'none', fontSize: '0.875rem' }}
            onMouseOver={e => e.target.style.textDecoration = 'underline'}
            onMouseOut={e => e.target.style.textDecoration = 'none'}>
            {children}
        </Link>
    );
}

function SocialIcon({ children }) {
    return (
        <a href="#" style={{ color: 'white', opacity: 0.8, transition: 'opacity 0.2s' }}
            onMouseOver={e => e.currentTarget.style.opacity = 1}
            onMouseOut={e => e.currentTarget.style.opacity = 0.8}>
            {children}
        </a>
    );
}
