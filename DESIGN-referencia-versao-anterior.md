---
version: alpha
name: Vacinação em Dia — Design System
description: Sistema visual acessível, acolhedor e jovial para uma aplicação web brasileira de orientação sobre vacinação de jovens e adultos.
---

# DESIGN.md — Vacinação em Dia

> **Status:** proposta de identidade visual baseada no moodboard fornecido; os valores abaixo são decisões sugeridas para implementação e devem ser validados com testes reais. **Escopo:** identidade, comportamento visual e componentes; este arquivo não estabelece recomendações clínicas nem substitui informações oficiais do SUS/Ministério da Saúde.

## Overview

**Conceito:** *saúde descomplicada, informação que acolhe*. A interface combina a confiabilidade das plataformas de saúde com a linguagem visual energética de projetos voltados a públicos jovens. Deve parecer inclusiva, clara, humana, otimista e contemporânea — nunca infantilizada ou alarmista.

**Público principal:** jovens e adultos que procuram compreender sua situação vacinal, verificar possíveis atrasos, encontrar fontes oficiais e saber como buscar atendimento pelo SUS, inclusive pessoas sem histórico vacinal completo. O produto também deve atender usuários com baixa familiaridade digital, limitações visuais, motoras ou cognitivas.

**Referências do moodboard:** blocos de azul intenso; verdes, amarelos, laranjas e vermelhos saturados usados como detalhes; módulos gráficos de formas geométricas; bordas e cantos arredondados; faixas coloridas, curvas, elementos ilustrativos em sobreposição; interfaces editoriais com hierarquia simples. A referência inspira a direção artística — não exige reproduzir integralmente todas as cores simultaneamente.

**Direção visual:** base clara e calma, grandes áreas de azul, conteúdos em cartões brancos, tipografia Work Sans, formas arredondadas orgânicas e microanimações discretas. O azul sustenta confiança, o verde comunica orientação positiva, e o amarelo/laranja trazem vitalidade. Vermelho fica reservado principalmente a alertas significativos.

**Princípios:**

1. **Acessibilidade desde o início:** leitura confortável, navegação por teclado e tecnologias assistivas, contraste e movimento controlado.
2. **Informação antes da decoração:** elementos gráficos não competem com dados de vacinação, perguntas ou orientações.
3. **Progressão didática:** uma pergunta principal por etapa, com progresso visível e possibilidade de voltar e revisar.
4. **Clareza sem julgamento:** acolher pessoas que perderam doses ou não conhecem seu histórico; evitar culpa e linguagem punitiva.
5. **Segurança da informação:** deixar claro o caráter orientativo dos resultados; não inferir imunização ou contraindicações sem fonte e contexto apropriados.
6. **Consistência:** componentes, estados de interação e cores semânticas sempre seguem os mesmos tokens.

**Tom de voz:** frases curtas, linguagem simples, verbos de ação e explicações diretas. Exemplo: “Vamos conferir quais informações podem ajudar você a atualizar sua vacinação.” Evitar afirmar “Você precisa tomar esta vacina” sem critérios clínicos e atualização oficial.

## Colors

A paleta é vibrante, mas **não utiliza todas as cores em cada tela**. O azul é predominante; cores quentes e verde aparecem em áreas de apoio, gráficos e destaques. Cor nunca é o único canal de comunicação: usar também texto, ícones e estados explícitos.

| Papel | Cor | Uso recomendado |
|---|---|---|
| Azul profundo | `#12348B` | cabeçalhos, textos sobre fundos claros, navegação forte |
| Azul principal | `#1759F5` | áreas de destaque e superfícies de marca; texto branco apenas após verificação de contraste |
| Azul escuro de ação | `#12348B` | botões primários com texto branco |
| Verde vivo | `#06C957` | ilustrações, decoração, indicadores positivos acompanhados de texto |
| Verde escuro | `#17633C` | texto de status positivo sobre fundo claro |
| Amarelo solar | `#FFCE32` | detalhes, elementos ilustrativos, fundos de destaque com texto escuro |
| Laranja energético | `#FF6633` | acentos gráficos, orientações complementares |
| Vermelho semântico | `#B42332` | mensagens de erro e alerta crítico, com legenda explícita |
| Fundo | `#F6F9FF` | plano de fundo principal |
| Superfície | `#FFFFFF` | cartões, campos, painéis |
| Texto principal | `#17233D` | conteúdo e informações essenciais |
| Texto secundário | `#45536B` | explicações e metadados |

