import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import type { Atributo, ClasseId } from "@/data/tipos";
import { TRILHAS } from "@/data/trilhas";
import { ORIGENS } from "@/data/origens";
import { RITUAIS } from "@/data/rituais";
import { calcularRecursos, type Rolagem } from "./regras";

export interface Ficha {
  id: string;
  nome: string;
  jogador: string;
  nex: number;
  classe: ClasseId;
  origemId: string | null;
  trilhaId: string | null;
  attrs: Record<Atributo, number>;
  atual: { pv: number; pe: number; san: number };
  rituais: string[];
}
export interface HistoricoItem extends Rolagem { id: string; atributo: string; quando: number }

const KEY = "op-fichas-v1";
const novaFicha = (): Ficha => {
  const attrs = { agi: 1, for: 1, int: 1, pre: 1, vig: 1 };
  return { id: crypto.randomUUID(), nome: "Novo Agente", jogador: "", nex: 5, classe: "combatente", origemId: null, trilhaId: null, attrs, atual: calcularRecursos("combatente", attrs, 5), rituais: [] };
};

interface Ctx {
  fichas: Ficha[];
  ficha: Ficha;
  maximos: { pv: number; pe: number; san: number };
  atualizar: (p: Partial<Ficha>) => void;
  aplicarOrigem: (id: string) => void;
  aplicarTrilha: (id: string) => void;
  adicionarRitual: (id: string) => void;
  removerRitual: (id: string) => void;
  ajustar: (r: "pv" | "pe" | "san", delta: number) => void;
  criar: () => void;
  alternar: (id: string) => void;
  excluir: () => void;
  salvar: () => void;
  historico: HistoricoItem[];
  registrar: (h: HistoricoItem) => void;
}
const FichaCtx = createContext<Ctx | null>(null);

export function FichaProvider({ children }: { children: ReactNode }) {
  const [fichas, setFichas] = useState<Ficha[]>([]);
  const [ativa, setAtiva] = useState<string>("");
  const [carregado, setCarregado] = useState(false);
  const [historico, setHistorico] = useState<HistoricoItem[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      const parsed = raw ? (JSON.parse(raw) as { fichas: Ficha[]; ativa: string }) : null;
      if (parsed && parsed.fichas.length) { setFichas(parsed.fichas); setAtiva(parsed.ativa); }
      else { const f = novaFicha(); setFichas([f]); setAtiva(f.id); }
    } catch { const f = novaFicha(); setFichas([f]); setAtiva(f.id); }
    setCarregado(true);
  }, []);

  useEffect(() => {
    if (carregado) localStorage.setItem(KEY, JSON.stringify({ fichas, ativa }));
  }, [fichas, ativa, carregado]);

  const ficha = fichas.find((f) => f.id === ativa) ?? fichas[0] ?? novaFichaEstatica;
  const maximos = useMemo(() => calcularRecursos(ficha.classe, ficha.attrs, ficha.nex), [ficha.classe, ficha.attrs, ficha.nex]);

  const atualizar = useCallback((p: Partial<Ficha>) => {
    setFichas((fs) => fs.map((f) => {
      if (f.id !== (ativa || fs[0]?.id)) return f;
      const n = { ...f, ...p };
      // mudanças de classe/atributo/NEX recalculam os máximos e mantêm o dano sofrido
      if (p.classe || p.attrs || p.nex !== undefined) {
        const antes = calcularRecursos(f.classe, f.attrs, f.nex);
        const depois = calcularRecursos(n.classe, n.attrs, n.nex);
        n.atual = {
          pv: Math.max(0, depois.pv - (antes.pv - f.atual.pv)),
          pe: Math.max(0, depois.pe - (antes.pe - f.atual.pe)),
          san: Math.max(0, depois.san - (antes.san - f.atual.san)),
        };
      }
      return n;
    }));
  }, [ativa]);

  const value: Ctx = {
    fichas, ficha, maximos, atualizar, historico,
    aplicarOrigem: (id) => { atualizar({ origemId: id }); toast.success(`Origem ${ORIGENS.find((o) => o.id === id)?.nome ?? ""} aplicada à ficha`); },
    aplicarTrilha: (id) => {
      const t = TRILHAS.find((x) => x.id === id);
      if (!t) return;
      atualizar({ trilhaId: id, classe: t.classe, ...(ficha.nex < 10 ? { nex: 10 } : {}) });
      toast.success(`Trilha ${t.nome} selecionada`);
    },
    adicionarRitual: (id) => {
      if (ficha.rituais.includes(id)) { toast.info("Esse ritual já está na ficha"); return; }
      atualizar({ rituais: [...ficha.rituais, id] });
      toast.success(`${RITUAIS.find((r) => r.id === id)?.nome ?? "Ritual"} adicionado`);
    },
    removerRitual: (id) => atualizar({ rituais: ficha.rituais.filter((r) => r !== id) }),
    ajustar: (r, delta) => atualizar({ atual: { ...ficha.atual, [r]: Math.min(maximos[r], Math.max(0, ficha.atual[r] + delta)) } }),
    criar: () => { const f = novaFicha(); setFichas((fs) => [...fs, f]); setAtiva(f.id); toast.success("Nova ficha criada"); },
    alternar: (id) => setAtiva(id),
    excluir: () => {
      setFichas((fs) => {
        const resto = fs.filter((f) => f.id !== ficha.id);
        const lista = resto.length ? resto : [novaFicha()];
        setAtiva(lista[0]?.id ?? "");
        return lista;
      });
      toast("Ficha excluída");
    },
    salvar: () => { localStorage.setItem(KEY, JSON.stringify({ fichas, ativa })); toast.success("Ficha salva no navegador"); },
    registrar: (h) => setHistorico((hs) => [h, ...hs].slice(0, 12)),
  };
  return <FichaCtx.Provider value={value}>{children}</FichaCtx.Provider>;
}

const novaFichaEstatica: Ficha = { id: "", nome: "Novo Agente", jogador: "", nex: 5, classe: "combatente", origemId: null, trilhaId: null, attrs: { agi: 1, for: 1, int: 1, pre: 1, vig: 1 }, atual: { pv: 21, pe: 3, san: 12 }, rituais: [] };

export function useFicha() {
  const c = useContext(FichaCtx);
  if (!c) throw new Error("useFicha fora do FichaProvider");
  return c;
}
