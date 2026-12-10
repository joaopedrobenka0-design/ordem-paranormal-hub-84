# Ordem Paranormal Hub (84)

não utilize nenhuma imagem criada por i.  Crie uma aplicação web completa, responsiva e interativa inspirada no RPG de mesa **"Ordem Paranormal"**, servindo como catálogo de regras, hub de consulta rápida e simulador de ficha para jogadores e mestres.

### 1. ESTILO VISUAL E HIERARQUIA (LIVRE)
- Escolha livremente o estilo visual, paleta de cores, tipografia e layout (não é obrigatório usar dark mode).
- Mantenha a interface bem organizada, com contraste confortável, boa leitura em telas pequenas e grandes e transições suaves.
- Use identificadores visuais distintos (cores, ícones ou badges) para diferenciar os 5 Elementos do Outro Lado (*Sangue, Morte, Conhecimento, Energia e Medo*) onde aparecerem.

---

### 2. NAVEGAÇÃO DIRETA AO CLICAR OU INTERAGIR COM TRILHAS E ORIGENS
- Qualquer nome de **Origem** ou **Trilha** exibido no site — seja em cards, listas, resumos, dicas ou dentro da ficha do agente — deve funcionar como um gatilho interativo para levar o usuário direto ao que aquela opção específica faz.
- Defina um comportamento consistente de salto/detalhe: ao clicar em uma Origem ou Trilha, o site deve abrir imediatamente o painel/modal de detalhes dessa opção (ou rolar até o item e expandi-lo/destacá-lo), exibindo de forma clara o que ela concede, suas habilidades ou marcos de NEX e um botão de ação para aplicar na ficha.
- Além do clique direto, inclua atalhos complementares:
  - **Busca instantânea com salto:** digitar o nome de uma origem ou trilha e já focar/abrir o resultado correspondente.
  - **Prévia rápida ao passar o mouse (hover) ou focar:** mostrar um resumo curto de 1–2 linhas antes do clique, enquanto o clique abre o detalhamento completo.

---

### 3. ESPECIFICAÇÃO DETALHADA DAS SEÇÕES

#### A. Cabeçalho e Início
- Navegação fixa ou acessível com atalhos diretos para: **Origens**, **Classes e Trilhas**, **Rituais** e **Ficha e Dados**.
- Início objetivo apresentando o site e botões rápidos para ir direto ao catálogo ou começar uma ficha.

#### B. Origens (Passados)
- Catálogo interativo de **Origens** com campo de busca, filtro por foco/estilo e botão para limpar filtros.
- Inclua origens do *Livro de Regras* (são 26 no total, incluindo *Acadêmico, Agente de Saúde, Amnésico, Artista, Atleta, Chef, Criminoso, Cultista Arrependido, Desgarrado, Engenheiro, Executivo, Investigador, Lutador, Magnata, Mercenário, Militar, Ocultista, Operário, Policial, Religioso, Servidor Público, T.I., Teórico da Conspiração, Trabalhador Rural, Trambiqueiro e Vítima*) e origens de *Sobrevivendo ao Horror* (como *Colegial e Experimento*, entre outras do suplemento).
- Em cada origem, mostre:
  - **Resumo do passado** e contexto narrativo.
  - **Perícias treinadas** concedidas (e lembrete visual da regra de quando a perícia já é treinada pela classe/NEX).
  - **Nome e descrição do Poder da Origem**, explicando o efeito na prática.
  - **Botão "Aplicar na Ficha"** que preenche a origem e adiciona as perícias/poder à ficha ativa.

#### C. Classes e Todas as Trilhas (Livro Base + Sobrevivendo ao Horror)
- Seletor das **3 Classes** (*Combatente, Especialista e Ocultista*), exibindo:
  - **PV, PE e SAN** (iniciais e por aumento de NEX/nível), proficiências e habilidades base da classe.
- Catálogo completo das **24 Trilhas** (15 do *Livro de Regras* + 9 de *Sobrevivendo ao Horror*), com filtro por classe, filtro por livro/suplemento e busca por nome:
  - **Combatente:** *Aniquilador, Comandante de Campo, Guerreiro, Operações Especiais, Tropa de Choque* (Livro Base) + *Agente Secreto, Caçador e Monstruoso* (Sobrevivendo ao Horror — incluindo como a variação de elemento influencia o estilo do Monstruoso).
  - **Especialista:** *Atirador de Elite, Infiltrador, Médico de Campo, Negociador, Técnico* (Livro Base) + *Bibliotecário, Muambeiro e Perseverante* (Sobrevivendo ao Horror).
  - **Ocultista:** *Conduíte, Flagelador, Graduado, Intuitivo, Lâmina Paranormal* (Livro Base) + *Exorcista, Parapsicólogo e Possuído* (Sobrevivendo ao Horror — destacando a mecânica de relação com a entidade/poderes e suas contrapartidas).
- Cada trilha deve detalhar suas habilidades por **marcos de NEX (10%, 40%, 65% e 99%)** e ter um botão para **selecionar na ficha** (ajustando a classe correspondente se necessário).

#### D. Grimório de Rituais
- Catálogo de **Rituais** com busca por nome ou efeito e filtros combináveis por **Elemento** (*Sangue, Morte, Conhecimento, Energia, Medo*) e **Círculo** (*1º, 2º, 3º e 4º Círculo*).
- Inclua rituais conhecidos do universo (como *Decadência, Cicatrização, Amaldiçoar Arma, Eletrocussão, Compreensão Paranormal, Tela de Ruído, Definhar, Armadura de Sangue, Velocidade Mortal, Paradoxo, Inexistir, Cinerária*, entre outros).
- Cada card/item de ritual deve exibir:
  - **Nome, Elemento, Círculo e custo base em PE**.
  - **Ficha técnica:** Execução, Alcance, Alvo/Área, Duração e Resistência.
  - **Descrição do efeito** e seções separadas para versões **Discente** e **Verdadeira** (com custo extra de PE e mudança de efeito, quando houver).
  - **Botão "Adicionar à Ficha"** para salvar o ritual na lista do agente.

#### E. Simulador de Ficha e Rolador de Dados d20
- Painel interativo de personagem com:
  - **Identificação:** Nome do personagem, jogador, NEX, Origem, Classe e Trilha (com Origem e Trilha clicáveis para abrir os detalhes na hora).
  - **5 Atributos:** *Agilidade, Força, Intelecto, Presença e Vigor*, com controle de valores.
  - **Barras e contadores de PV, PE e SAN:** cálculo automático baseado em classe, atributos e NEX, com botões rápidos de `+` / `-` ou valor personalizado para dano, cura, gasto de PE e perda/recuperação de sanidade durante a sessão.
  - **Resumo automático do agente:** mostra o poder da origem ativa, habilidades da trilha desbloqueadas até o NEX atual e os rituais adicionados.
  - **Rolador d20:** ao clicar para rolar com base em um atributo, rola `X` dados de `d20` (onde `X` é o valor do atributo) e destaca o **maior resultado**; se o atributo for `0`, rola `2d20` e destaca o **menor resultado**. Mostre todos os dados rolados, o resultado final escolhido e um histórico recente das rolagens.
  - **Persistência e exportação:** salvar automaticamente ou manualmente no `localStorage`, alternar/limpar ficha e exportar um resumo/JSON do personagem.

---

### 4. REQUISITOS TÉCNICOS
- Desenvolva em React, TypeScript, Tailwind CSS e `lucide-react`, com dados estruturados em módulos/arquivos organizados no próprio projeto e funcionamento 100% local, sem exigir backend.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/b7217965-2d42-4554-bbf7-3f4a727d9aa7).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
