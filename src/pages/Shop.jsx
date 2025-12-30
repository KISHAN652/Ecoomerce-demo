import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { useSearchParams, Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { FaArrowLeft } from 'react-icons/fa';

export default function Shop() {
    const [searchParams, setSearchParams] = useSearchParams();
    const { currentLang, t } = useLanguage(); // Only need currentLang to trigger re-render on change

    // Helper to translate categories
    const translateCategory = (cat) => {
        if (cat === 'All') return t('nav.all');
        const langCode = currentLang.split(' - ')[1];
        const categoryMap = {
            'Electronics': { 'ES': 'Electrónica', 'FR': 'Électronique', 'DE': 'Elektronik', 'IT': 'Elettronica', 'PT': 'Eletrônicos', 'ZH': '电子产品', 'JA': 'エレクトロニクス', 'KO': '전자제품' },
            'Fashion': { 'ES': 'Moda', 'FR': 'Mode', 'DE': 'Mode', 'IT': 'Moda', 'PT': 'Moda', 'ZH': '时尚', 'JA': 'ファッション', 'KO': '패션' },
            'Home': { 'ES': 'Hogar', 'FR': 'Maison', 'DE': 'Zuhause', 'IT': 'Casa', 'PT': 'Casa', 'ZH': '家居', 'JA': 'ホーム', 'KO': '가정' },
            'Beauty': { 'ES': 'Belleza', 'FR': 'Beauté', 'DE': 'Schönheit', 'IT': 'Bellezza', 'PT': 'Beleza', 'ZH': '美容', 'JA': '美容', 'KO': 'ミ용' },
            'Sports': { 'ES': 'Deportes', 'FR': 'Sports', 'DE': 'Sport', 'IT': 'Sport', 'PT': 'Esportes', 'ZH': '体育', 'JA': 'スポーツ', 'KO': '스포츠' }
        };
        return categoryMap[cat]?.[langCode] || cat;
    };

    const categoryParam = searchParams.get('category');
    const searchParam = searchParams.get('search');

    const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'All');

    // Update state when URL changes
    useEffect(() => {
        if (categoryParam) setSelectedCategory(categoryParam);
    }, [categoryParam]);

    const categories = ['All', ...new Set(products.map(p => p.category))];

    const filteredProducts = products.filter(p => {
        // Filter by Category
        const categoryMatch = selectedCategory === 'All' || p.category === selectedCategory;

        // Filter by Search
        const searchMatch = !searchParam || p.name.toLowerCase().includes(searchParam.toLowerCase()) || p.description.toLowerCase().includes(searchParam.toLowerCase());

        return categoryMatch && searchMatch;
    });

    const handleCategoryClick = (cat) => {
        setSelectedCategory(cat);
        // Optional: Clear search when switching category strictly, or keep it. Let's just update the local state for now usually
        // But better to update URL to keep deep linking working
        if (cat === 'All') {
            searchParams.delete('category');
        } else {
            searchParams.set('category', cat);
        }
        setSearchParams(searchParams);
    };

    return (
        <div className="container" style={{ padding: '2rem 1.5rem' }}>
            <Link
                to="/"
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '1.5rem',
                    color: 'var(--text-muted)',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: 500
                }}
            >
                <FaArrowLeft /> {t('common.footer.backToHome') || 'Back to Home'}
            </Link>

            {/* Promotional Banner */}
            <div style={{
                backgroundColor: 'var(--primary)',
                color: 'white',
                borderRadius: '1rem',
                padding: '3rem',
                marginBottom: '3rem',
                backgroundImage: 'linear-gradient(45deg, var(--primary) 0%, var(--secondary) 100%)',
                textAlign: 'center'
            }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Shop Values</h2>
                <p style={{ fontSize: '1.125rem', opacity: 0.9 }}>Best products at the best prices.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                {/* Category Bar */}
                <div style={{
                    display: 'flex',
                    gap: '1rem',
                    overflowX: 'auto',
                    paddingBottom: '0.5rem',
                    borderBottom: '1px solid var(--border)'
                }}>
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => handleCategoryClick(category)}
                            style={{
                                padding: '0.5rem 1.25rem',
                                borderRadius: '2rem',
                                backgroundColor: selectedCategory === category ? 'var(--primary)' : 'transparent',
                                color: selectedCategory === category ? 'white' : 'var(--text-muted)',
                                fontWeight: 600,
                                border: selectedCategory === category ? 'none' : '1px solid var(--border)',
                                whiteSpace: 'nowrap',
                                transition: 'all 0.2s',
                                cursor: 'pointer'
                            }}
                        >
                            {translateCategory(category)}
                        </button>
                    ))}
                </div>

                {/* Product Grid */}
                <div>
                    <h2 className="title" style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>
                        {searchParam ? `Results for "${searchParam}"` : (selectedCategory === 'All' ? t('nav.all') : translateCategory(selectedCategory))}
                    </h2>
                    {filteredProducts.length > 0 ? (
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                            gap: '2.5rem'
                        }}>
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <p style={{ color: 'var(--text-muted)' }}>No products found.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
