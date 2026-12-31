import type { ReactNode } from "react";

export function SectionHeader({
  // eyebrow segue no tipo para não quebrar quem passa, mas não aparece mais (guias Hallmark e Impeccable)
  eyebrow: _eyebrow,
  title,
  description,
  align = "left",
  animated = true,
  tone = "dark",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  animated?: boolean;
  /** "dark" = seção roxa (texto claro) · "light" = seção cinza (texto roxo) */
  tone?: "dark" | "light";
}) {
  const light = tone === "light";
  return (
    <div
      className={`${animated ? "section-reveal " : ""}${
        align === "center" ? "mx-auto max-w-4xl text-center" : "max-w-4xl"
      }`}
    >
      <h2
        className={`font-display text-5xl uppercase leading-[0.92] tracking-tight sm:text-6xl md:text-7xl ${
          light ? "text-ink" : "text-white"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 max-w-2xl text-base leading-relaxed ${
            light ? "text-ink/75" : "text-muted-foreground"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
