import { useMemo, useState } from "react";
import { Heart, Brain, Zap } from "lucide-react";
import { CLASSES } from "@/data/classes";
import { TRILHAS } from "@/data/trilhas";
import type { ClasseId } from "@/data/tipos";
import { Button } from "@/components/ui/button";
import { useFicha } from "@/lib/ficha-store";
import { RefLink } from "./detalhe";
import { SecaoTitulo } from "./origens";

export function SecaoClasses() {
  const [classe, setClasse] = useState<ClasseId>("combatente");
  const [filtroClasse, setFiltroClasse] = useState<string>("");
  const [livro, setLivro] = useState("");
  const [q, setQ] = useState("");
  const { aplicarTrilha, ficha } = useFicha();
  const c = CLASSES.find((x) => x.id === classe) ?? CLASSES[0]!;
  const trilhas = useMemo(() => TRILHAS.filter((t) => (!filtroClasse || t.classe === filtroClasse) && (!livro || t.livro === livro) && (!q || t.nome.toLowerCase().includes(q.toLowerCase()))), [filtroClasse, livro, q]);

  return (
    <section id="classes" className="secao">
      <SecaoTitulo n="02" titulo="Classes e Trilhas" sub="Três classes e 24 trilhas, com habilidades por marcos de NEX." />
      <div role="tablist" className="mb-4 flex flex-wrap gap-2">
        {CLASSES.map((x) => (
          <button key={x.id} role="tab" aria-selected={classe === x.id} onClick={() => setClasse(x.id)}
            className={`rounded-md border px-4 py-2 font-display text-lg transition-colors ${classe === x.id ? "border-primary bg-primary text-primary-foreground" : "hover:border-primary"}`}>{x.nome}</button>
        ))}
      </div>
      <div className="dossie mb-12 grid gap-6 md:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="text-muted-foreground">{c.resumo}</p>
          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            {([["PV", c.pv, Heart, "+Vig"], ["PE", c.pe, Zap, "+Pre"], ["SAN", c.san, Brain, ""]] as const).map(([n, v, I, a]) => (
              <div key={n} className="rounded-md border p-3">
                <I className="mx-auto h-4 w-4 text-primary" />
                <p className="font-mono text-xs text-muted-foreground">{n}</p>
                <p className="font-display text-2xl">{v.inicial}{a && <span className="text-sm">{a}</span>}</p>
                <p className="text-xs text-muted-foreground">+{v.porNex}{a} por NEX</p>
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-2 text-sm">
          <p><strong>Perícias:</strong> {c.pericias}</p>
          <p><strong>Proficiências:</strong> {c.proficiencias}</p>
          {c.habilidades.map((h) => <p key={h.nome}><strong>{h.nome}.</strong> {h.descricao}</p>)}
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar trilha…" aria-label="Buscar trilhas" className="campo min-w-0 flex-1" />
        <select value={filtroClasse} onChange={(e) => setFiltroClasse(e.target.value)} aria-label="Filtrar por classe" className="campo">
          <option value="">Todas as classes</option>{CLASSES.map((x) => <option key={x.id} value={x.id}>{x.nome}</option>)}
        </select>
        <select value={livro} onChange={(e) => setLivro(e.target.value)} aria-label="Filtrar trilhas por livro" className="campo">
          <option value="">Todos os livros</option><option value="base">Livro de Regras</option><option value="sah">Sobrevivendo ao Horror</option>
        </select>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {trilhas.map((t) => (
          <article key={t.id} className="dossie flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <RefLink tipo="trilha" id={t.id} className="font-display text-xl" />
              <span className="font-mono text-[10px] uppercase text-muted-foreground">{t.livro === "sah" ? "SaH" : "Base"}</span>
            </div>
            <p className="font-mono text-xs uppercase text-primary">{CLASSES.find((x) => x.id === t.classe)?.nome}</p>
            <p className="mt-2 text-sm text-muted-foreground">{t.resumo}</p>
            <ul className="mt-3 space-y-1 text-sm">
              {t.habilidades.map((h) => <li key={h.nex} className="flex gap-2"><span className="w-9 shrink-0 font-mono text-xs text-primary">{h.nex}%</span><span>{h.nome}</span></li>)}
            </ul>
            <Button size="sm" className="mt-auto self-end" variant={ficha.trilhaId === t.id ? "secondary" : "default"} onClick={() => aplicarTrilha(t.id)}>
              {ficha.trilhaId === t.id ? "Na ficha" : "Selecionar na Ficha"}
            </Button>
          </article>
        ))}
      </div>
    </section>
  );
}
