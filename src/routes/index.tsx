import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Dices } from "lucide-react";
import { FichaProvider } from "@/lib/ficha-store";
import { DetalheProvider } from "@/components/op/detalhe";
import { Cabecalho } from "@/components/op/cabecalho";
import { SecaoOrigens } from "@/components/op/origens";
import { SecaoClasses } from "@/components/op/classes";
import { SecaoRituais } from "@/components/op/rituais";
import { SecaoFicha } from "@/components/op/ficha";
import { ElementoBadge } from "@/components/op/elemento";
import { ELEMENTO_IDS } from "@/data/elementos";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Arquivo Paranormal — Regras e Ficha de Ordem Paranormal" },
    { name: "description", content: "Catálogo de origens, trilhas e rituais de Ordem Paranormal com simulador de ficha e rolador d20." },
    { property: "og:title", content: "Arquivo Paranormal" },
    { property: "og:description", content: "Consulta rápida de regras e simulador de ficha de Ordem Paranormal." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Index,
});

function Index() {
  return (
    <FichaProvider>
      <DetalheProvider>
        <Cabecalho />
        <main>
          <section id="inicio" className="secao py-20 md:py-28">
            <p className="font-mono text-xs tracking-[0.3em] text-primary">CONFIDENCIAL · ORDO REALITAS</p>
            <h1 className="mt-3 max-w-4xl font-display text-5xl leading-tight md:text-7xl">Arquivo Paranormal</h1>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Consulta rápida de origens, classes, trilhas e rituais de Ordem Paranormal, com ficha de agente e rolador d20 que funcionam direto no navegador.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#origens" className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 font-medium text-primary-foreground hover:opacity-90"><BookOpen className="h-4 w-4" />Abrir o catálogo</a>
              <a href="#ficha" className="inline-flex items-center gap-2 rounded-md border px-5 py-3 font-medium hover:border-primary"><Dices className="h-4 w-4" />Começar uma ficha</a>
            </div>
            <div className="mt-10 flex flex-wrap gap-2">{ELEMENTO_IDS.map((e) => <ElementoBadge key={e} el={e} />)}</div>
          </section>
          <SecaoOrigens />
          <SecaoClasses />
          <SecaoRituais />
          <SecaoFicha />
        </main>
        <footer className="border-t py-8 text-center text-xs text-muted-foreground">Fã-site não oficial inspirado em Ordem Paranormal RPG.</footer>
      </DetalheProvider>
    </FichaProvider>
  );
}
