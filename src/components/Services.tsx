import { motion } from "framer-motion";
import { Briefcase, FileSpreadsheet, Scale, TrendingUp } from "lucide-react";

const services = [
  {
    icon: <Briefcase className="w-8 h-8" />,
    title: "Assessoria Empresarial Completa",
    description: "Reestruturação societária, análise de viabilidade e gestão administrativa focada na maximização de resultados para empresas em expansão no ABC."
  },
  {
    icon: <Scale className="w-8 h-8" />,
    title: "Planejamento Tributário Estratégico",
    description: "Estudo aprofundado do seu modelo de negócio para garantir a menor carga tributária possível dentro da estrita legalidade."
  },
  {
    icon: <FileSpreadsheet className="w-8 h-8" />,
    title: "Contabilidade Consultiva",
    description: "Demonstrativos em tempo real e dashboards financeiros para embasar decisões da diretoria, fugindo do modelo contábil tradicional."
  },
  {
    icon: <TrendingUp className="w-8 h-8" />,
    title: "BPO Financeiro Avançado",
    description: "Terceirização de alto nível do seu departamento financeiro. Focamos no seu caixa enquanto você foca na expansão do seu negócio."
  }
];

export function Services() {
  return (
    <section id="serviços" className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(212,175,55,0.1),transparent_50%)]"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-gold text-sm font-bold tracking-widest uppercase mb-3"
          >
            Nossas Soluções
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight"
          >
            Inteligência Financeira para Negócios de Sucesso
          </motion.h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-dark p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300 group"
            >
              <div className="w-16 h-16 rounded-2xl bg-brand-gold/10 flex items-center justify-center text-brand-gold mb-6 group-hover:bg-brand-gold group-hover:text-brand-navy transition-colors duration-300">
                {service.icon}
              </div>
              <h4 className="text-xl font-serif font-bold text-white mb-4">{service.title}</h4>
              <p className="text-slate-400 leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}