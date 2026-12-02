# VacinAí — protótipo web mesclado

Projeto acadêmico de Tecnologia Aplicada ao Design I — 2026/2.

**Equipe:** Kethelen Nascimento, Luan Melo e Taila Vittcoski.

## O que foi mesclado

Esta versão usa como base funcional o site completo enviado, preservando seu questionário ampliado, perguntas contextuais, resultados educativos, calendário pesquisável, filtros, impressão/salvar PDF e recursos de acessibilidade. A identidade visual foi alinhada ao design system VacinAí usado na primeira versão do protótipo.

## Regras e recursos desta versão

- Todas as perguntas de perfil e de vacinação são obrigatórias. “Não sei” é aceito como resposta, mas não é permitido pular perguntas sem selecionar uma opção.
- Quando a resposta é “Sim”, os campos complementares de quantidade de doses e/ou data do reforço também precisam ser preenchidos; as opções “Não sei” estão disponíveis quando a pessoa não lembra.
- O aviso de que o site é material educativo e não substitui avaliação na unidade de saúde aparece na página inicial, nas etapas do questionário, nos resultados e no calendário.
- Na tela de resultados, **Gerar PDF da consulta** prepara a lista completa de vacinas e respostas, sem depender dos filtros da tela, e abre a janela de impressão do navegador. Escolha **Salvar como PDF** para guardar o arquivo.
- A interface usa a família **Work Sans** do Google Fonts ([página da fonte](https://fonts.google.com/specimen/Work+Sans?query=work+sans&preview.script=Latn)). A incorporação usa a folha CSS oficial do Google Fonts e exige conexão com a internet; sem ela, o navegador usa a fonte alternativa.

## Como executar sem hospedagem

1. Extraia esta pasta do ZIP.
2. Abra `index.html` em um navegador atualizado (Chrome, Edge ou Firefox).
3. Não é necessário instalar dependências, criar conta, usar banco de dados ou iniciar servidor.

O questionário e a navegação funcionam localmente. A fonte Work Sans, VLibras e Hand Talk dependem de internet. Hand Talk também exige token/licença válida fornecida pelo serviço. Se a fonte externa não carregar, o navegador usa uma fonte alternativa.

## Arquivos

- `index.html`: estrutura das telas e formulários.
- `style.css`: identidade visual, responsividade, acessibilidade e impressão.
- `script.js`: navegação, questionário, classificação educativa, calendário e preferências de acessibilidade.
- `DESIGN.md`: design system VacinAí.
- `DESIGN-referencia-versao-anterior.md`: documentação de design que acompanhava o ZIP enviado.
- `previas/`: imagens de referência que acompanhavam o site enviado.

## Escopo e limites importantes

O site é uma ferramenta educativa de organização de informações, não um calculador clínico nem uma prescrição. Respostas, doses declaradas e resultados não comprovam imunidade, validade de doses ou conclusão de esquemas. O sistema não calcula doses nem intervalos individuais e não avalia contraindicações. A classificação é heurística e deve ser confirmada com uma unidade de saúde ou profissional habilitado.

O conteúdo e as referências precisam de revisão periódica e validação profissional antes de qualquer uso real. Não inserir dados pessoais sensíveis em uma versão publicada sem avaliar privacidade e LGPD.

As respostas ficam em memória na página durante a sessão e não são enviadas a um servidor próprio. Ao fechar ou atualizar a página, podem ser perdidas. O usuário pode escolher imprimir ou salvar um PDF localmente.

## Referências

As referências de vacinação e os limites de escopo estão documentados no próprio site, em `Fontes e orientações`, e no código-fonte. Consulte sempre as publicações oficiais atualizadas do Ministério da Saúde e da SBIm.

## Tipografia

Todo o texto da interface — títulos, subtítulos, cards, formulários, botões, avisos, links, calendário, resultados e relatório para impressão/PDF — utiliza Work Sans. A família é carregada pelo Google Fonts nos pesos 400, 500, 600, 700, 800 e 900; é necessária conexão com a internet para carregar a fonte. Uma regra global de CSS evita que estilos específicos de componentes troquem a família tipográfica.


### Atualização tipográfica — 17/11/2026

O HTML solicita a versão variável da família Work Sans (pesos 100–900), e o CSS aplica Work Sans globalmente a todos os elementos textuais, inclusive controles, pseudoelementos, ícones SVG com texto e estilos de impressão. Os parâmetros de versão em `style.css` e `script.js` evitam reaproveitar arquivos antigos do cache. A fonte é carregada do Google Fonts e requer conexão à internet; sem acesso a esse serviço, o navegador usa uma fonte substituta.


### Ajuste de legibilidade tipográfica — 17/11/2026

A interface usa somente Work Sans nos textos. O carregamento solicita os pesos estáticos 400, 500, 600 e 700. Para evitar aparência excessivamente display, os antigos pesos 800/900 foram reduzidos a 700 e o espaçamento negativo dos títulos foi suavizado. Os cards do calendário recebem regra própria de peso 700, espaçamento neutro e entrelinha mais confortável. É necessária conexão com a internet para carregar Work Sans pelo Google Fonts.


## Tema claro e modo escuro em um único projeto

O modo claro é o padrão. O botão **Modo escuro** fica ao lado do botão **Acessibilidade** no cabeçalho. Ao alternar, o tema muda imediatamente, sem recarregar a página. A escolha fica salva no armazenamento local do navegador (`localStorage`), para ser mantida na próxima visita no mesmo navegador. Se o armazenamento local estiver indisponível, o botão continua alternando o tema durante a sessão.

Não há dois projetos ou dois conjuntos de HTML/JavaScript: as duas aparências são controladas por uma única classe (`dark-theme`) no elemento `body`, com as regras condicionais em `style.css`. O questionário, resultados, calendário, acessibilidade e impressão/PDF continuam no mesmo fluxo.

A tipografia permanece Work Sans em toda a interface. O tema escuro não substitui nem altera a família tipográfica.


### Ajuste dos botões do cabeçalho

Os botões **Modo escuro** e **Acessibilidade** agora têm a mesma largura e altura, com ícones alinhados e rótulos centralizados. Em telas menores, ambos mantêm rótulos visíveis e recebem dimensões iguais, ajustadas para caber lado a lado.


## Informações educativas em cada pergunta de vacina

Cada questão agora apresenta dois campos curtos: **Esquema e intervalo** e **Como é aplicada**. As mesmas informações aparecem nos resultados, no calendário de referência e no relatório para impressão/salvar em PDF. A pesquisa do calendário também considera esses textos.

As descrições foram preparadas com base no Calendário Nacional de Vacinação e na Instrução Normativa do Ministério da Saúde de 2026, no Calendário SBIm 2026/2027 e, para mpox, na Nota Técnica Conjunta nº 403/2026-DPNI/SVSA/MS. Quando não existe esquema universal para todos os adultos, o texto informa que a indicação, o intervalo ou o reforço depende do histórico e do grupo de risco.

**Importante:** PNI e SBIm podem apresentar recomendações diferentes em situações específicas. As informações são uma orientação geral para leitura, não uma prescrição ou cálculo individual. A via e o esquema finais devem ser confirmados pela unidade de saúde conforme produto disponível, carteira vacinal, idade, condições clínicas e orientações vigentes. A vacina contra raiva listada é pré-exposição; qualquer mordida ou possível exposição exige atendimento imediato.


### Correção visual dos campos de perfil

As perguntas de contexto (gestação, imunossupressão, trabalho na saúde etc.) mantêm o `fieldset` e o `legend` para preservar a associação acessível entre pergunta e opções. O `legend` agora ocupa o fluxo interno do cartão, acima das opções, em vez de ficar sobre a borda superior.


## Critérios de indicação e linguagem inclusiva

O protótipo **não classifica vacinas como exclusivas de homens ou mulheres cis** e não usa identidade de gênero para incluir ou excluir imunizantes. A autoidentificação (mulher cis, mulher trans, homem cis, homem trans, outro ou prefiro não informar) é mantida apenas como informação de contexto; não alimenta a lógica de triagem.

O questionário destaca situações específicas:
- **HPV:** vacina para pessoas de diferentes gêneros; não é uma vacina exclusiva para mulheres. A oferta no SUS depende dos grupos definidos pelo PNI. A Anvisa anunciou em 2026 uma nova indicação da Gardasil 9 para prevenção de cânceres de orofaringe, cabeça e pescoço em homens e mulheres de 9 a 45 anos.
- **Covid-19:** o Calendário Nacional de Vacinação 2026 prevê 1 dose a cada gestação.
- **dTpa:** o PNI prevê 1 dose a partir da 20ª semana em cada gestação, além de indicações para grupos profissionais definidos.
- **VSR:** o PNI prevê 1 dose a partir da 28ª semana em cada gestação.

As indicações relacionadas à gestação se aplicam a qualquer pessoa gestante, inclusive homens trans e pessoas não binárias. O protótipo não presume capacidade de gestar pela identidade de gênero e mantém a pergunta específica sobre gestação. Nenhuma vacina é ocultada automaticamente com base em ser cis ou trans.

Essa abordagem acompanha o Calendário Nacional de Vacinação 2026 do Ministério da Saúde e o compromisso de acesso a políticas de saúde sem barreiras discriminatórias, conforme a ADPF 787/DF do STF. A avaliação concreta continua sendo individual e deve ser confirmada pela equipe de saúde.

Fontes adicionais:
- Ministério da Saúde — Calendário de Vacinação 2026: https://www.gov.br/saude/pt-br/vacinacao/calendario
- Anvisa — nova indicação da vacina HPV em 2026: https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/aprovada-nova-indicacao-para-a-vacina-contra-o-hpv
- STF — ADPF 787/DF, acesso de pessoas trans às políticas públicas de saúde: https://www.stf.jus.br/arquivo/informativo/documento/informativo1155.htm


## Personalização do plano por respostas do perfil

O resultado agora inclui um **plano organizado conforme as respostas do perfil**, em vez de apenas contar doses relatadas. As regras separam:
- calendário PNI para 20–24 anos (adulto jovem) e 25–59 anos (adulto);
- indicações acionadas por gestação/semana gestacional, trabalho na saúde e pertencimento indígena;
- recomendações ampliadas da SBIm, separadas do calendário universal do SUS;
- avaliações individuais/CRIE;
- vacinas a adiar durante a gestação ou situações especiais;
- itens que não são rotina para o perfil informado.

Ao responder “Sim” para gestação, o formulário exige a semana gestacional. O plano considera dTpa a partir da 20ª semana, VSR a partir da 28ª semana, Covid-19 a cada gestação e influenza por temporada. Tríplice viral e varicela são marcadas para adiamento na gestação; febre amarela fica como exceção de risco-benefício, e dengue atenuada não é indicada durante gestação. A amamentação também é perguntada porque modifica a avaliação da vacina dengue atenuada.

Trabalho na saúde pode acionar dTpa, segunda dose de tríplice viral e avaliação de varicela; pertencimento indígena pode acionar varicela e VPC20, conforme histórico. Viagem e exposição ocupacional geram avaliação direcionada, não recomendação automática, porque faltam destino, intensidade e tipo de exposição.

**Dengue:** o conteúdo anterior que apresentava Qdenga em 2 doses como esquema geral foi corrigido. Em novembro de 2026, a estratégia adulta do SUS com Butantan-DV continuava temporariamente suspensa (notícia do Ministério publicada em 08/06/2026 e atualizada em 26/10/2026). O calendário do SUS mantém Qdenga para adolescentes de 10 a 14 anos. O protótipo não classifica dengue como pendência de rotina para pessoas adultas de 20–59 anos.

### Limites de interpretação

O plano é uma triagem educativa, não um algoritmo clínico de prescrição. Respostas de “Sim”, “Não” ou quantidade de doses não incluem necessariamente datas, lote, produto, sorologia, diagnóstico, medicamentos, contraindicações e intervalos válidos. Por isso, não se deve concluir que alguém “precisa tomar” uma dose apenas pelo resultado. O texto informa quais itens devem ser conferidos, quais critérios foram acionados e quais exigem CRIE ou equipe de vacinação.

### Fontes oficiais consultadas em 17/11/2026

- Ministério da Saúde — Calendário de Vacinação: https://www.gov.br/saude/pt-br/vacinacao/calendario
- Ministério da Saúde — Adulto (25–59 anos): https://www.gov.br/saude/pt-br/vacinacao/arquivos/calendario-nacional-de-vacinacao-adulto/view
- Ministério da Saúde — Instrução Normativa do Calendário Nacional 2026: https://www.gov.br/saude/pt-br/vacinacao/publicacoes/instrucao-normativa-que-instrui-o-calendario-nacional-de-vacinacao-2026.pdf/view
- Ministério da Saúde — estratégia Butantan-DV temporariamente suspensa, atualizada em 26/10/2026: https://www.gov.br/saude/pt-br/assuntos/noticias/2026/junho/ministerio-da-saude-descontinua-temporariamente-estrategia-atual-de-vacinacao-do-butantan-contra-dengue
- Ministério da Saúde — Guia técnico-operacional da vacina dengue atenuada do Instituto Butantan: https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/guias-e-manuais/2026/guia-tecnico-operacional-da-vacina-dengue-atenuada-do-instituto-butantan.pdf


### Revisão do cabeçalho em telas mobile

Em larguras de até 560px, o cabeçalho passa a ter três níveis claros: marca VacinAí na primeira linha; botões Modo escuro e Acessibilidade na segunda linha, com larguras iguais e distribuídos por toda a largura útil; e navegação na terceira linha, em três áreas iguais. Os rótulos dos dois botões permanecem visíveis. A disposição desktop não foi alterada.


### Ajuste de composição dos textos

Foi aplicada a propriedade CSS `text-wrap: pretty` aos parágrafos, descrições, detalhes dos cartões, orientações, listas e textos do relatório para reduzir linhas finais com uma única palavra. Títulos usam `text-wrap: balance` para distribuir as linhas de maneira mais equilibrada. A solução é progressiva: navegadores que não oferecem suporte mantêm a quebra de linha padrão, sem prejudicar a leitura ou cortar conteúdo.


### Regra para linhas finais muito curtas

Além de `text-wrap: pretty`, o protótipo agora mantém as três últimas palavras de parágrafos, itens de lista, descrições e textos do relatório sem quebra entre elas. Assim, quando a largura não comportar o texto inteiro, a última linha pode terminar com três palavras, mas evita terminar com apenas uma ou duas. O processamento também acompanha os conteúdos inseridos dinamicamente no questionário, nos resultados, no calendário e no PDF. A técnica usa espaços não separáveis entre as três palavras finais, preservando a leitura e o texto acessível.
