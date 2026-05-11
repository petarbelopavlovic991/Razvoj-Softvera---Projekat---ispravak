import { useCart } from '../context/CartContext';
import { Plus, Eye } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { addToCart, openModal } = useCart();

  return (
    <div className="group bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 p-5 transition-all hover:shadow-2xl hover:shadow-blue-500/10">
      <div 
        className="relative overflow-hidden rounded-2xl mb-4 cursor-pointer"
        onClick={() => openModal(product)}
      >
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-48 object-cover transition-transform group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <Eye className="text-white" size={32} />
        </div>
      </div>

      <div onClick={() => openModal(product)} className="cursor-pointer">
        <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">{product.category}</span>
        <h3 className="font-bold dark:text-white text-lg line-clamp-1 mb-1">{product.title}</h3>
        <p className="text-2xl font-black dark:text-white mb-4">${product.price}</p>
      </div>

      <button 
        onClick={(e) => {
          e.stopPropagation(); 
          addToCart(product);
        }}
        className="w-full bg-slate-100 dark:bg-slate-800 dark:text-white p-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-600 hover:text-white transition-all active:scale-95"
      >
        <Plus size={20} /> Dodaj u korpu
      </button>
    </div>
  );
};

export default ProductCard;