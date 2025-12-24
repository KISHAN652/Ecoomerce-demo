import { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => useContext(LanguageContext);

export const translations = {
    'English - EN': {
        nav: {
            deliverTo: 'Deliver to',
            searchPlaceholder: 'Search products...',
            account: 'Account & Lists',
            returns: '& Orders',
            cart: 'Cart',
            all: 'All',
            deals: "Today's Deals",
            service: 'Customer Service',
            giftCards: 'Gift Cards',
            sell: 'Sell'
        },
        common: {
            addToCart: 'Add to Cart',
            price: 'Price',
            footer: {
                backToTop: 'Back to top',
                getKnown: 'Get to Know Us',
                makeMoney: 'Make Money with Us',
                payment: 'LuxeStore Payment',
                help: 'Let Us Help You'
            }
        },
        home: {
            heroTitle: 'Summer Collection',
            heroSubtitle: 'Upgrade your style with our latest arrivals.',
            shopNow: 'Shop Now',
            featured: 'Featured Products',
            popular: 'Popular Categories',
            newArrivals: 'New Arrivals'
        },
        cart: {
            title: 'Shopping Cart',
            empty: 'Your Cart is Empty',
            emptySub: 'Looks like you haven\'t added anything yet.',
            startShopping: 'Start Shopping',
            subtotal: 'Subtotal',
            shipping: 'Shipping',
            free: 'Free',
            total: 'Total',
            proceed: 'Proceed to Checkout',
            remove: 'Remove'
        }
    },
    'Español - ES': {
        nav: {
            deliverTo: 'Enviar a',
            searchPlaceholder: 'Buscar productos...',
            account: 'Cuenta y Listas',
            returns: 'y Pedidos',
            cart: 'Carrito',
            all: 'Todo',
            deals: "Ofertas del Día",
            service: 'Servicio al Cliente',
            giftCards: 'Tarjetas de Regalo',
            sell: 'Vender'
        },
        common: {
            addToCart: 'Añadir al Carrito',
            price: 'Precio',
            footer: {
                backToTop: 'Volver arriba',
                getKnown: 'Conócenos',
                makeMoney: 'Gana dinero con nosotros',
                payment: 'Pagos LuxeStore',
                help: 'Podemos ayudarte'
            }
        },
        home: {
            heroTitle: 'Colección de Verano',
            heroSubtitle: 'Mejora tu estilo con nuestras novedades.',
            shopNow: 'Comprar Ahora',
            featured: 'Productos Destacados',
            popular: 'Categorías Populares',
            newArrivals: 'Nuevas Llegadas'
        },
        cart: {
            title: 'Carrito de Compras',
            empty: 'Tu carrito está vacío',
            emptySub: 'Parece que no has añadido nada aún.',
            startShopping: 'Empezar a Comprar',
            subtotal: 'Subtotal',
            shipping: 'Envío',
            free: 'Gratis',
            total: 'Total',
            proceed: 'Proceder al Pago',
            remove: 'Eliminar'
        }
    },
    'Français - FR': {
        nav: { deliverTo: 'Livrer à', searchPlaceholder: 'Rechercher...', account: 'Compte', returns: '& Commandes', cart: 'Panier', all: 'Tout', deals: 'Ventes Flash', service: 'Service Client', giftCards: 'Cartes Cadeaux', sell: 'Vendre' },
        common: { addToCart: 'Ajouter au panier', price: 'Prix', footer: { backToTop: 'Haut de page', getKnown: 'Mieux nous connaître', makeMoney: 'Gagnez de l\'argent', payment: 'Moyens de paiement', help: 'Besoin d\'aide ?' } },
        home: { heroTitle: 'Collection Été', heroSubtitle: 'Mettez à jour votre style.', shopNow: 'Acheter', featured: 'Produits Vedettes', popular: 'Catégories', newArrivals: 'Nouveautés' },
        cart: { title: 'Votre Panier', empty: 'Panier vide', emptySub: 'Rien ici pour l\'instant.', startShopping: 'Commencer', subtotal: 'Sous-total', shipping: 'Livraison', free: 'Gratuite', total: 'Total', proceed: 'Passer la commande', remove: 'Retirer' }
    },
    'Deutsch - DE': {
        nav: { deliverTo: 'Liefern an', searchPlaceholder: 'Suchen...', account: 'Konto', returns: '& Bestel...', cart: 'Einkaufsw..', all: 'Alle', deals: 'Angebote', service: 'Kundenserv..', giftCards: 'Geschenk..', sell: 'Verkaufen' },
        common: { addToCart: 'In den Einkaufswagen', price: 'Preis', footer: { backToTop: 'Nach oben', getKnown: 'Über uns', makeMoney: 'Mit uns Geld verdienen', payment: 'Zahlungsmethoden', help: 'Wir helfen Ihnen' } },
        home: { heroTitle: 'Sommerkollektion', heroSubtitle: 'Verbessern Sie Ihren Stil.', shopNow: 'Jetzt kaufen', featured: 'Empfehlungen', popular: 'Kategorien', newArrivals: 'Neuheiten' },
        cart: { title: 'Einkaufswagen', empty: 'Leer', emptySub: 'Noch nichts hinzugefügt.', startShopping: 'Einkaufen', subtotal: 'Zwischensumme', shipping: 'Versand', free: 'Kostenlos', total: 'Gesamt', proceed: 'Zur Kasse', remove: 'Entfernen' }
    },
    'Italiano - IT': {
        nav: { deliverTo: 'Invia a', searchPlaceholder: 'Cerca...', account: 'Account', returns: '& Ordini', cart: 'Carrello', all: 'Tutte', deals: 'Offerte', service: 'Servizio Clienti', giftCards: 'Buoni Regalo', sell: 'Vendere' },
        common: { addToCart: 'Aggiungi', price: 'Prezzo', footer: { backToTop: 'Torna su', getKnown: 'Conoscici', makeMoney: 'Guadagna con noi', payment: 'Pagamenti', help: 'Aiuto' } },
        home: { heroTitle: 'Collezione Estiva', heroSubtitle: 'Aggiorna il tuo stile.', shopNow: 'Acquista ora', featured: 'In evidenza', popular: 'Categorie', newArrivals: 'Novità' },
        cart: { title: 'Carrello', empty: 'Il tuo carrello è vuoto', emptySub: 'Non hai ancora aggiunto nulla.', startShopping: 'Inizia a fare acquisti', subtotal: 'Subtotale', shipping: 'Spedizione', free: 'Gratuita', total: 'Totale', proceed: 'Procedi all\'ordine', remove: 'Rimuovi' }
    },
    'Português - PT': {
        nav: { deliverTo: 'Enviar para', searchPlaceholder: 'Pesquisar...', account: 'Conta', returns: '& Pedidos', cart: 'Carrinho', all: 'Todos', deals: 'Ofertas', service: 'Atendimento', giftCards: 'Vales-presente', sell: 'Venda' },
        common: { addToCart: 'Adicionar', price: 'Preço', footer: { backToTop: 'Voltar ao início', getKnown: 'Conheça-nos', makeMoney: 'Ganhe dinheiro', payment: 'Pagamentos', help: 'Ajuda' } },
        home: { heroTitle: 'Coleção de Verão', heroSubtitle: 'Atualize seu estilo.', shopNow: 'Comprar agora', featured: 'Destaques', popular: 'Categorias', newArrivals: 'Novidades' },
        cart: { title: 'Carrinho', empty: 'Seu carrinho está vazio', emptySub: 'Nada adicionado ainda.', startShopping: 'Começar a comprar', subtotal: 'Subtotal', shipping: 'Frete', free: 'Grátis', total: 'Total', proceed: 'Fechar pedido', remove: 'Remover' }
    },
    '中文 - ZH': {
        nav: { deliverTo: '配送至', searchPlaceholder: '搜索商品...', account: '账户', returns: '& 订单', cart: '购物车', all: '全部', deals: '今日特惠', service: '客户服务', giftCards: '礼品卡', sell: '我要开店' },
        common: { addToCart: '加入购物车', price: '价格', footer: { backToTop: '返回顶部', getKnown: '了解我们', makeMoney: '合作机会', payment: '支付方式', help: '帮助中心' } },
        home: { heroTitle: '夏季系列', heroSubtitle: '升级您的风格', shopNow: '立即购买', featured: '精选商品', popular: '热门分类', newArrivals: '新品上架' },
        cart: { title: '购物车', empty: '购物车是空的', emptySub: '您还没有添加任何商品', startShopping: '开始购物', subtotal: '小计', shipping: '运费', free: '免费', total: '总计', proceed: '去结算', remove: '删除' }
    },
    '日本語 - JA': {
        nav: { deliverTo: 'お届け先', searchPlaceholder: '検索...', account: 'アカウント', returns: '& 注文履歴', cart: 'カート', all: 'すべて', deals: 'タイムセール', service: 'カスタマーs', giftCards: 'ギフト券', sell: '出品' },
        common: { addToCart: 'カートに入れる', price: '価格', footer: { backToTop: 'トップへ戻る', getKnown: '会社概要', makeMoney: 'ビジネス', payment: '支払い', help: 'ヘルプ' } },
        home: { heroTitle: 'サマーコレクション', heroSubtitle: 'スタイルをアップグレード', shopNow: '今すぐ購入', featured: 'おすすめ', popular: 'カテゴリー', newArrivals: '新着商品' },
        cart: { title: 'ショッピングカート', empty: 'カートは空です', emptySub: 'まだ商品がありません', startShopping: '買い物を続ける', subtotal: '小計', shipping: '送料', free: '無料', total: '合計', proceed: 'レジに進む', remove: '削除' }
    },
    '한국어 - KO': {
        nav: { deliverTo: '배송지', searchPlaceholder: '검색...', account: '계정', returns: '& 주문', cart: '장바구니', all: '전체', deals: '오늘의 딜', service: '고객 센터', giftCards: '기프트 카드', sell: '판매' },
        common: { addToCart: '장바구니 담기', price: '가격', footer: { backToTop: '위로 가기', getKnown: '회사 소개', makeMoney: '비즈니스', payment: '결제 수단', help: '도움말' } },
        home: { heroTitle: '여름 컬렉션', heroSubtitle: '스타일을 업그레이드하세요', shopNow: '지금 구매', featured: '추천 상품', popular: '인기 카테고리', newArrivals: '신상품' },
        cart: { title: '장바구니', empty: '장바구니가 비어 있습니다', emptySub: '담긴 상품이 없습니다', startShopping: '쇼핑하기', subtotal: '소계', shipping: '배송비', free: '무료', total: '합계', proceed: '결제하기', remove: '삭제' }
    }
};

export default function LanguageProvider({ children }) {
    const [currentLang, setCurrentLang] = useState('English - EN');

    const t = (path) => {
        const keys = path.split('.');
        let value = translations[currentLang] || translations['English - EN'];
        let fallback = translations['English - EN'];

        for (const key of keys) {
            value = value?.[key];
            fallback = fallback?.[key];
        }

        return value || fallback || path;
    };

    const changeLanguage = (lang) => {
        setCurrentLang(lang);
    };

    const translateProduct = (product) => {
        // Mock translations for demo purposes since backend is not connected
        const productTranslations = {
            'Español - ES': {
                'Classic White Sneakers': { name: 'Zapatillas Blancas Clásicas', description: 'Zapatillas blancas atemporales que combinan con todo.' },
                'Leather Bag': { name: 'Bolso de Cuero', description: 'Bolso de cuero premium.' },
                'Denim Jacket': { name: 'Chaqueta de Mezclilla', description: 'Chaqueta de mezclilla con lavado vintage.' },
                'Wireless Headphones': { name: 'Auriculares Inalámbricos', description: 'Auriculares premium con cancelación de ruido.' }
            },
            'Français - FR': {
                'Classic White Sneakers': { name: 'Baskets Blanches Classiques', description: 'Baskets blanches intemporelles qui vont avec tout.' },
                'Leather Bag': { name: 'Sac en Cuir', description: 'Sac en cuir premium.' },
                'Denim Jacket': { name: 'Veste en Jean', description: 'Veste en jean délavé vintage.' },
                'Wireless Headphones': { name: 'Casque Sans Fil', description: 'Casque premium à réduction de bruit.' }
            },
            'Deutsch - DE': {
                'Classic White Sneakers': { name: 'Klassische Weiße Sneaker', description: 'Zeitlose weiße Sneaker, die zu allem passen.' },
                'Leather Bag': { name: 'Ledertasche', description: 'Premium Ledertasche.' },
                'Denim Jacket': { name: 'Jeansjacke', description: 'Vintage-Waschung Jeansjacke.' },
                'Wireless Headphones': { name: 'Drahtlose Kopfhörer', description: 'Premium-Kopfhörer mit Geräuschunterdrückung.' }
            }
        };

        const currentLangTranslations = productTranslations[currentLang];

        if (currentLangTranslations && currentLangTranslations[product.name]) {
            return {
                ...product,
                name: currentLangTranslations[product.name].name,
                description: currentLangTranslations[product.name].description
            };
        }

        // For other languages or missing products, append language code to demonstrate change
        if (currentLang !== 'English - EN') {
            const langCode = currentLang.split(' - ')[1];
            return {
                ...product,
                name: `${product.name} [${langCode}]`,
                description: `${product.description} (Translated to ${langCode})`
            };
        }

        return product;
    };

    return (
        <LanguageContext.Provider value={{ currentLang, changeLanguage, t, translateProduct }}>
            {children}
        </LanguageContext.Provider>
    );
}