**Regras de cor:** preferir texto principal em fundo branco/azul claro; texto branco em azul profundo; texto escuro em amarelo claro. Nunca usar verde vibrante, amarelo ou laranja como texto pequeno sobre branco. Para gráficos, combinar cores com padrões, rótulos e símbolos. A relação mínima de contraste é **4,5:1 para texto normal**, **3:1 para texto grande** e **3:1 para limites/ícones essenciais de componentes**, conforme WCAG AA. Avaliar as combinações finais e seus estados em ferramenta de contraste; os tokens não garantem acessibilidade em qualquer combinação.

```yaml
colors:
  primary: "#12348B"
  primary-vibrant: "#1759F5"
  primary-hover: "#0C286E"
  secondary: "#06C957"
  secondary-dark: "#17633C"
  tertiary: "#FFCE32"
  accent-orange: "#FF6633"
  neutral: "#F6F9FF"
  surface: "#FFFFFF"
  surface-blue: "#EAF1FF"
  surface-green: "#EAF8F0"
  surface-yellow: "#FFF4C4"
  on-surface: "#17233D"
  on-surface-secondary: "#45536B"
  on-primary: "#FFFFFF"
  border: "#B8C7DD"
  focus: "#842DCE"
  error: "#B42332"
  error-surface: "#FFF0F1"
  warning: "#7A4500"
  warning-surface: "#FFF4C4"
  success: "#17633C"
  success-surface: "#EAF8F0"
  disabled-surface: "#E2E6ED"
  disabled-text: "#556070"
```

## Typography

A família principal é **Work Sans**, preferencialmente carregada com pesos 400, 500, 600 e 700; fallback: `Arial, sans-serif`. O desenho geométrico e contemporâneo conversa com o moodboard sem sacrificar a leitura. Evitar blocos inteiros em CAIXA ALTA, pesos muito finos e textos longos centralizados.

**Hierarquia:** títulos expressivos (700), subtítulos claros (600), corpo regular (400), rótulos de controles em 600. Fonte-base de 16px, entrelinha confortável, largura ideal do texto informativo de 55–75 caracteres. Não bloquear zoom do navegador ou aumento do tamanho do texto. Escalar títulos em telas pequenas para evitar cortes.

```yaml
typography:
  display:
    fontFamily: "Work Sans, Arial, sans-serif"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: -0.025em
  h1:
    fontFamily: "Work Sans, Arial, sans-serif"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.02em
  h2:
    fontFamily: "Work Sans, Arial, sans-serif"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.25
  h3:
    fontFamily: "Work Sans, Arial, sans-serif"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.3
  h4:
    fontFamily: "Work Sans, Arial, sans-serif"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.4
  body-lg:
    fontFamily: "Work Sans, Arial, sans-serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: "Work Sans, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Work Sans, Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label-lg:
    fontFamily: "Work Sans, Arial, sans-serif"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.4
  label-md:
    fontFamily: "Work Sans, Arial, sans-serif"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.4
  caption:
    fontFamily: "Work Sans, Arial, sans-serif"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
```

**Responsividade tipográfica:** em celular, preferir H1 de 30–32px e título de abertura de 32–36px, preservando a hierarquia; usar `clamp()` quando apropriado. Campos e botões usam pelo menos 16px sempre que possível. Instruções essenciais não devem ser ocultadas em notas de rodapé diminutas.

## Layout

**Estrutura:** conteúdo centralizado em largura máxima de 1200px, com grade responsiva. Desktop: 12 colunas; tablet: 6–8; celular: 4 ou uma coluna funcional. Margens laterais de 16px no celular, 24px no tablet e 32px no desktop. Espaçamento baseado em múltiplos de 8px, admitindo 4px para pequenos ajustes.

**Arquitetura visual das telas:**

- **Cabeçalho:** marca/nome, navegação concisa, opção de acessibilidade e acesso à página de fontes; menu colapsável em telas pequenas.
- **Página inicial:** chamada principal acolhedora, ação “Consultar minha situação vacinal”, explicação breve do processo, atalhos para perguntas frequentes e fontes oficiais.
- **Questionário orientativo:** um grupo lógico por etapa (ex.: faixa etária; informações de histórico de vacinação quando conhecidas), controles bem identificados, barra de progresso textual, “Voltar”, “Continuar” e opção “Não sei”. Não exigir informação sensível desnecessária.
- **Resultado orientativo:** resumo textual por categorias como “Verifique seu histórico”, “Pode haver doses a conferir” e “Procure uma unidade de saúde para avaliação”; separar informação confirmada, autorrelatada e não conhecida. Apresentar fontes, data de atualização e limites da orientação.
- **Página de informação vacinal:** cartões ou seções de leitura simples, perguntas frequentes, critérios e links a fontes oficiais atualizadas.
- **Rodapé:** órgãos/fontes de referência, aviso de conteúdo educativo, contato e informações de privacidade.

