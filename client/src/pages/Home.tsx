"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, ExternalLink, ChevronRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import GlassCard from "@/components/GlassCard";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import LiquidEther from "@/components/LiquidEther";
import BlurText from "@/components/BlurText";
import LogoLoop from "@/components/LogoLoop";
import { SiNodedotjs, SiPostgresql, SiDocker, SiRedis, SiTypescript } from "react-icons/si";
import { FaAws } from "react-icons/fa";
import ContactForm from "@/components/ContactForm";
import { TerminalDemo } from "@/components/TerminalDemo";

const PORTFOLIO_BG = "/manus-storage/matrix-style-binary-code-digital-background-with-falling-numbers_1017-25336_d7aa2e2a.avif";
const DARK_SOULS_GIF = "/manus-storage/dark_soulsgifportfolio_4f885533.gif";
const PROFILE_ILLUSTRATION = "/manus-storage/myself_draw_3cbe3204.png";

interface FadeUpProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
}

const FadeUp = ({ children, delay = 0, duration = 0.6 }: FadeUpProps) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

interface BlurInProps {
  children: React.ReactNode;
  delay?: number;
}

const BlurIn = ({ children, delay = 0 }: BlurInProps) => (
  <motion.div
    initial={{ opacity: 0, filter: "blur(10px)" }}
    whileInView={{ opacity: 1, filter: "blur(0px)" }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

export default function Home() {
  // Carregar FontAwesome
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://kit.fontawesome.com/5d780a426c.js";
    script.crossOrigin = "anonymous";
    document.head.appendChild(script);
  }, []);

  const skills = [
    {
      category: "Engenharia Backend",
      icon: "fab fa-dev",
      items: ["Node.js", "TypeScript", "PostgreSQL", "AWS", "Docker", "Redis"],
    },
    {
      category: "IA & Automação",
      icon: "fas fa-robot",
      items: ["LangChain", "n8n", "OpenAI API", "Machine Learning", "Agentes IA", "Automação de Fluxos"],
    },
    {
      category: "Integração & DevOps",
      icon: "fab fa-docker",
      items: ["Grafana", "Jira Cloud", "Zendesk", "Google Workspace", "Slack API", "Design de API"],
    }
  ];

  const techLogos = [
    { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org" },
    { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
    { node: <SiPostgresql />, title: "PostgreSQL", href: "https://www.postgresql.org" },
    { node: <SiDocker />, title: "Docker", href: "https://www.docker.com" },
    { node: <FaAws />, title: "AWS", href: "https://aws.amazon.com" },
    { node: <SiRedis />, title: "Redis", href: "https://redis.io" },
  ];

  const projects = [
    {
      title: "SocialMetaCollector",
      description: "Desenvolveu uma plataforma de gerenciamento e automação de mídia social que se integra com YouTube, Facebook, Instagram, X (Twitter), TikTok, LinkedIn e Google Ads através da autenticação OAuth 2.0. A plataforma centraliza análises, métricas de engajamento e gerenciamento de contas em múltiplas redes sociais. Os principais recursos incluem agendamento e publicação automatizados de vídeos, permitindo que os usuários façam upload de conteúdo uma vez e o distribuam automaticamente para plataformas selecionadas em datas e horas predefinidas. A solução foi projetada para simplificar operações de mídia social, melhorar fluxos de trabalho de gerenciamento de conteúdo e fornecer insights de desempenho unificados em múltiplos canais.",
      tags: ["Node.js", "Puppeteer", "Redis", "PostgreSQL", "Docker", "BullMQ"],
      highlights: ["Scrapers Puppeteer Resilientes", "Filas Assíncronas BullMQ", "Mapeamento de Banco de Dados Relacional", "Cache Redis de Alta Velocidade"],
    },
    {
      title: "Plataforma de Inteligência de Feedback de Clientes com IA",
      description: "Projetei e implementei uma plataforma de inteligência de feedback de clientes alimentada por IA usando n8n, Jira Cloud, Atlassian Rovo, Zendesk, Consumidor.gov.br, PostgreSQL e Grafana. A solução analisa automaticamente conversas de suporte ao cliente sempre que um ticket Jira é criado. Através da integração com Atlassian Rovo Agents, as transcrições dos clientes são recuperadas do Zendesk e processadas usando análise de sentimento orientada por IA para gerar tags de metadados acionáveis relacionadas à satisfação do cliente, pontos de frustração e qualidade do serviço. Essas informações são armazenadas em um banco de dados centralizado e visualizadas através de painéis Grafana.",
      tags: ["Jira Cloud", "N8N", "NodeJS", "OpenAI API", "Zendesk", "Grafana", "Atlassian Rovo"],
      highlights: ["Agentes Roteadores Multi-plataforma Dinâmicos", "Recuperação de Vetores PGSQL", "Pipelines de Validação RAG"],
    },
    {
      title: "Agente de Agendamento com IA",
      description: "Um sistema de integração de agendamento em múltiplas camadas executado em n8n. O sistema revisa emails de reuniões recebidas, identifica slots potenciais no Google Calendar, verifica sistemas de CRM para registrar informações do cliente e coordena automaticamente datas. O sistema também integra Jira Cloud, Zendesk, Consumidor.gov, e Google Workspace para otimizar fluxos de trabalho de suporte e gestão de dados.",
      tags: ["n8n", "TypeScript", "OpenAI API", "Google Calendar API", "HubSpot", "Jira Cloud"],
      highlights: ["Automação Visual n8n", "Concorrência da API do Calendar", "Sincronização CRM HubSpot"],
    },
  ];

  const experience = [
    {
      role: "Analista de Dados & Engenheiro de Automação com IA",
      company: "Kaizen Gaming",
      logo: "/manus-storage/pasted_file_PQnrBf_image_27ce2c39.png",
      period: "Jan 2025 - Maio 2026",
      description: "Conduzi pesquisa, modelagem de sistemas e iniciativas de aprendizado de máquina para enfrentar desafios comerciais e operacionais. Desenvolvi Agentes IA e soluções de automação que melhoraram significativamente a produtividade da equipe e a eficiência do fluxo de trabalho. Criei um bot Slack com notificações em tempo real e recursos de observabilidade para equipes de gestão e operações. Integrei Jira Cloud, Zendesk, Consumidor.gov e Google Workspace para otimizar processos de suporte e gestão de dados. Construí um pipeline de conhecimento IA automatizado integrado com Confluence para melhorar a acessibilidade de informações e gestão de conhecimento.",
      skills: ["NodeJS", "Machine Learning", "Agentes IA", "n8n", "Slack API", "Jira Cloud", "Zendesk", "Google Workspace"],
    },
    {
      role: "Desenvolvedor Back-End & Engenheiro de Automação",
      company: "CoreAgents",
      logo: "/manus-storage/pasted_file_GSSvNi_image_f48c4199.png",
      period: "Fev 2024 - Dez 2024",
      description: "Desenvolvi e mantive sistemas de autenticação e autorização, implementando camadas de middleware, validação e controles de segurança. Construí APIs backend escaláveis e integrações usando Node.js e PostgreSQL, focando em confiabilidade e manutenibilidade. Implementei soluções de observabilidade com Grafana, criando painéis automatizados para monitoramento de aplicações e operacional. Projetei scripts de testes automatizados e mecanismos de segurança incluindo rate limiting, proteção XSS e prevenção de SQL Injection. Integrei bancos de dados com armazenamento AWS S3 usando fluxos de trabalho orientados por metadados e padrões de observabilidade. Contribuí para integrações de infraestrutura em nuvem AWS e fluxos de trabalho de automação para apoiar operações comerciais.",
      skills: ["Node.js", "TypeScript", "PostgreSQL", "AWS", "Docker", "Grafana", "Redis", "n8n"],
    },
  ];

  return (
    <div className="relative min-h-screen bg-background text-foreground font-sans overflow-hidden">
      <Navigation />

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden"
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <motion.img
            src={PORTFOLIO_BG}
            alt="Fundo digital com código binário verde"
            className="w-full h-full object-cover"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/50 to-background" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl text-center flex flex-col items-center px-4 sm:px-6">
          <BlurIn delay={0.2}>
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter text-white leading-[1.1] mb-4 sm:mb-6">
              Mateus Jeronimo
            </h1>
          </BlurIn>

          <BlurIn delay={0.35}>
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium tracking-tight text-accent mb-6 sm:mb-8 max-w-2xl mx-auto">
              Desenvolvedor Back-End & Engenheiro de Automação
            </h2>
          </BlurIn>

          <FadeUp delay={0.5}>
            <p className="text-xs sm:text-sm md:text-base lg:text-lg text-foreground/70 max-w-xl mx-auto leading-relaxed mb-8 sm:mb-10">
              Arquiteto bancos de dados robustos, microsserviços escaláveis e sistemas autônomos de Agentes IA que automatizam processos comerciais complexos. Focado em confiabilidade, velocidade e padrões nativos em nuvem.
            </p>
          </FadeUp>

          <FadeUp delay={0.6}>
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
              <Button
                asChild
                className="w-full sm:w-auto bg-white text-background hover:bg-white/90"
              >
                <a href="#projects">
                  Ver Projetos
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="w-full sm:w-auto border-white/20 text-white hover:bg-white/5"
              >
                <a href="#contact">Entre em Contato</a>
              </Button>
            </div>
          </FadeUp>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <span className="text-xs tracking-widest font-mono uppercase text-foreground/50">Rolar</span>
          <div className="h-4 w-2 border border-white/30 rounded-full flex justify-center p-0.5">
            <div className="h-1 w-1 bg-white rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="relative z-10 py-32 px-6 border-t border-white/10 bg-background/50">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <FadeUp>
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="h-px w-8 bg-accent" />
                  <span className="text-xs font-bold tracking-widest uppercase text-accent font-mono">01. Sobre</span>
                </div>
                <BlurText
                  text="Por Trás do Código"
                  delay={200}
                  animateBy="words"
                  direction="top"
                  className="text-4xl md:text-5xl font-extrabold tracking-tight text-white"
                />
                <p className="text-foreground/70 text-base leading-relaxed">
                  Sou um Desenvolvedor Back-End orientado por resultados e Especialista em Automação. Minha paixão está em construir sistemas invisíveis que resolvem problemas tangíveis. Foco em desenvolver APIs limpas, projetar arquiteturas de banco de dados resilientes e implantar integrações personalizadas que conectam tecnologias legadas com plataformas em nuvem modernas.
                </p>
                <p className="text-foreground/70 text-base leading-relaxed">
                  Com o surgimento de grandes modelos de linguagem, me especializei em construir arquiteturas autônomas de Agentes IA usando LangChain e ferramentas de fluxo de trabalho como n8n. Ao incorporar IA em microsserviços backend, traduzo inteligência bruta em endpoints de API seguros e estruturados.
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div className="space-y-5">
                <motion.div
                  className="overflow-hidden rounded-2xl border border-white/10 bg-black/30 shadow-2xl"
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <img
                    src={DARK_SOULS_GIF}
                    alt="Animação de Dark Souls em uma fogueira"
                    className="block aspect-[77/37] w-full object-cover"
                  />
                </motion.div>
                <motion.img
                  src={PROFILE_ILLUSTRATION}
                  alt="Ilustração do perfil"
                  className="w-full rounded-2xl object-cover object-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.12 }}
                />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Skills Section with LiquidEther */}
      <section id="skills" className="relative z-10 py-32 px-6 border-t border-white/10 overflow-hidden">
        <div className="absolute inset-0 opacity-30 -z-10">
          <LiquidEther
            mouseForce={20}
            cursorSize={100}
            isViscous={false}
            viscous={30}
            colors={["#84CC16","#84CC16","#015b09"]}
            autoDemo
            autoSpeed={0.5}
            autoIntensity={2.2}
            isBounce={false}
            resolution={0.5}
          />
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <FadeUp>
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-accent" />
                <span className="text-xs font-bold tracking-widest uppercase text-accent font-mono">02. Habilidades</span>
                <span className="h-px w-8 bg-accent" />
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
                Stack Técnico
              </h2>
              <p className="text-foreground/70 text-base max-w-lg mx-auto">
                Ferramentas e frameworks modernos usados para criar sistemas resilientes e automações de fluxo de trabalho.
              </p>
            </FadeUp>
          </div>

          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {skills.map((skill, idx) => (
                <GlassCard key={skill.category} delay={idx * 0.1}>
                  <div className="space-y-4">
                    <div className="text-3xl">
                      <i className={skill.icon}></i>
                    </div>
                    <h3 className="text-lg font-bold text-white">{skill.category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {skill.items.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1 bg-accent/10 border border-accent/30 rounded-full text-xs font-medium text-accent"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>

            {/* LogoLoop Animation */}
            <FadeUp delay={0.5}>
              <div className="mt-8">
                <h3 className="text-center text-sm font-bold tracking-widest uppercase text-accent mb-8">Tecnologias em Uso</h3>
                <div style={{ height: '120px', position: 'relative', overflow: 'hidden' }}>
                  <LogoLoop
                    logos={techLogos}
                    speed={160}
                    direction="left"
                    logoHeight={60}
                    gap={60}
                    hoverSpeed={110}
                    scaleOnHover
                    fadeOut
                    fadeOutColor="#0a0a0a"
                    ariaLabel="Tecnologias utilizadas"
                  />
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative z-10 py-32 px-6 border-t border-white/10 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-20 -z-10">
          <LiquidEther
            mouseForce={20}
            cursorSize={100}
            isViscous={false}
            viscous={30}
            colors={["#84CC16","#84CC16","#015b09"]}
            autoDemo
            autoSpeed={0.5}
            autoIntensity={2.2}
            isBounce={false}
            resolution={0.5}
          />
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <FadeUp>
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-accent" />
                <span className="text-xs font-bold tracking-widest uppercase text-accent font-mono">03. Projetos</span>
                <span className="h-px w-8 bg-accent" />
              </div>
              <BlurText
                text="Trabalho em Destaque"
                delay={200}
                animateBy="words"
                direction="top"
                className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4"
              />
              <p className="text-foreground/70 text-base max-w-lg mx-auto">
                Uma seleção de projetos que demonstram minha expertise em sistemas backend e automação com IA.
              </p>
            </FadeUp>
          </div>

          <div className="space-y-16">
            {projects.map((project, idx) => (
              <FadeUp key={project.title} delay={idx * 0.1}>
                <GlassCard className="p-8 bg-transparent">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                      <p className="text-foreground/70 leading-relaxed">{project.description}</p>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-accent mb-3 uppercase tracking-widest">Destaques</h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {project.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-center gap-2 text-sm text-foreground/70">
                            <ChevronRight className="w-4 h-4 text-accent flex-shrink-0" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-white/[0.05] border border-white/10 rounded-full text-xs font-mono text-foreground/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.title === "SocialMetaCollector" && (
                      <div className="pt-6 border-t border-white/10">
                        <h4 className="text-sm font-bold text-accent mb-4 uppercase tracking-widest">Demo de Instalação</h4>
                        <TerminalDemo />
                      </div>
                    )}
                  </div>
                </GlassCard>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="relative z-10 py-32 px-6 border-t border-white/10 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-20 -z-10">
          <LiquidEther
            mouseForce={20}
            cursorSize={100}
            isViscous={false}
            viscous={30}
            colors={["#84CC16","#84CC16","#015b09"]}
            autoDemo
            autoSpeed={0.5}
            autoIntensity={2.2}
            isBounce={false}
            resolution={0.5}
          />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <FadeUp>
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-accent" />
                <span className="text-xs font-bold tracking-widest uppercase text-accent font-mono">04. Experiência</span>
                <span className="h-px w-8 bg-accent" />
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
                Histórico Profissional
              </h2>
            </FadeUp>
          </div>

          <div className="space-y-8">
            {experience.map((exp, idx) => (
              <FadeUp key={exp.company} delay={idx * 0.1}>
                <GlassCard className="p-8 bg-transparent">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        {exp.logo && (
                          <img src={exp.logo} alt={exp.company} className="h-12 w-auto" />
                        )}
                        <div>
                          <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                          <p className="text-accent font-medium">{exp.company}</p>
                        </div>
                      </div>
                      <span className="text-sm text-foreground/60 whitespace-nowrap">{exp.period}</span>
                    </div>
                    <p className="text-foreground/70 text-sm leading-relaxed">{exp.description}</p>
                    <div className="flex flex-wrap gap-2 pt-4">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 bg-accent/10 border border-accent/20 rounded text-xs font-mono text-accent"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative z-10 py-32 px-6 border-t border-white/10 bg-background overflow-hidden">
        <div className="absolute inset-0 opacity-20 -z-10">
          <LiquidEther
            mouseForce={20}
            cursorSize={100}
            isViscous={false}
            viscous={30}
            colors={["#84CC16","#84CC16","#015b09"]}
            autoDemo
            autoSpeed={0.5}
            autoIntensity={2.2}
            isBounce={false}
            resolution={0.5}
          />
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <FadeUp>
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-accent" />
                <span className="text-xs font-bold tracking-widest uppercase text-accent font-mono">05. Contato</span>
              </div>
              <BlurText
                text="Entre em Contato"
                delay={200}
                animateBy="words"
                direction="top"
                className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4"
              />
              <p className="text-foreground/70 text-base max-w-lg mx-auto">
                Se você tem um projeto de automação, dúvidas sobre otimização de banco de dados ou apenas quer conversar sobre modelos de IA agentic - me envie uma mensagem.
              </p>
            </FadeUp>
          </div>

          <div className="space-y-12">
            <ContactForm />

            <FadeUp delay={0.3}>
              <div className="space-y-4">
                <h3 className="text-center text-sm font-bold tracking-widest uppercase text-accent mb-6">Ou conecte-se diretamente</h3>
                <GlassCard className="p-4 flex items-center gap-4 hover:border-accent/50">
                  <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                  <a
                    href="mailto:mateusjeronimoferreira@gmail.com"
                    className="flex-1 text-foreground/70 hover:text-white transition-colors"
                  >
                    mateusjeronimoferreira@gmail.com
                  </a>
                  <ExternalLink className="w-4 h-4 text-foreground/40" />
                </GlassCard>

                <GlassCard className="p-4 flex items-center gap-4 hover:border-accent/50">
                  <i className="fab fa-github text-accent w-5 h-5"></i>
                  <a
                    href="https://github.com/jeroninho"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-foreground/70 hover:text-white transition-colors"
                  >
                    github.com/jeroninho
                  </a>
                  <ExternalLink className="w-4 h-4 text-foreground/40" />
                </GlassCard>

                <GlassCard className="p-4 flex items-center gap-4 hover:border-accent/50">
                  <i className="fab fa-linkedin text-accent w-5 h-5"></i>
                  <a
                    href="https://linkedin.com/in/mateusjeronimo"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-foreground/70 hover:text-white transition-colors"
                  >
                    linkedin.com/in/mateusjeronimo
                  </a>
                  <ExternalLink className="w-4 h-4 text-foreground/40" />
                </GlassCard>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-background/80 backdrop-blur-sm py-8 px-6">
        <div className="max-w-5xl mx-auto text-center text-sm text-foreground/60">
          <p>© 2026 Mateus Jeronimo. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
