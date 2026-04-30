import { useEffect, useState, useRef, useMemo } from 'react';
import { 
  Menu, 
  X,
  ArrowUpRight, 
  Check, 
  Instagram, 
  Facebook, 
  PhoneCall as WhatsApp, 
  AirVent, 
  Building2, 
  Wrench, 
  Droplet, 
  Zap, 
  Thermometer,
  Star
} from 'lucide-react';

// Custom Cursor Component
const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cursorRingPos = useRef({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('button') || 
        target.closest('a') ||
        target.classList.contains('interactive')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    let rafId: number;
    const updateRing = () => {
      cursorRingPos.current.x += (mousePos.x - cursorRingPos.current.x) * 0.15;
      cursorRingPos.current.y += (mousePos.y - cursorRingPos.current.y) * 0.15;
      
      const ring = document.getElementById('cursor-ring');
      if (ring) {
        ring.style.transform = `translate(${cursorRingPos.current.x}px, ${cursorRingPos.current.y}px) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(updateRing);
    };

    rafId = requestAnimationFrame(updateRing);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(rafId);
    };
  }, [mousePos]);

  return (
    <>
      <div 
        className="cursor fixed w-3 h-3 bg-accent rounded-full pointer-events-none z-[9999] mix-blend-difference transition-transform duration-100 ease-out"
        style={{ left: mousePos.x, top: mousePos.y, transform: 'translate(-50%, -50%)' }}
      />
      <div 
        id="cursor-ring"
        className={`cursor-ring fixed border border-accent/50 rounded-full pointer-events-none z-[9998] transition-[width,height] duration-300 ease-out ${isHovered ? 'w-16 h-16' : 'w-10 h-10'}`}
      />
    </>
  );
};

// Snowflakes Component for Hero
const Snowflakes = () => {
  const flakes = useMemo(() => {
    return Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      char: ['❄', '❅', '❆', '✦', '·'][Math.floor(Math.random() * 5)],
      left: Math.random() * 100,
      size: 0.6 + Math.random() * 1,
      opacity: 0.1 + Math.random() * 0.15,
      duration: 8 + Math.random() * 12,
      delay: Math.random() * 10
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {flakes.map((flake) => (
        <div
          key={flake.id}
          className="snowflake absolute text-frost/40"
          style={{
            left: `${flake.left}%`,
            fontSize: `${flake.size}rem`,
            opacity: flake.opacity,
            animation: `float ${flake.duration}s linear infinite`,
            animationDelay: `${flake.delay}s`,
            top: '-20px'
          }}
        >
          {flake.char}
        </div>
      ))}
    </div>
  );
};

// Navigation Component
const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Serviços', href: '#serviços' },
    { name: 'Processo', href: '#processo' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Depoimentos', href: '#depoimentos' }
  ];

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${scrolled || isMenuOpen ? 'bg-abyss/90 backdrop-blur-2xl border-b border-white/5 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#" className="font-display text-2xl font-bold tracking-tight relative z-[150]">
          Valter<span className="text-accent">Cool</span>
        </a>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href}
              className="text-[0.875rem] uppercase tracking-widest text-white/60 hover:text-accent transition-colors font-medium"
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Mobile menu toggle */}
        <button 
          className="md:hidden relative z-[150] p-2 text-white bg-white/5 rounded-full"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Menu Overlay */}
        <div className={`fixed inset-0 min-h-screen w-full bg-abyss/98 backdrop-blur-3xl transition-all duration-500 md:hidden flex flex-col items-center justify-center gap-12 z-[140] ${isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'}`}>
          <div className="flex flex-col items-center gap-10">
            {navItems.map((item, i) => (
              <a 
                key={item.name} 
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={`text-3xl font-display font-bold uppercase tracking-widest text-white/60 hover:text-accent transition-all duration-500 ${isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {item.name}
              </a>
            ))}
          </div>
          <a 
            href="https://wa.me/5500000000000"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMenuOpen(false)}
            className={`mt-6 bg-accent text-abyss px-12 py-5 rounded-full font-bold uppercase tracking-widest text-sm shadow-[0_15px_40px_rgba(0,229,255,0.3)] transition-all duration-500 ${isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
            style={{ transitionDelay: `${navItems.length * 100}ms` }}
          >
            Orçamento Agora
          </a>
        </div>
      </div>
    </nav>
  );
};

// Scroll Reveal Component
const Reveal = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setIsVisible(entry.isIntersecting));
    }, { threshold: 0.15 });
    
    if (domRef.current) observer.observe(domRef.current);
    return () => {
      if (domRef.current) observer.unobserve(domRef.current);
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`reveal ${isVisible ? 'visible' : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default function App() {
  return (
    <main className="relative">
      <CustomCursor />
      <div className="grain" />
      
      <Nav />

      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/5500000000000" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[400] w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_8px_30px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform"
      >
        <WhatsApp className="w-7 h-7 text-white" />
      </a>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Grid */}
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(200, 240, 247, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(200, 240, 247, 0.03) 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
            maskImage: 'radial-gradient(ellipse 70% 70% at 50% 50%, black 0%, transparent 80%)'
          }}
        />
        <div className="absolute inset-0 bg-radial-[circle_at_50%_50%] from-glacier/5 via-transparent to-transparent pointer-events-none" />
        
        <Snowflakes />

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <div className="max-w-4xl">
            <Reveal delay={200}>
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-accent/10 border border-accent/20 rounded-full mb-8">
                <span className="w-2 h-2 bg-accent rounded-full animate-pulse-slow shadow-[0_0_8px_#00E5FF]" />
                <span className="text-xs uppercase tracking-widest font-bold text-accent">⬡ Especialistas em Climatização</span>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <h1 className="font-display text-[clamp(2.5rem,8vw,6.5rem)] font-extrabold leading-[0.95] mb-8">
                Instale o <br />
                <span className="text-accent glitch" data-text="Conforto">Conforto</span> <br />
                <span className="text-outline">Perfeito</span>
              </h1>
            </Reveal>

            <Reveal delay={600}>
              <p className="text-white/50 text-lg md:text-xl max-w-[480px] mb-10 leading-relaxed font-light">
                Tecnologia avançada e serviço especializado para transformar seu ambiente no lugar mais agradável do mundo.
              </p>
            </Reveal>

            <Reveal delay={800}>
              <div className="flex flex-wrap gap-4">
                <button className="interactive group bg-accent text-abyss px-8 py-4 rounded-full font-bold flex items-center gap-3 hover:shadow-[0_20px_40px_rgba(0,229,255,0.2)] transition-all transform hover:-translate-y-1">
                  Ver Soluções
                  <ArrowUpRight className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                </button>
                <button className="interactive px-8 py-4 rounded-full border border-white/10 text-white font-bold hover:bg-white/5 transition-all">
                  Falar Consultor
                </button>
              </div>
            </Reveal>
          </div>

          {/* Stats */}
          <div className="md:absolute right-6 bottom-12 flex flex-row md:flex-col md:items-end justify-between md:justify-start gap-6 md:gap-10 mt-12 md:mt-0 py-8 md:py-0 border-t border-white/5 md:border-none">
            {[ 
              { val: '2.4', suffix: 'k+', label: 'Instalações' },
              { val: '98', suffix: '%', label: 'Satisfação' },
              { val: '12', suffix: 'h', label: 'Resposta' }
            ].map((stat, i) => (
              <Reveal key={stat.label} delay={800 + (i * 200)}>
                <div className="flex flex-col items-start md:items-end">
                  <div className="font-display font-bold text-2xl md:text-4xl mb-0.5">
                    {stat.val}<span className="text-accent">{stat.suffix}</span>
                  </div>
                  <span className="text-[0.6rem] md:text-[0.7rem] uppercase tracking-widest text-white/30 font-bold">{stat.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Marquee Section */}
      <section className="py-6 border-y border-white/5 bg-abyss relative z-20 overflow-hidden">
        <div className="flex gap-16 marquee-content py-4">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex gap-16 flex-none items-center">
              {[
                "Instalação Residencial", "Instalação Comercial", "Manutenção Preventiva", 
                "Higienização", "Splits e Multisplits", "Sistemas VRF", "Garantia de 2 Anos", "Atendimento 24h"
              ].map((text) => (
                <div key={text} className="flex items-center gap-4 flex-none">
                  <div className="w-1 h-1 bg-accent rounded-full" />
                  <span className="text-[0.8rem] uppercase tracking-[0.12em] text-white/40 font-medium whitespace-nowrap">
                    {text}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="serviços" className="py-32 bg-[#091820]">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="mb-16">
              <div className="flex items-center gap-3 text-accent uppercase tracking-widest text-[0.75rem] font-bold mb-4">
                <div className="w-8 h-px bg-accent" />
                O que fazemos
              </div>
              <h2 className="text-[clamp(2rem,5vw,3.5rem)] leading-tight max-w-2xl">
                Soluções completas em <span className="text-outline block italic font-display">climatização</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 bg-white/5 gap-[1px] border-white/5 border rounded-[24px] overflow-hidden">
            {[
              { icon: AirVent, title: "Instalação Residencial", tags: "Split • Multisplit • Janela", desc: "Climatização ideal para transformar sua casa em um refúgio de conforto." },
              { icon: Building2, title: "Instalação Comercial", tags: "VRF • Central • Cassete", desc: "Sistemas robustos e eficientes para empresas de todos os portes." },
              { icon: Wrench, title: "Manutenção Preventiva", tags: "Anual • Semestral • Mensal", desc: "Aumente a vida útil e garanta a eficiência do seu aparelho." },
              { icon: Droplet, title: "Higienização Profunda", tags: "Residencial • Comercial", desc: "Limpeza especializada para um ar livre de ácaros e bactérias." },
              { icon: Zap, title: "Troca de Equipamentos", tags: "Inverter • Alta Eficiência", desc: "Upgrade para máquinas mais modernas, silenciosas e econômicas." },
              { icon: Thermometer, title: "Projetos Especiais", tags: "Data Center • Medicina", desc: "Dimensionamento técnico para ambientes com controle crítico." },
            ].map((service) => (
              <div key={service.title} className="group bg-[#091820] p-10 relative overflow-hidden transition-all hover:bg-abyss/40">
                <div className="absolute inset-0 bg-radial-[circle_at_50%_100%] from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-accent/5 border border-accent/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-500">
                    <service.icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                  <p className="text-white/40 text-[0.9rem] leading-relaxed mb-6">{service.desc}</p>
                  <span className="text-[0.72rem] uppercase font-bold text-accent/60 tracking-wider">
                    {service.tags}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="processo" className="py-32 bg-abyss relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-accent/15 to-transparent hidden md:block" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <Reveal>
            <div className="text-center mb-24">
              <span className="text-accent uppercase tracking-widest text-[0.75rem] font-bold block mb-4">Fluxo de trabalho</span>
              <h2 className="text-[clamp(2rem,4vw,3.5rem)] leading-tight">Como garantimos <span className="text-accent italic font-display">perfeição</span></h2>
            </div>
          </Reveal>

          <div className="flex flex-col gap-2 relative">
            {[
              { id: '01', title: "Solicite o Orçamento", desc: "Envie mensagem ou preencha o formulário. Retornamos em até 2 horas." },
              { id: '02', title: "Visita Técnica", desc: "Técnico avalia o ambiente e indica o equipamento ideal sem custo." },
              { id: '03', title: "Aprovação do Projeto", desc: "Orçamento detalhado com todas as condições. Sem surpresas." },
              { id: '04', title: "Instalação Profissional", desc: "Equipe especializada realiza a instalação com limpeza do local." },
              { id: '05', title: "Teste e Garantia", desc: "Funcionamento verificado. Garantia de 2 anos no serviço." },
            ].map((step, i) => (
              <div key={step.id} className="relative mb-20">
                <div className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                  <div className={`md:flex-1 w-full text-center ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <Reveal delay={i * 100}>
                      <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                      <p className="text-white/45 max-w-sm mx-auto md:mx-0 inline-block">{step.desc}</p>
                    </Reveal>
                  </div>
                  
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-full border border-accent/25 bg-abyss flex items-center justify-center font-display text-accent text-xl font-bold hover:bg-accent/10 hover:shadow-[0_0_20px_rgba(0,229,255,0.2)] transition-all">
                      {step.id}
                    </div>
                  </div>
                  
                  <div className="md:flex-1 hidden md:block" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Differentials Section */}
      <section id="diferenciais" className="py-32 bg-[#091820]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            {/* Orbital Visual */}
            <Reveal>
              <div className="relative h-[350px] md:h-[500px] flex items-center justify-center scale-75 md:scale-100">
                <div className="absolute w-[300px] md:w-[450px] h-[300px] md:h-[450px] border border-accent/5 border-dashed rounded-full animate-spin-slow" />
                <div className="absolute w-[220px] md:w-[350px] h-[220px] md:h-[350px] border border-accent/10 border-dashed rounded-full animate-spin-slow-reverse" />
                
                {/* Orbiting dots */}
                <div className="absolute inset-0 animate-spin-slow">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-accent rounded-full shadow-[0_0_12px_#00E5FF]" />
                </div>
                <div className="absolute inset-[50px] animate-spin-slow-reverse">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-accent rounded-full shadow-[0_0_12px_#00E5FF]" />
                </div>

                <div className="relative z-10 w-[280px] bg-gradient-to-br from-glacier/15 to-accent/5 border border-accent/20 rounded-[24px] p-8 text-center backdrop-blur-sm">
                  <div className="font-display font-extrabold text-7xl text-accent mb-2">12</div>
                  <div className="text-white/40 uppercase tracking-widest text-[0.7rem] font-bold mb-6">Anos de experiência</div>
                  <div className="h-px bg-accent/20 mb-6" />
                  <div className="font-display font-bold text-3xl">40 Técnicos</div>
                  <div className="text-accent/60 text-xs mt-1 uppercase tracking-widest">Qualificados</div>
                </div>
              </div>
            </Reveal>

            {/* Content */}
            <div>
              <Reveal>
                <div className="mb-12">
                  <div className="flex items-center gap-3 text-accent uppercase tracking-widest text-[0.75rem] font-bold mb-4">
                    <div className="w-8 h-px bg-accent" />
                    Por que nos escolher
                  </div>
                  <h2 className="text-[clamp(2rem,4vw,3.5rem)] leading-tight mb-8">
                    Qualidade que você <span className="text-accent block italic font-display">sente na pele</span>
                  </h2>
                </div>
              </Reveal>

              <div className="grid gap-4">
                {[ 
                  { title: "Técnicos Certificados", desc: "Profissionais formados e com certificações de segurança NR." },
                  { title: "Garantia de 2 Anos", desc: "Cobertura completa em peças e mão de obra em nossas instalações." },
                  { title: "Atendimento Express", desc: "Equipe de prontidão para emergências e prazos curtos." },
                  { title: "Sustentabilidade", desc: "Equipamentos de baixo consumo e descarte correto de resíduos." }
                ].map((diff, i) => (
                  <Reveal key={diff.title} delay={i * 100}>
                    <div className="group flex items-start gap-6 p-6 border border-white/5 rounded-2xl hover:border-accent/20 hover:translate-x-2 transition-all duration-300">
                      <div className="flex-none w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center mt-1">
                        <Check className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold mb-1">{diff.title}</h4>
                        <p className="text-white/40 text-sm">{diff.desc}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="depoimentos" className="py-32 bg-abyss">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <div className="text-center mb-24">
              <span className="text-accent uppercase tracking-widest text-[0.75rem] font-bold block mb-4">Depoimentos</span>
              <h2 className="text-[clamp(2rem,4vw,3.5rem)] leading-tight">O que dizem os <span className="text-outline italic font-display">nossos clientes</span></h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-8">
            {[ 
              { ini: 'RM', name: "Rafael Mendes", role: "Diretor Comercial", text: "Instalaram 4 aparelhos no escritório em um dia. Serviço impecável, limpo e extremamente profissional." },
              { ini: 'CP', name: "Camila Pereira", role: "Arquiteta", text: "A integração dos aparelhos com o design dos ambientes foi perfeita. Técnico muito atencioso aos detalhes." },
              { ini: 'LO', name: "Lucas Oliveira", role: "Proprietário", text: "O custo-benefício é imbatível. Resolveram meu problema de refrigeração que outras empresas não conseguiram." }
            ].map((testi, i) => (
              <Reveal key={testi.name} delay={i * 200}>
                <div className="bg-white/5 border border-white/5 p-10 rounded-[24px] relative group hover:border-accent/20 hover:-translate-y-2 transition-all duration-500">
                  <div className="absolute top-6 right-10 text-[8rem] font-display font-bold text-accent/5 leading-none pointer-events-none">"</div>
                  
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 text-accent fill-accent" />
                    ))}
                  </div>

                  <p className="text-white/60 leading-relaxed mb-10 relative z-10 italic">"{testi.text}"</p>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-glacier to-deep flex items-center justify-center font-display font-bold text-sm">
                      {testi.ini}
                    </div>
                    <div>
                      <h5 className="font-bold">{testi.name}</h5>
                      <span className="text-xs text-white/30 uppercase tracking-widest font-medium">{testi.role}</span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-32 bg-[#091820] relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-accent/5 blur-[120px] -z-10 rounded-full" />
        
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <Reveal>
            <div className="text-center mb-16">
              <h2 className="text-[clamp(2rem,5vw,3rem)] font-extrabold mb-6">Vamos climatizar um <br /><span className="text-accent underline decoration-accent/20 underline-offset-8 italic font-display">ambiente?</span></h2>
              <p className="text-white/40 text-lg">Retornamos seu contato em menos de 2 horas úteis.</p>
            </div>
          </Reveal>
 
          <div className="flex justify-center">
            <Reveal delay={200}>
              <a 
                href="https://wa.me/5500000000000" 
                target="_blank" 
                rel="noopener noreferrer"
                className="interactive bg-accent text-abyss px-8 py-4 rounded-full font-bold text-lg flex items-center justify-center gap-4 transition-all transform hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,229,255,0.3)] shimmer group"
              >
                Solicitar Orçamento
                <ArrowUpRight className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-abyss border-t border-white/5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="font-display text-xl font-bold">
              Valter<span className="text-accent">Cool</span>
            </div>
            <p className="text-white/20 text-sm">© 2024 Valter Cool Climatização. Todos os direitos reservados.</p>
          </div>
          
          <div className="flex items-center gap-8">
            <a href="#" className="p-2 text-white/30 hover:text-accent transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="p-2 text-white/30 hover:text-accent transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="text-sm font-medium text-white/30 hover:text-white transition-colors uppercase tracking-widest">Política de Privacidade</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
