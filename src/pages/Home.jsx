import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { useLanguage } from '../context/LanguageContext';

export default function Home() {
    const featuredProducts = products.slice(0, 3);
    const { t } = useLanguage();

    return (
        <>
            {/* Hero Section */}
            <section style={{
                backgroundColor: 'var(--primary)',
                color: 'white',
                padding: '6rem 0',
                marginBottom: '4rem'
            }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <h1 className="title" style={{ fontSize: '3.5rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>
                        {t('home.heroTitle')}
                    </h1>
                    <p style={{ fontSize: '1.25rem', opacity: 0.9, maxWidth: '600px', margin: '0 auto 2rem' }}>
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
            <section className="container" style={{ marginBottom: '4rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                <div style={{
                    backgroundColor: '#f3f4f6',
                    borderRadius: '1rem',
                    padding: '2rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    minHeight: '200px',
                    backgroundImage: 'url(https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    color: 'white',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', zIndex: 1 }}></div>
                    <div style={{ position: 'relative', zIndex: 2 }}>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>{t('home.newArrivals')}</h3>
                        <p style={{ marginBottom: '1rem' }}>Check out the latest trends.</p>
                        <Link to="/shop" className="btn" style={{ backgroundColor: 'white', color: 'black', padding: '0.5rem 1.5rem', fontSize: '0.875rem' }}>{t('home.shopNow')}</Link>
                    </div>
                </div>

                <div style={{
                    backgroundColor: '#f3f4f6',
                    borderRadius: '1rem',
                    padding: '2rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    minHeight: '200px',
                    backgroundImage: 'url(https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    color: 'white',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', zIndex: 1 }}></div>
                    <div style={{ position: 'relative', zIndex: 2 }}>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.5rem' }}>{t('nav.deals')}</h3>
                        <p style={{ marginBottom: '1rem' }}>Limited time deals on accessories.</p>
                        <Link to="/shop" className="btn" style={{ backgroundColor: 'white', color: 'black', padding: '0.5rem 1.5rem', fontSize: '0.875rem' }}>{t('home.shopNow')}</Link>
                    </div>
                </div>
            </section>

            {/* Featured Section */}
            <section className="container" style={{ marginBottom: '4rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '2rem' }}>
                    <h2 className="title" style={{ fontSize: '2rem' }}>{t('home.featured')}</h2>
                    <Link to="/shop" style={{ color: 'var(--accent)', fontWeight: 500 }}>{t('nav.all')} &rarr;</Link>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {featuredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>
        </>
    );
}
