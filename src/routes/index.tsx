import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  Award, BadgeCheck, CalendarClock, Check, ChevronRight, Clock, HeartPulse, MapPin,
  Menu, MessageCircle, Microscope, Ruler, ScanSearch, ShieldCheck, Sparkles, Target,
  TimerReset, Wrench, X, Youtube, Instagram,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { AutoCarousel } from "@/components/AutoCarousel";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
// PERSONALIZE AQUI: substitua as imagens em src/assets pelas fotos reais
import heroImg from "@/assets/hero.jpg";
import afiadorImg from "@/assets/afiador.jpg";
import certImg from "@/assets/cert.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${SITE.name} — Afiação de alicates para manicure, pedicure e podologia` },
      { name: "description", content: "Alicates com corte de fábrica de novo. Afiação artesanal com teste de corte, desde 2005. Traga seus instrumentos." },
      { property: "og:title", content: `${SITE.name} — Afiação profissional desde ${SITE.since}` },
      { property: "og:description", content: "Afiação de alicates e instrumentos para manicures, pedicures e podólogos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  { href: "#comparativo", label: "Comparativo" },
  { href: "#etapas", label: "Etapas" },
  { href: "#sobre", label: "Sobre" },
  { href: "#beneficios", label: "Benefícios" },
  { href: "#faq", label: "Dúvidas" },
];

/* ---------- Botões padronizados (CTAs) ---------- */
function GoogleBtn({ className, label = "Ver rota no Google" }: { className?: string; label?: string }) {
  return (
    <a href={SITE.googleUrl} target="_blank" rel="noopener noreferrer"
      className={cn("inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-primary to-primary-glow px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-gold)] transition hover:brightness-110", className)}>
      <MapPin className="h-4 w-4 shrink-0" /> {label}
    </a>
  );
}
function WhatsBtn({ className, label = "Chamar no WhatsApp" }: { className?: string; label?: string }) {
  return (
    <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer"
      className={cn("inline-flex items-center justify-center gap-2 rounded-full border border-primary/60 px-5 py-3 text-sm font-semibold text-primary transition hover:bg-primary/10", className)}>
      <MessageCircle className="h-4 w-4 shrink-0" /> {label}
    </a>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">{children}</p>;
}
function SectionTitle({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">{title}</h2>
      {sub && <p className="mt-4 text-muted-foreground">{sub}</p>}
    </div>
  );
}

/* ---------- 1. Header ---------- */
function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-4 py-3 md:px-8">
        <a href="#topo" className="flex items-center gap-2">
          <Logo />
          <span className="font-display text-lg font-bold">{SITE.name}</span>
        </a>
        <nav className="hidden justify-center gap-7 lg:flex" aria-label="Principal">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-muted-foreground transition hover:text-primary">{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center justify-end gap-2">
          <GoogleBtn className="hidden px-4 py-2 md:inline-flex" label="Rota GPS" />
          <WhatsBtn className="hidden px-4 py-2 md:inline-flex" label="WhatsApp" />
          <button type="button" className="p-2 text-primary lg:hidden" aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen((o) => !o)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border px-4 pb-5 lg:hidden" aria-label="Menu móvel">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block py-3 text-muted-foreground">{n.label}</a>
          ))}
          <div className="mt-3 grid grid-cols-2 gap-2 md:hidden">
            <GoogleBtn label="Rota GPS" />
            <WhatsBtn label="WhatsApp" />
          </div>
        </nav>
      )}
    </header>
  );
}

function Logo() {
  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-primary/60 text-primary">
      <Sparkles className="h-4 w-4" />
    </span>
  );
}

