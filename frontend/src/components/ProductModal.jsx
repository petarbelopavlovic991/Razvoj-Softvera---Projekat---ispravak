import { useCart } from '../context/CartContext';
import { X, ShoppingCart, Shield, Truck, Zap } from 'lucide-react';

const ProductModal = () => {
  const { selectedProduct, closeModal, addToCart } = useCart();

  if (!selectedProduct) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-300" 
        onClick={closeModal}
      ></div>

      <div className="relative bg-white dark:bg-slate-900 w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[3rem] shadow-2xl flex flex-col md:flex-row animate-in zoom-in duration-300 border border-slate-200 dark:border-slate-800">
        
        <button 
          onClick={closeModal} 
          className="absolute top-6 right-6 p-3 bg-slate-100 dark:bg-slate-800 rounded-full dark:text-white z-10 hover:bg-red-500 hover:text-white transition-all"
        >
          <X size={20} />
        </button>

        <div className="md:w-1/2 p-8 flex items-center justify-center bg-slate-50 dark:bg-slate-800/30">
          <img 
            src={selectedProduct.image} 
            alt={selectedProduct.title} 
            className="max-h-[400px] object-contain drop-shadow-2xl" 
          />
        </div>

        <div className="md:w-1/2 p-8 md:p-14 flex flex-col justify-center">
          <span className="bg-blue-600 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase w-fit">
            {selectedProduct.category}
          </span>
          <h2 className="text-4xl font-black dark:text-white mt-4 leading-tight">
            {selectedProduct.title}
          </h2>
          <p className="text-4xl font-black text-blue-600 mt-4">${selectedProduct.price}</p>

          <div className="my-8 space-y-4">
            <h4 className="font-black dark:text-white text-lg flex items-center gap-2">
              <Zap size={20} className="text-yellow-500 fill-yellow-500" /> Opis proizvoda
            </h4>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              {selectedProduct.description || "Vrhunski kvalitet i performanse. Ovaj model je pažljivo odabran da zadovolji potrebe najzahtevnijih korisnika."}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8 pt-6 border-t dark:border-slate-800">
            <div className="flex items-center gap-3 text-[11px] font-black dark:text-slate-300 uppercase">
              <Shield className="text-blue-500" size={20} /> 2 Godine Garancije
            </div>
            <div className="flex items-center gap-3 text-[11px] font-black dark:text-slate-300 uppercase">
              <Truck className="text-blue-500" size={20} /> Dostava 24/48h
            </div>
          </div>

          <button 
            onClick={() => {
              addToCart(selectedProduct);
              closeModal();
            }}
            className="w-full bg-blue-600 text-white p-6 rounded-[2rem] font-black text-xl hover:bg-blue-700 shadow-xl shadow-blue-500/30 flex items-center justify-center gap-4 active:scale-95 transition-all"
          >
            <ShoppingCart size={24} /> DODAJ U KORPU
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;