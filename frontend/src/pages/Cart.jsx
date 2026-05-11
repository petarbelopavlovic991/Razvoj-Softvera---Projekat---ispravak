import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cartItems, addToCart, decreaseQuantity, removeFromCart, totalPrice } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="bg-slate-100 dark:bg-slate-900 p-8 rounded-full mb-6 border border-slate-200 dark:border-slate-800">
          <ShoppingBag size={64} className="text-slate-400" />
        </div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-2 uppercase">Korpa je prazna</h2>
        <p className="text-slate-500 mb-8 max-w-xs">Vaša lista za kupovinu trenutno nema nijedan proizvod.</p>
        <Link to="/" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-500/30">
          Nazad u prodavnicu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-10">
        <Link to="/" className="p-3 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors border border-slate-200 dark:border-slate-800">
          <ArrowLeft size={20} className="dark:text-white" />
        </Link>
        <h1 className="text-3xl font-black text-slate-900 dark:text-white uppercase italic">Pregled <span className="text-blue-600">Korpe</span></h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="flex flex-wrap sm:flex-nowrap items-center gap-6 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm transition-all hover:border-blue-500/30">
              <img src={item.image} alt={item.title} className="w-24 h-24 object-contain bg-slate-50 dark:bg-slate-800 rounded-2xl p-2" />
              
              <div className="flex-grow">
                <h3 className="font-bold text-slate-900 dark:text-white text-lg leading-tight mb-1">{item.title}</h3>
                <p className="text-blue-600 font-black text-xl">${item.price}</p>
              </div>

              <div className="flex items-center gap-4 bg-slate-100 dark:bg-slate-800 p-2 rounded-2xl">
                <button 
                  onClick={() => decreaseQuantity(item.id)}
                  className="p-2 hover:bg-white dark:hover:bg-slate-700 rounded-xl transition-all dark:text-white shadow-sm"
                >
                  <Minus size={18} />
                </button>
                <span className="font-black text-lg w-6 text-center dark:text-white">{item.quantity}</span>
                <button 
                  onClick={() => addToCart(item)}
                  className="p-2 hover:bg-white dark:hover:bg-slate-700 rounded-xl transition-all dark:text-white shadow-sm"
                >
                  <Plus size={18} />
                </button>
              </div>

              <button 
                onClick={() => removeFromCart(item.id)}
                className="p-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-2xl transition-colors"
              >
                <Trash2 size={24} />
              </button>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 h-fit shadow-xl sticky top-24">
          <h3 className="text-xl font-black dark:text-white border-b border-slate-100 dark:border-slate-800 pb-6 mb-6 uppercase tracking-tight">Rezime narudžbine</h3>
          
          <div className="space-y-4 mb-8">
            <div className="flex justify-between text-slate-500 font-medium">
              <span>Broj artikala:</span>
              <span className="text-slate-900 dark:text-white font-bold">{cartItems.length}</span>
            </div>
            <div className="flex justify-between text-slate-500 font-medium">
              <span>Dostava:</span>
              <span className="text-green-500 font-bold uppercase text-xs">Besplatna</span>
            </div>
            <div className="h-px bg-slate-100 dark:bg-slate-800 my-4"></div>
            <div className="flex justify-between items-end">
              <span className="text-slate-900 dark:text-white font-black text-lg">UKUPNO:</span>
              <span className="text-3xl font-black text-blue-600">${totalPrice.toLocaleString()}</span>
            </div>
          </div>

          <Link 
            to="/checkout" 
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-blue-500/30 transition-all active:scale-95 flex justify-center items-center"
          >
            Idi na plaćanje
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;