**Composição:** cartões brancos sobre fundo azulado claro; um foco principal por área; blocos editoriais alternando ilustração geométrica e texto sem comprometer a ordem de leitura. As sobreposições ficam em camadas decorativas e não cobrem conteúdo nem interações. Em dispositivos pequenos, ilustrações podem ser reduzidas, movidas ou ocultadas se forem puramente decorativas.

```yaml
spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  xxxl: 64px
  section: 80px
  gutter: 24px
  page-mobile: 16px
  page-tablet: 24px
  page-desktop: 32px
```

**Acessibilidade de estrutura:** utilizar landmarks semânticos (`header`, `nav`, `main`, `footer`), cabeçalhos em ordem lógica, link “Pular para conteúdo”, ordem de tabulação igual à ordem de leitura e layouts que não dependam de orientação horizontal. Garantir reflow a 320px CSS e zoom de 200%/400% conforme critérios aplicáveis. Não criar rolagem horizontal para leitura de conteúdo comum.

## Elevation & Depth

A profundidade vem de **camadas tonais e sobreposição contida**, inspiradas nos painéis do moodboard. Os cartões podem flutuar levemente sobre o fundo, mas sombras jamais substituem bordas ou texto para distinguir informações.

- Fundo principal `#F6F9FF`; cartões `#FFFFFF`; fundos de seção `#EAF1FF`.
- Sombra suave padrão: `0 6px 24px rgba(18, 52, 139, 0.10)`.
- Sombra de destaque: `0 10px 32px rgba(18, 52, 139, 0.14)`.
- Borda de componentes: 1px sólida com `#B8C7DD`, quando necessária para identificar limites.
- Degradês apenas em hero, grafismos e fundos de seções: exemplo `linear-gradient(135deg, #12348B 0%, #1759F5 65%, #536CF7 100%)`. Colocar texto em faixa de cor sólida ou aplicar camada de proteção com contraste verificado.
- Sobreposição de formas decorativas: baixa opacidade, sem simular botões, avisos ou campos.

## Shapes

A linguagem formal combina **retângulos grandes com cantos arredondados**, círculos, cápsulas, semicírculos e curvas orgânicas. As formas dialogam com o mosaico geométrico do moodboard, mas a interface utiliza proporções mais arejadas.

- Campos: raios de 12px; botões: 14px ou cápsula; cartões: 20–24px; painéis hero: 28–32px.
- Ícones de contorno simples, espessura visual consistente, acompanhados de textos em ações importantes.
- Grafismos com círculos, ondas, linhas curvas e módulos coloridos podem aparecer ao fundo ou na lateral de seções.
- Não usar somente forma ou cor para indicar o significado de um status.

```yaml
rounded:
  none: 0px
  xs: 6px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  full: 9999px
```

**Movimento:** animações rápidas e funcionais para sugerir acolhimento e continuidade, não espetáculo. Transições de hover/foco de 120–180ms; transição de etapa de 180–250ms; flutuação opcional de formas decorativas de 4–8s com deslocamento mínimo, sem efeitos de piscar. Não animar de modo contínuo áreas de leitura ou informações clínicas. Respeitar `prefers-reduced-motion: reduce`: remover flutuação/parallax e usar transições instantâneas ou mínimas. Nunca tornar a compreensão dependente de animação.

## Components

A interface deve disponibilizar estados **padrão, hover, foco visível, selecionado, carregando, desabilitado e erro**, conforme aplicável. O foco deve ser claramente perceptível e não depender somente de mudança de cor. Alvos de toque preferenciais de **44 × 44px** (ou mais) com separação adequada.

**Botões.** Primário azul profundo com texto branco, um CTA predominante por vista. Secundário branco com texto e borda azul profundo. Terciário como link sublinhado. Sempre usar rótulos concretos: “Continuar”, “Voltar”, “Ver fontes oficiais”. Não usar apenas ícones sem nome acessível.

**Campos e questionário.** Cada campo possui `<label>` visível, texto de ajuda quando necessário, descrição de erro associada e agrupamento com `fieldset`/`legend` em respostas relacionadas. Para faixa etária, preferir faixas claras ou entrada de idade com restrições e unidades, conforme a necessidade do fluxo; não usar placeholders como substitutos de rótulos. Perguntas opcionais devem admitir “Não sei” e “Prefiro não informar”, quando pertinente. Controles selecionados devem mostrar marca, borda e texto — não apenas fundo colorido.

