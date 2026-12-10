import type { Trilha } from "./tipos";

type H = Trilha["habilidades"];
const h = (a: [string, string], b: [string, string], c: [string, string], d: [string, string]): H => [
  { nex: 10, nome: a[0], descricao: a[1] },
  { nex: 40, nome: b[0], descricao: b[1] },
  { nex: 65, nome: c[0], descricao: c[1] },
  { nex: 99, nome: d[0], descricao: d[1] },
];

export const TRILHAS: Trilha[] = [
  // Combatente — base
  { id: "aniquilador", nome: "Aniquilador", classe: "combatente", livro: "base", resumo: "Especialista em uma única arma, levada ao limite.", habilidades: h(
    ["A Favorita", "Escolha uma arma favorita; ela tem sua categoria reduzida em I."],
    ["Técnica Secreta", "Gaste 2 PE ao atacar com a favorita para aplicar Amplo ou Destruidor."],
    ["Técnica Sublime", "Pode aplicar dois efeitos de Técnica Secreta ao mesmo tempo."],
    ["Máquina de Matar", "A favorita recebe +2 na margem de ameaça e +1 dado de dano.")] },
  { id: "comandante-campo", nome: "Comandante de Campo", classe: "combatente", livro: "base", resumo: "Líder tático que coordena os aliados.", habilidades: h(
    ["Inspirar Confiança", "Gaste 2 PE como reação para um aliado rolar novamente um teste."],
    ["Estrategista", "Gaste 1 PE por aliado para que ele receba uma ação de movimento extra."],
    ["Brecha na Guarda", "Quando um aliado causa dano, gaste 2 PE para outro aliado atacar o mesmo alvo."],
    ["Oficial Comandante", "Gaste 5 PE para que cada aliado em alcance médio receba uma ação padrão adicional.")] },
  { id: "guerreiro", nome: "Guerreiro", classe: "combatente", livro: "base", resumo: "Mestre do combate corpo a corpo.", habilidades: h(
    ["Técnica Letal", "+2 na margem de ameaça com ataques corpo a corpo."],
    ["Revidar", "Ao bloquear um ataque, gaste uma reação e 2 PE para contra-atacar."],
    ["Força Opressora", "Ao acertar ataque corpo a corpo, gaste 1 PE para derrubar ou empurrar."],
    ["Potência Máxima", "Ao usar Ataque Especial corpo a corpo, os valores somados são dobrados.")] },
  { id: "operacoes-especiais", nome: "Operações Especiais", classe: "combatente", livro: "base", resumo: "Ágil e eficiente, age antes de todos.", habilidades: h(
    ["Iniciativa Aprimorada", "+5 em Iniciativa e uma ação de movimento extra na primeira rodada."],
    ["Ataque Extra", "Uma vez por rodada, gaste 2 PE para fazer um ataque adicional."],
    ["Surto de Adrenalina", "Uma vez por rodada, gaste 5 PE para uma ação padrão ou de movimento adicional."],
    ["Sempre Alerta", "Recebe uma ação padrão adicional no início de cada cena de combate.")] },
  { id: "tropa-choque", nome: "Tropa de Choque", classe: "combatente", livro: "base", resumo: "Resistente, protege os aliados absorvendo dano.", habilidades: h(
    ["Casca Grossa", "+1 PV por 5% de NEX; ao bloquear, soma Vigor à RD."],
    ["Cai Dentro", "Quando um oponente ataca aliado adjacente, gaste reação e 1 PE para que ele ataque você."],
    ["Duro de Matar", "Ao sofrer dano não paranormal, gaste reação e 2 PE para reduzi-lo à metade."],
    ["Inquebrável", "Enquanto morrendo ou machucado, recebe +5 em Defesa e resistência a dano 5.")] },
  // Combatente — SaH
  { id: "agente-secreto", nome: "Agente Secreto", classe: "combatente", livro: "sah", resumo: "Espião treinado em disfarces, gadgets e eliminação silenciosa.", habilidades: h(
    ["Carteirada", "Recebe um documento oficial e +2 em Diplomacia/Enganação para acessar locais restritos."],
    ["O Sorriso", "Gaste 2 PE para usar Enganação no lugar de Intimidação ou Diplomacia."],
    ["Método Investigativo", "Gaste 1 PE para receber +1d20 em testes de Investigação de uma cena."],
    ["Multifacetado", "Uma vez por cena, ganhe uma habilidade de outra trilha de combatente até NEX 65%.")] },
  { id: "cacador", nome: "Caçador", classe: "combatente", livro: "sah", resumo: "Rastreia e elimina criaturas paranormais.", habilidades: h(
    ["Rastrear o Paranormal", "Treinado em Sobrevivência; usa-a para rastrear criaturas e detectar rastros paranormais."],
    ["Estudar Fraquezas", "Ao estudar uma criatura, descobre suas vulnerabilidades e recebe +1d20 em ataques contra ela."],
    ["Atacar das Sombras", "Sem penalidade em Furtividade ao se mover; ataques furtivos causam +1 dado de dano."],
    ["Estudar a Presa", "Escolha um tipo de criatura como presa: +1 dado em dano e Defesa contra ela.")] },
  { id: "monstruoso", nome: "Monstruoso", classe: "combatente", livro: "sah", resumo: "Abraça o paranormal no próprio corpo, transformando-se.", nota: "Escolha um elemento ao entrar na trilha: Sangue (fúria e regeneração), Morte (lentidão do tempo e resistência), Conhecimento (percepção sobre-humana) ou Energia (imprevisibilidade e explosões). As transformações custam Sanidade e afastam você da humanidade.", habilidades: h(
    ["Ser Amaldiçoado", "Recebe uma transformação física do elemento escolhido e resistência 5 a ele; sua SAN máxima diminui."],
    ["Ser Macabro", "Ataques desarmados viram armas naturais com dano do elemento; +1 dado de dano."],
    ["Ser Assustador", "Transforma-se em ação de movimento: +5 em Intimidação e efeitos do elemento ampliados."],
    ["Ser Aterrorizante", "Torna-se uma criatura do elemento: imunidade ao elemento, +2 em todos os atributos físicos, mas não pode recuperar SAN.")] },
  // Especialista — base
  { id: "atirador-elite", nome: "Atirador de Elite", classe: "especialista", livro: "base", resumo: "Precisão letal à distância.", habilidades: h(
    ["Mira de Elite", "Proficiência com armas de fogo de balas longas; soma Intelecto no dano."],
    ["Disparo Letal", "Gaste ação de movimento mirando e 1 PE: +2 na margem de ameaça."],
    ["Disparo Impactante", "Gaste 2 PE para derrubar, desarmar, empurrar ou quebrar com um tiro."],
    ["Atirar para Matar", "Em crítico com balas longas, causa dano máximo sem rolar.")] },
  { id: "infiltrador", nome: "Infiltrador", classe: "especialista", livro: "base", resumo: "Furtivo, ataca onde o inimigo menos espera.", habilidades: h(
    ["Ataque Furtivo", "Uma vez por rodada, +1d6 de dano contra alvo desprevenido ou flanqueado (aumenta com NEX)."],
    ["Gatuno", "+5 em Atletismo e Crime; move-se furtivamente sem penalidade."],
    ["Assassinar", "Gaste uma ação de movimento e 3 PE: o próximo Ataque Furtivo tem dados dobrados."],
    ["Sombra Fugaz", "Ao fazer teste de Furtividade após atacar, gaste 3 PE para não sofrer penalidade.")] },
  { id: "medico-campo", nome: "Médico de Campo", classe: "especialista", livro: "base", resumo: "Mantém o grupo vivo sob fogo.", habilidades: h(
    ["Paramédico", "Gaste ação padrão e 2 PE para curar 2d10 PV de alguém adjacente."],
    ["Equipe de Trauma", "Gaste 2 PE para remover uma condição negativa de um aliado."],
    ["Resgate", "Uma vez por rodada, aproxime-se de aliado morrendo como ação livre; cure-o e dê +5 em Defesa."],
    ["Reanimação", "Uma vez por cena, gaste 10 PE para trazer de volta um aliado morto na última rodada.")] },
  { id: "negociador", nome: "Negociador", classe: "especialista", livro: "base", resumo: "Palavras são suas armas.", habilidades: h(
    ["Eloquência", "Gaste 1 PE por alvo para deixá-lo fascinado com sua conversa."],
    ["Discurso Motivador", "Gaste ação padrão e 4 PE: aliados recebem +1d20 em testes por uma cena."],
    ["Eu Conheço um Cara", "Uma vez por missão, aciona um contato que ajuda o grupo."],
    ["Truque de Mestre", "Gaste 5 PE para simular o efeito de qualquer habilidade que viu um aliado usar.")] },
  { id: "tecnico", nome: "Técnico", classe: "especialista", livro: "base", resumo: "Gambiarras, consertos e itens melhorados.", habilidades: h(
    ["Inventário Otimizado", "Soma Intelecto à Força para calcular limite de carga."],
    ["Remendão", "Gaste ação completa e 1 PE para consertar um item quebrado."],
    ["Improvisar", "Gaste 2 PE para improvisar qualquer equipamento ou ferramenta necessária."],
    ["Preparado para Tudo", "Gaste 3 PE para ter consigo qualquer item de categoria até II.")] },
  // Especialista — SaH
  { id: "bibliotecario", nome: "Bibliotecário", classe: "especialista", livro: "sah", resumo: "Guardião do conhecimento escrito.", habilidades: h(
    ["Conhecimento Prático", "Gaste 2 PE para usar Intelecto em qualquer teste de perícia baseado em conhecimento."],
    ["Leitor Contumaz", "Lê documentos e livros paranormais em metade do tempo, recebendo +1d20 em testes relacionados."],
    ["Rato de Biblioteca", "Em locais com livros, recebe 1 PE temporário por hora pesquisando."],
    ["A Força do Saber", "Soma Intelecto aos PE máximos e pode usar Intelecto em vez de Presença para habilidades.")] },
  { id: "muambeiro", nome: "Muambeiro", classe: "especialista", livro: "sah", resumo: "Contrabandista que sempre tem o item certo.", habilidades: h(
    ["Mascate", "Recebe +1 em limite de itens de cada categoria e +5 em Profissão para negociar."],
    ["Fabricação Própria", "Fabrica itens em metade do tempo e com metade do custo."],
    ["Achado Conveniente", "Gaste 3 PE para revelar um item mundano útil escondido em sua mochila."],
    ["Arsenal Ambulante", "Pode carregar itens extras sem penalidade e trocar de equipamento como ação livre.")] },
  { id: "perseverante", nome: "Perseverante", classe: "especialista", livro: "sah", resumo: "Simplesmente se recusa a desistir.", habilidades: h(
    ["Soluções Improvisadas", "Gaste 2 PE para rolar novamente um teste falho."],
    ["Fuga Obstinada", "+1d20 em testes para fugir; não sofre penalidades de terreno ao fugir."],
    ["Determinação Inquebrável", "Gaste 3 PE para ignorar uma condição negativa por uma rodada."],
    ["Só Mais um Passo...", "Uma vez por cena, ao cair a 0 PV, fica com 1 PV.")] },
  // Ocultista — base
  { id: "conduite", nome: "Conduíte", classe: "ocultista", livro: "base", resumo: "Amplia o poder e o alcance dos rituais.", habilidades: h(
    ["Ampliar Ritual", "Gaste +2 PE para aumentar o alcance ou dobrar a área de um ritual."],
    ["Acelerar Ritual", "Uma vez por rodada, gaste +4 PE para conjurar um ritual como ação livre."],
    ["Anular Ritual", "Gaste PE igual ao custo de um ritual para anulá-lo como reação."],
    ["Canalizar o Medo", "Aprende o ritual Canalizar o Medo.")] },
  { id: "flagelador", nome: "Flagelador", classe: "ocultista", livro: "base", resumo: "Paga os rituais com a própria dor.", habilidades: h(
    ["Poder do Flagelo", "Pode pagar o custo de rituais com PV (2 PV por PE)."],
    ["Abraçar a Dor", "Ao sofrer dano, gaste reação e 2 PE para reduzi-lo à metade."],
    ["Absorver Agonia", "Ao reduzir inimigo a 0 PV com ritual, recebe PE temporários igual ao círculo."],
    ["Cicatrizes Paranormais", "Recebe resistência 10 a dano de um elemento e +1 PE para cada 5% de NEX.")] },
  { id: "graduado", nome: "Graduado", classe: "ocultista", livro: "base", resumo: "Estudioso que conhece mais rituais que ninguém.", habilidades: h(
    ["Saber Ampliado", "Aprende um ritual de 1º círculo adicional e um a cada novo círculo."],
    ["Grimório Ritualístico", "Cria um grimório com rituais extras igual ao seu Intelecto."],
    ["Rituais Eficientes", "A DT para resistir aos seus rituais aumenta em +5."],
    ["Conhecendo o Medo", "Aprende o ritual Conhecendo o Medo.")] },
  { id: "intuitivo", nome: "Intuitivo", classe: "ocultista", livro: "base", resumo: "Mente forte contra o Outro Lado.", habilidades: h(
    ["Mente Sã", "Recebe resistência paranormal +5."],
    ["Presença Poderosa", "Soma Presença aos PE máximos e +1 PE por limite."],
    ["Inabalável", "Recebe resistência a dano mental e paranormal 10."],
    ["Presença do Medo", "Aprende o ritual Presença do Medo.")] },
  { id: "lamina-paranormal", nome: "Lâmina Paranormal", classe: "ocultista", livro: "base", resumo: "Combina rituais e combate corpo a corpo.", habilidades: h(
    ["Lâmina Maldita", "Aprende Amaldiçoar Arma; pode usar Ocultismo para ataques com a arma amaldiçoada."],
    ["Gladiador Paranormal", "Ao acertar ataque corpo a corpo, recebe 2 PE temporários."],
    ["Conjuração Marcial", "Uma vez por rodada, ao conjurar ritual, faz um ataque como ação livre."],
    ["Lâmina do Medo", "Aprende o ritual Lâmina do Medo.")] },
  // Ocultista — SaH
  { id: "exorcista", nome: "Exorcista", classe: "ocultista", livro: "sah", resumo: "Expulsa entidades e protege os possuídos.", habilidades: h(
    ["Revelação do Mal", "Usa Religião para identificar criaturas e detectar influência paranormal."],
    ["Poder da Fé", "Recebe +1d20 em testes de resistência contra efeitos paranormais."],
    ["Parareligiosidade", "Ao conjurar ritual, gaste +2 PE para adicionar um efeito purificador."],
    ["Chagas da Resistência", "Ao sofrer dano paranormal, pode gastar SAN em vez de PV.")] },
  { id: "parapsicologo", nome: "Parapsicólogo", classe: "ocultista", livro: "sah", resumo: "Estuda a mente humana diante do paranormal.", habilidades: h(
    ["Terapeuta", "Usa Profissão (psicólogo) como Diplomacia para acalmar e cura SAN adicional."],
    ["Palavras-chave", "Gaste 2 PE para que um aliado recupere 1d6 SAN como ação de movimento."],
    ["Reprogramação Mental", "Gaste 5 PE e uma hora para remover um efeito mental de alguém."],
    ["A Sanidade Está Lá Fora", "Uma vez por cena, aliados em alcance curto recuperam SAN igual à sua Presença.")] },
  { id: "possuido", nome: "Possuído", classe: "ocultista", livro: "sah", resumo: "Compartilha o corpo com uma entidade do Outro Lado.", nota: "A entidade concede Pontos de Possessão e poderes extras, mas cobra um preço: sua SAN máxima é menor, ela pode assumir o controle em falhas críticas e suas vontades entram em conflito com as suas.", habilidades: h(
    ["Poder Não Desejado", "Recebe Pontos de Possessão (PP) para gastar como PE; a entidade pode exigir favores."],
    ["As Sombras Dentro de Mim", "Gaste PP para receber habilidades físicas da entidade por uma cena."],
    ["Ele Me Ensina", "Aprende um ritual extra escolhido pela entidade; conjurá-lo com PP aumenta o poder."],
    ["Tornamo-nos Um", "Funde-se à entidade: PP aumentam muito, mas a SAN não pode ser recuperada.")] },
];
