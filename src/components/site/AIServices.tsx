import { ArrowUpRight, Bot, Check, Clapperboard } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { waLink } from "@/lib/contact";

/**
 * SERVIÇOS DE IA — edite preços e itens aqui.
 * Todos os preços são "a partir de".
 */
const agente = [
  {
    nome: "Básico",
    preco: "600",
    itens: [
      "Responde as dúvidas mais comuns a qualquer hora",
      "Preços, horários e endereço do seu negócio",
      "Passa a conversa para você quando precisar",
    ],
    destaque: false,
  },
  {
    nome: "Completo",
    preco: "1.500",
    itens: [
      "Tudo do básico",
      "Agenda horários ou anota pedidos",
      "Guarda nome e contato de quem chamou",
      "Treinado com as informações do seu negócio",
    ],
    destaque: true,
  },
];

const videos = [
  ["Vídeo avulso", "100", "1 vídeo"],
  ["Pacote 5 vídeos", "300", "5 vídeos"],
  ["Pacote 10 vídeos", "500", "10 vídeos"],
];

export function AIServices() {
  return (
    <section id="ia" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="Serviços com IA"
          title={
            <>
              Inteligência artificial <span className="text-brand">trabalhando</span> para você
            </>
          }
          description="Um atendente no WhatsApp que não dorme e vídeos que fazem a foto do imóvel ganhar movimento. Preço de entrada claro, como nos sites."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {/* Agente de IA para WhatsApp */}
          <div className="rounded-[1.75rem] bg-white/[0.07] p-7 ring-1 ring-white/15 md:p-8 lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand text-ink">
                <Bot className="h-5 w-5" />
              </span>
              <h3 className="font-display text-3xl uppercase leading-none text-white md:text-4xl">
                Agente de IA para WhatsApp
              </h3>
            </div>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
              Responde seus clientes na hora, com as informações do seu negócio, e chama você quando a conversa pede um humano.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {agente.map((a) => (
                <article
                  key={a.nome}
                  className={`flex flex-col rounded-[1.25rem] p-6 ${
                    a.destaque ? "bg-brand text-ink" : "bg-white/[0.06] text-white ring-1 ring-white/10"
                  }`}
                >
                  <h4 className="font-display text-3xl uppercase leading-none">{a.nome}</h4>
                  <div className={`mt-4 text-xs ${a.destaque ? "text-ink/70" : "text-white/75"}`}>a partir de</div>
                  <div className="font-display text-5xl leading-none">R$ {a.preco}</div>
                  <ul className="mt-5 space-y-2.5 text-sm">
                    {a.itens.map((it) => (
                      <li key={it} className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                            a.destaque ? "bg-ink text-brand" : "bg-brand text-ink"
                          }`}
                        >
                          <Check className="h-3 w-3" />
                        </span>
                        {it}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={waLink(`Olá, Cristine! Tenho interesse no agente de IA para WhatsApp ${a.nome.toLowerCase()}.`)}
                    target="_blank"
                    rel="noreferrer"
                    className={`mt-6 inline-flex items-center justify-center gap-2 rounded-full py-3 text-sm font-bold transition ${
                      a.destaque ? "bg-ink text-white" : "bg-brand text-ink"
                    }`}
                  >
                    Quero esse agente
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </article>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-end justify-between gap-4 rounded-[1.25rem] bg-gray p-6 text-ink">
              <div>
                <h4 className="font-display text-2xl uppercase leading-none">Manutenção do agente</h4>
                <p className="mt-2 max-w-md text-sm text-ink/75">
                  Ajustes nas respostas, novas informações e acompanhamento das conversas.
                </p>
              </div>
              <div className="text-right">
                <div className="text-xs text-ink/70">a partir de</div>
                <span className="font-display text-4xl leading-none">R$ 200</span>
                <span className="text-sm text-ink/70">/mês</span>
              </div>
            </div>
          </div>

          {/* Vídeo com IA a partir de foto */}
          <div className="flex flex-col rounded-[1.75rem] bg-white/[0.07] p-7 ring-1 ring-white/15 md:p-8">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand text-ink">
                <Clapperboard className="h-5 w-5" />
              </span>
              <h3 className="font-display text-3xl uppercase leading-none text-white md:text-4xl">
                Vídeo com IA
              </h3>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Para corretores: a foto do imóvel vira um vídeo curto com movimento, pronto para Reels, Stories e WhatsApp.
            </p>

            <ul className="mt-6 flex-1 space-y-3">
              {videos.map(([nome, preco, qtd]) => (
                <li
                  key={nome}
                  className="flex items-center justify-between gap-3 rounded-[1.1rem] bg-white/[0.06] px-5 py-4 ring-1 ring-white/10"
                >
                  <div>
                    <div className="text-sm font-semibold text-white">{nome}</div>
                    <div className="text-xs text-white/75">{qtd}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] text-white/75">a partir de</div>
                    <div className="font-display text-3xl leading-none text-brand">R$ {preco}</div>
                  </div>
                </li>
              ))}
            </ul>

            <a
              href={waLink("Olá, Cristine! Sou corretor(a) e quero vídeos com IA a partir das fotos dos meus imóveis.")}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-brand py-3.5 text-sm font-bold text-ink transition"
            >
              Quero meus vídeos
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
