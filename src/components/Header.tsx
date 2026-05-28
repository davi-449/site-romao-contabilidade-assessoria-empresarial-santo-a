import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, TrendingUp } from "lucide-react";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-brand-navy/90 backdrop-blur-md py-4 shadow-xl border-b border-white/10" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className="text-brand-gold w-8 h-8" />
          <span className={`font-serif font-bold text-xl tracking-wider ${scrolled ? 'text-white' : 'text-brand-navy lg:text-white'}`}>ROMÃO</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {['Serviços', 'Diferencial', 'Depoimentos', 'Contato'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className={`text-sm font-medium tracking-wide hover:text-brand-gold transition-colors ${scrolled ? 'text-slate-300' : 'text-slate-200'}`}>
              {item}
            </a>
          ))}
          <a href="https://wa.me/5511977971030" target="_blank" rel="noreferrer" className="bg-brand-gold hover:bg-brand-goldLight text-brand-navy font-semibold px-6 py-2.5 rounded-full transition-all duration-300 shadow-lg shadow-brand-gold/30 hover:shadow-brand-gold/50">
            Falar com Especialista
          </a>
        </nav>

        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-brand-navy border-t border-white/10 p-6 flex flex-col gap-4 shadow-2xl">
          {['Serviços', 'Diferencial', 'Depoimentos', 'Contato'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsOpen(false)} className="text-slate-300 font-medium text-lg">
              {item}
            </a>
          ))}
          <a href="https://wa.me/5511977971030" className="bg-brand-gold text-brand-navy font-semibold px-6 py-3 rounded-xl text-center mt-4">
            Falar com Especialista
          </a>
        </div>
      )}
    </motion.header>
  );
}