import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Carlos M.",
    role: "Diretor Comercial - Santo André",
    content: "A Romão transformou completamente a nossa visão sobre contabilidade. Saímos de um modelo engessado para um planejamento tributário que nos gerou economia de 30% no primeiro ano."
  },
  {
    name: "Ana P.",
    role: "CEO - Indústria no ABC",
    content: "Profissionalismo ímpar. A blindagem patrimonial que estruturaram para nossa família trouxe a paz de espírito que precisávamos para focar apenas na expansão do negócio."
  },
  {
    name: "Roberto V.",
    role: "Sócio Fundador",
    content: "O grande diferencial da Romão é o atendimento. Diferente de outras grandes bancas, aqui eu converso diretamente com os sócios. Recomendo de olhos fechados."
  }
];

export function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 bg-brand-light relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-navy text-sm font-bold tracking-widest uppercase mb-3"
          >
            Nossa Reputação
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif font-bold text-slate-900 leading-tight"
          >
            Confiança Comprovada
          </motion.h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 rounded-3xl shadow-xl relative"
            >
              <Quote className="w-12 h-12 text-brand-gold/20 absolute top-8 right-8" />
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-brand-gold fill-brand-gold" />
                ))}
              </div>
              <p className="text-slate-600 italic mb-8 relative z-10 leading-relaxed">
                "{testimonial.content}"
              </p>
              <div>
                <p className="font-bold text-slate-900">{testimonial.name}</p>
                <p className="text-sm text-brand-navy/70">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}