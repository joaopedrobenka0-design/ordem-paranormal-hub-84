import { CLASSES } from "@/data/classes";
import type { Atributo, ClasseId } from "@/data/tipos";

export function nivelDoNex(nex: number): number {
  return nex >= 99 ? 20 : Math.max(1, Math.floor(nex / 5));
}

export function calcularRecursos(classe: ClasseId, attrs: Record<Atributo, number>, nex: number) {
  const c = CLASSES.find((x) => x.id === classe);
  if (!c) return { pv: 0, pe: 0, san: 0 };
  const n = nivelDoNex(nex) - 1;
  return {
    pv: c.pv.inicial + attrs.vig + n * (c.pv.porNex + attrs.vig),
    pe: c.pe.inicial + attrs.pre + n * (c.pe.porNex + attrs.pre),
    san: c.san.inicial + n * c.san.porNex,
  };
}

export interface Rolagem { dados: number[]; resultado: number; modo: "maior" | "menor" }

export function rolarAtributo(valor: number, rng: () => number = Math.random): Rolagem {
  const zero = valor <= 0;
  const qtd = zero ? 2 : valor;
  const dados = Array.from({ length: qtd }, () => Math.floor(rng() * 20) + 1);
  const resultado = zero ? Math.min(...dados) : Math.max(...dados);
  return { dados, resultado, modo: zero ? "menor" : "maior" };
}
