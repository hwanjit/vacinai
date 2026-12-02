---
version: alpha
name: VacinAí
description: Design system para uma experiência digital de orientação sobre vacinação de adultos no SUS. Identidade acolhedora, jovial, acessível e confiável.
colors:
  primary: "#1737B8"
  primary-dark: "#101A67"
  primary-light: "#E8EDFF"
  secondary: "#080A78"
  secondary-light: "#E9EAFE"
  tertiary: "#FF8A00"
  accent: "#00C83C"
  accent-light: "#E3F9E9"
  highlight: "#FFD333"
  signal-red: "#F0182D"
  neutral: "#F5F6FA"
  surface: "#FFFFFF"
  surface-soft: "#EEF0F8"
  text: "#111A45"
  text-secondary: "#4F587A"
  text-inverse: "#FFFFFF"
  border: "#D9DDED"
  success: "#176B3A"
  warning: "#8A4B00"
  error: "#B42332"
  info: "#1737B8"
typography:
  display:
    fontFamily: "Work Sans"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: -0.03em
  h1:
    fontFamily: "Work Sans"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.025em
  h2:
    fontFamily: "Work Sans"
    fontSize: 32px
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: -0.02em
  h3:
    fontFamily: "Work Sans"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
  h4:
    fontFamily: "Work Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.3
  body-lg:
    fontFamily: "Work Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: "Work Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: "Work Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Work Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.3
  caption:
    fontFamily: "Work Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
rounded:
  xs: 6px
  sm: 10px
  md: 16px
  lg: 24px
  xl: 32px
  pill: 9999px
  full: 9999px
spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  4xl: 96px
  page-gutter-mobile: 20px
  page-gutter-desktop: 40px
  content-max: 1200px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.text-inverse}"
    rounded: "{rounded.pill}"
    padding: 14px
    height: 48px
  button-primary-hover:
    backgroundColor: "{colors.primary-dark}"
    textColor: "{colors.text-inverse}"
  button-secondary:
    backgroundColor: "{colors.secondary-light}"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: 14px
    height: 48px
  button-tertiary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary-dark}"
    rounded: "{rounded.pill}"
    padding: 14px
    height: 48px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    padding: 24px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.md}"
    padding: 14px
    height: 52px
  chip-selected:
    backgroundColor: "{colors.primary-light}"
    textColor: "{colors.primary-dark}"
    rounded: "{rounded.pill}"
    padding: 10px
  chip-unselected:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.pill}"
    padding: 10px
  alert-info:
    backgroundColor: "{colors.secondary-light}"
    textColor: "{colors.info}"
    rounded: "{rounded.md}"
    padding: 16px
  alert-success:
    backgroundColor: "{colors.primary-light}"
    textColor: "{colors.primary-dark}"
    rounded: "{rounded.md}"
    padding: 16px
  alert-warning:
    backgroundColor: "#FFF2DF"
    textColor: "{colors.warning}"
    rounded: "{rounded.md}"
    padding: 16px
  alert-error:
    backgroundColor: "{colors.accent-light}"
    textColor: "{colors.error}"
    rounded: "{rounded.md}"
    padding: 16px
---

# DESIGN.md — VacinAí

## Overview

VacinAí é uma experiência digital de orientação sobre vacinação para pessoas adultas, especialmente aquelas entre 18 e 59 anos que não fazem parte de grupos prioritários, estão com o esquema vacinal incompleto ou não sabem quando precisam atualizar suas doses.

A interface deve tornar a informação sobre vacinação mais simples de encontrar e compreender. A experiência precisa transmitir confiança sem parecer burocrática ou excessivamente institucional. O tom visual é próximo, otimista e didático: saúde como parte do cuidado cotidiano, não como motivo de medo ou preocupação.

**Personalidade visual:** vibrante, acolhedora, direta, contemporânea, otimista e confiável.

**Público:** adultos com diferentes níveis de familiaridade com serviços digitais e com informações sobre o calendário vacinal. Não presumir conhecimento prévio de termos médicos ou do funcionamento do SUS.

**Sensação desejada:** “consigo entender minha situação e sei qual é o próximo passo”.

### Direção visual do moodboard

