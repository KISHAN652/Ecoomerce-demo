import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Account from './pages/Account';
import Orders from './pages/Orders';
import CartProvider from './context/CartContext';
import ToastProvider from './context/ToastContext';
import ThemeProvider from './context/ThemeContext';
import WishlistProvider from './context/WishlistContext';
import ReviewsProvider from './context/ReviewsContext';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import InfoPage from './pages/InfoPage';
import LanguageProvider from './context/LanguageContext';

function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <ToastProvider>
          <CartProvider>
            <WishlistProvider>
              <ReviewsProvider>
                <Router>
                  <div className="app-layout">
                    <Navbar />
                    <main className="main-content">
                      <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/shop" element={<Shop />} />
                        <Route path="/product/:id" element={<ProductDetails />} />
                        <Route path="/cart" element={<Cart />} />
                        <Route path="/checkout" element={<Checkout />} />
                        <Route path="/wishlist" element={<Wishlist />} />
                        <Route path="/account" element={<Account />} />
                        <Route path="/orders" element={<Orders />} />
                        <Route path="/help" element={<div className="container" style={{ padding: '4rem' }}><h1>Customer Service Center</h1></div>} />

                        {/* Information Pages */}
                        <Route path="/info/:topic" element={<InfoPage />} />
                      </Routes>
                    </main>
                    <Footer />
                  </div>
                </Router>
              </ReviewsProvider>
            </WishlistProvider>
          </CartProvider>
        </ToastProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}

export default App;
