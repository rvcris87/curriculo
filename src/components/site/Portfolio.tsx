import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Hand,
  MessageCircle,
  Monitor,
  Smartphone,
} from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { projects, type Project } from "@/data/projects";
import { waLink } from "@/lib/contact";

export function Portfolio() {
  // Só um site embutido fica carregado por vez; os outros mostram a imagem do topo.
  const [live, setLive] = useState<string | null>(null);

  return (
    <section
      id="portfolio"
      className="relative scroll-mt-24 bg-gray py-20 text-ink md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4">
        <SectionHeader
          eyebrow="Portfólio"
          tone="light"
          title={
            <>
              Navegue pelos sites{" "}
              <span className="text-background">aqui mesmo</span>
            </>
          }
          description="Cada projeto abaixo é um site funcionando. Toque na imagem para abrir o site aqui dentro, ou abra em tela cheia."
        />

        {/* Índice */}
        <nav className="mt-10 flex flex-wrap gap-2" aria-label="Projetos">
          {projects.map((p) => (
            <a
              key={p.id}
              href={`#projeto-${p.id}`}
              className="rounded-full border-2 border-ink/15 px-4 py-2 text-xs font-semibold text-ink/80 transition hover:border-background hover:bg-background hover:text-white"
            >
              {p.title}
            </a>
          ))}
        </nav>

        <div className="mt-16 space-y-28 md:space-y-36">
          {projects.map((p) => (
            <EmbeddedProject
              key={p.id}
              project={p}
              live={live === p.id}
              onOpen={() => setLive(p.id)}
              onClose={() => setLive((cur) => (cur === p.id ? null : cur))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function EmbeddedProject({
  project: p,
  live,
  onOpen,
  onClose,
}: {
  project: Project;
  live: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const frameRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  // Saiu da tela: o site embutido é descarregado e volta a imagem.
  useEffect(() => {
    const el = frameRef.current;
    if (!el || !live) return;
    const io = new IntersectionObserver(
      ([e]) => !e.isIntersecting && closeRef.current(),
      { threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [live]);

  const external = p.url.startsWith("http");
  const shownUrl = external
    ? new URL(p.url).host + new URL(p.url).pathname
    : `${window.location.host}${p.url}`;
  const poster = p.poster;
  return (
    <article id={`projeto-${p.id}`} className="scroll-mt-28">
      {/* Cabeçalho do projeto */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <div className="flex items-baseline gap-4">
            <span className="text-sm font-medium text-ink/70">
              {p.tipo}, {p.nicho.toLowerCase()}
            </span>
          </div>
          <h3 className="mt-3 font-display text-5xl uppercase leading-none tracking-tight text-ink md:text-7xl">
            {p.title}
          </h3>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink/75 md:text-base">
            {p.description}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {p.destaques.map((d) => (
              <li
                key={d}
                className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-ink/80"
              >
                {d}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center gap-2 lg:col-span-5 lg:justify-end">
          <div
            className="hidden rounded-full border-2 border-ink/15 p-1 md:flex"
            role="group"
            aria-label="Visualização"
          >
            {(
              [
                ["desktop", Monitor, "Computador"],
                ["mobile", Smartphone, "Celular"],
              ] as const
            ).map(([d, Icon, label]) => (
              <button
                key={d}
                onClick={() => setDevice(d)}
                aria-pressed={device === d}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  device === d
                    ? "bg-ink text-white"
                    : "text-ink/70 hover:text-ink"
                }`}
              >
                <Icon className="h-3.5 w-3.5" /> {label}
              </button>
            ))}
          </div>
          <a
            href={p.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink px-4 py-2 text-xs font-bold text-ink transition hover:bg-ink hover:text-white"
          >
            Abrir em tela cheia <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={waLink(
              `Olá, Cristine! Vi o projeto ${p.title} no seu portfólio e quero um site nesse estilo.`,
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-background px-4 py-2.5 text-xs font-bold text-white transition-opacity hover:opacity-90 active:scale-[0.98]"
          >
            <MessageCircle className="h-3.5 w-3.5" /> Quero um assim
          </a>
        </div>
      </div>

      {/* Site embutido: imagem até tocar, site de verdade depois */}
      <div
        ref={frameRef}
        className={`relative mx-auto mt-8 overflow-hidden border-2 border-ink bg-ink shadow-[0_40px_80px_-40px_rgba(42,5,96,0.6)] transition-[border-radius] duration-500 ${
          device === "mobile"
            ? "max-w-[400px] rounded-[2.2rem] p-2.5"
            : "max-w-none rounded-2xl"
        }`}
      >
        {device === "desktop" ? (
          <div className="flex h-10 items-center gap-2 border-b border-white/[0.06] bg-white/[0.03] px-4">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#ff5f57]/80" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#febc2e]/80" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#28c840]/80" />
            <span className="mx-auto min-w-0 max-w-[60%] truncate rounded-md bg-white/[0.06] px-4 py-1 font-mono text-[11px] text-white/75">
              {shownUrl}
            </span>
            {live ? (
              <button
                onClick={onClose}
                className="shrink-0 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-ink transition-opacity hover:opacity-90"
              >
                Fechar site
              </button>
            ) : (
              <span className="w-[74px] shrink-0" aria-hidden />
            )}
          </div>
        ) : (
          <div className="mb-2 flex h-6 items-center justify-center gap-2 px-2">
            <span className="h-1.5 w-20 rounded-full bg-white/15" />
            {live && (
              <span className="absolute right-5 top-3">
                <button
                  onClick={onClose}
                  className="shrink-0 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-ink transition-opacity hover:opacity-90"
                >
                  Fechar site
                </button>
              </span>
            )}
          </div>
        )}

        <div
          className={`relative overflow-hidden bg-white ${
            device === "mobile"
              ? "h-[720px] rounded-[1.6rem]"
              : "h-[70vh] min-h-[460px] md:h-[680px]"
          }`}
        >
          {live ? (
            <>
              <iframe
                src={p.url}
                title={`Site ${p.title}`}
                className="block h-full w-full border-0"
              />
            </>
          ) : (
            <button
              onClick={onOpen}
              aria-label={`Abrir o site ${p.title} aqui`}
              className="group absolute inset-0 block h-full w-full text-left"
            >
              {poster ? (
                <picture>
                  <source media="(max-width: 767px)" srcSet={poster.mobile} />
                  <img
                    src={device === "mobile" ? poster.mobile : poster.desktop}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </picture>
              ) : (
                <span className="grid h-full w-full place-items-center bg-ink font-display text-4xl uppercase text-white">
                  {p.title}
                </span>
              )}
              <span className="absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-black/45 to-transparent px-4 pb-6 pt-16">
                <span className="inline-flex items-center gap-2 rounded-full bg-black/85 px-5 py-2.5 text-sm font-semibold text-white ring-1 ring-white/15 transition-opacity group-hover:opacity-90">
                  <Hand className="h-4 w-4" />
                  Navegar no site
                </span>
              </span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