O moodboard enviado (PDF, página 1) apresenta uma linguagem visual de alto impacto, construída principalmente com azul royal e azul profundo, além de verde vivo, amarelo, laranja e vermelho. As referências combinam páginas institucionais com grandes áreas de cor, gradientes, ondas e grafismos geométricos modulares. Há também exemplos de navegação editorial com menu lateral, blocos de conteúdo bem separados, cartões e dados destacados em tipografia grande.

A direção para o VacinAí deve absorver essa energia cromática e gráfica sem copiar literalmente os layouts das referências. O azul passa a ser a cor principal da identidade, apoiado por azul-marinho. Laranja, amarelo e verde-limão entram como acentos vivos; vermelho fica reservado a pequenos detalhes e estados semânticos. Fundos claros e áreas brancas equilibram a saturação e mantêm a leitura confortável.

A composição deve alternar áreas de conteúdo limpas com momentos de impacto visual: cabeçalhos azuis, gradientes, ondas coloridas, formas arredondadas e módulos geométricos. A interface deve parecer ativa e jovem, mas não infantil. A informação sobre saúde continua sendo o elemento prioritário.

Evitar estética hospitalar genérica, excesso de elementos decorativos, linguagem visual infantil, fotografias médicas frias e ilustrações que representem apenas um perfil de pessoa. Quando houver pessoas em imagens ou ilustrações, representar diversidade de idades adultas, tons de pele, corpos e contextos.

## Colors

A paleta segue o contraste forte do moodboard: azul royal e azul profundo formam a base; laranja, verde vivo e amarelo dão energia; vermelho aparece pontualmente. O branco e os neutros claros criam áreas de descanso visual. A cor deve organizar a informação e orientar ações, não funcionar apenas como decoração.

- **Primary — Azul royal (`#1737B8`):** cor central da identidade. Usar em navegação ativa, botões principais, links e indicadores de progresso. O tom foi escolhido para manter presença visual e permitir texto branco com contraste elevado.
- **Primary dark — Azul profundo (`#101A67`):** cabeçalhos, rodapés, áreas de destaque, estados de hover e fundos escuros.
- **Primary light (`#E8EDFF`):** fundos suaves de cartões, estados selecionados e áreas de apoio.
- **Secondary — Azul-marinho (`#080A78`):** gradientes, blocos de alto contraste e elementos de profundidade. Evitar longas áreas escuras quando prejudicarem a leitura ou deixarem a experiência pesada.
- **Secondary light (`#E9EAFE`):** fundos de informação e conteúdos explicativos.
- **Tertiary — Laranja vivo (`#FF8A00`):** ondas, formas, chamadas visuais e pequenos destaques. Não usar para texto pequeno sobre branco.
- **Accent — Verde vivo (`#00C83C`):** grafismos, marcadores e detalhes de identidade. Para textos e mensagens de sucesso, usar o verde semântico escuro, não este tom vibrante.
- **Highlight — Amarelo (`#FFD333`):** pontos de atenção não críticos, pequenos elementos gráficos e destaques decorativos. Não usar como fundo de texto pequeno.
- **Signal red (`#F0182D`):** detalhe gráfico pontual. Para erros, usar o vermelho semântico escuro definido em `error`.
- **Neutral (`#F5F6FA`):** fundo principal, criando uma alternativa suave ao branco puro.
- **Surface (`#FFFFFF`):** cartões, campos e superfícies de conteúdo.
- **Text (`#111A45`):** texto principal e títulos.
- **Text secondary (`#4F587A`):** textos auxiliares, descrições e metadados, desde que o contraste seja suficiente.
- **Border (`#D9DDED`):** divisórias e contornos discretos.

### Gradientes e combinações

Usar gradientes como recurso expressivo em áreas de abertura, banners e elementos gráficos, por exemplo:
- Azul royal para azul profundo: `linear-gradient(135deg, #1737B8 0%, #080A78 100%)`.
- Azul profundo com transição quente: `linear-gradient(120deg, #080A78 0%, #1737B8 62%, #FF8A00 100%)`.

Ondas ou manchas laranja podem atravessar a borda de uma área azul e avançar sobre um fundo claro, como nas referências do moodboard. Verde e amarelo podem aparecer em formas independentes ou padrões geométricos, sem competir com o texto.

