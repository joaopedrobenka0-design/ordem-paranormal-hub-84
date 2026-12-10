import { describe, expect, it } from "vitest";
import { calcularRecursos, rolarAtributo } from "@/lib/regras";

const seq = (vals: number[]) => { let i = 0; return () => ((vals[i++ % vals.length] ?? 1) - 1) / 20; };

describe("rolador d20", () => {
  it("atributo 3 rola 3 dados e pega o maior", () => {
    const r = rolarAtributo(3, seq([4, 17, 9]));
    expect(r.dados).toEqual([4, 17, 9]);
    expect(r.resultado).toBe(17);
  });
  it("atributo 0 rola 2 dados e pega o menor", () => {
    const r = rolarAtributo(0, seq([15, 6]));
    expect(r.dados).toHaveLength(2);
    expect(r.resultado).toBe(6);
  });
});

describe("recursos", () => {
  it("combatente NEX 5 com Vig 2 Pre 1", () => {
    expect(calcularRecursos("combatente", { agi: 1, for: 1, int: 1, pre: 1, vig: 2 }, 5)).toEqual({ pv: 22, pe: 3, san: 12 });
  });
  it("ocultista NEX 10 com Vig 1 Pre 3", () => {
    expect(calcularRecursos("ocultista", { agi: 1, for: 1, int: 1, pre: 3, vig: 1 }, 10)).toEqual({ pv: 16, pe: 14, san: 25 });
  });
});