/* ---------- 2. Hero ---------- */
const DIFERENCIAIS = [
  { icon: ShieldCheck, title: "Atendimento especializado", text: "Só instrumentos de manicure e podologia." },
  { icon: BadgeCheck, title: "Afiador credenciado", text: "Formação e certificações na área." },
  { icon: CalendarClock, title: `Afiando desde ${SITE.since}`, text: "Mais de 20 anos de bancada." },
];
function DiferencialCard({ d }: { d: (typeof DIFERENCIAIS)[number] }) {
  return (
    <div className="h-full rounded-xl border border-border bg-card p-4">
      <d.icon className="h-5 w-5 text-primary" />
      <p className="mt-2 text-sm font-semibold">{d.title}</p>
      <p className="mt-1 text-xs text-muted-foreground">{d.text}</p>
    </div>
  );
}
function Hero() {
  return (
    <section id="topo" className="relative overflow-hidden py-14 md:py-20">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--accent),transparent_60%)]" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 md:grid-cols-2 lg:max-w-[75vw] xl:max-w-6xl">
        <div className="relative hidden md:block">
          <img src={heroImg} alt="Alicate de cutícula sendo afiado na pedra da oficina" fetchPriority="high"
            width={1312} height={1199} className="aspect-[4/5] w-full rounded-2xl border border-primary/30 object-cover shadow-[var(--shadow-gold)]" />
          <div className="absolute -bottom-5 -right-5 rounded-xl border border-primary/40 bg-card px-5 py-3">
            <p className="font-display text-2xl font-bold text-primary">+20 anos</p>
            <p className="text-xs text-muted-foreground">de afiação profissional</p>
          </div>
        </div>
        <div>
          {/* PERSONALIZE AQUI: textos da hero */}
          <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Corte suave, trabalho rápido, cliente feliz</h3>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">
            Seu alicate cortando <span className="text-gold-gradient">como novo</span> — ou melhor.
          </h1>
          <h2 className="mt-5 max-w-xl text-lg text-muted-foreground">
            Afiação artesanal para manicures, pedicures e podólogos: corrigimos o alinhamento, devolvemos o fio e testamos cada peça antes de entregar.
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:flex">
            <WhatsBtn />
            <GoogleBtn />
          </div>
          <div className="mt-10 hidden grid-cols-3 gap-3 md:grid">
            {DIFERENCIAIS.map((d) => <DiferencialCard key={d.title} d={d} />)}
          </div>
          <AutoCarousel label="Diferenciais" className="mt-10 md:hidden">
            {DIFERENCIAIS.map((d) => <DiferencialCard key={d.title} d={d} />)}
          </AutoCarousel>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. Comparativo ---------- */
