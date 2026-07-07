"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Github, Linkedin, ExternalLink, ChevronRight } from "lucide-react";
import Navigation from "@/components/Navigation";
import GlassCard from "@/components/GlassCard";
import { Button } from "@/components/ui/button";

const PORTFOLIO_BG = "/manus-storage/portfolio_bg_e570bc95.png";
const PROFILE_ILLUSTRATION = "/manus-storage/profile_illustration_01f7a3c0.png";
const SVG_ILLUSTRATION = "/manus-storage/31590523_7805001_f18d834e.svg";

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
  const skills = [
    {
      category: "Backend Engineering",
      icon: "⚙️",
      items: ["Node.js", "TypeScript", "PostgreSQL", "AWS", "Docker", "Redis"],
    },
    {
      category: "AI & Automation",
      icon: "🤖",
      items: ["LangChain", "n8n", "OpenAI API", "Machine Learning", "AI Agents", "Workflow Automation"],
    },
    {
      category: "Integration & DevOps",
      icon: "🔗",
      items: ["Grafana", "Jira Cloud", "Zendesk", "Google Workspace", "Slack API", "API Design"],
    },
  ];

  const projects = [
    {
      title: "AI-Powered Customer Feedback Intelligence",
      description: "Designed and implemented an AI-powered customer feedback intelligence platform using n8n, Jira Cloud, Atlassian Rovo, Zendesk, and Grafana. Automatically analyzes customer support conversations and generates actionable metadata tags for sentiment analysis.",
      tags: ["Jira Cloud", "N8N", "NodeJS", "OpenAI API", "Zendesk", "Grafana"],
      highlights: ["Dynamic Multi-platform Router Agents", "PGSQL Vector Retrieval", "RAG Validation Pipelines"],
    },
    {
      title: "AI Scheduling Agent",
      description: "A multi-tiered booking integration running on n8n. The system reviews incoming meeting emails, identifies potential slots in Google Calendar, checks CRM systems to log client information, and automatically coordinates dates.",
      tags: ["n8n", "TypeScript", "OpenAI API", "Google Calendar API", "HubSpot"],
      highlights: ["n8n Visual Automation", "Calendar API Concurrency", "HubSpot CRM Sync"],
    },
  ];

  const experience = [
    {
      role: "Data Analyst & AI Automation Engineer",
      company: "Kaizen Gaming",
      period: "Jan 2025 - May 2026",
      description: "Conducted research, system modeling, and machine learning initiatives. Developed AI Agents and automation solutions that significantly improved team productivity.",
      skills: ["NodeJS", "Machine Learning", "AI Agents", "n8n", "Slack API", "Jira Cloud"],
    },
    {
      role: "Back-End Developer & Automation Engineer",
      company: "CoreAgents",
      period: "Feb 2024 - Dec 2024",
      description: "Developed and maintained authentication systems, built scalable backend APIs, and implemented observability solutions with Grafana.",
      skills: ["Node.js", "TypeScript", "PostgreSQL", "AWS", "Docker", "Grafana"],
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
            alt="Tropical leaves background"
            className="w-full h-full object-cover"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/50 to-background" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-4xl text-center flex flex-col items-center px-4 sm:px-6">
          <FadeUp delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.05] border border-white/10 rounded-full backdrop-blur-md mb-8">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              <span className="text-xs font-bold tracking-widest uppercase text-accent font-mono">
                Available for Select Projects
              </span>
            </div>
          </FadeUp>

          <BlurIn delay={0.2}>
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter text-white leading-[1.1] mb-4 sm:mb-6">
              Mateus Jeronimo
            </h1>
          </BlurIn>

          <BlurIn delay={0.35}>
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium tracking-tight text-accent mb-6 sm:mb-8 max-w-2xl mx-auto">
              Back-End Developer & Automation Engineer
            </h2>
          </BlurIn>

          <FadeUp delay={0.5}>
            <p className="text-xs sm:text-sm md:text-base lg:text-lg text-foreground/70 max-w-xl mx-auto leading-relaxed mb-8 sm:mb-10">
              I architect robust databases, scalable microservices, and autonomous AI Agent systems that automate complex business processes. Focused on reliability, speed, and cloud-native standards.
            </p>
          </FadeUp>

          <FadeUp delay={0.6}>
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
              <Button
                asChild
                className="w-full sm:w-auto bg-white text-background hover:bg-white/90"
              >
                <a href="#projects">
                  View Projects
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="w-full sm:w-auto border-white/20 text-white hover:bg-white/5"
              >
                <a href="#contact">Contact Me</a>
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
          <span className="text-xs tracking-widest font-mono uppercase text-foreground/50">Scroll</span>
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
                  <span className="text-xs font-bold tracking-widest uppercase text-accent font-mono">01. About</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">
                  Behind the Code
                </h2>
                <p className="text-foreground/70 text-base leading-relaxed">
                  I am a results-oriented Back-End Developer and Automation Specialist. My passion lies in constructing invisible systems that solve tangible problems. I focus on developing clean APIs, designing resilient database architectures, and deploying custom integrations.
                </p>
                <p className="text-foreground/70 text-base leading-relaxed">
                  With the rise of large language models, I have specialized in building autonomous AI Agent architectures using LangChain and workflow tools like n8n. By embedding AI into backend microservices, I translate raw intelligence into secure, structured API endpoints.
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <motion.img
                src={PROFILE_ILLUSTRATION}
                alt="Profile illustration"
                className="w-full rounded-2xl"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              />
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative z-10 py-32 px-6 border-t border-white/10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <FadeUp>
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-accent" />
                <span className="text-xs font-bold tracking-widest uppercase text-accent font-mono">02. Skills</span>
                <span className="h-px w-8 bg-accent" />
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
                Technical Stack
              </h2>
              <p className="text-foreground/70 text-base max-w-lg mx-auto">
                Modern toolsets and frameworks used to craft resilient systems and workflow automations.
              </p>
            </FadeUp>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skills.map((skill, idx) => (
              <GlassCard key={skill.category} delay={idx * 0.1}>
                <div className="space-y-4">
                  <div className="text-3xl">{skill.icon}</div>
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
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative z-10 py-32 px-6 border-t border-white/10 bg-background/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-20">
            <FadeUp>
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-accent" />
                <span className="text-xs font-bold tracking-widest uppercase text-accent font-mono">03. Projects</span>
                <span className="h-px w-8 bg-accent" />
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
                Featured Work
              </h2>
              <p className="text-foreground/70 text-base max-w-lg mx-auto">
                A selection of projects that showcase my expertise in backend systems and AI automation.
              </p>
            </FadeUp>
          </div>

          <div className="space-y-16">
            {projects.map((project, idx) => (
              <FadeUp key={project.title} delay={idx * 0.1}>
                <GlassCard className="p-8">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                      <p className="text-foreground/70 leading-relaxed">{project.description}</p>
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-accent mb-3 uppercase tracking-widest">Highlights</h4>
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
                  </div>
                </GlassCard>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="relative z-10 py-32 px-6 border-t border-white/10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <FadeUp>
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-accent" />
                <span className="text-xs font-bold tracking-widest uppercase text-accent font-mono">04. Experience</span>
                <span className="h-px w-8 bg-accent" />
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
                Career History
              </h2>
            </FadeUp>
          </div>

          <div className="space-y-8">
            {experience.map((exp, idx) => (
              <FadeUp key={exp.company} delay={idx * 0.1}>
                <GlassCard className="p-8">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                        <p className="text-accent font-medium">{exp.company}</p>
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
      <section id="contact" className="relative z-10 py-32 px-6 border-t border-white/10 bg-background/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <FadeUp>
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="h-px w-8 bg-accent" />
                <span className="text-xs font-bold tracking-widest uppercase text-accent font-mono">05. Contact</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
                Get In Touch
              </h2>
              <p className="text-foreground/70 text-base max-w-lg mx-auto">
                Whether you have an automation project, database queries to optimize, or just want to chat about agentic AI models - drop me a message.
              </p>
            </FadeUp>
          </div>

          <FadeUp delay={0.2}>
            <div className="space-y-4">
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
                <Github className="w-5 h-5 text-accent flex-shrink-0" />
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
                <Linkedin className="w-5 h-5 text-accent flex-shrink-0" />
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
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-background/80 backdrop-blur-sm py-8 px-6">
        <div className="max-w-5xl mx-auto text-center text-sm text-foreground/60">
          <p>© 2026 Mateus Jeronimo. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
