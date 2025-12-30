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
            sell: 'Sell',
            wishlist: 'Wishlist',
            newReleases: 'New Releases',
            electronics: 'Electronics',
            signin: 'Hello, sign in'
        },
        common: {
            addToCart: 'Add to Cart',
            price: 'Price',
            footer: {
                backToTop: 'Back to top',
                getKnown: 'Get to Know Us',
                makeMoney: 'Make Money with Us',
                payment: 'LuxeStore Payment',
                help: 'Let Us Help You',
                careers: 'Careers',
                about: 'About LuxeStore',
                sustainability: 'Sustainability',
                press: 'Press Center',
                investors: 'Investor Relations',
                sell: 'Sell on LuxeStore',
                sellApps: 'Sell apps on LuxeStore',
                supply: 'Supply to LuxeStore',
                affiliate: 'Become an Affiliate',
                advertise: 'Advertise Your Products',
                businessCard: 'LuxeStore Business Card',
                points: 'Shop with Points',
                reload: 'Reload Your Balance',
                currency: 'Currency Converter',
                yourAccount: 'Your Account',
                yourOrders: 'Your Orders',
                shipping: 'Shipping Rates & Policies',
                returns: 'Returns & Replacements',
                helpCenter: 'Help Center',
                backToTop: 'Back to top',
                backToHome: 'Back to Home',
                conditions: 'Conditions of Use',
                privacy: 'Privacy Notice',
                ads: 'Your Ads Privacy Choices'
            }
        },
        home: {
            heroTitle: 'Summer Collection',
            heroSubtitle: 'Upgrade your style with our latest arrivals.',
            shopNow: 'Shop Now',
            featured: 'Featured Products',
            popular: 'Popular Categories',
            newArrivals: 'New Arrivals',
            trendsDesc: 'Check out the latest trends.',
            dealsDesc: 'Limited time deals on accessories.'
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
            sell: 'Vender',
            wishlist: 'Lista de deseos',
            newReleases: 'Novedades',
            electronics: 'Electrónica',
            signin: 'Hola, identifícate'
        },
        common: {
            addToCart: 'Añadir al Carrito',
            price: 'Precio',
            footer: {
                backToTop: 'Volver arriba',
                backToHome: 'Volver al Inicio',
                getKnown: 'Conócenos',
                makeMoney: 'Gana dinero con nosotros',
                payment: 'Pagos LuxeStore',
                help: 'Podemos ayudarte',
                careers: 'Empleo',
                about: 'Sobre LuxeStore',
                sustainability: 'Sostenibilidad',
                press: 'Centro de Prensa',
                investors: 'Relaciones con Inversores',
                sell: 'Venda en LuxeStore',
                sellApps: 'Venda sus aplicaciones',
                supply: 'Suministre a LuxeStore',
                affiliate: 'Programa de Afiliados',
                advertise: 'Anuncie sus productos',
                businessCard: 'Tarjeta LuxeStore',
                points: 'Compre con Puntos',
                reload: 'Recargue su saldo',
                currency: 'Conversor de Moneda',
                yourAccount: 'Tu Cuenta',
                yourOrders: 'Tus Pedidos',
                shipping: 'Tarifas y Políticas',
                returns: 'Devoluciones',
                helpCenter: 'Centro de Ayuda',
                conditions: 'Condiciones de uso',
                privacy: 'Aviso de privacidad',
                ads: 'Tus opciones de privacidad de anuncios'
            }
        },
        home: {
            heroTitle: 'Colección de Verano',
            heroSubtitle: 'Mejora tu estilo con nuestras novedades.',
            shopNow: 'Comprar Ahora',
            featured: 'Productos Destacados',
            popular: 'Categorías Populares',
            newArrivals: 'Nuevas Llegadas',
            trendsDesc: 'Echa un vistazo a las últimas tendencias.',
            dealsDesc: 'Ofertas por tiempo limitado en accesorios.'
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
        nav: { deliverTo: 'Livrer à', searchPlaceholder: 'Rechercher...', account: 'Compte', returns: '& Commandes', cart: 'Panier', all: 'Tout', deals: 'Ventes Flash', service: 'Service Client', giftCards: 'Cartes Cadeaux', sell: 'Vendre', wishlist: 'Liste d\'envies', newReleases: 'Nouveautés', electronics: 'Électronique', signin: 'Bonjour, Connectez-vous' },
        common: { addToCart: 'Ajouter au panier', price: 'Prix', footer: { backToTop: 'Haut de page', backToHome: 'Retour à l\'accueil', getKnown: 'Mieux nous connaître', makeMoney: 'Gagnez de l\'argent', payment: 'Moyens de paiement', help: 'Besoin d\'aide ?', careers: 'Carrières', about: 'À propos', sustainability: 'Durabilité', press: 'Presse', investors: 'Investisseurs', sell: 'Vendre sur LuxeStore', sellApps: 'Vendre vos apps', supply: 'Fournir LuxeStore', affiliate: 'Affilié', advertise: 'Publicité', businessCard: 'Carte Business', points: 'Acheter avec points', reload: 'Recharger', currency: 'Convertisseur', yourAccount: 'Votre Compte', yourOrders: 'Vos Commandes', shipping: 'Livraison', returns: 'Retours', helpCenter: 'Aide', conditions: 'Conditions', privacy: 'Confidentialité', ads: 'Choix de pub' } },
        home: { heroTitle: 'Collection Été', heroSubtitle: 'Mettez à jour votre style.', shopNow: 'Acheter', featured: 'Produits Vedettes', popular: 'Catégories', newArrivals: 'Nouveautés', trendsDesc: 'Découvrez les dernières tendances.', dealsDesc: 'Offres limitées sur les accessoires.' },
        cart: { title: 'Votre Panier', empty: 'Panier vide', emptySub: 'Rien ici pour l\'instant.', startShopping: 'Commencer', subtotal: 'Sous-total', shipping: 'Livraison', free: 'Gratuite', total: 'Total', proceed: 'Passer la commande', remove: 'Retirer' }
    },
    'Deutsch - DE': {
        nav: { deliverTo: 'Liefern an', searchPlaceholder: 'Suchen...', account: 'Konto', returns: '& Bestel...', cart: 'Einkaufsw..', all: 'Alle', deals: 'Angebote', service: 'Kundenserv..', giftCards: 'Geschenk..', sell: 'Verkaufen', wishlist: 'Wunschliste', newReleases: 'Neuheiten', electronics: 'Elektronik', signin: 'Hallo, Anmelden' },
        common: { addToCart: 'In den Einkaufswagen', price: 'Preis', footer: { backToTop: 'Nach oben', backToHome: 'Zur Startseite', getKnown: 'Über uns', makeMoney: 'Mit uns Geld verdienen', payment: 'Zahlungsmethoden', help: 'Wir helfen Ihnen', careers: 'Karriere', about: 'Über LuxeStore', sustainability: 'Nachhaltigkeit', press: 'Presse', investors: 'Investoren', sell: 'Verkaufen', sellApps: 'Apps verkaufen', supply: 'Liefern', affiliate: 'Partner', advertise: 'Werbung', businessCard: 'Business Card', points: 'Mit Punkten kaufen', reload: 'Konto aufladen', currency: 'Währung', yourAccount: 'Konto', yourOrders: 'Bestellungen', shipping: 'Versand', returns: 'Retouren', helpCenter: 'Hilfe', conditions: 'Bedingungen', privacy: 'Datenschutz', ads: 'Werbeoptionen' } },
        home: { heroTitle: 'Sommerkollektion', heroSubtitle: 'Verbessern Sie Ihren Stil.', shopNow: 'Jetzt kaufen', featured: 'Empfehlungen', popular: 'Kategorien', newArrivals: 'Neuheiten', trendsDesc: 'Sehen Sie sich die neuesten Trends an.', dealsDesc: 'Zeitlich begrenzte Angebote für Zubehör.' },
        cart: { title: 'Einkaufswagen', empty: 'Leer', emptySub: 'Noch nichts hinzugefügt.', startShopping: 'Einkaufen', subtotal: 'Zwischensumme', shipping: 'Versand', free: 'Kostenlos', total: 'Gesamt', proceed: 'Zur Kasse', remove: 'Entfernen' }
    },
    'Italiano - IT': {
        nav: { deliverTo: 'Invia a', searchPlaceholder: 'Cerca...', account: 'Account', returns: '& Ordini', cart: 'Carrello', all: 'Tutte', deals: 'Offerte', service: 'Servizio Clienti', giftCards: 'Buoni Regalo', sell: 'Vendere', wishlist: 'Lista Desideri', newReleases: 'Novità', electronics: 'Elettronica', signin: 'Ciao, Accedi' },
        common: { addToCart: 'Aggiungi', price: 'Prezzo', footer: { backToTop: 'Torna su', getKnown: 'Conoscici', makeMoney: 'Guadagna con noi', payment: 'Pagamenti', help: 'Aiuto', careers: 'Lavora con noi', about: 'Chi siamo', sustainability: 'Sostenibilità', press: 'Ufficio Stampa', investors: 'Investitori', sell: 'Vendi su LuxeStore', sellApps: 'Vendi app', supply: 'Forniture', affiliate: 'Affiliato', advertise: 'Pubblicità', businessCard: 'Business Card', points: 'Compra con punti', reload: 'Ricarica', currency: 'Convertitore', yourAccount: 'Il tuo account', yourOrders: 'I tuoi ordini', shipping: 'Spedizioni', returns: 'Resi', helpCenter: 'Centro Aiuto', conditions: 'Condizioni', privacy: 'Privacy', ads: 'Scelte pubblicitarie' } },
        home: { heroTitle: 'Collezione Estiva', heroSubtitle: 'Aggiorna il tuo stile.', shopNow: 'Acquista ora', featured: 'In evidenza', popular: 'Categorie', newArrivals: 'Novità', trendsDesc: 'Scopri le ultime tendenze.', dealsDesc: 'Offerte a tempo limitato sugli accessori.' },
        cart: { title: 'Carrello', empty: 'Il tuo carrello è vuoto', emptySub: 'Non hai ancora aggiunto nulla.', startShopping: 'Inizia a fare acquisti', subtotal: 'Subtotale', shipping: 'Spedizione', free: 'Gratuita', total: 'Totale', proceed: 'Procedi all\'ordine', remove: 'Rimuovi' }
    },
    'Português - PT': {
        nav: { deliverTo: 'Enviar para', searchPlaceholder: 'Pesquisar...', account: 'Conta', returns: '& Pedidos', cart: 'Carrinho', all: 'Todos', deals: 'Ofertas', service: 'Atendimento', giftCards: 'Vales-presente', sell: 'Venda', wishlist: 'Lista de Desejos', newReleases: 'Lançamentos', electronics: 'Eletrônicos', signin: 'Olá, Faça seu login' },
        common: { addToCart: 'Adicionar', price: 'Preço', footer: { backToTop: 'Voltar ao início', getKnown: 'Conheça-nos', makeMoney: 'Ganhe dinheiro', payment: 'Pagamentos', help: 'Ajuda', careers: 'Carreiras', about: 'Sobre nós', sustainability: 'Sustentabilidade', press: 'Imprensa', investors: 'Investidores', sell: 'Venda na LuxeStore', sellApps: 'Venda apps', supply: 'Forneça', affiliate: 'Afiliado', advertise: 'Anuncie', businessCard: 'Cartão Business', points: 'Compre com pontos', reload: 'Recarga', currency: 'Conversor', yourAccount: 'Sua conta', yourOrders: 'Seus pedidos', shipping: 'Envio', returns: 'Devoluções', helpCenter: 'Ajuda', conditions: 'Condições', privacy: 'Privacidade', ads: 'Privacidade de anúncios' } },
        home: { heroTitle: 'Coleção de Verão', heroSubtitle: 'Atualize seu estilo.', shopNow: 'Comprar agora', featured: 'Destaques', popular: 'Categorias', newArrivals: 'Novidades', trendsDesc: 'Confira as últimas tendências.', dealsDesc: 'Ofertas por tempo limitado em acessórios.' },
        cart: { title: 'Carrinho', empty: 'Seu carrinho está vazio', emptySub: 'Nada adicionado ainda.', startShopping: 'Começar a comprar', subtotal: 'Subtotal', shipping: 'Frete', free: 'Grátis', total: 'Total', proceed: 'Fechar pedido', remove: 'Remover' }
    },
    '中文 - ZH': {
        nav: { deliverTo: '配送至', searchPlaceholder: '搜索商品...', account: '账户', returns: '& 订单', cart: '购物车', all: '全部', deals: '今日特惠', service: '客户服务', giftCards: '礼品卡', sell: '我要开店', wishlist: '心愿单', newReleases: '最新发布', electronics: '电子产品', signin: '你好，请登录' },
        common: { addToCart: '加入购物车', price: '价格', footer: { backToTop: '返回顶部', getKnown: '了解我们', makeMoney: '合作机会', payment: '支付方式', help: '帮助中心', careers: '人才招聘', about: '关于我们', sustainability: '可持续发展', press: '新闻中心', investors: '投资者关系', sell: '在 LuxeStore 上销售', sellApps: '销售应用程序', supply: '供货给 LuxeStore', affiliate: '加入联盟计划', advertise: '广告推广', businessCard: '商务卡', points: '积分兑换', reload: '余额充值', currency: '汇率转换', yourAccount: '我的账户', yourOrders: '我的订单', shipping: '配送费率及政策', returns: '退货与换货', helpCenter: '帮助', conditions: '使用条件', privacy: '隐私声明', ads: '广告隐私选择' } },
        home: { heroTitle: '夏季系列', heroSubtitle: '升级您的风格', shopNow: '立即购买', featured: '精选商品', popular: '热门分类', newArrivals: '新品上架', trendsDesc: '查看最新趋势。', dealsDesc: '配件限时特惠。' },
        cart: { title: '购物车', empty: '购物车是空的', emptySub: '您还没有添加任何商品', startShopping: '开始购物', subtotal: '小计', shipping: '运费', free: '免费', total: '总计', proceed: '去结算', remove: '删除' }
    },
    '日本語 - JA': {
        nav: { deliverTo: 'お届け先', searchPlaceholder: '検索...', account: 'アカウント', returns: '& 注文履歴', cart: 'カート', all: 'すべて', deals: 'タイムセール', service: 'カスタマーs', giftCards: 'ギフト券', sell: '出品', wishlist: 'ほしい物リスト', newReleases: 'ニューリリース', electronics: '家電', signin: 'ログイン' },
        common: { addToCart: 'カートに入れる', price: '価格', footer: { backToTop: 'トップへ戻る', getKnown: '会社概要', makeMoney: 'ビジネス', payment: '支払い', help: 'ヘルプ', careers: '採用情報', about: 'LuxeStoreについて', sustainability: 'サステナビリティ', press: 'プレス', investors: '投資家情報', sell: 'LuxeStoreで売る', sellApps: 'アプリを売る', supply: '在庫納入', affiliate: 'アフィリエイト', advertise: '広告', businessCard: 'ビジネスカード', points: 'ポイントで買い物', reload: '残高チャージ', currency: '通貨管理', yourAccount: 'アカウント', yourOrders: '注文履歴', shipping: '配送料・ポリシー', returns: '返品・交換', helpCenter: 'ヘルプセンター', conditions: '利用規約', privacy: 'プライバシー規約', ads: '広告の規約' } },
        home: { heroTitle: 'サマーコレクション', heroSubtitle: 'スタイルをアップグレード', shopNow: '今すぐ購入', featured: 'おすすめ', popular: 'カテゴリー', newArrivals: '新着商品', trendsDesc: '最新のトレンドをチェック。', dealsDesc: 'アクセサリーの期間限定セール。' },
        cart: { title: 'ショッピングカート', empty: 'カートは空です', emptySub: 'まだ商品がありません', startShopping: '買い物を続ける', subtotal: '小計', shipping: '送料', free: '無料', total: '合計', proceed: 'レジに進む', remove: '削除' }
    },
    '한국어 - KO': {
        nav: { deliverTo: '배송지', searchPlaceholder: '검색...', account: '계정', returns: '& 주문', cart: '장바구니', all: '전체', deals: '오늘의 딜', service: '고객 센터', giftCards: '기프트 카드', sell: '판매', wishlist: '위시리스트', newReleases: '신상품', electronics: '전자제품', signin: '안녕하세요, 로그인' },
        common: { addToCart: '장바구니 담기', price: '가격', footer: { backToTop: '위로 가기', getKnown: '회사 소개', makeMoney: '비즈니스', payment: '결제 수단', help: '도움말', careers: '채용 정보', about: 'LuxeStore 정보', sustainability: '지속 가능성', press: '프레스 센터', investors: '투자자 정보', sell: 'LuxeStore에서 판매', sellApps: '앱 판매', supply: '납품 서비스', affiliate: '제휴 마케팅', advertise: '광고 서비스', businessCard: '비즈니스 카드', points: '포인트 쇼핑', reload: '잔액 충전', currency: '통화 변환기', yourAccount: '내 계정', yourOrders: '내 주문', shipping: '배송 요금 및 정책', returns: '반품 및 교환', helpCenter: '고객 서비스', conditions: '이용 약관', privacy: '개인정보 처리방침', ads: '광고 옵션' } },
        home: { heroTitle: '여름 컬렉션', heroSubtitle: '스타일을 업그레이드하세요', shopNow: '지금 구매', featured: '추천 상품', popular: '인기 카테고리', newArrivals: '신상품', trendsDesc: '최신 트렌드를 확인하세요.', dealsDesc: '액세서리 한정 기간 딜.' },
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
                'Wireless Headphones': { name: 'Auriculares Inalámbricos', description: 'Auriculares premium con cancelación de ruido.' },
                'Electronics': 'Electrónica',
                'Apparel': 'Ropa',
                'Home': 'Hogar',
                'Beauty': 'Belleza',
                'Footwear': 'Calzado',
                'Clothing': 'Vestimenta',
                'Accessories': 'Accesorios',
                'Computers': 'Computadoras',
                'Smart Home': 'Hogar Inteligente',
                'Arts & Crafts': 'Arte y Manualidades'
            },
            'Français - FR': {
                'Classic White Sneakers': { name: 'Baskets Blanches Classiques', description: 'Baskets blanches intemporelles qui vont avec tout.' },
                'Leather Bag': { name: 'Sac en Cuir', description: 'Sac en cuir premium.' },
                'Denim Jacket': { name: 'Veste en Jean', description: 'Veste en jean délavé vintage.' },
                'Wireless Headphones': { name: 'Casque Sans Fil', description: 'Casque premium à réduction de bruit.' },
                'Electronics': 'Électronique',
                'Apparel': 'Vêtements',
                'Home': 'Maison',
                'Beauty': 'Beauté',
                'Footwear': 'Chaussures',
                'Clothing': 'Vêtements',
                'Accessories': 'Accessoires',
                'Computers': 'Ordinateurs',
                'Smart Home': 'Maison Intelligente',
                'Arts & Crafts': 'Arts et Artisanat'
            },
            'Deutsch - DE': {
                'Classic White Sneakers': { name: 'Klassische Weiße Sneaker', description: 'Zeitlose weiße Sneaker, die zu allem passen.' },
                'Leather Bag': { name: 'Ledertasche', description: 'Premium Ledertasche.' },
                'Denim Jacket': { name: 'Jeansjacke', description: 'Vintage-Waschung Jeansjacke.' },
                'Wireless Headphones': { name: 'Drahtlose Kopfhörer', description: 'Premium-Kopfhörer mit Geräuschunterdrückung.' },
                'Electronics': 'Elektronik',
                'Apparel': 'Bekleidung',
                'Home': 'Haus',
                'Beauty': 'Schönheit',
                'Footwear': 'Schuhe',
                'Clothing': 'Kleidung',
                'Accessories': 'Zubehör',
                'Computers': 'Computer',
                'Smart Home': 'Smart Home',
                'Arts & Crafts': 'Kunst & Handwerk'
            }
        };

        const currentLangTranslations = productTranslations[currentLang];

        let translatedData = { ...product };

        // Translate Category name if it exists in mock translations
        if (currentLangTranslations && currentLangTranslations[product.category]) {
            translatedData.category = currentLangTranslations[product.category];
        }

        if (currentLangTranslations && currentLangTranslations[product.name]) {
            translatedData.name = currentLangTranslations[product.name].name;
            translatedData.description = currentLangTranslations[product.name].description;
        } else if (currentLang !== 'English - EN') {
            // Fallback: append lang code for other products/languages to show it's working
            const langCode = currentLang.split(' - ')[1];
            translatedData.name = `${product.name} [${langCode}]`;
            translatedData.description = `${product.description} (${langCode})`;
        }

        return translatedData;
    };

    return (
        <LanguageContext.Provider value={{ currentLang, changeLanguage, t, translateProduct }}>
            {children}
        </LanguageContext.Provider>
    );
}
