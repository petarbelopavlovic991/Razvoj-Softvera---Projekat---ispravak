import { useState, useEffect, createContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Admin from './pages/Admin';
import ProductModal from './components/ProductModal';
import Footer from './components/Footer';

// Pravimo globalni kontekst za proizvode kako bi im sve stranice imale pristup
export const ProductsContext = createContext();

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  // Funkcija za povlačenje proizvoda sa tvog novog Docker Flask API-ja
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/products');
      if (!response.ok) {
        throw new Error('Greška pri učitavanju proizvoda sa servera.');
      }
      const data = await response.json();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Povlačimo proizvode čim se aplikacija upali
  useEffect(() => {
    fetchProducts();
  }, []);

  // Upravljanje tamnom temom
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <ProductsContext.Provider value={{ products, setProducts, fetchProducts, loading, error }}>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col transition-colors duration-300">
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
        
        <ProductModal />

        <main className="container mx-auto px-4 py-8 flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            
            <Route path="/admin" element={<Admin />} />
            <Route path="/login" element={<Admin />} />
            
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </ProductsContext.Provider>
  );
}

export default App;