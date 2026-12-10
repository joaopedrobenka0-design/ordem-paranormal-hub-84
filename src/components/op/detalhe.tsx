import { createContext, useContext, useState, type ReactNode } from "react";
import { BookOpen, Check, Sparkles, Swords } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { Button } from "@/components/ui/button";
import { ORIGENS } from "@/data/origens";
import { TRILHAS } from "@/data/trilhas";
import { CLASSES } from "@/data/classes";
import { useFicha } from "@/lib/ficha-store";

export type Ref = { tipo: "origem" | "trilha"; id: string };
const Ctx = createContext<{ abrir: (r: Ref) => void } | null>(null);
export const useDetalhe = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useDetalhe fora do provider");
  return c;
};

export const livroNome = (l: string) => (l === "base" ? "Livro de Regras" : "Sobrevivendo ao Horror");

export function DetalheProvider({ children }: { children: ReactNode }) {
  const [ref, setRef] = useState<Ref | null>(null);
  return (
    <Ctx.Provider value={{ abrir: setRef }}>
      {children}
      <Dialog open={!!ref} onOpenChange={(o) => !o && setRef(null)}>
        <DialogContent className="max-h-[88vh] overflow-y-auto sm:max-w-2xl">
          {ref?.tipo === "origem" && <DetalheOrigem id={ref.id} fechar={() => setRef(null)} />}
          {ref?.tipo === "trilha" && <DetalheTrilha id={ref.id} fechar={() => setRef(null)} />}
        </DialogContent>
      </Dialog>
    </Ctx.Provider>
  );
}

function DetalheOrigem({ id, fechar }: { id: string; fechar: () => void }) {
  const o = ORIGENS.find((x) => x.id === id);
  const { aplicarOrigem, ficha } = useFicha();
  if (!o) return null;
  const ativa = ficha.origemId === o.id;
  return (
    <>
      <DialogHeader>
        <p className="font-mono text-xs uppercase tracking-widest text-primary">Origem · {livroNome(o.livro)}</p>
        <DialogTitle className="font-display text-3xl">{o.nome}</DialogTitle>
        <DialogDescription>{o.resumo}</DialogDescription>
      </DialogHeader>
      <div className="space-y-4">
        <div>
          <h4 className="mb-2 text-sm font-semibold">Perícias treinadas</h4>
          <div className="flex flex-wrap gap-2">{o.pericias.map((p) => <span key={p} className="chip">{p}</span>)}</div>
          <p className="mt-2 text-xs text-muted-foreground">Regra: se a perícia já for treinada pela classe, escolha outra perícia qualquer no lugar.</p>
        </div>
        <div className="rounded-md border border-primary/40 bg-primary/5 p-4">
          <h4 className="flex items-center gap-2 font-semibold"><Sparkles className="h-4 w-4 text-primary" />Poder: {o.poder.nome}</h4>
          <p className="mt-1 text-sm">{o.poder.descricao}</p>
        </div>
        <Button className="w-full" onClick={() => { aplicarOrigem(o.id); fechar(); }} disabled={ativa}>
          {ativa ? <><Check className="h-4 w-4" />Já está na ficha</> : "Aplicar na Ficha"}
        </Button>
      </div>
    </>
  );
}

function DetalheTrilha({ id, fechar }: { id: string; fechar: () => void }) {
  const t = TRILHAS.find((x) => x.id === id);
  const { aplicarTrilha, ficha } = useFicha();
  if (!t) return null;
  const classe = CLASSES.find((c) => c.id === t.classe);
  const ativa = ficha.trilhaId === t.id;
  return (
    <>
      <DialogHeader>
        <p className="font-mono text-xs uppercase tracking-widest text-primary">Trilha de {classe?.nome} · {livroNome(t.livro)}</p>
        <DialogTitle className="font-display text-3xl">{t.nome}</DialogTitle>
        <DialogDescription>{t.resumo}</DialogDescription>
      </DialogHeader>
      {t.nota && <div className="rounded-md border border-dashed border-primary/50 p-3 text-sm"><strong>Mecânica especial:</strong> {t.nota}</div>}
      <ol className="space-y-3">
        {t.habilidades.map((h) => {
          const liberada = ativa && ficha.nex >= h.nex;
          return (
            <li key={h.nex} className={`grid grid-cols-[auto_minmax(0,1fr)] gap-3 rounded-md border p-3 ${liberada ? "border-primary bg-primary/5" : ""}`}>
              <span className="nex-badge">{h.nex}%</span>
              <div className="min-w-0"><p className="font-semibold">{h.nome}</p><p className="text-sm text-muted-foreground">{h.descricao}</p></div>
            </li>
          );
        })}
      </ol>
      <Button className="w-full" onClick={() => { aplicarTrilha(t.id); fechar(); }} disabled={ativa}>
        {ativa ? <><Check className="h-4 w-4" />Trilha ativa</> : ficha.classe !== t.classe ? `Selecionar na Ficha (muda classe para ${classe?.nome})` : "Selecionar na Ficha"}
      </Button>
    </>
  );
}

/** Nome clicável de origem/trilha: prévia ao passar o mouse/focar, detalhes ao clicar. */
export function RefLink({ tipo, id, className = "" }: Ref & { className?: string }) {
  const { abrir } = useDetalhe();
  const item = tipo === "origem" ? ORIGENS.find((o) => o.id === id) : TRILHAS.find((t) => t.id === id);
  if (!item) return null;
  const previa = tipo === "origem" ? `${(item as (typeof ORIGENS)[number]).poder.nome}: ${(item as (typeof ORIGENS)[number]).poder.descricao}` : item.resumo;
  return (
    <HoverCard openDelay={150} closeDelay={50}>
      <HoverCardTrigger asChild>
        <button type="button" onClick={() => abrir({ tipo, id })} className={`ref-link ${className}`}>
          {tipo === "origem" ? <BookOpen className="h-3.5 w-3.5 shrink-0" /> : <Swords className="h-3.5 w-3.5 shrink-0" />}
          {item.nome}
        </button>
      </HoverCardTrigger>
      <HoverCardContent className="w-72 text-sm">
        <p className="font-semibold">{item.nome}</p>
        <p className="mt-1 line-clamp-2 text-muted-foreground">{previa}</p>
        <p className="mt-2 text-xs text-primary">Clique para ver tudo</p>
      </HoverCardContent>
    </HoverCard>
  );
}
