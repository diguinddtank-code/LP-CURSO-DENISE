import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useInView, animate } from 'motion/react';
import { 
  CheckCircle2, 
  Play, 
  Star, 
  Clock, 
  ShieldCheck, 
  ChevronDown, 
  ChevronUp, 
  Gift, 
  Award, 
  TrendingUp, 
  Users,
  Flower2,
  X
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const FadeIn = ({ children, delay = 0, className, key }: { children: React.ReactNode, delay?: number, className?: string, key?: React.Key }) => (
  <motion.div
    key={key}
    initial={{ opacity: 0, y: 30, scale: 0.95 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ type: "spring", stiffness: 200, damping: 20, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

const Button = ({ children, className, onClick, id }: { children: React.ReactNode, className?: string, onClick?: () => void, id?: string }) => (
  <motion.button
    id={id}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    animate={{ boxShadow: ["0px 0px 20px rgba(225,29,72,0.4)", "0px 0px 60px rgba(225,29,72,0.8)", "0px 0px 20px rgba(225,29,72,0.4)"] }}
    transition={{ duration: 1.5, repeat: Infinity }}
    onClick={onClick}
    className={cn(
      "relative overflow-hidden group bg-gradient-to-r from-rose-600 to-rose-500 text-white font-bold py-4 px-6 sm:py-5 sm:px-10 rounded-2xl transition-all duration-200 w-full sm:w-auto text-base sm:text-xl uppercase tracking-wide",
      className
    )}
  >
    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-[shimmer_0.75s_infinite]" />
    <span className="relative flex items-center justify-center gap-2">
      {children}
    </span>
  </motion.button>
);

const TopBanner = () => {
  const [isVisible, setIsVisible] = useState(true);
  
  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });
  };

  if (!isVisible) return null;
  
  return (
    <motion.div 
      initial={{ y: -50 }}
      animate={{ y: 0 }}
      className="bg-[#0a0a0a] border-b border-white/5 py-2 px-2 sm:px-4 flex items-center justify-center relative z-50 w-full overflow-hidden"
    >
      <div className="flex items-center justify-center gap-1.5 sm:gap-3 text-[10px] sm:text-sm whitespace-nowrap pr-6 sm:pr-0">
        <span className="border border-[#eab308]/40 text-[#eab308] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider bg-[#eab308]/10">
          Oferta Especial
        </span>
        <span className="font-medium text-stone-200 hidden sm:inline">
          Desconto de Lançamento
        </span>
        <span className="font-medium text-stone-200 sm:hidden">
          Desconto
        </span>
        <span className="text-stone-600">•</span>
        <span className="text-[#ef4444] font-medium">
          Encerra em {getTomorrowDate()}
        </span>
      </div>
      <button onClick={() => setIsVisible(false)} className="absolute right-1 sm:right-4 text-stone-500 hover:text-stone-300 transition-colors p-1 sm:p-2">
        <X className="w-3 h-3 sm:w-4 sm:h-4" />
      </button>
    </motion.div>
  );
};

const Counter = ({ from = 0, to, duration = 1.2, suffix = "", prefix = "" }: { from?: number, to: number, duration?: number, suffix?: string, prefix?: string }) => {
  const nodeRef = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-50px" });
  
  useEffect(() => {
    const node = nodeRef.current;
    if (node && isInView) {
      const controls = animate(from, to, {
        duration,
        onUpdate(value) {
          node.textContent = `${prefix}${Math.round(value).toLocaleString('pt-BR')}${suffix}`;
        },
      });
      return () => controls.stop();
    }
  }, [from, to, duration, prefix, suffix, isInView]);

  return <span ref={nodeRef} className="font-bold">{prefix}{from}{suffix}</span>;
};

// --- Sections ---

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-12 pb-24 overflow-hidden bg-[#0a0a0a] text-white">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070&auto=format&fit=crop" 
          alt="Arranjo floral luxuoso" 
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/80 via-[#0a0a0a]/60 to-[#0a0a0a]" />
      </div>

      {/* Decorative Gradients */}
      <motion.div 
        animate={{ opacity: [0.3, 0.7, 0.3], scale: [1, 1.2, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-1/2 h-full bg-rose-950/40 blur-[120px] rounded-full pointer-events-none z-0" 
      />
      <motion.div 
        animate={{ opacity: [0.2, 0.6, 0.2], scale: [1, 1.3, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-emerald-950/30 blur-[120px] rounded-full pointer-events-none z-0" 
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          <div className="space-y-8 max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
            <FadeIn>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1] font-serif tracking-tight">
                Domine a Arte Floral e <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-gold-400 italic pr-2">Fature Alto</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.1}>
              <p className="text-lg sm:text-xl text-stone-300 font-light leading-relaxed">
                O método definitivo para criar arranjos luxuosos, atrair clientes premium e transformar sua paixão em um negócio altamente lucrativo em 30 dias.
              </p>
            </FadeIn>

            <FadeIn delay={0.2} className="flex flex-col sm:flex-row items-center lg:items-start gap-6 pt-4">
              <Button onClick={() => document.getElementById('offer')?.scrollIntoView({ behavior: 'smooth' })}>
                GARANTIR VAGA COM 50% OFF
              </Button>
              <div className="flex flex-col gap-2 text-sm text-stone-400 text-left">
                <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-emerald-500" /> Compra 100% Segura</span>
                <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-rose-500" /> Acesso Imediato</span>
              </div>
            </FadeIn>

            {/* Animated Stats */}
            <FadeIn delay={0.3} className="pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div>
                <div className="text-3xl font-bold text-white font-serif">
                  <Counter to={2000} suffix="+" />
                </div>
                <div className="text-sm text-stone-400 mt-1">Alunas Formadas</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-white font-serif">
                  <Counter to={500} suffix="+" />
                </div>
                <div className="text-sm text-stone-400 mt-1">Eventos Decorados</div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gold-400 to-rose-400 font-serif">
                  <Counter prefix="R$ " to={10} suffix="k+" />
                </div>
                <div className="text-sm text-stone-400 mt-1">Faturamento Médio</div>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.4} className="relative mx-auto w-full max-w-lg lg:max-w-none">
            {/* VSL Video Container */}
            <motion.div 
              animate={{ y: [-12, 12, -12], rotate: [-1, 1, -1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full aspect-[4/5] sm:aspect-video lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(225,29,72,0.3)] border border-white/10 group cursor-pointer bg-stone-900"
            >
              <img 
                src="https://images.unsplash.com/photo-1464820453369-31d2c0b651af?q=80&w=2080&auto=format&fit=crop" 
                alt="Video thumbnail" 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-all duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/20 to-transparent" />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-rose-500 rounded-full animate-ping opacity-40" />
                  <div className="relative w-20 h-20 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500">
                    <Play className="w-8 h-8 text-white ml-1" fill="currentColor" />
                  </div>
                </div>
              </div>
              
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex items-center gap-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="w-12 h-12 rounded-full bg-rose-500/20 flex items-center justify-center flex-shrink-0">
                    <Play className="w-5 h-5 text-rose-400" fill="currentColor" />
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">Aperte o play para descobrir</p>
                    <p className="text-stone-400 text-xs">O segredo dos arranjos de luxo</p>
                  </div>
                </div>
              </div>
            </motion.div>
            
            {/* Decorative elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-gold-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-rose-500/20 rounded-full blur-3xl pointer-events-none" />
          </FadeIn>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-20 opacity-60 hover:opacity-100 transition-opacity"
        onClick={() => document.getElementById('problem')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-white font-medium">Role para ver mais</span>
        <ChevronDown className="w-4 h-4 text-white" />
      </motion.div>
    </section>
  );
};

const Problem = () => {
  const problems = [
    "Ama flores, mas não sabe como transformar isso em uma profissão rentável?",
    "Sente insegurança na hora de precificar seus arranjos e acaba pagando para trabalhar?",
    "Vê outras decoradoras faturando alto enquanto você continua estagnada e sem clientes?",
    "Não sabe como atrair clientes premium que valorizam e pagam bem pelo seu trabalho?"
  ];

  return (
    <section id="problem" className="py-24 bg-stone-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-bold text-center text-stone-900 mb-12 font-serif">
              Você se identifica com alguma destas <span className="text-rose-700 italic">situações?</span>
            </h2>
          </FadeIn>
          
          <div className="grid sm:grid-cols-2 gap-6">
            {problems.map((problem, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-rose-600 font-bold">✕</span>
                  </div>
                  <p className="text-stone-600 text-lg">{problem}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.5} className="mt-16 text-center">
            <p className="text-xl text-stone-800 font-medium">
              Se você respondeu <strong className="text-rose-600">SIM</strong> para alguma dessas perguntas, o que vou te apresentar agora vai mudar o rumo da sua carreira.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

const Solution = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-5">
        <Flower2 className="w-96 h-96 text-rose-900" />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12 max-w-6xl mx-auto">
          <div className="flex-1 space-y-6">
            <FadeIn>
              <h2 className="text-3xl md:text-5xl font-bold text-stone-900 font-serif">
                Apresentando o <br/>
                <span className="text-rose-700">Floristry Masterclass</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-lg text-stone-600 leading-relaxed">
                O único treinamento do mercado que une <strong>técnica floral impecável</strong> com <strong>estratégias de negócio e vendas</strong>. Não basta saber fazer arranjos bonitos, você precisa saber vender e lucrar.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <ul className="space-y-4">
                {[
                  "Técnicas internacionais de design floral",
                  "Como fechar contratos de alto valor",
                  "Logística perfeita para grandes eventos",
                  "Posicionamento de marca premium"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-stone-700 font-medium">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
          <FadeIn delay={0.3} className="flex-1 w-full">
            <div className="relative">
              <div className="absolute inset-0 bg-rose-200 rounded-3xl transform rotate-3 scale-105" />
              <img 
                src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=2000&auto=format&fit=crop" 
                alt="Aluna criando arranjo" 
                className="relative rounded-3xl shadow-xl w-full object-cover aspect-[4/3]"
                referrerPolicy="no-referrer"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

const Modules = () => {
  const modules = [
    {
      title: "Módulo 1: Fundamentos da Arte Floral",
      desc: "Teoria das cores, texturas, proporções e cuidados essenciais com as flores para maior durabilidade.",
      icon: <Flower2 className="w-6 h-6 text-rose-600" />
    },
    {
      title: "Módulo 2: Arranjos Comerciais",
      desc: "Técnicas de montagem de arranjos clássicos e contemporâneos que vendem todos os dias.",
      icon: <Star className="w-6 h-6 text-rose-600" />
    },
    {
      title: "Módulo 3: Casamentos e Grandes Eventos",
      desc: "Do projeto à execução. Logística, estruturas aéreas, arcos e buquês de noiva.",
      icon: <Users className="w-6 h-6 text-rose-600" />
    },
    {
      title: "Módulo 4: Precificação Lucrativa",
      desc: "Aprenda a calcular seus custos e cobrar o valor justo sem medo de perder o cliente.",
      icon: <TrendingUp className="w-6 h-6 text-rose-600" />
    }
  ];

  return (
    <section className="py-24 bg-stone-900 text-white">
      <div className="container mx-auto px-4">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 font-serif">O que você vai <span className="text-rose-400 italic">aprender</span></h2>
          <p className="text-stone-400 text-lg">Um passo a passo estruturado para te levar do absoluto zero ao nível profissional em tempo recorde.</p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {modules.map((mod, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="bg-stone-800 p-8 rounded-2xl border border-stone-700 hover:border-rose-500/50 transition-colors group">
                <div className="w-12 h-12 bg-stone-900 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {mod.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 font-serif">{mod.title}</h3>
                <p className="text-stone-400 leading-relaxed">{mod.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const Authority = () => {
  return (
    <section className="py-24 bg-stone-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">
          <FadeIn className="flex-1 w-full">
            <img 
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop" 
              alt="Mentora" 
              className="rounded-full w-64 h-64 md:w-96 md:h-96 object-cover mx-auto shadow-2xl border-8 border-white"
              referrerPolicy="no-referrer"
            />
          </FadeIn>
          <div className="flex-1 space-y-6 text-center md:text-left">
            <FadeIn delay={0.1}>
              <h2 className="text-3xl md:text-5xl font-bold text-stone-900 font-serif">
                Quem será sua <span className="text-rose-700 italic">mentora?</span>
              </h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <h3 className="text-xl font-semibold text-stone-800">Isabella Rossi</h3>
            </FadeIn>
            <FadeIn delay={0.3}>
              <p className="text-stone-600 leading-relaxed text-lg">
                Com mais de 10 anos de experiência no mercado de luxo, Isabella já decorou mais de 500 eventos e faturou múltiplos 6 dígitos com arte floral.
              </p>
              <p className="text-stone-600 leading-relaxed text-lg mt-4">
                Após errar muito no início, desenvolveu um método único que une design floral de alto padrão com gestão de negócios. Agora, ela decidiu abrir a "caixa preta" do seu ateliê para ajudar outras mulheres a alcançarem a independência financeira através das flores.
              </p>
            </FadeIn>
            <FadeIn delay={0.4} className="flex items-center justify-center md:justify-start gap-4 pt-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-rose-700 font-serif">500+</div>
                <div className="text-sm text-stone-500 uppercase tracking-wider">Eventos</div>
              </div>
              <div className="w-px h-12 bg-stone-300" />
              <div className="text-center">
                <div className="text-3xl font-bold text-rose-700 font-serif">2k+</div>
                <div className="text-sm text-stone-500 uppercase tracking-wider">Alunas</div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
};

const Bonuses = () => {
  const bonuses = [
    {
      title: "Planilha Automática de Orçamentos",
      value: "R$ 197",
      desc: "Nunca mais tenha prejuízo. Calcule seus custos e margem de lucro em 2 minutos."
    },
    {
      title: "Guia de Fornecedores Secretos",
      value: "R$ 97",
      desc: "Acesso aos mesmos fornecedores que eu uso para comprar flores mais baratas e com mais qualidade."
    },
    {
      title: "Mentoria em Grupo (1 Encontro)",
      value: "R$ 497",
      desc: "Tire suas dúvidas diretamente comigo ao vivo para acelerar seus resultados."
    }
  ];

  return (
    <section className="py-24 bg-rose-900 text-white relative overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      
      <div className="container mx-auto px-4 relative z-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <Gift className="w-12 h-12 text-rose-300 mx-auto mb-6" />
          <h2 className="text-3xl md:text-5xl font-bold mb-6 font-serif">Bônus <span className="text-rose-300 italic">Exclusivos</span></h2>
          <p className="text-rose-100 text-lg">Garantindo sua vaga hoje, você leva todos esses bônus de presente.</p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {bonuses.map((bonus, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20 h-full flex flex-col">
                <div className="bg-rose-500 text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full self-start mb-4">
                  Bônus {idx + 1}
                </div>
                <h3 className="text-xl font-bold mb-2 font-serif">{bonus.title}</h3>
                <p className="text-rose-100 mb-6 flex-grow">{bonus.desc}</p>
                <div className="pt-4 border-t border-white/20">
                  <p className="text-sm text-rose-200 line-through">Valor: {bonus.value}</p>
                  <p className="text-lg font-bold text-gold-400">Hoje: GRÁTIS</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    {
      name: "Mariana Silva",
      role: "Decoradora Iniciante",
      text: "Eu não sabia nem por onde começar. Hoje, 3 meses após o curso, acabei de fechar meu primeiro contrato de R$ 12.000 para um casamento!",
      img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop"
    },
    {
      name: "Joana Dias",
      role: "Florista",
      text: "A planilha de precificação salvou meu negócio. Eu descobri que estava pagando para trabalhar. Agora tenho lucro real em todos os eventos.",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop"
    },
    {
      name: "Carla Mendes",
      role: "Empreendedora",
      text: "O módulo de marketing mudou minha visão. Parei de brigar por preço e comecei a atrair clientes que valorizam meu trabalho.",
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-24 bg-stone-50">
      <div className="container mx-auto px-4">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-stone-900 mb-6 font-serif">
            Histórias de <span className="text-rose-700 italic">Sucesso</span>
          </h2>
          <p className="text-stone-600 text-lg">Veja o que as alunas estão falando sobre o método.</p>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((test, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 relative">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-gold-400" fill="currentColor" />
                  ))}
                </div>
                <p className="text-stone-600 italic mb-6">"{test.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={test.img} alt={test.name} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="font-bold text-stone-900">{test.name}</h4>
                    <p className="text-sm text-stone-500">{test.role}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const TestimonialMarquee = () => {
  const testimonials = [
    { name: "Mariana S.", text: "Faturei R$ 12k no meu primeiro casamento após o curso!", role: "Decoradora" },
    { name: "Juliana C.", text: "A planilha de precificação mudou meu negócio. Agora tenho lucro.", role: "Florista" },
    { name: "Amanda R.", text: "O módulo de marketing me trouxe clientes premium.", role: "Empreendedora" },
    { name: "Beatriz M.", text: "Nunca imaginei que poderia viver apenas de flores. Gratidão!", role: "Designer Floral" },
    { name: "Camila T.", text: "As técnicas internacionais são um diferencial enorme na minha cidade.", role: "Decoradora" },
    { name: "Fernanda L.", text: "Recuperei o valor do curso no primeiro arranjo que vendi.", role: "Iniciante" },
  ];

  return (
    <section className="py-20 bg-stone-950 overflow-hidden relative">
      <div className="absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-stone-950 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-stone-950 to-transparent z-10 pointer-events-none" />
      
      <div className="container mx-auto px-4 mb-12 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white font-serif">
          Resultados <span className="text-rose-400 italic">Reais</span> de Alunas
        </h2>
      </div>

      <div className="flex w-[200%] sm:w-[150%] md:w-[100%] animate-marquee">
        {[...testimonials, ...testimonials, ...testimonials].map((test, idx) => (
          <div key={idx} className="w-64 sm:w-72 md:w-80 px-3 flex-shrink-0">
            <div className="bg-stone-900 border border-stone-800 p-6 rounded-2xl h-full flex flex-col hover:border-rose-500/50 transition-colors">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-gold-400" fill="currentColor" />
                ))}
              </div>
              <p className="text-stone-300 text-sm italic mb-6 flex-grow">"{test.text}"</p>
              <div>
                <h4 className="font-bold text-white text-sm">{test.name}</h4>
                <p className="text-xs text-stone-500">{test.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="flex w-[200%] sm:w-[150%] md:w-[100%] animate-marquee-reverse mt-6">
        {[...testimonials].reverse().concat([...testimonials].reverse(), [...testimonials].reverse()).map((test, idx) => (
          <div key={idx} className="w-64 sm:w-72 md:w-80 px-3 flex-shrink-0">
            <div className="bg-stone-900 border border-stone-800 p-6 rounded-2xl h-full flex flex-col hover:border-rose-500/50 transition-colors">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-gold-400" fill="currentColor" />
                ))}
              </div>
              <p className="text-stone-300 text-sm italic mb-6 flex-grow">"{test.text}"</p>
              <div>
                <h4 className="font-bold text-white text-sm">{test.name}</h4>
                <p className="text-xs text-stone-500">{test.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const Offer = () => {
  return (
    <section id="offer" className="py-24 bg-stone-50 relative overflow-hidden">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 opacity-5">
        <Flower2 className="w-96 h-96 text-rose-900" />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-stone-900 mb-4 font-serif">A Oferta <span className="text-rose-700 italic">Perfeita</span> Para Você</h2>
          <p className="text-stone-600 text-lg">Tudo que você precisa para se tornar uma decoradora floral de sucesso e bem paga.</p>
        </FadeIn>

        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.08)] border border-stone-100 grid md:grid-cols-5 relative">
            
            {/* Left Side - Deliverables */}
            <div className="p-8 md:p-12 md:col-span-3">
              <h3 className="text-2xl font-bold mb-8 font-serif text-stone-900">O que você vai receber hoje:</h3>
              
              <ul className="space-y-4 mb-8">
                {[
                  { text: "Acesso completo ao Floristry Masterclass", value: "R$ 997" },
                  { text: "Planilha de Orçamentos Automática", value: "R$ 197" },
                  { text: "Guia de Fornecedores Secretos", value: "R$ 97" },
                  { text: "Mentoria em Grupo (1 Encontro)", value: "R$ 497" },
                  { text: "Certificado de Conclusão", value: "Incluso" },
                  { text: "Suporte VIP por 1 ano", value: "Incluso" }
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center justify-between gap-4 text-stone-700">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      </div>
                      <span className="font-medium">{item.text}</span>
                    </div>
                    <span className="text-stone-400 text-sm line-through hidden sm:block">{item.value}</span>
                  </li>
                ))}
              </ul>
              
              <div className="pt-6 border-t border-stone-100 flex items-center justify-between">
                <span className="text-stone-500 font-medium">Valor Total:</span>
                <span className="text-xl text-stone-400 line-through font-bold">R$ 1.788,00</span>
              </div>
            </div>
            
            {/* Right Side - Price & CTA */}
            <div className="bg-stone-900 p-8 md:p-12 md:col-span-2 flex flex-col justify-center items-center text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/20 blur-3xl rounded-full" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold-500/20 blur-3xl rounded-full" />
              
              <div className="relative z-10 w-full">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/20 border border-rose-500/30 text-rose-200 text-sm font-bold mb-8">
                  <Clock className="w-4 h-4" />
                  OFERTA ESPECIAL
                </div>
                
                <div className="text-stone-400 mb-2 font-medium">Por apenas</div>
                <div className="text-stone-300 mb-2">12x de</div>
                <div className="text-6xl md:text-7xl font-bold text-white mb-2 font-serif tracking-tight">
                  <span className="text-3xl text-rose-400">R$</span> 49<span className="text-4xl text-rose-400">,90</span>
                </div>
                <div className="text-stone-400 mb-8 font-medium">ou R$ 497 à vista</div>
                
                <Button className="w-full mb-6 shadow-[0_0_40px_rgba(225,29,72,0.4)] py-5 text-xl">
                  COMPRAR AGORA
                </Button>
                
                <div className="flex flex-col gap-2 items-center justify-center text-sm text-stone-400">
                  <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-emerald-500" /> Compra 100% Segura</span>
                  <span className="flex items-center gap-1"><Award className="w-4 h-4 text-gold-500" /> Garantia de 7 Dias</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Guarantee = () => {
  return (
    <section className="py-16 bg-stone-100">
      <div className="container mx-auto px-4">
        <FadeIn className="max-w-3xl mx-auto flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
          <div className="w-32 h-32 flex-shrink-0 bg-white rounded-full flex items-center justify-center shadow-lg">
            <Award className="w-16 h-16 text-gold-500" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-stone-900 mb-4 font-serif">Risco Zero: Garantia de 7 Dias</h2>
            <p className="text-stone-600 leading-relaxed">
              Eu confio tanto no meu método que você pode entrar, assistir às aulas, baixar os materiais e, se em até 7 dias você achar que não é para você, eu devolvo 100% do seu dinheiro. Sem perguntas, sem burocracia.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    {
      q: "O curso serve para quem está começando do zero?",
      a: "Sim! O método foi desenhado passo a passo, desde o básico sobre cuidados com as flores até a montagem de grandes eventos. Você não precisa ter experiência prévia."
    },
    {
      q: "Por quanto tempo terei acesso ao curso?",
      a: "Você terá acesso completo a todas as aulas, atualizações e bônus por 1 ano (12 meses) a partir da data da compra."
    },
    {
      q: "O curso tem certificado?",
      a: "Sim! Ao concluir todas as aulas, você poderá emitir seu certificado de conclusão diretamente na plataforma."
    },
    {
      q: "Como recebo o acesso?",
      a: "Assim que o pagamento for confirmado, você receberá um e-mail com seu login e senha para acessar a área de membros imediatamente."
    }
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-stone-900 mb-6 font-serif">
            Perguntas <span className="text-rose-700 italic">Frequentes</span>
          </h2>
        </FadeIn>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div 
                className="border border-stone-200 rounded-2xl overflow-hidden bg-stone-50 cursor-pointer transition-colors hover:bg-stone-100"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              >
                <div className="p-6 flex items-center justify-between">
                  <h3 className="font-bold text-stone-900 pr-8">{faq.q}</h3>
                  {openIdx === idx ? (
                    <ChevronUp className="w-5 h-5 text-rose-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-stone-400 flex-shrink-0" />
                  )}
                </div>
                <AnimatePresence>
                  {openIdx === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-stone-600">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-stone-950 text-stone-400 py-12 border-t border-stone-800">
      <div className="container mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-8">
          <Flower2 className="w-8 h-8 text-rose-600" />
          <span className="text-2xl font-bold text-white font-serif">Floristry Masterclass</span>
        </div>
        <p className="mb-6 text-sm">
          Este site não faz parte do site do Facebook ou do Facebook Inc. Além disso, este site não é endossado pelo Facebook de nenhuma maneira. FACEBOOK é uma marca comercial independente da FACEBOOK, Inc.
        </p>
        <div className="flex flex-wrap justify-center gap-6 text-sm mb-8">
          <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
          <a href="#" className="hover:text-white transition-colors">Políticas de Privacidade</a>
          <a href="#" className="hover:text-white transition-colors">Contato</a>
        </div>
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Floristry Masterclass. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  // Add a simple scroll progress bar
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(Number(scroll));
    }
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-stone-50 selection:bg-rose-200 selection:text-rose-900 font-sans">
      <TopBanner />
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-rose-600 origin-left z-50"
        style={{ scaleX: scrollProgress }}
      />
      
      <Hero />
      <TestimonialMarquee />
      <Problem />
      <Solution />
      <Modules />
      <Bonuses />
      <Authority />
      <Testimonials />
      <Offer />
      <Guarantee />
      <FAQ />
      <Footer />
    </div>
  );
}

