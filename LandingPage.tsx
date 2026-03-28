import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  X,
  Layers,
  TrendingUp,
  Briefcase,
  FileText,
  Target,
  PenTool,
  BarChart,
  BookOpen,
  BadgeDollarSign,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import anaPhoto from "@assets/B_ANA_199_CAROLINE_ROCHA_2026_1774660175125.JPG";
import heroLogo from "@assets/Logos_Sight_-_1.png_1774666809448.png";
import imgBriefing from "@assets/Briefing_1774666958021.png";
import imgContrato from "@assets/Contrato_1774666958023.png";
import imgEstudoMarca from "@assets/EstudoDeMarca_1774666958024.png";
import imgManualCliente from "@assets/ManualDoCliente_1774666958024.png";
import imgEstruturaCampanhas from "@assets/PlanilhaEstruturaCampanhas_1774666958024.png";
import imgOrcamentos from "@assets/PlanilhaOrcamentosEPacotes_1774666958024.png";
import imgProposta from "@assets/PropostaComercial_1774666958025.png";
import imgRelatorio from "@assets/RelatorioPerformance_1774666958025.png";

const KIWIFY_URL = "https://pay.kiwify.com.br/gnqfhMc";
const logoSrc = `${import.meta.env.BASE_URL}images/logo-sight.png`;

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