const TORRES = [
  { title: "Alicate sem afiação", tag: "Usado", highlight: false,
    items: ["Mastiga a cutícula em vez de cortar", "Pontas desalinhadas", "Mais esforço na mão", "Risco de ferir a cliente"] },
  { title: "Alicate novo", tag: "De fábrica", highlight: false,
    items: ["Corte bom nas primeiras semanas", "Fio de fábrica nem sempre ajustado", "Custo alto a cada troca", "Perde o fio com o uso"] },
  { title: "Afiado pelo afiador", tag: "Recomendado", highlight: true,
    items: ["Corte preciso e limpo", "Pontas alinhadas e ajustadas", "Testado antes da entrega", "Fração do preço de um novo"] },
];
function Torre({ t, mobile }: { t: (typeof TORRES)[number]; mobile?: boolean }) {
  const body = (
    <>
      <span className={cn("self-start rounded-full px-3 py-1 text-xs font-semibold", t.highlight ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>{t.tag}</span>
      <h3 className="mt-4 font-display text-2xl font-bold">{t.title}</h3>
      <ul className="mt-6 space-y-3">
        {t.items.map((i) => (
          <li key={i} className="flex gap-3 text-sm">
            {t.highlight ? <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> : <X className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />}
            <span className={t.highlight ? "" : "text-muted-foreground"}>{i}</span>
          </li>
        ))}
      </ul>
    </>
  );
  const base = cn("flex h-full flex-col rounded-2xl border p-7",
    t.highlight ? "border-primary bg-accent shadow-[var(--shadow-gold)] md:-translate-y-3" : "border-border bg-card");
  if (!t.highlight) return <div className={base}>{body}</div>;
  if (mobile)
    return (
      <div className={base}>
        {body}
        <GoogleBtn className="mt-8" label="Quero afiar o meu" />
      </div>
    );
  // Desktop: torre inteira clicável para a ficha do Google
  return (
    <a href={SITE.googleUrl} target="_blank" rel="noopener noreferrer" className={cn(base, "group transition hover:brightness-110")}>
      {body}
      <span className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-primary to-primary-glow px-5 py-3 text-sm font-semibold text-primary-foreground">
        <MapPin className="h-4 w-4" /> Quero afiar o meu
      </span>
    </a>
  );
}
function Comparativo() {
  return (
    <section id="comparativo" className="bg-background-alt py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle eyebrow="Comparativo" title="Sem afiação, novo ou afiado pelo especialista?" sub="Veja por que a afiação profissional é a escolha mais inteligente para quem vive do próprio alicate." />
        <div className="hidden items-stretch gap-6 md:grid md:grid-cols-3">
          {TORRES.map((t) => <Torre key={t.title} t={t} />)}
        </div>
        <AutoCarousel label="Comparativo de alicates" className="md:hidden">
          {TORRES.map((t) => <Torre key={t.title} t={t} mobile />)}
        </AutoCarousel>
      </div>
    </section>
  );
}

/* ---------- 4. Etapas ---------- */
const ETAPAS = [
  { icon: ScanSearch, title: "Avaliação", text: "Analisamos o fio, as pontas, a mola e o estado geral de cada instrumento." },
  { icon: Ruler, title: "Alinhamento", text: "Corrigimos o encontro das lâminas para que fechem por igual, da base à ponta." },
  { icon: Wrench, title: "Afiação", text: "Refazemos o fio com pedras e rebolos adequados, sem desgastar além do necessário." },
  { icon: Sparkles, title: "Acabamento", text: "Polimento, remoção de rebarbas e ajuste da articulação para um movimento macio." },
  { icon: Microscope, title: "Teste de corte", text: "Cada peça é testada antes de voltar para suas mãos. Só sai daqui cortando." },
];
function EtapaCard({ e, n }: { e: (typeof ETAPAS)[number]; n: number }) {
  return (
    <div className="h-full rounded-2xl border border-border bg-card p-6">
      <p className="font-display text-4xl font-bold text-primary/40">0{n}</p>
      <e.icon className="mt-2 h-6 w-6 text-primary" />
      <h3 className="mt-3 text-lg font-semibold">{e.title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{e.text}</p>
    </div>
  );
}
function Etapas() {
  return (
    <section id="etapas" className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle eyebrow="Como trabalhamos" title="As 5 etapas de uma afiação de verdade" />
        <ol className="relative hidden grid-cols-5 gap-6 md:grid">
          <div className="absolute left-0 right-0 top-6 h-px bg-linear-to-r from-transparent via-primary/60 to-transparent" />
          {ETAPAS.map((e, i) => (
            <li key={e.title} className="relative text-center">
              <span className="relative mx-auto grid h-12 w-12 place-items-center rounded-full border-2 border-primary bg-background font-display font-bold text-primary">{i + 1}</span>
              <e.icon className="mx-auto mt-5 h-6 w-6 text-primary" />
              <h3 className="mt-3 font-semibold">{e.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{e.text}</p>
            </li>
          ))}
        </ol>
        <AutoCarousel label="Etapas da afiação" className="md:hidden">
          {ETAPAS.map((e, i) => <EtapaCard key={e.title} e={e} n={i + 1} />)}
        </AutoCarousel>
      </div>
    </section>
  );
}

/* ---------- 5. Sobre ---------- */
// PERSONALIZE AQUI: troque as imagens e títulos das certificações
const CERTS = [
  { title: "Curso de Afiação Profissional", img: certImg },
  { title: "Biossegurança em Instrumentais", img: certImg },
  { title: "Especialização em Podologia", img: certImg },
  { title: "Associação de Afiadores", img: certImg },
];
function CertCard({ c, onOpen }: { c: (typeof CERTS)[number]; onOpen: () => void }) {
  return (
    <button type="button" onClick={onOpen} className="group block w-full overflow-hidden rounded-xl border border-border bg-card text-left transition hover:border-primary">
      <img src={c.img} alt={`Certificado: ${c.title}`} loading="lazy" className="aspect-[3/2] w-full object-cover transition group-hover:scale-105" />
      <p className="flex items-center gap-2 p-3 text-sm font-medium"><Award className="h-4 w-4 shrink-0 text-primary" /> {c.title}</p>
    </button>
  );
}
function Sobre() {
  const [open, setOpen] = useState<number | null>(null);
  const current = open === null ? undefined : CERTS[open];
  const paragraphs = [
    `Comecei em ${SITE.since}, afiando os alicates das manicures do bairro numa bancada pequena. Logo percebi que um instrumento bem afiado muda o dia de trabalho de uma profissional.`,
    "Me especializei em instrumentos de manicure, pedicure e podologia: alicates, espátulas, tesouras e bisturis. É só isso que faço — e faço com obsessão por detalhe.",
    "Hoje atendo milhares de profissionais e clínicas, sempre com o mesmo propósito: devolver ferramentas seguras, precisas e prontas para o próximo atendimento.",
  ];
  return (
    <section id="sobre" className="bg-background-alt py-20">
      <div className="mx-auto max-w-6xl px-4 lg:max-w-[75vw] xl:max-w-6xl">
        <div className="grid items-center gap-12 md:grid-cols-[2fr_3fr]">
          <div className="relative hidden md:block">
            <div className="absolute -inset-3 rounded-3xl bg-linear-to-br from-primary/40 to-transparent blur-xl" />
            <img src={afiadorImg} alt="Afiador na oficina segurando um alicate" loading="lazy" width={1024} height={1536}
              className="relative aspect-[3/4] w-full rounded-2xl border border-primary/40 object-cover" />
            <span className="absolute -top-4 -right-4 rounded-full bg-linear-to-r from-primary to-primary-glow px-5 py-2 font-display text-lg font-bold text-primary-foreground shadow-[var(--shadow-gold)]">
              Desde {SITE.since}
            </span>
          </div>
          <div>
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 md:block">
              <div className="relative md:hidden">
                <img src={afiadorImg} alt="Afiador na oficina" loading="lazy" className="h-28 w-auto rounded-xl border border-primary/40 object-contain" />
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground">Desde {SITE.since}</span>
              </div>
              <div className="min-w-0">
                <Eyebrow>Sobre o afiador</Eyebrow>
                {/* PERSONALIZE AQUI: nome e história do afiador */}
                <h2 className="mt-2 font-display text-2xl font-bold md:text-4xl">Prazer, sou o Carlos Mendes</h2>
              </div>
            </div>
            <div className="mt-6 space-y-4 text-muted-foreground">
              {paragraphs.map((p) => <p key={p}>{p}</p>)}
            </div>
            <h4 className="mt-8 border-l-2 border-primary pl-4 font-display text-xl italic text-primary">
              “Alicate bom não é o mais caro. É o que corta certo na mão de quem sabe usar.”
            </h4>
            <div className="mt-8 grid grid-cols-1 gap-3 sm:flex">
              <GoogleBtn />
              <WhatsBtn />
            </div>
          </div>
        </div>
        <h3 className="mb-6 mt-16 text-center font-display text-2xl font-bold">Certificações</h3>
        <div className="hidden grid-cols-4 gap-5 md:grid">
          {CERTS.map((c, i) => <CertCard key={c.title} c={c} onOpen={() => setOpen(i)} />)}
        </div>
        <AutoCarousel label="Certificações" className="md:hidden">
          {CERTS.map((c, i) => <CertCard key={c.title} c={c} onOpen={() => setOpen(i)} />)}
        </AutoCarousel>
      </div>
      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-3xl border-primary/40 bg-card p-3">
          <DialogTitle className="px-2 pt-1 font-display">{current?.title}</DialogTitle>
          {current && <img src={current.img} alt={`Certificado ampliado: ${current.title}`} className="w-full rounded-lg" />}
        </DialogContent>
      </Dialog>
    </section>
  );
}

/* ---------- 6. Benefícios ---------- */
const BENEFICIOS = [
  { icon: Target, title: "Precisão no corte", text: "Cutícula cortada de uma vez, sem repuxar e sem retrabalho." },
  { icon: HeartPulse, title: "Saúde da profissional", text: "Menos força na mão e no punho, menos dor no fim do dia." },
  { icon: TimerReset, title: "Vida útil prolongada", text: "Afiação correta preserva o aço e adia a compra de um novo." },
  { icon: ShieldCheck, title: "Controle de qualidade", text: "Cada peça passa por teste de corte antes da entrega." },
];
function BenefCard({ b }: { b: (typeof BENEFICIOS)[number] }) {
  return (
    <div className="h-full rounded-2xl border border-border bg-card p-6 transition hover:border-primary/60">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-primary"><b.icon className="h-5 w-5" /></span>
      <h3 className="mt-4 text-lg font-semibold">{b.title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{b.text}</p>
    </div>
  );
}
function Beneficios() {
  return (
    <section id="beneficios" className="py-20">
      <div className="mx-auto max-w-6xl px-4">
        <SectionTitle eyebrow="Benefícios" title="Por que afiar com um especialista" />
        <div className="hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-4">
          {BENEFICIOS.map((b) => <BenefCard key={b.title} b={b} />)}
        </div>
        <AutoCarousel label="Benefícios" className="md:hidden">
          {BENEFICIOS.map((b) => <BenefCard key={b.title} b={b} />)}
        </AutoCarousel>
      </div>
    </section>
  );
}

/* ---------- 7. FAQ ---------- */
// PERSONALIZE AQUI: perguntas e respostas
const FAQ = [
  ["Quanto tempo leva a afiação?", "Na maioria dos casos, entregamos no mesmo dia. Em períodos de alta demanda, em até 48 horas."],
  ["Preciso agendar?", "Não é obrigatório, mas chamar no WhatsApp antes garante atendimento mais rápido."],
  ["Com que frequência devo afiar meu alicate?", "Depende do uso. Para quem atende todos os dias, a média é a cada 30 a 60 dias."],
  ["Vocês afiam outros instrumentos?", "Sim: tesouras, espátulas, cortadores de unha e instrumentais de podologia."],
  ["E se o alicate não ficar bom?", "Todo instrumento é testado antes da entrega. Se não ficar satisfeita, refazemos sem custo."],
  ["Como chego até a oficina?", "Toque em “Ver rota no Google” e o GPS do seu celular abre com o caminho pronto."],
] as const;
function Faq() {
  return (
    <section id="faq" className="bg-background-alt py-20">
      <div className="mx-auto max-w-3xl px-4">
        <SectionTitle eyebrow="FAQ" title="Perguntas frequentes" />
        <Accordion type="single" collapsible className="rounded-2xl border border-border bg-card px-6">
          {FAQ.map(([q, a]) => (
            <AccordionItem key={q} value={q}>
              <AccordionTrigger className="text-left text-base hover:text-primary">{q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ---------- 8. Footer ---------- */
function TikTok({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9.1a7.4 7.4 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6Z" />
    </svg>
  );
}
function Footer() {
  const socials = [
    { href: SITE.social.youtube, label: "YouTube", Icon: Youtube },
    { href: SITE.social.instagram, label: "Instagram", Icon: Instagram },
    { href: SITE.social.tiktok, label: "TikTok", Icon: TikTok },
  ];
  return (
    <footer className="border-t border-border py-16">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-3 lg:max-w-[75vw] xl:max-w-6xl">
        <div>
          <div className="flex items-center gap-2"><Logo /><span className="font-display text-xl font-bold">{SITE.name}</span></div>
          <p className="mt-4 text-sm text-muted-foreground">{SITE.tagline}</p>
          <div className="mt-6 grid grid-cols-2 gap-2">
            <GoogleBtn className="px-3" label="Rota GPS" />
            <WhatsBtn className="px-3" label="WhatsApp" />
          </div>
          <div className="mt-6 flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-border text-primary transition hover:border-primary">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="hidden md:block">
          <h3 className="font-display text-lg font-bold text-primary">Localização</h3>
          <address className="mt-4 space-y-1 text-sm not-italic text-muted-foreground">
            <p>{SITE.address.street}</p>
            <p>{SITE.address.district}</p>
            <p>{SITE.address.city}</p>
            <p>{SITE.address.zip}</p>
          </address>
          <h4 className="mt-6 flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4 text-primary" /> Horário de funcionamento</h4>
          <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
            {SITE.hours.map((h) => <li key={h}>{h}</li>)}
          </ul>
        </div>
        <div>
          <iframe title={`Mapa da ${SITE.name}`} src={SITE.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            className="h-40 w-full rounded-xl border border-border md:h-56" />
          <a href={SITE.googleUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm text-primary hover:underline">
            Abrir no Google Maps <ChevronRight className="h-4 w-4" />
          </a>
        </div>
      </div>
      <p className="mt-12 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} {SITE.name}. Todos os direitos reservados.</p>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Comparativo />
        <Etapas />
        <Sobre />
        <Beneficios />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
