import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { ImagePlaceholder } from "./ImagePlaceholder";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden bg-brand-navy">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.15),transparent_50%)]"></div>
      
      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-dark mb-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-brand-gold fill-brand-gold" />)}
            </div>
            <span className="text-slate-300 text-sm font-medium">Avaliados em 5 estrelas por empresários</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6">
            Assessoria Contábil de <span className="text-gradient-gold">Alta Performance</span> no ABC Paulista
          </h1>
          
          <p className="text-lg text-slate-300 mb-8 max-w-xl leading-relaxed">
            A Romão Contabilidade transforma dados complexos em estratégias lucrativas para a sua empresa em Santo André. Mais que contadores, somos seus parceiros de crescimento.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="https://wa.me/5511977971030" target="_blank" rel="noreferrer" className="group flex items-center justify-center gap-2 bg-brand-gold hover:bg-brand-goldLight text-brand-navy font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:shadow-[0_0_40px_rgba(212,175,55,0.5)]">
              Agendar Consultoria Estratégica
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative lg:h-[600px] h-[400px] w-full rounded-3xl overflow-hidden glass-dark p-2"
        >
          <div className="w-full h-full bg-slate-800 rounded-2xl relative overflow-hidden">
            <ImagePlaceholder text="Imagem: Reunião Executiva" className="absolute inset-0 w-full h-full" />
          </div>
          
          <div className="absolute -bottom-6 -left-6 glass-dark p-6 rounded-2xl hidden md:block">
            <p className="text-4xl font-serif font-bold text-brand-gold mb-1">+18</p>
            <p className="text-slate-300 text-sm">Empresas transformadas<br/>na região do ABC</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}