Manter texto e controles sobre superfícies sólidas ou garantir contraste suficiente em cada ponto do gradiente. Não usar gradiente atrás de parágrafos longos ou informações essenciais. Cores vibrantes funcionam melhor como acentos e áreas gráficas do que como fundos de leitura contínua.

Cores semânticas devem ser usadas com consistência: verde escuro para confirmação; azul para informação; âmbar escuro para atenção; vermelho escuro para erro. Nunca comunicar status apenas pela cor: combinar cor com texto e/ou ícone.

## Typography

A família tipográfica principal é **Work Sans**, uma sans-serif de desenho contemporâneo e boa legibilidade em interfaces. Usar a mesma família em toda a experiência para manter consistência e reduzir ruído visual.

A hierarquia deve ser evidente, com títulos expressivos, textos objetivos e linhas confortáveis. Priorizar frases curtas, linguagem cotidiana e explicações simples. Termos técnicos devem ser explicados na primeira ocorrência.

- **Display e H1:** títulos de abertura e mensagens principais. Usar peso 700 e limitar o comprimento das linhas.
- **H2 e H3:** títulos de seção, etapas e cartões. Usar pesos 600–650.
- **Body:** textos explicativos e instruções. O corpo padrão deve ter pelo menos 16px em desktop e mobile.
- **Labels:** rótulos de campos, opções e botões. Manter peso 600 e capitalização natural; evitar textos longos em caixa alta.
- **Caption:** metadados e observações curtas. Reservar para conteúdo não essencial e manter tamanho confortável; não usar para instruções importantes.

Não usar pesos ultraleves, condensados ou fontes decorativas em informações funcionais. Evitar parágrafos longos em caixa alta, itálico contínuo e alinhamento justificado. Não depender apenas de diferenças de peso para criar hierarquia: combinar tamanho, espaçamento e posição.

## Layout

A interface deve ser responsiva, organizada e fácil de percorrer. Priorizar uma coluna principal de leitura, áreas de conteúdo bem delimitadas e espaçamento generoso. Em telas largas, usar uma largura máxima de conteúdo de aproximadamente 1200px; em telas menores, adaptar a composição para uma coluna sem exigir rolagem horizontal.

A composição pode alternar entre seções claras e blocos de destaque em azul profundo, com formas orgânicas laranja atravessando as transições. Usar a energia editorial do moodboard — títulos destacados, blocos de dados, navegação objetiva e módulos bem delimitados — sem reproduzir a densidade visual das páginas de referência.

A estrutura da experiência deve favorecer uma jornada guiada:

1. Apresentar de forma breve o objetivo do site e o benefício para a pessoa.
2. Conduzir o usuário por perguntas simples, divididas em etapas curtas.
3. Explicar por que cada informação é solicitada quando isso não for óbvio.
4. Apresentar orientações e próximos passos em uma síntese visual clara.
5. Indicar que a confirmação do histórico e das doses deve ser feita com a unidade de saúde quando houver dúvida.

Usar cartões para agrupar assuntos relacionados, não para transformar cada bloco de texto em um card. Botões e ações principais devem estar em posições previsíveis. Em formulários, manter rótulos visíveis, instruções próximas aos campos e mensagens de erro junto ao item correspondente.

Adotar uma escala de espaçamento baseada em múltiplos de 4px. Manter áreas de toque confortáveis, com pelo menos 44 × 44px como referência para controles interativos. Em mobile, priorizar botões de largura adequada, campos em coluna e textos sem redução excessiva.

A navegação deve deixar claro onde a pessoa está, quantas etapas existem e o que falta concluir. Indicadores de progresso devem incluir informação textual, como “Etapa 2 de 4”, e não depender apenas de uma barra colorida.

## Elevation & Depth

A profundidade deve ser leve. Usar principalmente contraste tonal, fundos suaves, bordas discretas e sobreposições de formas orgânicas. Sombras são complementares e nunca devem ser pesadas ou criar aparência de painéis flutuantes em excesso.

