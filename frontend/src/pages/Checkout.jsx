import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, ArrowLeft, Truck, MapPin, User, Phone, Hash } from 'lucide-react';

const Checkout = () => {
  const { cartItems, clearCart, totalPrice } = useCart();
  const [orderFinished, setOrderFinished] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    zip: ''
  });

  const handlePayment = (e) => {
    e.preventDefault();


    if (!formData.fullName.trim().includes(' ')) {
      alert("Greška: Molimo unesite puno ime i prezime razdvojene razmakom.");
      return;
    }

    if (!formData.phone.startsWith('06') || formData.phone.length < 9) {
      alert("Greška: Broj telefona mora početi sa '06' i imati najmanje 9 cifara.");
      return;
    }

    if (formData.zip.length !== 5 || isNaN(formData.zip)) {
      alert("Greška: Poštanski broj mora imati tačno 5 cifara (npr. 11000).");
      return;
    }

    setOrderFinished(true);
    clearCart(); 
  };

  if (orderFinished) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center py-20 animate-in zoom-in duration-500 px-4">
        <div className="bg-green-100 dark:bg-green-900/30 p-6 rounded-full mb-6">
          <CheckCircle size={80} className="text-green-500" />
        </div>
        <h1 className="text-4xl font-black dark:text-white mb-4 text-center">Hvala na poverenju!</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-8 text-center max-w-md text-lg">
          Vaša porudžbina je uspešno primljena. <br />
          <span className="font-bold text-slate-800 dark:text-slate-200 uppercase">Plaćanje vršite gotovinom kuriru pri preuzimanju.</span>
        </p>
        <button 
          onClick={() => navigate('/')}
          className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/40 active:scale-95"
        >
          NASTAVI KUPOVINU
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <button 
        onClick={() => navigate('/cart')} 
        className="flex items-center gap-2 text-slate-500 hover:text-blue-600 mb-8 transition-colors font-bold"
      >
        <ArrowLeft size={20} /> Nazad u korpu
      </button>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        <form onSubmit={handlePayment} className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm space-y-6">
            <h2 className="text-2xl font-black dark:text-white mb-2">Podaci za isporuku</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 ml-1">Ime i prezime</label>
                <div className="relative">
                  <User className="absolute left-4 top-3.5 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="Marko Marković" 
                    className="w-full pl-12 p-3.5 rounded-xl border dark:bg-slate-800 dark:border-slate-700 dark:text-white outline-none focus:border-blue-500" 
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    required 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 ml-1">Broj telefona</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-3.5 text-slate-400" size={18} />
                  <input 
                    type="tel" 
                    placeholder="06x xxx xxxx" 
                    className="w-full pl-12 p-3.5 rounded-xl border dark:bg-slate-800 dark:border-slate-700 dark:text-white outline-none focus:border-blue-500" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    required 
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-400 ml-1">Ulica i broj</label>
              <div className="relative">
                <MapPin className="absolute left-4 top-3.5 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Knez Mihailova 1" 
                  className="w-full pl-12 p-3.5 rounded-xl border dark:bg-slate-800 dark:border-slate-700 dark:text-white outline-none focus:border-blue-500" 
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  required 
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 ml-1">Grad</label>
                <input 
                  type="text" 
                  placeholder="Beograd" 
                  className="w-full p-3.5 rounded-xl border dark:bg-slate-800 dark:border-slate-700 dark:text-white outline-none focus:border-blue-500" 
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                  required 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-400 ml-1">Poštanski broj</label>
                <div className="relative">
                  <Hash className="absolute left-4 top-3.5 text-slate-400" size={18} />
                  <input 
                    type="text" 
                    placeholder="11000" 
                    className="w-full pl-12 p-3.5 rounded-xl border dark:bg-slate-800 dark:border-slate-700 dark:text-white outline-none focus:border-blue-500" 
                    value={formData.zip}
                    onChange={(e) => setFormData({...formData, zip: e.target.value})}
                    required 
                  />
                </div>
              </div>
            </div>

            <div className="p-5 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-800 flex items-start gap-4">
              <Truck className="text-blue-600 mt-1" size={24} />
              <div>
                <p className="font-bold dark:text-white">Način plaćanja: Pouzećem</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Plaćate gotovinom kuriru pri isporuci paketa na vašu adresu.</p>
              </div>
            </div>
          </div>

          <button type="submit" className="w-full bg-blue-600 text-white p-5 rounded-[1.5rem] font-black text-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 active:scale-95">
            POTVRDI KUPOVINU (${totalPrice.toFixed(2)})
          </button>
        </form>

        <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-[2rem] h-fit border border-slate-100 dark:border-slate-800 sticky top-24">
          <h3 className="font-bold text-lg mb-6 dark:text-white border-b dark:border-slate-800 pb-4">Rezime korpe</h3>
          <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
            {cartItems.map(item => (
              <div key={item.id} className="flex justify-between items-center gap-4">
                <div className="flex-1">
                  <p className="text-xs font-bold dark:text-white line-clamp-1">{item.title}</p>
                  <p className="text-[10px] text-slate-500">{item.quantity}x ${item.price}</p>
                </div>
                <span className="font-bold dark:text-slate-300 text-xs">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t dark:border-slate-800 space-y-2">
            <div className="flex justify-between items-center text-slate-500 text-sm mb-2">
              <span>Dostava:</span>
              <span className="text-green-500 font-bold uppercase">Besplatna</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold dark:text-white">Ukupno:</span>
              <span className="font-black text-2xl text-blue-600">${totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Checkout;