export default function LandingPage() {
  const goToCheckout = () => {
    window.open(KIWIFY_URL, "_blank");
  };

  return (
    <div className="min-h-screen">
      {/* ─── HEADER (always dark) ─── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <img
            src={logoSrc}
            alt="Sight"
            className="h-10 w-auto"
          />
          <Button
            variant="outline"
            size="sm"
            onClick={goToCheckout}
            className="hidden sm:flex rounded-none border-white/30 text-white hover:bg-white hover:text-black transition-colors"
          >
            Acessar Agora
          </Button>
        </div>
      </header>

      {/* ─── HERO — dark ─── */}
      <section className="relative pt-40 pb-20 md:pt-52 md:pb-32 px-6 overflow-hidden bg-black">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-white/[0.02] rounded-full blur-[120px] pointer-events-none" />
        {/* Background logo — very subtle */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <img
            src={heroLogo}
            alt=""
            aria-hidden
            className="w-[90%] max-w-3xl h-auto"
            style={{ mixBlendMode: "screen", opacity: 0.055 }}
          />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="space-y-8"
          >
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-3 py-1 border border-white/20 bg-white/5 text-xs font-medium uppercase tracking-widest text-white/50"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white/60 animate-pulse" />
              Lançamento Oficial
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-7xl lg:text-8xl font-serif leading-[1.05] text-white"
            >
              Estruture sua operação de mídia paga como as grandes agências.
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto font-light leading-relaxed"
            >
              Sistema completo de templates para organizar campanhas, clientes e
              resultados de forma profissional. Pare de improvisar e comece a
              escalar.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="pt-4 flex flex-col items-center gap-4"
            >
              <Button
                size="lg"
                onClick={goToCheckout}
                className="rounded-none text-base bg-white text-black hover:bg-white/90 group"
              >
                Acessar o Media Manager Toolkit
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <p className="text-sm text-white/30 font-light">
                Criado por Ana Rocha · +7 anos em operações globais de mídia
                paga
              </p>
            </motion.div>
          </motion.div>
        </div>

      </section>

      {/* ─── PROBLEM — light ─── */}
      <section className="py-24 md:py-32 px-6 bg-white border-t border-black/10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="mb-16 md:mb-24"
          >
            <h2 className="text-3xl md:text-4xl font-serif text-black">
              O problema não está nas táticas.
            </h2>
            <div className="w-12 h-[1px] bg-black/20 mt-6" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                icon: <Target className="w-6 h-6 text-black/40" />,
                title: "A maioria dos gestores foca em táticas",
                desc: "Plataformas mudam diariamente. Sem processos documentados para rotina e onboarding, o gestor vira refém das ferramentas, apagando incêndios em vez de pensar estrategicamente.",
              },
              {
                icon: <Layers className="w-6 h-6 text-black/40" />,
                title: "Falta de estrutura gera caos operacional",
                desc: "Planilhas soltas, informações perdidas no WhatsApp e alinhamentos mal documentados corroem a confiança do cliente e esgotam a energia do profissional.",
              },
              {
                icon: <TrendingUp className="w-6 h-6 text-black/40" />,
                title: "Sem organização, não há escalabilidade",
                desc: "É impossível pegar novos clientes quando a operação de 3 ou 4 já consome todo o seu tempo. O teto de faturamento é ditado pela desorganização, não pela falta de demanda.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="border-t border-black/20 pt-8"
              >
                <div className="mb-6 bg-black/5 w-12 h-12 flex items-center justify-center border border-black/10">
                  {item.icon}
                </div>
                <h3 className="text-xl font-medium text-black mb-4">
                  {item.title}
                </h3>
                <p className="text-black/50 font-light leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SOLUTION — dark ─── */}
      <section className="py-24 md:py-40 px-6 bg-black border-t border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-8">
              Um sistema, não um produto.
            </h2>
            <p className="text-xl text-white/50 font-light leading-relaxed">
              O Media Manager Toolkit é a materialização de processos testados
              em operações globais. Ele substitui o improviso por um fluxo de
              trabalho estruturado, permitindo que você atenda clientes
              high-ticket com a postura de uma agência profissional.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 1 }}
            className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10"
          >
            {[
              {
                label: "Workflows estruturados",
                desc: "Do briefing ao relatório, cada etapa documentada.",
              },
              {
                label: "Processos organizados",
                desc: "Operação padronizada para qualquer cliente.",
              },
              {
                label: "Operação profissional",
                desc: "A postura de agência com a agilidade do freelancer.",
              },
            ].map((p, i) => (
              <div key={i} className="bg-black px-8 py-10 text-left">
                <div className="text-xs uppercase tracking-widest text-white/30 mb-3">
                  0{i + 1}
                </div>
                <div className="text-lg font-medium text-white mb-3">
                  {p.label}
                </div>
                <div className="text-sm text-white/40 font-light">{p.desc}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── WHAT YOU GET — light ─── */}
      <section className="py-24 md:py-32 px-6 bg-white border-t border-black/10">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8"
          >
            <div>
              <h2 className="text-3xl md:text-5xl font-serif text-black">
                O que está incluído
              </h2>
              <div className="w-12 h-[1px] bg-black/20 mt-6" />
            </div>
            <p className="text-black/50 max-w-md font-light">
              8 templates profissionais, totalmente editáveis, desenhados para
              cobrir o ciclo de vida completo do cliente.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {[
              {
                icon: <BadgeDollarSign />,
                title: "Orçamento e Pacotes",
                desc: "Estrutura profissional de precificação e apresentação de escopo.",
              },
              {
                icon: <Layers />,
                title: "Estrutura de Campanhas",
                desc: "Organização completa do setup antes de subir nas plataformas.",
              },
              {
                icon: <PenTool />,
                title: "Briefing de Marca",
                desc: "Formulário estratégico para captura de informações cruciais do cliente.",
              },
              {
                icon: <SearchIcon />,
                title: "Estudo de Marca",
                desc: "Documento de análise estratégica do negócio e mercado.",
              },
              {
                icon: <BarChart />,
                title: "Relatório de Performance",
                desc: "Apresentação de resultados focada no que realmente importa.",
              },
              {
                icon: <BookOpen />,
                title: "Manual do Cliente",
                desc: "Onboarding profissional definindo regras, prazos e expectativas.",
              },
              {
                icon: <Briefcase />,
                title: "Proposta Comercial",
                desc: "Apresentação de serviços focada em fechamento e valor.",
              },
              {
                icon: <ShieldCheck />,
                title: "Contrato Base",
                desc: "Modelo de formalização do relacionamento comercial.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                className="group cursor-default border-t border-black/15 pt-8"
              >
                <div className="text-black/30 mb-4 group-hover:text-black transition-colors duration-300">
                  {React.cloneElement(item.icon, { className: "w-6 h-6" })}
                </div>
                <h3 className="text-lg font-medium text-black mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-black/50 font-light leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── AUTHORITY — dark ─── */}
      <section className="py-24 px-6 bg-black border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2"
          >
            <div className="relative max-w-md mx-auto">
              <div className="absolute inset-0 bg-white/5 translate-x-4 translate-y-4" />
              <img
                src={anaPhoto}
                alt="Ana Rocha"
                className="relative w-full h-auto object-cover border border-white/10 grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2 space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-serif text-white">
              Sobre a criadora
            </h2>
            <div className="w-12 h-[1px] bg-white/20" />

            <p className="text-lg text-white/60 font-light leading-relaxed pt-4">
              Ana Rocha atua há mais de 7 anos em operações globais de mídia
              paga. Atualmente lidera equipes internacionais e gerencia grandes
              contas internacionais de alto orçamento — aplicando os mesmos
              processos que estruturaram este toolkit no campo real.
            </p>
            <p className="text-white/40 font-light leading-relaxed">
              O Media Manager Toolkit nasceu da necessidade real de padronizar
              processos e treinar equipes de forma escalável, sem perder a
              qualidade artesanal do serviço. Não é teoria — são as ferramentas
              que ela usa ativamente na gestão de grandes clientes globais.
            </p>

            <div className="pt-6 grid grid-cols-3 gap-6 border-t border-white/10 mt-8">
              <div>
                <div className="text-3xl font-serif text-white/80 mb-1">
                  +7
                </div>
                <div className="text-xs uppercase tracking-wider text-white/30">
                  Anos de Mercado
                </div>
              </div>
              <div>
                <div className="text-2xl font-serif text-white/80 mb-1 leading-tight">
                  Grandes Players
                </div>
                <div className="text-xs uppercase tracking-wider text-white/30">
                  Experiência
                </div>
              </div>
              <div>
                <div className="text-3xl font-serif text-white/80 mb-1">
                  +$50M
                </div>
                <div className="text-xs uppercase tracking-wider text-white/30">
                  Gerenciados
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── FOR WHO — light ─── */}
      <section className="py-24 md:py-32 px-6 bg-white border-t border-black/10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-serif text-black">
              Este toolkit é para você?
            </h2>
            <div className="w-12 h-[1px] bg-black/20 mt-6" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:pr-12 md:border-r border-black/15"
            >
              <h3 className="text-2xl font-serif mb-8 text-black">
                Para quem é
              </h3>
              <ul className="space-y-6">
                {[
                  "Gestores de tráfego buscando profissionalizar a operação",
                  "Freelancers que querem cobrar mais caro pelos serviços",
                  "Agências em fase de estruturação de processos",
                  "Profissionais que gastam muito tempo no operacional",
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <Check className="w-5 h-5 text-black/40 shrink-0 mt-0.5" />
                    <span className="text-black/60 font-light">{text}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="md:pl-12"
            >
              <h3 className="text-2xl font-serif mb-8 text-black/30">
                Para quem não é
              </h3>
              <ul className="space-y-6">
                {[
                  "Iniciantes que ainda não sabem operar as plataformas",
                  "Quem busca 'hacks' mágicos para algoritmos",
                  "Pessoas que não querem investir tempo em organização",
                  "Operações que não têm intenção de crescer",
                ].map((text, i) => (
                  <li key={i} className="flex items-start gap-4 opacity-50">
                    <X className="w-5 h-5 text-black/40 shrink-0 mt-0.5" />
                    <span className="text-black/60 font-light">{text}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── PRICE — dark ─── */}
      <section
        id="pricing"
        className="py-24 md:py-32 px-6 bg-black border-t border-white/10 relative overflow-hidden"
      >
        {/* Decorative Sight element in background */}
        <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-5 pointer-events-none flex items-end justify-end overflow-hidden">
          <img
            src={logoSrc}
            alt=""
            aria-hidden
            className="w-full h-auto"
          />
        </div>

        <div className="max-w-3xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border border-white/15 bg-white/5 p-8 md:p-16 text-center backdrop-blur-sm"
          >
            <h2 className="text-3xl font-serif text-white mb-4">
              Acesso Imediato ao Sistema
            </h2>
            <p className="text-white/40 mb-12 max-w-md mx-auto font-light">
              Adquira a biblioteca completa de processos e comece a estruturar
              sua operação hoje.
            </p>

            <div className="mb-10 flex flex-col items-center justify-center">
              <span className="text-white/30 line-through text-lg mb-2">
                R$ 297,90
              </span>
              <div className="flex items-start justify-center gap-1">
                <span className="text-2xl font-medium mt-2 text-white/70">
                  R$
                </span>
                <span className="text-7xl font-serif tracking-tight text-white">
                  197
                </span>
                <span className="text-2xl font-medium mt-8 text-white/70">
                  ,90
                </span>
              </div>
              <span className="text-sm text-white/30 mt-3 tracking-wide uppercase">
                Preço de lançamento
              </span>
            </div>

            <Button
              size="lg"
              onClick={goToCheckout}
              className="w-full sm:w-auto min-w-[300px] rounded-none text-base bg-white text-black hover:bg-white/90"
            >
              Acessar o Toolkit Completo
            </Button>

            <div className="mt-8 pt-8 border-t border-white/10 grid grid-cols-2 gap-4 text-sm text-white/40 text-left max-w-md mx-auto">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4" /> Acesso vitalício
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4" /> Arquivos editáveis
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4" /> Atualizações grátis
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4" /> Pagamento seguro
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── FAQ — light ─── */}
      <section className="py-24 md:py-32 px-6 bg-white border-t border-black/10">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="mb-16"
          >
            <h2 className="text-3xl font-serif text-black text-center">
              Perguntas Frequentes
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Accordion
              type="single"
              collapsible
              className="w-full border-t border-black/15"
            >
              {[
                {
                  q: "Preciso ter experiência prévia na área?",
                  a: "Sim. O Toolkit é focado em estruturação de processos e não ensina a operar as ferramentas. É ideal para quem já sabe gerir campanhas e precisa organizar a operação para crescer.",
                },
                {
                  q: "O acesso ao material é vitalício?",
                  a: "Sim, ao realizar a compra você garante acesso permanente aos materiais, incluindo futuras atualizações dos documentos.",
                },
                {
                  q: "Os arquivos são editáveis?",
                  a: "Totalmente. Fornecemos os formatos nativos (Docs, Sheets, Slides) para que você possa colocar a sua marca, adaptar os textos e usar diretamente com seus clientes.",
                },
                {
                  q: "Posso usar os templates com meus clientes?",
                  a: "Sim, o propósito do Toolkit é exatamente este. Você tem licença comercial para utilizar toda a estrutura e documentos com seus clientes, garantindo uma entrega profissional.",
                },
              ].map((item, i) => (
                <AccordionItem key={i} value={`item-${i + 1}`} className="border-black/15">
                  <AccordionTrigger className="text-black text-left">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-black/50 font-light">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* ─── FINAL CTA — dark ─── */}
      <section className="py-24 md:py-32 px-6 bg-black border-t border-white/10 text-center relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <img
            src={logoSrc}
            alt=""
            aria-hidden
            className="w-[600px] h-auto"
          />
        </div>
        <div className="max-w-3xl mx-auto relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-6"
          >
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-serif text-white"
            >
              Comece a estruturar sua operação de mídia hoje.
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-lg text-white/40 font-light max-w-xl mx-auto"
            >
              Abandone o improviso e opere com a estrutura e os processos das
              grandes agências do mercado.
            </motion.p>
            <motion.div variants={fadeInUp} className="pt-4">
              <Button
                size="lg"
                onClick={goToCheckout}
                className="rounded-none text-base border border-white bg-transparent text-white hover:bg-white hover:text-black transition-colors duration-300"
              >
                Garantir Meu Acesso
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ─── FOOTER — dark ─── */}
      <footer className="py-8 border-t border-white/10 bg-black text-center text-sm text-white/20 font-light">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <img
            src={logoSrc}
            alt="Sight"
            className="h-6 w-auto opacity-50"
          />
          <p>© {new Date().getFullYear()} Sight Media. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Termos de Uso
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Privacidade
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SearchIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}