Cartões de conteúdo podem usar fundo branco sobre o fundo neutro, borda sutil e sombra difusa de baixa intensidade. Menus, diálogos e elementos sobrepostos precisam ter separação visual clara e manter a ordem de foco e leitura.

Gradientes e sobreposições podem aparecer em áreas de destaque, como o cabeçalho ou uma seção de boas-vindas. Devem permanecer atrás do conteúdo, com opacidade e contraste controlados. Não usar transparência que reduza a legibilidade de textos, ícones ou controles.

## Shapes

A linguagem gráfica combina formas arredondadas e orgânicas com geometria modular. O moodboard apresenta ondas largas e curvas em laranja, formas retangulares e cápsulas verticais em verde-limão e laranja, além de pontos circulares sobre uma malha azul-escura. Essa combinação deve orientar os grafismos do VacinAí.

Usar:
- Ondas e curvas amplas para conectar áreas de cor e criar transições entre seções.
- Cápsulas verticais e retângulos arredondados para padrões, ilustrações abstratas e pequenos módulos gráficos.
- Círculos, pontos e arcos para sugerir movimento, conexão e continuidade.
- Sobreposições de formas em diferentes escalas para dar profundidade e ritmo.
- Cantos arredondados em cartões, campos, botões e avisos, mantendo consistência entre componentes.

Os grafismos podem ser assimétricos e dinâmicos, mas devem respeitar a grade e não prejudicar a leitura. Usar padrões geométricos em áreas decorativas, nunca atrás de conteúdo extenso ou controles.

Ícones devem ser simples, consistentes e facilmente reconhecíveis. Preferir ícones de traço uniforme, com poucos detalhes e rótulos textuais sempre que o significado não for universal. Ilustrações de vacinação podem representar cartões de vacinação, curativos, frascos e elementos de cuidado de forma simplificada, sem imagens assustadoras de agulhas ou procedimentos.

Movimento pode ser sugerido por curvas, sobreposições e animações curtas de entrada ou transição. Formas podem deslizar suavemente, surgir por escala ou acompanhar a rolagem de maneira discreta. A animação deve orientar a atenção e reforçar a mudança de estado, nunca atrasar uma tarefa. Respeitar a preferência do sistema por movimento reduzido.

## Components

Os componentes devem manter aparência consistente, estados previsíveis e rótulos claros. A interface deve priorizar componentes familiares para reduzir o esforço de compreensão.

**Botões**
- Primário: azul royal, texto branco, formato arredondado e verbo de ação explícito. Reservar para a ação mais importante da tela.
- Secundário: fundo azul muito claro ou superfície branca, com texto azul-marinho e contorno quando necessário.
- Terciário: estilo discreto para ações de menor prioridade, como voltar ou cancelar.
- Estados: hover, foco, pressionado, desabilitado e carregando devem ser visualmente distinguíveis. Não indicar desabilitação apenas reduzindo a opacidade a ponto de comprometer a leitura.

**Campos de formulário**
- Usar rótulos persistentes acima do campo; não depender de placeholder como único rótulo.
- Apresentar exemplos e instruções em texto auxiliar quando necessário.
- Exibir erros de forma específica, respeitosa e próxima ao campo, explicando como corrigir.
- Manter borda, fundo e foco distinguíveis. O foco por teclado deve ser evidente.

**Seleção e respostas**
- Usar radio buttons quando apenas uma resposta for possível e checkboxes quando várias respostas puderem ser selecionadas.
- Usar cartões selecionáveis apenas quando houver benefício real de área de toque ou compreensão.
- Mostrar claramente os estados selecionado e não selecionado, com ícone ou indicador além da cor.
- Evitar opções ambíguas. Incluir “Não sei” ou “Não lembro” quando fizer sentido para o histórico vacinal.

**Cards**
- Agrupar informações relacionadas, como uma vacina, uma etapa ou uma orientação.
- Manter títulos objetivos, descrição curta e ação claramente identificada.
- Não esconder informação essencial atrás de hover ou interação não evidente.

**Alertas e mensagens**
- Informação: azul, com ícone e título curto.
- Sucesso: verde escuro, descrevendo o que foi concluído.
- Atenção: âmbar escuro, explicando o que merece cuidado e qual ação tomar.
- Erro: vermelho escuro, explicando o problema e como resolvê-lo.
- Não usar alertas para conteúdo rotineiro que pode ser apresentado como texto comum.

