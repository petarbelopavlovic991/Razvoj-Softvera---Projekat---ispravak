import { useContext } from 'react';
import { ProductsContext } from '../App';
import ProductCard from '../components/ProductCard';

const Home = () => {
  // Uzimamo proizvode, stanje učitavanja i greške iz globalnog konteksta
  const { products, loading, error } = useContext(ProductsContext);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-24 text-slate-500 font-bold tracking-wide animate-pulse">
        Učitavanje TechShop proizvoda... 🚀
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20 text-red-500 font-bold">
        Greška: {error} ❌ <br />
        <span className="text-sm font-normal text-slate-400">Proveri da li ti je Docker backend upaljen.</span>
      </div>
    );
  }

  return (
    <div className="space-y-10 py-6">
      {/* Naslov prodavnice */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight">
          Svi Proizvodi
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          Pregledajte našu aktuelnu ponudu tech komponenti sa baze podataka.
        </p>
      </div>

      {/* Grid sa karticama proizvoda */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Poruka ako je baza potpuno prazna */}
      {products.length === 0 && (
        <div className="text-center py-20 text-slate-400 font-medium">
          Trenutno nema nijednog proizvoda u bazi podataka. Otvorite Admin panel da dodate prvi! 📦
        </div>
      )}
    </div>
  );
};

export default Home;