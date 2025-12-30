import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { useLanguage } from '../context/LanguageContext';

export default function Home() {
    const featuredProducts = products.slice(0, 4); // Show 4 instead of 3 for better grid balance
    const { t } = useLanguage();

    return (
        <>
            {/* Hero Section */}
            <section style={{
                backgroundColor: 'var(--primary)',
                color: 'white',
                padding: '4rem 0',
                marginBottom: '2rem'
            }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1 className="hero-title title" style={{ marginBottom: '1.5rem' }}>
                        {t('home.heroTitle')}
                    </h1>
                    <p style={{ fontSize: '1.125rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto 2rem' }}>
                        {t('home.heroSubtitle')}
                    </p>
                    <Link to="/shop" className="btn" style={{
                        backgroundColor: 'white',
                        color: 'var(--primary)',
                        padding: '1rem 2.5rem',
                        fontSize: '1.125rem'
                    }}>
                        {t('home.shopNow')}
                    </Link>
                </div>
            </section>

            {/* Promotional Banners */}
            <section className="container" style={{ marginBottom: '3rem' }}>
                <div className="grid md:grid-cols-2">
                    <div style={{
                        backgroundColor: '#f3f4f6',
                        borderRadius: '1rem',
                        padding: '2rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        minHeight: '220px',
                        backgroundImage: 'url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80)',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        color: 'white',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1 }}></div>
                        <div style={{ position: 'relative', zIndex: 2 }}>
                            <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>{t('home.newArrivals')}</h3>
                            <p style={{ marginBottom: '1.5rem', opacity: 0.9 }}>{t('home.trendsDesc')}</p>
                            <Link to="/shop" className="btn" style={{ backgroundColor: 'white', color: 'black', padding: '0.6rem 1.5rem' }}>{t('home.shopNow')}</Link>
                        </div>
                    </div>

                    <div style={{
                        backgroundColor: '#f3f4f6',
                        borderRadius: '1rem',
                        padding: '2rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        minHeight: '220px',
                        backgroundImage: 'url(https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80)',
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        color: 'white',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1 }}></div>
                        <div style={{ position: 'relative', zIndex: 2 }}>
                            <h3 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>{t('nav.deals')}</h3>
                            <p style={{ marginBottom: '1.5rem', opacity: 0.9 }}>{t('home.dealsDesc')}</p>
                            <Link to="/shop" className="btn" style={{ backgroundColor: 'white', color: 'black', padding: '0.6rem 1.5rem' }}>{t('home.shopNow')}</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Section */}
            <section className="container" style={{ marginBottom: '4rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                    <h2 className="title" style={{ fontSize: '2rem' }}>{t('home.featured')}</h2>
                    <Link to="/shop" style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.95rem' }}>{t('nav.all')} &rarr;</Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                    {featuredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>
        </>
    );
}
