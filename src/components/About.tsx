import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { ImagePlaceholder } from "./ImagePlaceholder";

export function About() {
  return (
    <section id="sobre" className="py-24 bg-brand-light relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] w-full"
          >
            <div className="absolute inset-0 bg-brand-gold/20 rounded-3xl transform -rotate-3"></div>
            <ImagePlaceholder text="Imagem: Equipe Romão no Escritório" className="absolute inset-0 w-full h-full transform rotate-3 shadow-2xl transition-transform hover:rotate-0 duration-500" />
            
            <div className="absolute -bottom-10 -right-10 bg-brand-navy p-8 rounded-2xl shadow-2xl border border-white/10 hidden md:block">
              <p className="text-5xl font-serif font-bold text-brand-gold mb-2">15+</p>
              <p className="text-slate-300 font-medium">Anos de expertise<br/>em São Paulo</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold tracking-widest text-brand-navy uppercase mb-3">Sobre Nós</h2>
            <h3 className="text-4xl lg:text-5xl font-serif font-bold text-slate-900 mb-6 leading-tight">
              Excelência e Sigilo para o seu Patrimônio
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Com sede em Santo André, a <strong>Romão Contabilidade e Assessoria Empresarial</strong> é referência no ABC Paulista na gestão inteligente de empresas. Não nos limitamos a apurar impostos; desenhamos cenários tributários que multiplicam o caixa e blindam o patrimônio dos nossos clientes.
            </p>
            
            <div className="space-y-4 mb-10">
              {[
                "Planejamento Tributário Personalizado",
                "Gestão Financeira para Alta Renda",
                "Blindagem Patrimonial e Sucessória"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-brand-gold flex-shrink-0" />
                  <span className="text-slate-800 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <a href="https://wa.me/5511977971030" target="_blank" rel="noreferrer" className="inline-block bg-brand-navy hover:bg-slate-800 text-white font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-xl">
              Conheça Nossa Metodologia
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}