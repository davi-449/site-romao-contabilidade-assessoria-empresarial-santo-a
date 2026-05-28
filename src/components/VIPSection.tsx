import { motion } from "framer-motion";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { ImagePlaceholder } from "./ImagePlaceholder";

export function VIPSection() {
  return (
    <section id="diferencial" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="bg-brand-navy rounded-[3rem] p-8 md:p-16 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-gold/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-gold/20 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 bg-brand-gold/20 text-brand-gold px-4 py-2 rounded-full mb-6">
                <ShieldCheck className="w-5 h-5" />
                <span className="text-sm font-bold uppercase tracking-wider">Atendimento Prime</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
                O Padrão Romão de Exclusividade
              </h2>
              
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                Empresários do ABC Paulista exigem mais do que burocracia. Oferecemos um canal direto com nossos sócios, salas de reunião VIP em Santo André com total discrição, e relatórios executivos desenhados especificamente para a sua tomada de decisão.
              </p>
              
              <ul className="space-y-4 mb-10">
                {["Reuniões Estratégicas Mensais", "Auditoria Tributária Preventiva", "Contato Direto 24/7 para Emergências Societárias"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-200">
                    <div className="w-2 h-2 rounded-full bg-brand-gold"></div>
                    {item}
                  </li>
                ))}
              </ul>
              
              <a href="https://wa.me/5511977971030" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-brand-navy bg-brand-gold hover:bg-brand-goldLight font-bold px-8 py-4 rounded-full transition-all duration-300">
                Solicitar Avaliação da Minha Empresa
                <ArrowRight className="w-5 h-5" />
              </a>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="h-[500px] w-full"
            >
              <ImagePlaceholder text="Imagem: Sala de Reunião VIP" className="w-full h-full rounded-3xl shadow-2xl border border-white/10" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}