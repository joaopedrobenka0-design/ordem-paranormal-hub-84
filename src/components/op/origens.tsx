import { useMemo, useState } from "react";
import { X } from "lucide-react";
import { ORIGENS } from "@/data/origens";
import type { Origem } from "@/data/tipos";
import { Button } from "@/components/ui/button";
import { useFicha } from "@/lib/ficha-store";
import { RefLink, livroNome } from "./detalhe";

const FOCOS: Origem["foco"][] = ["combate", "social", "investigação", "sobrevivência", "paranormal"];

export function SecaoOrigens() {
  const [q, setQ] = useState("");
  const [foco, setFoco] = useState<string>("");
  const [livro, setLivro] = useState<string>("");
  const { aplicarOrigem, ficha } = useFicha();
  const lista = useMemo(() => ORIGENS.filter((o) =>
    (!q || (o.nome + o.resumo + o.poder.nome + o.pericias.join()).toLowerCase().includes(q.toLowerCase())) && (!foco || o.foco === foco) && (!livro || o.livro === livro)), [q, foco, livro]);

  return (
    <section id="origens" className="secao">
      <SecaoTitulo n="01" titulo="Origens" sub="O passado do seu agente: perícias treinadas e um poder único." />
      <div className="mb-6 flex flex-wrap gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar origem, perícia ou poder…" aria-label="Buscar origens" className="campo min-w-0 flex-1" />
        <select value={foco} onChange={(e) => setFoco(e.target.value)} aria-label="Filtrar por foco" className="campo">
          <option value="">Todos os focos</option>{FOCOS.map((f) => <option key={f} value={f}>{f}</option>)}
        </select>
        <select value={livro} onChange={(e) => setLivro(e.target.value)} aria-label="Filtrar por livro" className="campo">
          <option value="">Todos os livros</option><option value="base">Livro de Regras</option><option value="sah">Sobrevivendo ao Horror</option>
        </select>
        {(q || foco || livro) && <Button variant="outline" onClick={() => { setQ(""); setFoco(""); setLivro(""); }}><X className="h-4 w-4" />Limpar</Button>}
      </div>
      <p className="mb-4 font-mono text-xs text-muted-foreground">{lista.length} origens</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {lista.map((o) => (
          <article key={o.id} className="dossie flex flex-col">
            <div className="mb-2 flex items-center justify-between gap-2">
              <RefLink tipo="origem" id={o.id} className="font-display text-xl" />
              <span className="font-mono text-[10px] uppercase text-muted-foreground">{o.livro === "sah" ? "SaH" : "Base"}</span>
            </div>
            <p className="text-sm text-muted-foreground">{o.resumo}</p>
            <div className="my-3 flex flex-wrap gap-1.5">{o.pericias.map((p) => <span key={p} className="chip">{p}</span>)}</div>
            <p className="text-sm"><strong>{o.poder.nome}.</strong> {o.poder.descricao}</p>
            <div className="mt-auto flex items-center justify-between pt-4">
              <span className="text-xs capitalize text-muted-foreground">{o.foco} · {livroNome(o.livro)}</span>
              <Button size="sm" variant={ficha.origemId === o.id ? "secondary" : "default"} onClick={() => aplicarOrigem(o.id)}>
                {ficha.origemId === o.id ? "Na ficha" : "Aplicar na Ficha"}
              </Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function SecaoTitulo({ n, titulo, sub }: { n: string; titulo: string; sub: string }) {
  return (
    <div className="mb-8">
      <p className="font-mono text-xs tracking-[0.3em] text-primary">ARQUIVO {n}</p>
      <h2 className="font-display text-4xl md:text-5xl">{titulo}</h2>
      <p className="mt-2 max-w-2xl text-muted-foreground">{sub}</p>
    </div>
  );
}
