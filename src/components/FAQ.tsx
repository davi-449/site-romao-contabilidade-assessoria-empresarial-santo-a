import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "A Romão atende empresas fora de Santo André?",
    answer: "Sim. Embora nossa sede física e foco de reuniões presenciais seja no ABC Paulista, atendemos empresas em todo o território nacional, utilizando tecnologia para garantir a mesma proximidade e excelência."
  },
  {
    question: "Como funciona o Planejamento Tributário da Romão?",
    answer: "Iniciamos com uma auditoria completa dos últimos 5 anos da sua empresa, identificando créditos não aproveitados e desenhando o regime tributário mais eficiente, tudo estritamente dentro da lei, focado em maximizar sua margem de lucro."
  },
  {
    question: "Qual o tamanho de empresa ideal para a Romão?",
    answer: "Somos especializados em empresas de médio e grande porte, ou pequenos negócios em fase de forte tração que buscam estruturação de governança corporativa e blindagem patrimonial."
  },
  {
    question: "Como faço para trocar de contador?",
    answer: "O processo é muito mais simples do que parece. Nossa equipe cuida de toda a transição, desde o contato com o antigo profissional até a transferência de responsabilidade técnica, garantindo sigilo e zero interrupção na sua operação."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-brand-navy uppercase mb-3">Dúvidas Frequentes</h2>
          <h3 className="text-4xl font-serif font-bold text-slate-900">Perguntas Comuns</h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-md overflow-hidden border border-slate-100">
              <button
                className="w-full px-8 py-6 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-bold text-slate-800 text-lg">{faq.question}</span>
                {openIndex === index ? (
                  <Minus className="w-5 h-5 text-brand-gold flex-shrink-0" />
                ) : (
                  <Plus className="w-5 h-5 text-brand-navy flex-shrink-0" />
                )}
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-8 pb-6 text-slate-600 leading-relaxed border-t border-slate-50 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}