**Cartões informativos.** Título, texto breve, possível ícone ilustrativo e link para aprofundar. Cartões de recomendação precisam explicar **por que** a informação é apresentada, sua origem e a próxima ação apropriada. Separar avisos de caráter médico de dicas gerais.

**Indicador de progresso.** Exibir “Etapa 2 de 5” em texto, associado a uma barra visual; nunca somente percentuais ou cores. Manter o estado ao voltar de etapa, quando tecnicamente possível.

**Alertas e validação.** Mostrar ícone + título + descrição + ação. Erros próximos do campo e resumo no topo em formulários longos. Nunca usar verde para afirmar situação vacinal regular sem verificação apropriada.

**Navegação e recursos de leitura.** Menus responsivos operáveis com teclado e leitores de tela; links identificáveis por sublinhado ou outra pista além da cor. Ícones decorativos com `aria-hidden="true"`; imagens relevantes recebem `alt` útil. Ajudas contextuais devem funcionar por clique/toque e teclado, não exclusivamente por hover.

```yaml
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.md}"
    padding: 16px
    height: 48px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.md}"
    padding: 16px
    height: 48px
    borderColor: "{colors.primary}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 16px
    height: 48px
    borderColor: "{colors.border}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: 24px
  chip-selected:
    backgroundColor: "{colors.surface-blue}"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
    padding: 12px
  alert-error:
    backgroundColor: "{colors.error-surface}"
    textColor: "{colors.error}"
    rounded: "{rounded.sm}"
    padding: 16px
  alert-success:
    backgroundColor: "{colors.success-surface}"
    textColor: "{colors.success}"
    rounded: "{rounded.sm}"
    padding: 16px
```

**Critérios de aceitação de acessibilidade (WCAG 2.2 AA como meta):**

- Contraste 4,5:1 no texto comum; 3:1 em texto grande e componentes gráficos essenciais.
- Navegação integral por teclado, sem armadilhas, com indicador visível de foco e sem foco encoberto por elementos fixos.
- Componentes com nome, papel e estado acessíveis; mensagens dinâmicas anunciadas corretamente quando necessário.
- Rótulos persistentes, instruções compreensíveis e erros descritos por texto; não depender de cor, gesto, áudio ou animação.
- Compatibilidade com zoom, ampliação de texto, reflow e espaçamento de texto personalizado.
- Revisão da experiência com leitores de tela e teste com pessoas reais, além de auditorias automáticas.
- Não coletar ou persistir dados pessoais de saúde sem necessidade, base legal adequada e políticas transparentes; priorizar minimização de dados.

## Do's and Don'ts

| Fazer | Evitar |
|---|---|
| Usar o azul como âncora de confiança, com toques vibrantes pontuais. | Distribuir seis cores saturadas em todos os elementos simultaneamente. |
| Manter texto escuro sobre superfícies claras e ações principais bem destacadas. | Usar texto amarelo, laranja ou verde-claro sobre branco. |
| Criar cartões arejados e percursos curtos de leitura. | Exibir parágrafos extensos e várias perguntas complexas numa mesma tela. |
| Aplicar formas arredondadas e animações sutis em grafismos decorativos. | Usar movimento constante atrás de textos, parallax obrigatório ou efeitos piscantes. |
| Oferecer as alternativas “Não sei” e caminhos para conferir documentos/serviços. | Pressupor que todas as pessoas lembram de sua situação vacinal. |
| Exibir fonte, data de atualização e aviso de caráter orientativo. | Transformar respostas autorrelatadas em diagnóstico ou confirmação vacinal. |
| Testar com teclado, zoom, leitores de tela e dispositivos móveis. | Considerar acessível somente porque a tela parece visualmente legível. |
| Combinar ícone, rótulo e status textual nas orientações. | Sinalizar atrasos, riscos ou sucessos exclusivamente por cor. |

**Referências normativas e operacionais para o projeto:** WCAG 2.2 (nível AA) como meta de acessibilidade; práticas semânticas do WAI-ARIA quando necessárias; legislação brasileira de proteção de dados aplicável; informações vacinais verificadas em fontes oficiais, incluindo Ministério da Saúde e SUS, com revisão periódica. Este documento define apenas o design system e não substitui verificação técnica, editorial ou clínica.

**Rastreabilidade:** estrutura e formato dos tokens baseados em `https://github.com/google-labs-code/design.md/blob/main/docs/spec.md`; direção de cor, formas e energia visual inspirada no moodboard fornecido pelo usuário.
