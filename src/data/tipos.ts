export type Elemento = "sangue" | "morte" | "conhecimento" | "energia" | "medo";
export type ClasseId = "combatente" | "especialista" | "ocultista";
export type Livro = "base" | "sah";
export type Atributo = "agi" | "for" | "int" | "pre" | "vig";

export interface Origem {
  id: string;
  nome: string;
  livro: Livro;
  foco: "combate" | "social" | "investigação" | "sobrevivência" | "paranormal";
  resumo: string;
  pericias: string[];
  poder: { nome: string; descricao: string };
}

export interface Trilha {
  id: string;
  nome: string;
  classe: ClasseId;
  livro: Livro;
  resumo: string;
  nota?: string;
  habilidades: { nex: 10 | 40 | 65 | 99; nome: string; descricao: string }[];
}

export interface Ritual {
  id: string;
  nome: string;
  elemento: Elemento;
  circulo: 1 | 2 | 3 | 4;
  execucao: string;
  alcance: string;
  alvo: string;
  duracao: string;
  resistencia: string;
  descricao: string;
  discente?: { pe: number; efeito: string };
  verdadeiro?: { pe: number; efeito: string };
}
