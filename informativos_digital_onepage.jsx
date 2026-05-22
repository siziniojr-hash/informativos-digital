import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Mail,
  PhoneCall,
  Radio,
  ShieldCheck,
  BarChart3,
  Workflow,
  Users,
  Send,
  Bot,
  Building2,
  LockKeyhole,
  Sparkles,
  LineChart,
  Globe2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const channels = [
  {
    icon: MessageCircle,
    title: "WhatsApp Business API",
    text: "Comunicação oficial, notificações, alertas, templates e jornadas automatizadas com rastreabilidade e governança.",
  },
  {
    icon: Radio,
    title: "RCS",
    text: "Mensagens ricas, interativas e com identidade visual da marca no aplicativo nativo de mensagens do celular.",
  },
  {
    icon: Mail,
    title: "E-mail",
    text: "Canal complementar para comunicações formais, documentos, campanhas informativas e relacionamento corporativo.",
  },
  {
    icon: PhoneCall,
    title: "Voz",
    text: "Disparo de comunicados por voz, lembretes e confirmações para reforçar campanhas críticas e ampliar alcance.",
  },
];

const benefits = [
  "Operação multicanal com visão centralizada",
  "Rastreabilidade de eventos, entregas e interações",
  "Redução de processos manuais e canais fragmentados",
  "Integração com bases, sistemas, APIs e fluxos internos",
  "Padronização da comunicação com clientes, equipes e públicos externos",
  "Governança, segurança e controle sobre mensagens enviadas",
];

const useCases = [
  "Avisos institucionais",
  "Comunicados corporativos",
  "Campanhas de relacionamento",
  "Notificações transacionais",
  "Cobranças informativas",
  "Alertas operacionais",
  "Confirmações e lembretes",
  "Comunicados internos",
];

const steps = [
  {
    title: "Planejamento",
    text: "Mapeamento do objetivo, público, canais, regras de envio, indicadores e critérios operacionais.",
  },
  {
    title: "Configuração",
    text: "Preparação dos canais, modelos de mensagem, integrações, bases e parâmetros da campanha.",
  },
  {
    title: "Execução",
    text: "Envios coordenados por canal, com acompanhamento técnico e controle dos eventos operacionais.",
  },
  {
    title: "Inteligência",
    text: "Análise de entregas, leituras, falhas, interações e oportunidades para otimização contínua.",
  },
];

