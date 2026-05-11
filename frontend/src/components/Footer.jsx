import { Monitor, Github, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 pt-12 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Monitor className="text-blue-600" size={24} />
              <span className="text-xl font-black uppercase italic dark:text-white">Tech<span className="text-blue-600">Shop</span></span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm">
              Tvoja destinacija za premium hardver. Sklapamo tvoje snove od 2024. godine.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 dark:text-white">Prodavnica</h4>
            <ul className="text-slate-500 space-y-2 text-sm">
              <li>Grafičke kartice</li>
              <li>Procesori</li>
              <li>Monitori</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 dark:text-white">Podrška</h4>
            <ul className="text-slate-500 space-y-2 text-sm">
              <li>Kontakt</li>
              <li>Dostava</li>
              <li>Reklamacije</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-slate-100 dark:border-slate-900 pt-8 flex flex-col md:row justify-between items-center gap-4">
          <p className="text-slate-400 text-xs">© 2026 TechShop. Sva prava zadržana.</p>
          <div className="flex gap-4 text-slate-400">
            <Instagram size={20} /> <Twitter size={20} /> <Github size={20} />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;