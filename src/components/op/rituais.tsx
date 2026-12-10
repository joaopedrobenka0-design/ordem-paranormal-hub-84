import { useMemo, useState } from "react";
import { X } from "lucide-react";
import { RITUAIS, CUSTO_CIRCULO } from "@/data/rituais";
import { ELEMENTO_IDS } from "@/data/elementos";
import type { Elemento } from "@/data/tipos";
import { Button } from "@/components/ui/button";
import { useFicha } from "@/lib/ficha-store";
import { ElementoBadge } from "./elemento";
import { SecaoTitulo } from "./origens";

export function SecaoRituais() {
  const [q, setQ] = useState("");
  const [els, setEls] = useState<Elemento[]>([]);
  const [circs, setCircs] = useState<number[]>([]);
  const { adicionarRitual, ficha } = useFicha();
  const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const lista = useMemo(() => RITUAIS.filter((r) =>
    (!q || (r.nome + r.descricao).toLowerCase().includes(q.toLowerCase())) && (!els.length || els.includes(r.elemento)) && (!circs.length || circs.includes(r.circulo))), [q, els, circs]);

  return (
    <section id="rituais" className="secao">
      <SecaoTitulo n="03" titulo="Grimório de Rituais" sub="Filtre por elemento e círculo. Combine filtros livremente." />
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por nome ou efeito…" aria-label="Buscar rituais" className="campo mb-3 w-full" />
      <div className="mb-6 flex flex-wrap items-center gap-2">
        {ELEMENTO_IDS.map((e) => (
          <button key={e} onClick={() => setEls(toggle(els, e))} aria-pressed={els.includes(e)} className={`rounded-full transition-opacity ${els.length && !els.includes(e) ? "opacity-40" : ""}`}><ElementoBadge el={e} /></button>
        ))}
        <span className="mx-1 h-5 w-px bg-border" />
        {[1, 2, 3, 4].map((c) => (
          <button key={c} onClick={() => setCircs(toggle(circs, c))} aria-pressed={circs.includes(c)} className={`chip ${circs.includes(c) ? "border-primary bg-primary text-primary-foreground" : ""}`}>{c}º Círculo</button>
        ))}
        {(q || els.length > 0 || circs.length > 0) && <Button size="sm" variant="ghost" onClick={() => { setQ(""); setEls([]); setCircs([]); }}><X className="h-4 w-4" />Limpar</Button>}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {lista.map((r) => (
          <article key={r.id} id={`ritual-${r.id}`} className={`dossie ritual-borda ${"el-" + r.elemento} transition-shadow`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-2xl">{r.nome}</h3>
              <div className="flex items-center gap-2"><ElementoBadge el={r.elemento} /><span className="chip">{r.circulo}º · {CUSTO_CIRCULO[r.circulo]} PE</span></div>
            </div>
            <dl className="my-3 grid grid-cols-2 gap-x-4 gap-y-1 text-xs sm:grid-cols-3">
              {([["Execução", r.execucao], ["Alcance", r.alcance], ["Alvo/Área", r.alvo], ["Duração", r.duracao], ["Resistência", r.resistencia]] as const).map(([k, v]) => (
                <div key={k}><dt className="font-mono uppercase text-muted-foreground">{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
            <p className="text-sm">{r.descricao}</p>
            {r.discente && <p className="mt-2 text-sm"><span className="chip mr-1">Discente +{r.discente.pe} PE</span>{r.discente.efeito}</p>}
            {r.verdadeiro && <p className="mt-2 text-sm"><span className="chip mr-1">Verdadeiro +{r.verdadeiro.pe} PE</span>{r.verdadeiro.efeito}</p>}
            <div className="mt-4 text-right">
              <Button size="sm" variant={ficha.rituais.includes(r.id) ? "secondary" : "default"} onClick={() => adicionarRitual(r.id)}>{ficha.rituais.includes(r.id) ? "Na ficha" : "Adicionar à Ficha"}</Button>
            </div>
          </article>
        ))}
        {!lista.length && <p className="text-muted-foreground">Nenhum ritual encontrado.</p>}
      </div>
    </section>
  );
}
