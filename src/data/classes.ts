import type { ClasseId } from "./tipos";

export interface Classe {
  id: ClasseId;
  nome: string;
  resumo: string;
  pv: { inicial: number; porNex: number };
  pe: { inicial: number; porNex: number };
  san: { inicial: number; porNex: number };
  pericias: string;
  proficiencias: string;
  habilidades: { nome: string; descricao: string }[];
}

export const CLASSES: Classe[] = [
  {
    id: "combatente", nome: "Combatente", resumo: "Treinado para lutar com armas e enfrentar o paranormal na linha de frente.",
    pv: { inicial: 20, porNex: 4 }, pe: { inicial: 2, porNex: 2 }, san: { inicial: 12, porNex: 3 },
    pericias: "Luta ou Pontaria, Fortitude ou Reflexos, mais 1 + Intelecto à escolha.",
    proficiencias: "Armas simples, armas táticas e proteções leves.",
    habilidades: [
      { nome: "Ataque Especial", descricao: "Ao atacar, gaste 2 PE para +5 no teste de ataque ou na rolagem de dano. Bônus e custo aumentam com o NEX." },
      { nome: "Habilidade de Trilha", descricao: "Em NEX 10% escolha uma trilha de combatente." },
    ],
  },
  {
    id: "especialista", nome: "Especialista", resumo: "Confia em perícias, inteligência e versatilidade para resolver problemas.",
    pv: { inicial: 16, porNex: 3 }, pe: { inicial: 3, porNex: 3 }, san: { inicial: 16, porNex: 4 },
    pericias: "7 + Intelecto perícias à escolha.",
    proficiencias: "Armas simples e proteções leves.",
    habilidades: [
      { nome: "Eclético", descricao: "Gaste 2 PE para receber os benefícios de ser treinado em uma perícia em um teste." },
      { nome: "Perito", descricao: "Escolha duas perícias treinadas; gaste 2 PE para somar +1d6 a um teste delas." },
    ],
  },
  {
    id: "ocultista", nome: "Ocultista", resumo: "Estuda o Outro Lado e conjura rituais para combatê-lo.",
    pv: { inicial: 12, porNex: 2 }, pe: { inicial: 4, porNex: 4 }, san: { inicial: 20, porNex: 5 },
    pericias: "Ocultismo e Vontade, mais 3 + Intelecto à escolha.",
    proficiencias: "Armas simples.",
    habilidades: [
      { nome: "Escolhido pelo Outro Lado", descricao: "Você aprende 3 rituais de 1º círculo e pode conjurá-los. Aprende novos rituais conforme sobe de NEX." },
    ],
  },
];
