import { Link } from 'react-router-dom';
import { ShoppingCart, User, Sun, Moon } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = ({ darkMode, setDarkMode }) => {
  const { cartCount } = useCart();
  
  const isAdmin = localStorage.getItem('isAdmin') === 'true';

  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 transition-colors duration-300">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        
        <Link to="/" className="text-xl font-black tracking-tighter dark:text-white group">
          TECH<span className="text-blue-600 group-hover:text-blue-500 transition-colors">SHOP</span>
        </Link>

        <div className="flex items-center gap-1 md:gap-3">
          
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all active:scale-95"
            title="Promeni temu"
          >
            {darkMode ? (
              <Sun size={20} className="text-yellow-400" />
            ) : (
              <Moon size={20} className="text-slate-600" />
            )}
          </button>

          <Link 
            to={isAdmin ? "/admin" : "/login"} 
            className={`p-2.5 rounded-xl transition-all active:scale-95 ${
              isAdmin 
                ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 shadow-sm' 
                : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
            title={isAdmin ? "Idi na Admin Panel" : "Prijava"}
          >
            <User size={20} strokeWidth={isAdmin ? 2.5 : 2} />
          </Link>

          <Link 
            to="/cart" 
            className="relative p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all active:scale-95"
          >
            <ShoppingCart size={20} className="text-slate-600 dark:text-slate-400" />
            
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 bg-blue-600 text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white dark:border-slate-950 animate-in zoom-in">
                {cartCount}
              </span>
            )}
          </Link>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;