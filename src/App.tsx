/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Target, 
  Zap, 
  MapPin, 
  Star, 
  ArrowRight, 
  TrendingUp,
  Layout,
  Workflow,
  Smile,
  ShieldCheck,
  Network,
  ChevronLeft,
  ChevronRight,
  Globe,
  Rocket,
  Shield,
  Briefcase
} from 'lucide-react';

// --- Types ---
interface City {
  name: string;
  date: string;
  accent: string;
  location: string;
}

interface FeatureCard {
  title: string;
  description: string;
  icon: ReactNode;
}

// --- Data ---
const CITIES: City[] = [
  { name: 'Curitiba', date: '14 de março de 2025', location: 'PR', accent: 'from-blue-500 to-blue-600' },
  { name: 'Rio de Janeiro', date: '20 de março de 2025', location: 'RJ', accent: 'from-pink-500 to-pink-600' },
  { name: 'Campinas', date: '22 de março de 2025', location: 'SP', accent: 'from-orange-500 to-orange-600' },
  { name: 'Brasília', date: '29 de março de 2025', location: 'DF', accent: 'from-emerald-500 to-emerald-600' },
];

const PHILOSOPHY_POINTS: FeatureCard[] = [
  {
    title: 'Conteúdo 100% Prático',
    description: 'Focado em resultados reais, eliminando teorias vazias. Você sai com um plano de ação pronto para ser implementado no dia seguinte.',
    icon: <Rocket className="w-6 h-6" />
  },
  {
    title: 'Metodologia Validada',
    description: 'Processos testados em centenas de agências de sucesso. Sem "achismo", apenas o que gera escala e previsibilidade comercial.',
    icon: <Shield className="w-6 h-6" />
  },
  {
    title: 'Networking de Alto Nível',
    description: 'Conecte-se com outros tomadores de decisão. Melhore sua rede de contatos com quem compartilha os mesmos desafios que você.',
    icon: <Briefcase className="w-6 h-6" />
  }
];

const CURRICULUM: FeatureCard[] = [
  {
    title: 'Plano de Crescimento',
    description: 'As 4 fases críticas para escalar sua agência com segurança e lucro.',
    icon: <TrendingUp className="w-8 h-8 text-orange-500" />
  },
  {
    title: 'Gestão Estratégica',
    description: 'Alinhamento de todas as áreas para uma operação autogerenciável.',
    icon: <Layout className="w-8 h-8 text-orange-500" />
  },
  {
    title: 'Vendas e Processos',
    description: 'Máquina comercial estruturada para não depender exclusivamente do dono.',
    icon: <Workflow className="w-8 h-8 text-orange-500" />
  },
  {
    title: 'Aquisição Recorrente',
    description: 'Canais de tração constantes para garantir fluxo de caixa saudável.',
    icon: <Users className="w-8 h-8 text-orange-500" />
  },
  {
    title: 'Onboarding e Entrega',
    description: 'Sistemas que mantêm a qualidade alta enquanto a demanda escala.',
    icon: <Zap className="w-8 h-8 text-orange-500" />
  },
  {
    title: 'Retenção e LTV',
    description: 'Estratégias de satisfação para manter bons clientes por muito mais tempo.',
    icon: <Smile className="w-8 h-8 text-orange-500" />
  }
];

// --- Animation Configs ---
const FADE_UP = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 1, ease: [0.23, 1, 0.32, 1] }
};

const STAGGER_CONTAINER = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } },
  viewport: { once: true }
};

