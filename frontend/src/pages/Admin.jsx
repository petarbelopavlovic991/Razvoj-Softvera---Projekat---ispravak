import { useState, useEffect } from 'react';
import { Trash2, Lock, Plus, Package, Image as ImageIcon, Type, DollarSign, AlignLeft } from 'lucide-react';

const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('isAdmin') === 'true');
  const [password, setPassword] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newProduct, setNewProduct] = useState({
    title: '',
    price: '',
    image: '',
    category: 'gpu',
    description: ''
  });

  useEffect(() => {
    if (isLoggedIn) {
      fetch('http://127.0.0.1:5000/api/products')
        .then(res => res.json())
        .then(data => {
          setProducts(data);
          setLoading(false);
        });
    }
  }, [isLoggedIn]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123') {
      localStorage.setItem('isAdmin', 'true');
      setIsLoggedIn(true);
      window.location.reload();
    } else {
      alert('Pogrešna šifra!');
    }
  };

  const addProduct = (e) => {
    e.preventDefault();
    fetch('http://127.0.0.1:5000/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newProduct)
    })
    .then(res => res.json())
    .then(data => {
      setProducts([...products, data]); 
      setNewProduct({ title: '', price: '', image: '', category: 'gpu', description: '' }); 
      alert("Proizvod uspešno dodat!");
    });
  };

  const deleteProduct = (id) => {
    if (window.confirm('Obriši ovaj proizvod?')) {
      fetch(`http://127.0.0.1:5000/api/products/${id}`, { method: 'DELETE' })
        .then(() => setProducts(products.filter(p => p.id !== id)));
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <form onSubmit={handleLogin} className="bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] shadow-2xl border dark:border-slate-800 w-full max-w-md text-center">
          <div className="bg-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 rotate-12">
            <Lock className="text-white -rotate-12" size={30} />
          </div>
          <h2 className="text-2xl font-black mb-6 dark:text-white uppercase tracking-widest">Admin Panel</h2>
          <input 
            type="password" 
            className="w-full p-4 rounded-xl border-2 dark:bg-slate-950 dark:border-slate-800 dark:text-white outline-none mb-4 focus:border-blue-600 transition-all text-center"
            placeholder="Lozinka"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className="w-full bg-blue-600 text-white p-4 rounded-xl font-bold hover:bg-blue-700 transition-all">PRIJAVI SE</button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 space-y-12 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-5xl font-black dark:text-white tracking-tighter italic uppercase">Admin Centar</h1>
          <p className="text-slate-500 font-bold text-xs mt-1 uppercase tracking-widest text-blue-600">Upravljanje prodavnicom</p>
        </div>
        <button onClick={() => { localStorage.removeItem('isAdmin'); window.location.reload(); }} className="text-xs font-bold text-red-500 hover:underline">Odjavi se</button>
      </div>

      <div className="bg-white dark:bg-slate-900 p-8 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm">
        <h2 className="text-2xl font-black dark:text-white mb-8 flex items-center gap-3">
          <Plus className="bg-blue-600 text-white rounded-lg p-1" size={28} /> Dodaj Novi Proizvod
        </h2>
        <form onSubmit={addProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="relative">
              <Type className="absolute left-4 top-4 text-slate-400" size={18} />
              <input type="text" placeholder="Naziv proizvoda" className="w-full pl-12 p-4 rounded-2xl border dark:bg-slate-800 dark:border-slate-700 dark:text-white outline-none focus:border-blue-500" value={newProduct.title} onChange={(e) => setNewProduct({...newProduct, title: e.target.value})} required />
            </div>
            <div className="relative">
              <DollarSign className="absolute left-4 top-4 text-slate-400" size={18} />
              <input type="number" placeholder="Cena (npr. 599)" className="w-full pl-12 p-4 rounded-2xl border dark:bg-slate-800 dark:border-slate-700 dark:text-white outline-none focus:border-blue-500" value={newProduct.price} onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} required />
            </div>
            <select className="w-full p-4 rounded-2xl border dark:bg-slate-800 dark:border-slate-700 dark:text-white outline-none focus:border-blue-500 appearance-none" value={newProduct.category} onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}>
              <option value="gpu">Grafičke kartice</option>
              <option value="cpu">Procesori</option>
              <option value="ram">Memorija</option>
              <option value="monitor">Monitori</option>
            </select>
          </div>
          <div className="space-y-4">
            <div className="relative">
              <ImageIcon className="absolute left-4 top-4 text-slate-400" size={18} />
              <input type="text" placeholder="URL Slike (npr. https://...)" className="w-full pl-12 p-4 rounded-2xl border dark:bg-slate-800 dark:border-slate-700 dark:text-white outline-none focus:border-blue-500" value={newProduct.image} onChange={(e) => setNewProduct({...newProduct, image: e.target.value})} required />
            </div>
            <div className="relative">
              <AlignLeft className="absolute left-4 top-4 text-slate-400" size={18} />
              <textarea placeholder="Opis proizvoda..." className="w-full pl-12 p-4 rounded-2xl border dark:bg-slate-800 dark:border-slate-700 dark:text-white outline-none focus:border-blue-500 h-[115px] resize-none" value={newProduct.description} onChange={(e) => setNewProduct({...newProduct, description: e.target.value})} required></textarea>
            </div>
          </div>
          <button type="submit" className="md:col-span-2 bg-blue-600 text-white p-5 rounded-2xl font-black text-lg hover:bg-blue-700 shadow-xl shadow-blue-500/20 active:scale-95 transition-all">SNIMI PROIZVOD U BAZU</button>
        </form>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border dark:border-slate-800 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-slate-800/50">
            <tr>
              <th className="p-6 text-xs font-black uppercase text-slate-400">Proizvod</th>
              <th className="p-6 text-xs font-black uppercase text-slate-400">Cena</th>
              <th className="p-6 text-xs font-black uppercase text-slate-400 text-right">Akcija</th>
            </tr>
          </thead>
          <tbody className="divide-y dark:divide-slate-800">
            {products.map(p => (
              <tr key={p.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                <td className="p-6 flex items-center gap-4">
                  <img src={p.image} className="w-12 h-12 object-cover rounded-xl" alt="" />
                  <span className="font-bold dark:text-white">{p.title}</span>
                </td>
                <td className="p-6 font-black dark:text-white text-blue-600">${p.price}</td>
                <td className="p-6 text-right">
                  <button onClick={() => deleteProduct(p.id)} className="p-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all">
                    <Trash2 size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Admin;