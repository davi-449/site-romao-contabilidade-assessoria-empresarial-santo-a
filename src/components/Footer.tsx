import { TrendingUp, MapPin, Phone, Instagram, Linkedin } from "lucide-react";
import { GoogleMap } from "./GoogleMap";

export function Footer() {
  return (
    <footer id="contato" className="bg-brand-navy pt-24 pb-12 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-gold to-transparent opacity-50"></div>
      
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <TrendingUp className="text-brand-gold w-10 h-10" />
              <span className="font-serif font-bold text-3xl text-white tracking-wider">ROMÃO</span>
            </div>
            <p className="text-slate-400 text-lg mb-10 max-w-md leading-relaxed">
              Elevando o padrão da contabilidade e assessoria empresarial no ABC Paulista. Resultados sólidos para quem não tem tempo a perder.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-white font-bold">Endereço Exclusivo</p>
                  <p className="text-slate-400">Santo André | ABC - SP<br/>(Atendimento sob agendamento)</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-brand-gold/10 flex items-center justify-center text-brand-gold flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-white font-bold">WhatsApp / Telefone</p>
                  <a href="https://wa.me/5511977971030" className="text-slate-400 hover:text-brand-gold transition-colors">
                    (11) 97797-1030
                  </a>
                </div>
              </div>
            </div>
            
            <div className="mt-10 flex gap-4">
              <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-slate-300 hover:bg-brand-gold hover:text-brand-navy hover:border-brand-gold transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-slate-300 hover:bg-brand-gold hover:text-brand-navy hover:border-brand-gold transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-2xl font-serif font-bold text-white mb-8">Nossa Localização</h4>
            <GoogleMap />
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Romão Contabilidade. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-brand-gold transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}