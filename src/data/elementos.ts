import type { Elemento } from "./tipos";
export const ELEMENTOS: Record<Elemento, { nome: string; cls: string; desc: string }> = {
  sangue: { nome: "Sangue", cls: "el-sangue", desc: "Dor, paixão, obsessão e corpo." },
  morte: { nome: "Morte", cls: "el-morte", desc: "Tempo, entropia e o fim inevitável." },
  conhecimento: { nome: "Conhecimento", cls: "el-conhecimento", desc: "Saber, memória e verdade." },
  energia: { nome: "Energia", cls: "el-energia", desc: "Caos, mudança e imprevisibilidade." },
  medo: { nome: "Medo", cls: "el-medo", desc: "O elemento primordial, de onde tudo vem." },
};
export const ELEMENTO_IDS = Object.keys(ELEMENTOS) as Elemento[];