**Progresso e etapas**
- Apresentar etapa atual, total de etapas e progresso textual.
- Permitir revisar respostas anteriores quando isso não comprometer a lógica do questionário.
- Preservar respostas ao avançar e voltar sempre que possível.

**Navegação**
- Manter poucos itens e nomes diretos.
- Usar estados ativos claros e foco visível.
- Não depender exclusivamente de ícones para identificar destinos.

## Do's and Don'ts

### Do
- Priorizar clareza, legibilidade e confiança antes de efeitos decorativos.
- Usar azul royal e azul profundo como base, com laranja, verde vivo e amarelo em acentos gráficos controlados.
- Manter hierarquia visual consistente e títulos que antecipem o conteúdo.
- Usar linguagem simples, direta e não julgadora.
- Explicar siglas e termos técnicos, incluindo orientações relacionadas ao SUS.
- Oferecer “Não sei” ou “Não lembro” quando a pessoa puder não ter o histórico vacinal em mãos.
- Usar texto, ícone e cor em conjunto para comunicar estados.
- Garantir navegação por teclado, foco visível e ordem de leitura lógica.
- Usar HTML semântico, rótulos programáticos e nomes acessíveis para controles.
- Projetar para leitores de tela, zoom e diferentes tamanhos de tela.
- Respeitar `prefers-reduced-motion` e oferecer uma experiência funcional sem animações.
- Verificar contraste de texto e componentes com critérios WCAG 2.2 nível AA: 4.5:1 para texto normal, 3:1 para texto grande e 3:1 para componentes e elementos gráficos essenciais.
- Testar a experiência em dispositivos móveis e com teclado, não apenas com mouse.

### Don't
- Não reproduzir a estética fria de um portal hospitalar ou de um formulário governamental burocrático.
- Não infantilizar o público com ilustrações excessivamente caricatas ou linguagem condescendente.
- Não transformar as cores vibrantes do moodboard em fundos contínuos para grandes blocos de texto; equilibrá-las com superfícies claras.
- Não usar lima, laranja ou coral saturados como fundo de textos longos ou pequenos.
- Não colocar texto essencial sobre gradientes, imagens ou formas com contraste variável.
- Não usar cor como único meio de indicar seleção, erro, sucesso ou progresso.
- Não usar placeholders como substitutos de labels.
- Não esconder instruções, estados ou ações importantes em hover.
- Não usar animações longas, piscantes ou indispensáveis para compreender a interface.
- Não afirmar que o site substitui avaliação profissional, carteira de vacinação ou confirmação da unidade de saúde.
- Não apresentar recomendações de dose como diagnóstico individual quando o histórico ou a situação da pessoa não forem conhecidos.

### Accessibility requirements

Acessibilidade é um requisito estrutural, não um acabamento visual. Seguir WCAG 2.2 nível AA como referência mínima e validar a implementação real, não apenas os valores definidos neste documento.

- Garantir contraste adequado entre texto, fundo, bordas funcionais e controles.
- Permitir uso completo por teclado, com foco visível e sem armadilhas de foco.
- Usar landmarks, títulos hierárquicos, labels associados e mensagens de status anunciáveis por tecnologias assistivas.
- Garantir alvos interativos com pelo menos 24 × 24 CSS px, observando 44 × 44px como alvo preferencial para toque.
- Não bloquear zoom do navegador; suportar ampliação e reflow em telas estreitas.
- Evitar instruções que dependam apenas de posição, cor, forma ou som.
- Fornecer texto alternativo para imagens informativas e texto vazio para imagens puramente decorativas.
- Respeitar preferências de movimento reduzido e contraste do sistema quando aplicável.
- Usar linguagem direta, frases curtas e instruções específicas.
- Não depender apenas de ícones; incluir rótulos ou nomes acessíveis.
- Para formulários, identificar erros em texto, sugerir correções e preservar os dados já preenchidos.
- Validar contraste de todas as combinações efetivamente usadas, inclusive estados hover, foco, desabilitado e gradientes.
