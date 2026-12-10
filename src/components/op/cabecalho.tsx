import { useMemo, useRef, useState } from "react";
import { Search, Eye } from "lucide-react";
import { ORIGENS } from "@/data/origens";
import { TRILHAS } from "@/data/trilhas";
import { RITUAIS } from "@/data/rituais";
import { useDetalhe } from "./detalhe";

const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const LINKS = [["#origens", "Origens"], ["#classes", "Classes e Trilhas"], ["#rituais", "Rituais"], ["#ficha", "Ficha e Dados"]] as const;

export function Cabecalho() {
  const { abrir } = useDetalhe();
  const [q, setQ] = useState("");
  const [aberto, setAberto] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const resultados = useMemo(() => {
    if (!q.trim()) return [];
    const n = norm(q);
    return [
      ...ORIGENS.filter((o) => norm(o.nome).includes(n)).map((o) => ({ k: `o-${o.id}`, nome: o.nome, tipo: "Origem", ir: () => abrir({ tipo: "origem", id: o.id }) })),
      ...TRILHAS.filter((t) => norm(t.nome).includes(n)).map((t) => ({ k: `t-${t.id}`, nome: t.nome, tipo: "Trilha", ir: () => abrir({ tipo: "trilha", id: t.id }) })),
      ...RITUAIS.filter((r) => norm(r.nome).includes(n)).map((r) => ({ k: `r-${r.id}`, nome: r.nome, tipo: "Ritual", ir: () => {
        const el = document.getElementById(`ritual-${r.id}`);
        el?.scrollIntoView({ behavior: "smooth", block: "center" });
        el?.classList.add("destaque"); setTimeout(() => el?.classList.remove("destaque"), 1800);
      } })),
    ].slice(0, 8);
  }, [q, abrir]);

  const escolher = (i: number) => { const r = resultados[i]; if (r) { r.ir(); setQ(""); setAberto(false); inputRef.current?.blur(); } };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3">
        <a href="#inicio" className="flex items-center gap-2 font-display text-lg"><Eye className="h-5 w-5 text-primary" />Arquivo Paranormal</a>
        <nav className="order-3 flex w-full gap-4 overflow-x-auto text-sm md:order-none md:w-auto">
          {LINKS.map(([h, l]) => <a key={h} href={h} className="whitespace-nowrap text-muted-foreground transition-colors hover:text-primary">{l}</a>)}
        </nav>
        <div className="relative ml-auto w-full max-w-xs grow sm:grow-0">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input ref={inputRef} value={q} onChange={(e) => { setQ(e.target.value); setAberto(true); }} onFocus={() => setAberto(true)} onBlur={() => setTimeout(() => setAberto(false), 150)}
            onKeyDown={(e) => { if (e.key === "Enter") escolher(0); }}
            placeholder="Buscar origem, trilha ou ritual…" aria-label="Busca rápida"
            className="h-9 w-full rounded-md border border-input bg-card pl-9 pr-3 text-sm outline-hidden focus:border-primary" />
          {aberto && resultados.length > 0 && (
            <ul className="absolute right-0 top-11 w-full overflow-hidden rounded-md border bg-popover shadow-lg">
              {resultados.map((r, i) => (
                <li key={r.k}><button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => escolher(i)} className="flex w-full justify-between px-3 py-2 text-left text-sm hover:bg-accent">
                  <span>{r.nome}</span><span className="font-mono text-xs text-muted-foreground">{r.tipo}</span></button></li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </header>
  );
}