// --- Components ---

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 4, hours: 22, minutes: 19, seconds: 3 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-3">
      {Object.entries(timeLeft).map(([label, value]) => (
        <div key={label} className="flex flex-col items-center">
          <div className="font-mono bg-white/5 border border-white/10 rounded-lg w-12 h-14 flex items-center justify-center text-xl font-bold shadow-inner">
            {value.toString().padStart(2, '0')}
          </div>
          <span className="text-[9px] uppercase font-bold tracking-widest mt-1.5 opacity-40">
            {label.substring(0, 3)}
          </span>
        </div>
      ))}
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-orange-500/30 selection:text-white overflow-x-hidden">
      
      {/* Dynamic Header Banner */}
      <header className="sticky top-0 z-[100] border-b border-white/[0.08] bg-[#050505]/80 backdrop-blur-2xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-8">
            <div className="hidden lg:block text-xs font-black uppercase tracking-[0.2em] opacity-40">A pré-venda abre em</div>
            <Countdown />
          </div>
          <button className="relative group w-full md:w-auto px-8 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm uppercase tracking-wider rounded-full transition-all duration-300 emerald-glow overflow-hidden">
            <span className="relative z-10 flex items-center justify-center gap-2">
              Garantir Acesso Antecipado
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-40 overflow-hidden">
        {/* Modern Aura Background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[140%] aspect-[16/9] opacity-[0.15] bg-[radial-gradient(ellipse_at_center,theme(colors.orange.500)_0%,transparent_70%)] blur-[100px] pointer-events-none" />
        <div className="absolute inset-0 z-0 overflow-hidden opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop" 
            className="w-full h-full object-cover grayscale mix-blend-overlay"
            alt=""
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/0 via-[#050505]/80 to-[#050505]" />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8 text-xs font-bold uppercase tracking-widest text-orange-500 border-orange-500/20"
            >
              <Globe className="w-3.5 h-3.5" />
              Workshop Presencial 2025
            </motion.div>

            <motion.h1 
              {...FADE_UP}
              className="font-display text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-[0.95] tracking-tightest"
            >
              Acelere sua agência para os <br />
              <span className="text-gradient drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">7 dígitos de faturamento</span>
            </motion.h1>

            <motion.p 
              {...FADE_UP}
              transition={{ ...FADE_UP.transition, delay: 0.2 }}
              className="text-lg md:text-xl text-white/50 mb-12 max-w-2xl mx-auto font-medium"
            >
              Acesse a metodologia testada em mais de 3.000 agências. Um plano de execução pura para você parar de apagar incêndios e começar a lucrar de verdade.
            </motion.p>

            <motion.div 
              {...FADE_UP}
              transition={{ ...FADE_UP.transition, delay: 0.4 }}
              className="flex flex-col items-center gap-8"
            >
              <div className="relative group">
                <div className="absolute -inset-1 bg-emerald-500/30 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100" />
                <button className="relative px-12 py-6 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xl md:text-2xl rounded-2xl transition-all shadow-xl hover:-translate-y-1 active:translate-y-0.5">
                  ENTRAR NO GRUPO VIP
                </button>
              </div>

              <div className="flex items-center gap-4 py-3 px-6 glass-card rounded-2xl border-white/5">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-[#050505] bg-gray-800 flex items-center justify-center text-[10px] font-bold">
                      <Users className="w-4 h-4 opacity-40" />
                    </div>
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-[#050505] bg-orange-600 flex items-center justify-center text-[10px] font-black">
                    +3k
                  </div>
                </div>
                <div className="h-6 w-px bg-white/10" />
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                  <span className="text-sm font-bold text-white/80">Avaliação 4.9/5 pelas agências</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Cities Section */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6">
          <header className="mb-20 text-center md:text-left flex flex-col md:flex-row items-end justify-between gap-8">
            <div className="max-w-2xl">
              <h3 className="text-orange-500 font-bold uppercase tracking-[0.3em] text-sm mb-4">Tour de Impacto</h3>
              <h2 className="font-display text-4xl md:text-6xl font-black tracking-tight">Próximos Destinos</h2>
            </div>
            <div className="hidden md:flex gap-4">
              <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </header>

          <motion.div 
            variants={STAGGER_CONTAINER}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {CITIES.map((city, idx) => (
              <motion.div 
                key={city.name}
                variants={FADE_UP}
                className="group relative h-[420px] rounded-[32px] overflow-hidden glass-card border-white/10 hover:border-white/30 transition-all duration-500"
              >
                <div className={`absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r ${city.accent}`} />
                
                <div className="absolute top-10 right-10 opacity-5 group-hover:opacity-10 transition-opacity">
                  <MapPin className="w-32 h-32 rotate-12" />
                </div>

                <div className="absolute inset-0 p-10 flex flex-col justify-end">
                  <div className="mb-8">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-orange-500 mb-2 block italic opacity-60">Passaporte Confirmado</span>
                    <h4 className="font-display text-4xl font-black group-hover:scale-105 origin-left transition-transform duration-500">{city.name}</h4>
                    <span className="text-sm font-bold text-white/40 mb-6 block tracking-widest">{city.location} • BRASIL</span>
                  </div>

                  <div className="pt-6 border-t border-white/10">
                    <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest">
                      <span className="opacity-40">Data do Evento</span>
                      <span className="text-orange-500">{city.date}</span>
                    </div>
                  </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-full py-3 bg-white text-black font-black text-[10px] uppercase tracking-widest rounded-xl translate-y-4 group-hover:translate-y-0 transition-transform">
                    Solicitar Convite
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="mt-24 flex flex-col items-center gap-6">
            <button className="px-10 py-5 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xl rounded-2xl shadow-xl transition-all hover:scale-[1.02]">
              RESERVAR MEU LUGAR NO GRUPO VIP
            </button>
            <div className="flex items-center gap-3 px-6 py-2 bg-orange-500/5 rounded-full border border-orange-500/20 text-[10px] font-black uppercase tracking-[0.2em] text-orange-500">
              <ShieldCheck className="w-4 h-4" />
              Últimas vagas disponíveis por cidade
            </div>
          </div>
        </div>
      </section>

      {/* Difference Section */}
      <section className="py-32 bg-[#0a0a0a]">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div {...FADE_UP} className="space-y-8">
              <div className="space-y-2">
                <span className="text-xs font-black text-orange-500 uppercase tracking-widest block">O Grande Diferencial</span>
                <h2 className="font-display text-4xl md:text-6xl font-black leading-tight">
                  Não é um evento. <br />
                  É um <span className="text-gradient">pilar de escala</span>.
                </h2>
              </div>
              <p className="text-lg text-white/50 leading-relaxed font-medium">
                Enquanto o mercado se perde em lives e cursos gravados que nunca são acessados, nós priorizamos o contato direto, a troca estratégica e a implementação imediata.
              </p>
              
              <div className="grid gap-6">
                {PHILOSOPHY_POINTS.map((point) => (
                  <div key={point.title} className="flex gap-6 p-6 rounded-3xl glass-card border-white/5 group hover:bg-white/[0.05] transition-colors">
                    <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-500 border border-orange-500/20 shrink-0 group-hover:scale-110 transition-transform">
                      {point.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-black mb-1">{point.title}</h4>
                      <p className="text-sm text-white/40 leading-relaxed">{point.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="relative aspect-square md:aspect-auto md:h-[600px] rounded-[48px] overflow-hidden group"
            >
              <img 
                src="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2012&auto=format&fit=crop" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[2s]"
                alt="Workshop experience"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent" />
              <div className="absolute bottom-12 left-12 right-12">
                <div className="p-8 glass-card rounded-[32px] border-white/10 border-l-4 border-l-emerald-500">
                  <div className="flex items-center gap-2 mb-4">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-emerald-500 text-emerald-500" />)}
                  </div>
                  <p className="text-xl font-medium italic mb-4 leading-relaxed">
                    "O melhor investimento que fiz na minha agência. Em 3 meses após o workshop, dobramos nosso faturamento mensal."
                  </p>
                  <p className="text-sm font-black uppercase tracking-widest text-emerald-500">Caio Rezende • CEO Agência X</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Grid Curriculum */}
      <section className="py-40 bg-white text-black selection:bg-orange-500/20 selection:text-orange-950">
        <div className="container mx-auto px-6 text-center">
          <motion.div {...FADE_UP} className="max-w-4xl mx-auto mb-24">
            <h2 className="font-display text-4xl md:text-7xl font-black mb-8 leading-none tracking-tight">
              A estrutura completa para <br/> a sua <span className="text-orange-500 underline decoration-8 underline-offset-8">nova fase</span>.
            </h2>
            <p className="text-lg md:text-xl text-black/50 font-medium">
              Não existe atalho, existe método. Você aprenderá como gerir cada centímetro da sua operação com foco em escala acelerada.
            </p>
          </motion.div>

          <motion.div 
            variants={STAGGER_CONTAINER}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 max-w-6xl mx-auto"
          >
            {CURRICULUM.map((item, idx) => (
              <motion.div
                key={idx}
                variants={FADE_UP}
                className="text-left group"
              >
                <div className="mb-6 w-16 h-16 rounded-2xl bg-black/[0.03] border border-black/[0.08] flex items-center justify-center transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white group-hover:scale-110 group-hover:rotate-3 shadow-sm">
                  {item.icon}
                </div>
                <h4 className="text-2xl font-black mb-3 tracking-tight group-hover:text-orange-500 transition-colors">{item.title}</h4>
                <p className="text-black/60 leading-relaxed font-medium">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div {...FADE_UP} className="mt-32">
             <button className="relative px-16 py-8 bg-black text-white font-black text-2xl rounded-[32px] overflow-hidden group shadow-2xl transition-all hover:scale-[1.05] active:scale-95">
                <span className="relative z-10">GARANTIR PRIORIDADE NA PRÉ-VENDA</span>
                <div className="absolute inset-0 bg-orange-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
             </button>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-40 bg-[#050505] overflow-hidden">
        <div className="container mx-auto px-6 text-center">
          <motion.h2 {...FADE_UP} className="font-display text-4xl md:text-6xl font-black mb-24 tracking-tighter">
            Momentos das <span className="text-orange-500 italic">edtechs mundiais</span>
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div 
              {...FADE_UP}
              className="group relative h-[400px] rounded-[48px] overflow-hidden border border-white/5"
            >
              <img 
                src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=2070&auto=format&fit=crop" 
                className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                alt=""
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-10 left-10 text-left">
                <span className="px-4 py-1.5 rounded-full bg-orange-600 text-white text-[10px] font-black uppercase tracking-widest">Edição São Paulo</span>
              </div>
            </motion.div>
            
            <motion.div 
               {...FADE_UP}
               transition={{ ...FADE_UP.transition, delay: 0.2 }}
               className="group relative h-[400px] rounded-[48px] overflow-hidden border border-white/5"
            >
              <img 
                src="https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop" 
                className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
                alt=""
              />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
               <div className="absolute bottom-10 left-10 text-left">
                <span className="px-4 py-1.5 rounded-full bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest">Edição Curitiba</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-black border-t border-white/[0.05]">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12 opacity-40">
          <div className="flex flex-col items-center md:items-start gap-4">
             <div className="font-display text-2xl font-black uppercase tracking-tightest">AGL<span className="text-orange-500">.</span></div>
             <p className="text-xs font-medium max-w-xs text-center md:text-left italic">
                O maior movimento de donos de agência da América Latina.
             </p>
          </div>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.3em]">
            <a href="#" className="hover:text-orange-500 transition-colors">Copyright 2025</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Privacidade</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Contato</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