export default function InformativosDigitalOnePage() {
  return (
    <main className="min-h-screen bg-[#070b14] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070b14]/80 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300 via-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/20">
              <Send size={19} />
            </div>
            <div>
              <p className="text-lg font-semibold tracking-[-0.02em]">Informativos Digital</p>
              <p className="text-xs text-slate-400">Enterprise Messaging Platform</p>
            </div>
          </div>
          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 md:flex">
            <a href="#solucao" className="transition hover:text-white">Solução</a>
            <a href="#canais" className="transition hover:text-white">Canais</a>
            <a href="#beneficios" className="transition hover:text-white">Benefícios</a>
            <a href="#contato" className="transition hover:text-white">Contato</a>
          </nav>
          <Button className="rounded-full bg-white px-5 text-slate-950 hover:bg-slate-100">
            Falar com especialista
          </Button>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(59,130,246,0.35),transparent_35%),radial-gradient(circle_at_85%_20%,rgba(34,211,238,0.18),transparent_30%),linear-gradient(135deg,#070b14_0%,#101827_55%,#05070d_100%)]" />
        <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 md:grid-cols-2 md:py-32">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-cyan-100 shadow-2xl shadow-blue-950/30 backdrop-blur-xl">
              <Sparkles size={16} /> Comunicação digital para operações de alto volume
            </div>
            <h1 className="max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.03em] md:text-6xl">
              Informativos digitais com alcance, controle e presença de marca.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
              Uma solução multicanal para empresas que precisam enviar comunicações informativas, transacionais e institucionais por WhatsApp, RCS, E-mail e Voz, com governança, rastreabilidade e eficiência operacional.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button className="h-13 rounded-full bg-gradient-to-r from-cyan-300 to-blue-500 px-8 text-base font-medium text-slate-950 shadow-xl shadow-blue-500/20 hover:opacity-95">
                Solicitar demonstração <ArrowRight className="ml-2" size={18} />
              </Button>
              <Button variant="outline" className="h-13 rounded-full border-white/15 bg-white/5 px-8 text-base text-white backdrop-blur-xl hover:bg-white/10 hover:text-white">
                Conhecer a solução
              </Button>
            </div>
            <div className="mt-10 grid max-w-2xl grid-cols-3 gap-4 text-sm text-slate-400">
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl"><strong className="block text-3xl text-white">4</strong> canais digitais</div>
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl"><strong className="block text-3xl text-white">API</strong> integrações</div>
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl"><strong className="block text-3xl text-white">360°</strong> operação</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.55, delay: 0.1 }}>
            <div className="relative mx-auto max-w-md rounded-[2.2rem] border border-white/10 bg-white/[0.07] p-4 shadow-2xl shadow-black/40 backdrop-blur-2xl">
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-cyan-400/20 blur-2xl" />
              <div className="relative rounded-[1.7rem] border border-white/10 bg-[#0b1220]/95 p-6 text-white">
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-200">Painel de campanha</span>
                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-200">Ativa</span>
                </div>
                <div className="space-y-3">
                  {channels.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                            <Icon size={18} />
                          </div>
                          <span className="font-medium">{item.title.split(" ")[0]}</span>
                        </div>
                        <span className="text-sm text-cyan-200">Monitorado</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl">
                  <BarChart3 className="mb-3 text-cyan-200" />
                  <p className="text-sm text-slate-400">Eventos</p>
                  <p className="text-2xl font-semibold text-white">98,7%</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl">
                  <Users className="mb-3 text-cyan-200" />
                  <p className="text-sm text-slate-400">Segmentos</p>
                  <p className="text-2xl font-semibold text-white">12</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="solucao" className="relative mx-auto max-w-7xl px-5 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-semibold uppercase tracking-[0.25em] text-cyan-300">A solução</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">Uma camada premium para comunicação digital corporativa.</h2>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            Centralize o envio de informativos digitais em uma operação estruturada, segura e escalável. Ideal para empresas que precisam comunicar grandes bases com clareza, velocidade e controle.
          </p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            { icon: Workflow, title: "Jornadas multicanal", text: "Combine canais digitais conforme perfil da campanha, criticidade da mensagem e comportamento do público." },
            { icon: Bot, title: "Automação inteligente", text: "Estruture fluxos de envio, respostas, confirmações e encaminhamentos para otimizar processos operacionais." },
            { icon: LockKeyhole, title: "Segurança e governança", text: "Apoie suas comunicações com rastreabilidade, padronização, controle de acesso e boas práticas de conformidade." },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="rounded-[2rem] border-white/10 bg-white/[0.06] text-white shadow-2xl shadow-black/20 backdrop-blur-xl">
                <CardContent className="p-8">
                  <div className="mb-6 flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300 to-blue-500 text-slate-950">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-4 leading-7 text-slate-300">{item.text}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section id="canais" className="relative overflow-hidden border-y border-white/10 bg-[#0b1220] px-5 py-24 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(34,211,238,0.12),transparent_30%),radial-gradient(circle_at_90%_80%,rgba(59,130,246,0.18),transparent_35%)]" />
        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="font-semibold uppercase tracking-[0.25em] text-cyan-300">Canais integrados</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">Chegue ao público certo, no canal mais adequado.</h2>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-4">
            {channels.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="group rounded-[2rem] border border-white/10 bg-white/[0.05] p-7 backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white/[0.08]">
                  <Icon className="mb-6 text-cyan-300" size={36} />
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-300">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="beneficios" className="mx-auto grid max-w-7xl gap-14 px-5 py-24 md:grid-cols-2">
        <div>
          <p className="font-semibold uppercase tracking-[0.25em] text-cyan-300">Benefícios</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">Mais eficiência para comunicações que precisam ser vistas.</h2>
          <p className="mt-6 text-lg leading-8 text-slate-300">
            A solução foi desenhada para empresas que precisam comunicar grandes volumes com qualidade, rapidez e controle, substituindo processos fragmentados por uma operação digital coordenada.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-5"><LineChart className="mb-3 text-cyan-300" /><p className="font-medium">Indicadores operacionais</p></div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.05] p-5"><Globe2 className="mb-3 text-cyan-300" /><p className="font-medium">Alcance multicanal</p></div>
          </div>
        </div>
        <div className="grid gap-4">
          {benefits.map((benefit) => (
            <div key={benefit} className="flex items-start gap-4 rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-xl shadow-black/10 backdrop-blur-xl">
              <CheckCircle2 className="mt-0.5 shrink-0 text-cyan-300" size={23} />
              <p className="font-medium text-slate-200">{benefit}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-5 py-24 text-slate-950">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-semibold uppercase tracking-[0.25em] text-blue-600">Aplicações</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">Use em diferentes jornadas de comunicação.</h2>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {useCases.map((useCase) => (
              <div key={useCase} className="rounded-[1.7rem] border border-slate-200 bg-slate-50 p-6 text-center font-medium text-slate-700 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                {useCase}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24">
        <div className="mb-12 max-w-3xl">
          <p className="font-semibold uppercase tracking-[0.25em] text-cyan-300">Modelo operacional</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">Da estratégia ao acompanhamento de resultados.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-7 shadow-2xl shadow-black/10 backdrop-blur-xl">
              <span className="text-sm font-semibold text-cyan-300">0{index + 1}</span>
              <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
              <p className="mt-4 leading-7 text-slate-300">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contato" className="px-5 pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.4rem] border border-white/10 bg-gradient-to-br from-white/[0.12] to-white/[0.04] text-white shadow-2xl shadow-black/30 backdrop-blur-xl">
          <div className="grid gap-10 p-8 md:grid-cols-2 md:p-14">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">
                <Building2 size={16} /> Comunicação corporativa digital
              </div>
              <h2 className="text-3xl font-semibold tracking-[-0.03em] md:text-4xl">Pronto para digitalizar seus informativos?</h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                Fale com um especialista e entenda como estruturar uma operação de envio digital por WhatsApp, RCS, E-mail e Voz para sua empresa.
              </p>
            </div>
            <div className="rounded-[2rem] bg-white p-7 text-slate-950 shadow-2xl">
              <p className="text-2xl font-semibold">Solicite uma demonstração</p>
              <p className="mt-2 text-slate-600">Receba uma análise inicial para o seu cenário de comunicação.</p>
              <div className="mt-6 grid gap-3">
                <input className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 outline-none focus:border-blue-500" placeholder="Nome" />
                <input className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 outline-none focus:border-blue-500" placeholder="E-mail corporativo" />
                <input className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 outline-none focus:border-blue-500" placeholder="Telefone / WhatsApp" />
                <textarea className="min-h-28 rounded-2xl border border-slate-200 bg-slate-50 p-4 outline-none focus:border-blue-500" placeholder="Conte brevemente sua necessidade" />
                <Button className="h-12 rounded-full bg-slate-950 text-base hover:bg-slate-800">Enviar solicitação</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#05070d] px-5 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Informativos Digital. Todos os direitos reservados.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white">Privacidade</a>
            <a href="#" className="hover:text-white">Segurança</a>
            <a href="#" className="hover:text-white">Contato</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
