/*
 * VacinAí — triagem EDUCATIVA, NÃO um calculador clínico.
 * Base consultada em novembro/2026: calendário SBIm adultos 2026/27,
 * calendário do Ministério da Saúde 2026 e guias de recuperação.
 * Nenhuma recomendação daqui deve definir individualmente dose, data ou contraindicação.
 */
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const SOURCE = {
    sbim: 'https://sbim.org.br/images/calend-20-60mais-2026-27-260422-web.pdf_2026-04-22.pdf',
    sus: 'https://www.gov.br/saude/pt-br/vacinacao/calendario',
    catchup: 'https://sbim.org.br/guias-de-vacinacao',
    intervals: 'https://vacinacaoemdia.com.br/co-administration-minimum-breaks.html',
    mpox: 'https://www.gov.br/saude/pt-br/centrais-de-conteudo/publicacoes/notas-tecnicas/2026/nota-tecnica-conjunta-no-4032026-dpni-svsa-ms.pdf',
    occupational: 'https://sbim.org.br/images/livreto-Calend-SBIm-2026-27-260619a.pdf_2026-06-19.pdf',
    hpvAnvisa: 'https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2026/aprovada-nova-indicacao-para-a-vacina-contra-o-hpv',
    dengueStatus: 'https://www.gov.br/saude/pt-br/assuntos/noticias/2026/junho/ministerio-da-saude-descontinua-temporariamente-estrategia-atual-de-vacinacao-do-butantan-contra-dengue'
  };
  const GROUPS = [
    {id:'base', name:'Rotina e histórico', hint:'Vacinas importantes no histórico de adultos.'},
    {id:'expanded', name:'Proteção ampliada', hint:'Outras vacinas da SBIm para adultos.'},
    {id:'conditional', name:'Conforme indicação', hint:'Situações em que a avaliação é individual.'},
    {id:'special', name:'Situações especiais', hint:'Exposições e contextos ocupacionais específicos.'}
  ];
  // A lista cobre as 18 entradas do calendário resumido SBIm 20 a 60+,
  // com 4 exemplos adicionais de imunizações em situações especiais.
  const VACCINES = [
    {id:'hepB',name:'Hepatite B',group:'base',type:'routine',label:'Rotina e histórico',desc:'Protege contra a hepatite B e, indiretamente, a hepatite D.',guide:'No calendário do SUS para adultos, a referência é um esquema de três doses, conforme histórico. Em situações específicas, o esquema pode variar.',min:3,rule:'core',source:'sus',timing:'Para adultos sem esquema completo, a referência usual é de 3 doses: início (mês 0), após 1 mês e após 6 meses. Se houver atraso, normalmente não se reinicia a série; a unidade confere o histórico.',route:'Injeção intramuscular (IM), geralmente no músculo do braço.'},
    {id:'dt',name:'dT — difteria e tétano',group:'base',type:'routine',label:'Rotina e reforços',desc:'O histórico de doses e a data do último reforço são importantes.',guide:'O SUS apresenta esquema básico de três doses e reforços posteriores. Em geral, reforço a cada dez anos, com situações que exigem avaliação diferente.',min:3,rule:'core',booster:true,source:'sus',timing:'O esquema básico tem 3 doses. Depois de completo, o reforço é recomendado a cada 10 anos; pode ser antecipado para 5 anos em situações de risco. Os intervalos para completar doses dependem do histórico.',route:'Injeção intramuscular (IM), geralmente no músculo do braço.'},
    {id:'scr',name:'Tríplice viral (sarampo, caxumba e rubéola)',group:'base',type:'routine',label:'Rotina e histórico',desc:'A referência nacional varia conforme idade e ocupação.',guide:'No SUS: até 29 anos, duas doses; entre 30 e 59 anos, uma dose; trabalhadores de saúde, duas doses, conforme histórico. Gestação e algumas condições clínicas exigem avaliação especial.',rule:'mmr',source:'sus',live:true,timing:'Pelo SUS: até 29 anos, 2 doses; de 30 a 59 anos, 1 dose. Trabalhadores da saúde precisam de 2 doses. Quando são necessárias 2 doses, o intervalo de referência é de 30 dias.',route:'Injeção subcutânea (SC), sob a pele, geralmente na região superior do braço.'},
    {id:'yellow',name:'Febre amarela',group:'base',type:'routine',label:'Histórico e risco epidemiológico',desc:'A decisão depende do histórico, área de residência ou viagem e condições pessoais.',guide:'O calendário nacional para adultos prevê uma dose conforme histórico; riscos epidemiológicos e situações individuais devem ser avaliados. Não aplique esquemas por conta própria.',min:1,rule:'core',source:'sus',live:true,timing:'Pelo PNI, a necessidade depende da idade em que a primeira dose foi recebida: quem recebeu antes dos 5 anos pode precisar de uma segunda dose; a partir dos 5 anos, em geral, uma dose. Para viagem a área de risco, vacinar pelo menos 10 dias antes. A SBIm pode recomendar uma dose adicional em algumas situações.',route:'Injeção subcutânea (SC), sob a pele, geralmente na parte superior externa do braço.'},
    {id:'influenza',name:'Influenza (gripe)',group:'base',type:'routine',label:'Atualização anual',desc:'A vacinação contra gripe é revisada a cada temporada.',guide:'A SBIm recomenda vacinação anual. A oferta gratuita pelo SUS segue grupos e estratégias vigentes; confirme a campanha atual.',rule:'annual',annual:true,source:'sbim',timing:'A recomendação é 1 dose por temporada, todos os anos. A composição é atualizada para acompanhar os vírus circulantes. A oferta pelo SUS depende dos grupos e da estratégia da campanha.',route:'Injeção intramuscular (IM); algumas apresentações podem admitir via subcutânea (SC), conforme o produto.'},
    {id:'covid',name:'Covid-19',group:'base',type:'conditional',label:'Recomendação atualizada',desc:'Os esquemas e reforços mudam conforme idade, condições de saúde e recomendações oficiais.',guide:'Não é seguro deduzir o esquema atualizado apenas pelo número total de doses. Confira orientações vigentes do Ministério da Saúde e seu histórico.',rule:'conditional',source:'sus',timing:'Não existe um único esquema para todos os adultos. Em 2026, o PNI prevê doses periódicas para grupos específicos; a frequência depende do grupo, do histórico e da orientação vigente.',route:'Injeção intramuscular (IM), geralmente no braço.'},
    {id:'hepA',name:'Hepatite A',group:'expanded',type:'routine',label:'SBIm · proteção ampliada',desc:'Vacina para prevenção da hepatite A.',guide:'A SBIm recomenda vacinação dos adultos suscetíveis; o calendário resumido indica duas doses. A oferta pelo SUS não é universal para todos os adultos.',min:2,rule:'sbim',source:'sbim',timing:'Na recomendação da SBIm para adultos suscetíveis, são 2 doses: a primeira no mês 0 e a segunda cerca de 6 meses depois. A disponibilidade no SUS não é universal para todos os adultos.',route:'Injeção intramuscular (IM), geralmente no braço.'},
    {id:'dtpa',name:'dTpa — difteria, tétano e coqueluche',group:'expanded',type:'routine',label:'SBIm · reforços',desc:'Acrescenta proteção contra coqueluche à vacina de difteria e tétano.',guide:'A SBIm recomenda reforços com dTpa em adultos. O SUS contempla situações específicas, como gestação e determinados profissionais de saúde.',rule:'conditional',source:'sbim',timing:'É usada como reforço em situações específicas, como profissionais da saúde e gestação. Na gestação, a dose é recomendada a partir da 20ª semana, em cada gravidez. Se o esquema básico estiver incompleto, a unidade organiza as doses restantes.',route:'Injeção intramuscular (IM), geralmente no braço.'},
    {id:'varicella',name:'Varicela (catapora)',group:'expanded',type:'routine',label:'SBIm · suscetíveis',desc:'Histórico de doença prévia e vacinação pode modificar a conduta.',guide:'A SBIm recomenda avaliar duas doses para adultos suscetíveis. No SUS, a oferta para adultos está vinculada a situações específicas, como profissionais de saúde e povos indígenas.',min:2,rule:'conditional',source:'sbim',live:true,timing:'Para adultos suscetíveis, a SBIm recomenda 2 doses, com intervalo de 1 a 2 meses. A indicação depende de não ter tido a doença ou não ter esquema comprovado; há restrições em algumas condições clínicas.',route:'Injeção subcutânea (SC), sob a pele, geralmente na região superior externa do braço.'},
    {id:'hpv',name:'HPV',group:'expanded',type:'routine',label:'SBIm · por idade',desc:'A vacina contra HPV protege pessoas de diferentes gêneros. A recomendação depende da idade, do histórico e dos critérios de cada política de saúde.',guide:'HPV não é uma vacina exclusiva para mulheres. O PNI inclui meninas e meninos na adolescência e grupos prioritários específicos na vida adulta. Em 2026, a Anvisa aprovou nova indicação da Gardasil 9 para prevenção de cânceres de orofaringe, cabeça e pescoço em homens e mulheres de 9 a 45 anos; isso não significa oferta universal pelo SUS.',rule:'hpv',source:'sbim',timing:'Para adultos a partir de 20 anos não vacinados, a SBIm recomenda 3 doses: início (mês 0), segunda dose entre 1 e 2 meses e terceira entre 6 meses. No SUS, a oferta gratuita é restrita a grupos definidos.',route:'Injeção intramuscular (IM), geralmente no músculo do braço.'},
    {id:'dengue',name:'Dengue',group:'expanded',type:'conditional',label:'Situação atual · avaliação individual',desc:'A indicação depende do produto, da faixa etária, do histórico e das condições clínicas. A estratégia adulta do SUS com Butantan-DV está temporariamente suspensa.',guide:'O calendário do SUS mantém Qdenga para adolescentes de 10 a 14 anos. A estratégia com Butantan-DV para adultos foi temporariamente suspensa em junho de 2026 e seguia suspensa na atualização ministerial de 26/10/2026. Não tratar como vacina de rotina disponível para todos os adultos.',rule:'conditional',source:'dengueStatus',timing:'Para pessoas adultas de 20 a 59 anos, não existe uma recomendação universal do PNI para tomar uma vacina contra dengue neste momento. A estratégia do SUS com Butantan-DV está temporariamente suspensa. Qdenga tem indicação e esquema próprios, que não devem ser presumidos pelo questionário; confirme produto, elegibilidade e disponibilidade com a unidade ou serviço de vacinação.',route:'As vacinas contra dengue são administradas por via subcutânea (SC), mas produto e esquema devem ser confirmados antes de qualquer decisão.'},
    {id:'zoster',name:'Herpes-zóster',group:'expanded',type:'routine',label:'A partir de 50 anos · SBIm',desc:'Previne herpes-zóster e suas complicações; algumas condições antecipam a indicação.',guide:'A SBIm prevê esquema de duas doses a partir de 50 anos e também em certas condições de risco na vida adulta. Não é oferta universal de rotina no SUS.',min:2,rule:'zoster',source:'sbim',timing:'A vacina recombinante contra herpes-zóster é aplicada em 2 doses, com intervalo de cerca de 2 meses. É recomendada rotineiramente a partir dos 50 anos e pode ser indicada antes em situações especiais.',route:'Injeção intramuscular (IM), geralmente no braço.'},
    {id:'menacwy',name:'Meningocócica ACWY / C',group:'conditional',type:'conditional',label:'Avaliação de risco',desc:'Protege contra sorogrupos meningocócicos definidos pelo imunizante.',guide:'Para adultos, pode depender de situação epidemiológica, viagem, profissão, comorbidades e histórico. Os esquemas variam.',rule:'conditional',source:'sbim',timing:'Em adultos, pode ser indicada uma dose, conforme risco, ocupação, viagem ou situação epidemiológica. A necessidade e o momento de reforços dependem da avaliação individual.',route:'Injeção intramuscular (IM), geralmente no braço.'},
    {id:'menb',name:'Meningocócica B',group:'conditional',type:'conditional',label:'Avaliação de risco',desc:'Protege contra doença meningocócica do sorogrupo B.',guide:'A recomendação em adultos deve considerar faixa etária, bula e risco individual. Não é uma vacinação universal no SUS para 20 a 59 anos.',rule:'conditional',source:'sbim',timing:'Quando indicada para adultos, a vacina Bexsero® costuma exigir 2 doses com intervalo mínimo de 1 mês. Pessoas com maior risco podem precisar de outro esquema ou reforços.',route:'Injeção intramuscular (IM), geralmente no braço.'},
    {id:'hib',name:'Haemophilus influenzae tipo b (Hib)',group:'conditional',type:'conditional',label:'Grupos especiais',desc:'Em adultos, pode estar indicada em contextos clínicos específicos.',guide:'A avaliação de Hib para adultos é individualizada; o calendário SBIm contempla situações de risco, inclusive condições imunológicas.',rule:'conditional',source:'sbim',timing:'Não é uma vacina de rotina para todos os adultos. Pode ser indicada em condições clínicas específicas; o número de doses e o intervalo dependem do motivo da indicação e do histórico vacinal.',route:'Injeção intramuscular (IM), geralmente no braço.'},
    {id:'pcv',name:'Pneumocócicas conjugadas (VPC)',group:'conditional',type:'conditional',label:'Idade e comorbidades',desc:'Inclui apresentações como VPC20, VPC15 e VPC13.',guide:'A escolha do produto e o esquema variam com idade, comorbidades e vacinas pneumocócicas anteriores; alguns grupos possuem acesso pelo SUS/CRIE.',rule:'conditional',source:'sbim',timing:'A vacina pneumocócica conjugada VPC20 pode ser recomendada em dose única para adultos elegíveis. Vacinas pneumocócicas recebidas anteriormente podem mudar a sequência e a necessidade de doses.',route:'Injeção intramuscular (IM), geralmente no braço.'},
    {id:'ppsv',name:'Pneumocócica polissacarídica (VPP23)',group:'conditional',type:'conditional',label:'Grupos especiais',desc:'Não substitui automaticamente as vacinas pneumocócicas conjugadas.',guide:'Quando indicada, a VPP23 pode fazer parte de um esquema com vacinas conjugadas; os intervalos são específicos e dependem do histórico.',rule:'conditional',source:'sbim',timing:'É indicada em grupos específicos. Em alguns esquemas, são 2 doses com intervalo de pelo menos 5 anos; a sequência depende da idade, do risco e de vacinas pneumocócicas anteriores.',route:'Injeção intramuscular (IM), geralmente no braço.'},
    {id:'rsv',name:'Vírus sincicial respiratório (VSR)',group:'conditional',type:'conditional',label:'Gestação / grupos de risco',desc:'A recomendação depende de idade, gestação e/ou fatores clínicos.',guide:'A SBIm contempla VSR em grupos específicos. Nem toda pessoa de 20 a 59 anos tem indicação; produto e critérios mudam conforme perfil.',rule:'conditional',source:'sbim',timing:'A SBIm recomenda 1 dose para adultos em grupos de risco e a partir de 70 anos. Na gestação, o PNI recomenda 1 dose a cada gravidez, a partir da 28ª semana. Até o momento, não há indicação rotineira de reforço anual.',route:'Injeção intramuscular (IM), geralmente no braço.'},
    {id:'bcg',name:'BCG — situações específicas',group:'special',type:'special',label:'Contatos de hanseníase',desc:'Não é vacinação rotineira de adultos em geral.',guide:'A BCG pode ser avaliada em contatos de hanseníase e contextos específicos, segundo orientações do SUS. Não deduzir indicação pelo histórico isolado.',rule:'conditional',source:'sus',timing:'Em adultos, não é uma vacina de rotina geral. Pode ser indicada, por exemplo, para contatos de pessoas com hanseníase que não tenham sido vacinados, após avaliação do serviço de saúde; geralmente é dose única.',route:'Aplicação intradérmica (ID): pequena quantidade é introduzida superficialmente na pele.'},
    {id:'polio',name:'Poliomielite — situações específicas',group:'special',type:'special',label:'Viagem ou exposição',desc:'Para adultos, a indicação pode depender de histórico e risco de exposição.',guide:'Não é reforço universal de rotina para todos os adultos; avalie exigências de viagem, trabalho e histórico com serviço de vacinação.',rule:'conditional',source:'sbim',timing:'Para adultos, é reservada a situações especiais, como viagem ou exposição ocupacional. Pode ser indicada uma dose de reforço; o momento depende do destino, do risco e do histórico.',route:'Vacina inativada injetável (VIP), geralmente por via intramuscular (IM).'},
    {id:'rabies',name:'Raiva humana — pré-exposição',group:'special',type:'special',label:'Exposição ocupacional',desc:'Pode ser indicada para quem trabalha em atividades com risco de contato com vírus da raiva.',guide:'Esquemas e sorologia dependem da atividade e risco. Após mordida ou possível exposição, é necessário atendimento imediato, independentemente desta consulta.',rule:'conditional',source:'occupational',timing:'Na pré-exposição, o esquema de referência é de 2 doses, nos dias 0 e 7. Reforços ou exames de anticorpos podem ser necessários conforme a atividade e o risco. Após mordida ou possível exposição, procure atendimento imediatamente: este esquema não substitui a profilaxia pós-exposição.',route:'Pode ser aplicada por via intramuscular (IM) ou intradérmica (ID), conforme protocolo e serviço habilitado.'},
    {id:'mpox',name:'Mpox — grupos específicos',group:'special',type:'special',label:'Critérios especiais',desc:'Indicada somente em situações e grupos definidos pelas políticas de saúde.',guide:'A elegibilidade depende de critérios específicos do Ministério da Saúde. Não é vacina de rotina para todos os adultos.',rule:'conditional',source:'mpox',timing:'O esquema é de 2 doses com intervalo de 28 dias, somente para grupos definidos ou após exposição de risco avaliada pelo serviço. A via depende do grupo: em 2026, alguns públicos recebem via intradérmica e pessoas com HIV ou imunodeficiência, via subcutânea.',route:'Via intradérmica (ID) ou subcutânea (SC), conforme grupo e protocolo vigente do Ministério da Saúde.'}
  ];
  const RISK_QUESTIONS = [
    {id:'pregnancy',label:'Você está grávida ou existe possibilidade de gestação?',note:'Se não se aplica, marque “Não”.'},
    {id:'immune',label:'Você tem imunossupressão ou faz tratamento que reduz a imunidade?',note:'Exemplos: transplante, quimioterapia, algumas terapias imunobiológicas ou uso de imunossupressores.'},
    {id:'chronic',label:'Você tem alguma condição crônica importante ou acompanhamento clínico que pode modificar a vacinação?',note:'Exemplos: doenças cardíacas, pulmonares, renais ou hepáticas, diabetes ou outras condições acompanhadas pela equipe de saúde.'},
    {id:'healthwork',label:'Você trabalha ou estagia na área da saúde?'},
    {id:'indigenous',label:'Você pertence a uma comunidade indígena?'},
    {id:'travel',label:'Você vai viajar ou vive em área com risco epidemiológico especial?'},
    {id:'exposure',label:'Você trabalha com animais, em laboratório ou em atividade com exposição a agentes infecciosos?'},
    {id:'dengueHistory',label:'Você teve dengue nos últimos seis meses?',note:'Essa informação altera a avaliação da vacinação contra dengue.'},
    {id:'lactation',label:'Você está amamentando atualmente?',note:'A amamentação pode alterar a avaliação de algumas vacinas.'},
    {id:'varicellaHistory',label:'Você já teve catapora (varicela) confirmada?',note:'Essa informação ajuda a avaliar a necessidade de vacina contra varicela.'}
  ];
  // gender é armazenado apenas como autoidentificação para contextualizar a consulta; nunca é usado para filtrar ou excluir vacinas.
  const state = {view:'home',age:null,gender:'',risks:{},answers:{},index:0,results:[],resultFilter:'all',calendarFilter:'all',calendarQuery:''};
  const esc = (v) => String(v).replace(/[&<>"']/g,(c)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safeExternal = (url) => esc(url);
  const announce = (msg) => { $('srAnnouncements').textContent=''; requestAnimationFrame(() => { $('srAnnouncements').textContent=msg; }); };

  function showView(view){
    if (!$(view)) return;
    state.view=view;
    document.querySelectorAll('main>.view').forEach(el=>{el.classList.toggle('hidden',el.id!==view);});
    document.querySelectorAll('.nav-link').forEach(b=>{const active=b.dataset.view===view;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
    if(view==='calendar') renderCalendar();
    if(view==='result') renderResults();
    window.scrollTo({top:0,behavior:'instant'});
    const title=$(view).querySelector('h1');if(title){title.setAttribute('tabindex','-1');title.focus({preventScroll:true});}
    announce(`${title?.textContent || 'Página'} — página carregada`);
  }
  function renderRisk(){
    $('riskQuestions').innerHTML=RISK_QUESTIONS.map(q=>`<fieldset class="risk-card" data-risk="${q.id}"><legend>${esc(q.label)} <span class="required" aria-label="obrigatório">*</span></legend><div class="risk-options">${[['yes','Sim'],['no','Não'],['unknown','Não sei']].map(([v,t])=>`<label class="radio-pill"><input type="radio" name="risk_${q.id}" value="${v}" required ${state.risks[q.id]===v?'checked':''}><span>${t}</span></label>`).join('')}</div>${q.note?`<small>${esc(q.note)}</small>`:''}${q.id==='pregnancy'?`<div id="gestationalWeekField" class="dose-field ${state.risks.pregnancy==='yes'?'':'hidden'}"><label for="gestationalWeeks">Quantas semanas de gestação? <span class="required">*</span></label><select id="gestationalWeeks"><option value="">Selecione a semana</option>${Array.from({length:42},(_,i)=>i+1).map(w=>`<option value="${w}" ${String(state.risks.gestationalWeeks||'')===String(w)?'selected':''}>${w} ${w===1?'semana':'semanas'}</option>`).join('')}<option value="unknown" ${state.risks.gestationalWeeks==='unknown'?'selected':''}>Não sei informar</option></select><small>A semana é necessária para organizar as recomendações vinculadas à gestação.</small></div>`:''}</fieldset>`).join('');
    const week=$('gestationalWeeks');if(week)week.required=state.risks.pregnancy==='yes';
  }
  function profileSubmit(event){
    event.preventDefault();const form=$('profileForm');const age=$('age');const enteredAge=Number(age.value);const selectedGender=form.querySelector('input[name="gender"]:checked');
    if(age.value.trim()===''||!Number.isInteger(enteredAge)||enteredAge<20||enteredAge>59){$('profileError').textContent='Informe uma idade inteira entre 20 e 59 anos.';age.setAttribute('aria-invalid','true');age.focus();return;}
    age.removeAttribute('aria-invalid');
    if(!selectedGender){$('profileError').textContent='Selecione uma opção de gênero.';form.querySelector('input[name="gender"]').focus();return;}
    const risks={};for(const q of RISK_QUESTIONS){const selected=form.querySelector(`input[name="risk_${q.id}"]:checked`);if(!selected){$('profileError').textContent='Responda todas as perguntas sobre situações de saúde. “Não sei” é uma opção válida.';form.querySelector(`[name="risk_${q.id}"]`).focus();return;}risks[q.id]=selected.value;}
    if(risks.pregnancy==='yes'){
      const week=form.querySelector('#gestationalWeeks')?.value||'';
      if(!week){$('profileError').textContent='Informe quantas semanas de gestação ou selecione “Não sei informar”.';form.querySelector('#gestationalWeeks')?.focus();return;}
      risks.gestationalWeeks=week;
    }else{risks.gestationalWeeks='';}
    state.age=enteredAge;state.gender=selectedGender.value;state.risks=risks;$('profileError').textContent='';state.index=0;renderQuestion();showView('quiz');
  }
  function vaccineAnswer(v){return state.answers[v.id] || {answer:'',doses:'',booster:''};}
  function renderGroups(){
    const current=VACCINES[state.index];const groupIndex=GROUPS.findIndex(g=>g.id===current.group);
    $('groupSteps').innerHTML=GROUPS.map((g,i)=>`<li class="${i===groupIndex?'active':i<groupIndex?'done':''}" ${i===groupIndex?'aria-current="step"':''}><span class="group-dot" aria-hidden="true">${i<groupIndex?'✓':i+1}</span><span>${esc(g.name)}</span></li>`).join('');
    $('questionGroupLabel').textContent=GROUPS[groupIndex].hint;
  }
  function isCurrentQuestionComplete(v,a){
    if(!a.answer) return false;
    if(a.answer==='yes'&&!v.annual&&!a.doses) return false;
    if(a.answer==='yes'&&v.booster&&!a.booster) return false;
    return true;
  }
  function updateQuizGate(){
    const v=VACCINES[state.index],a=vaccineAnswer(v),complete=isCurrentQuestionComplete(v,a);
    const button=$('quizNext'),hint=$('quizRequirement');
    button.disabled=!complete;
    hint.classList.toggle('is-complete',complete);
    if(complete){hint.textContent='Resposta registrada. Você pode avançar para a próxima pergunta.';}
    else if(!a.answer){hint.textContent='Obrigatório: responda esta pergunta para liberar a próxima etapa.';}
    else if(a.answer==='yes'&&!v.annual&&!a.doses){hint.textContent='Obrigatório: informe a quantidade de doses ou selecione “Não sei quantas”.';}
    else if(a.answer==='yes'&&v.booster&&!a.booster){hint.textContent='Obrigatório: informe quando foi a última dose ou selecione “Não sei quando foi”.';}
  }

  function applicabilityInfo(v){
    const notes={
      hpv:{
        label:'Para pessoas de diferentes gêneros',
        text:'A vacina contra HPV não é exclusiva de mulheres. A indicação depende da faixa etária, do histórico e dos critérios do PNI/SBIm. A nova indicação aprovada pela Anvisa em 2026 para Gardasil 9 contempla homens e mulheres de 9 a 45 anos para prevenção de cânceres de orofaringe, cabeça e pescoço; isso não altera automaticamente a oferta pelo SUS.',
        url:SOURCE.hpvAnvisa
      },
      covid:{
        label:'Também possui recomendação por gestação',
        text:'No Calendário Nacional de Vacinação 2026, há recomendação de 1 dose a cada gestação. Essa indicação é para qualquer pessoa que esteja gestando, independentemente da identidade de gênero.',
        url:SOURCE.sus
      },
      dtpa:{
        label:'Dose vinculada à gestação e a grupos profissionais',
        text:'O PNI recomenda 1 dose a partir da 20ª semana em cada gestação. A indicação também pode existir para profissionais de saúde e outros grupos definidos. Aplica-se a qualquer pessoa gestante, inclusive homens trans e pessoas não binárias.',
        url:SOURCE.sus
      },
      rsv:{
        label:'Dose vinculada à gestação e a grupos de risco',
        text:'O PNI recomenda 1 dose a partir da 28ª semana em cada gestação. Essa recomendação considera a gestação, não a identidade de gênero, e se aplica a qualquer pessoa gestante. Outras indicações em adultos dependem de critérios clínicos.',
        url:SOURCE.sus
      }
    };
    return notes[v.id]||null;
  }
  function applicabilityHtml(v){
    const info=applicabilityInfo(v);
    if(!info) return '';
    return `<aside class="applicability-note"><strong>${esc(info.label)}</strong><p>${esc(info.text)}</p><a href="${safeExternal(info.url)}" target="_blank" rel="noopener noreferrer">Consultar orientação oficial ↗</a></aside>`;
  }

  function renderQuestion(focusTarget){
    const v=VACCINES[state.index],a=vaccineAnswer(v),n=state.index+1,percent=Math.round((state.index/VACCINES.length)*100);
    $('quizStep').textContent=`Vacina ${n} de ${VACCINES.length}`;$('quizPercentage').textContent=`${percent}% concluído`;$('quizProgress').style.width=`${percent}%`;
    renderGroups();$('quizError').textContent='';
    const perPregnancy=state.risks.pregnancy==='yes'&&['covid','dtpa','rsv'].includes(v.id);const title=v.annual?'Você recebeu a vacina contra a gripe na temporada de 2026?':perPregnancy?`Nesta gestação, você recebeu a vacina ${v.name}?`:`Você já recebeu alguma dose da vacina ${v.name}?`;
    const optionHtml=[['yes','✓','Sim'],['no','×','Não'],['unknown','?','Não sei']].map(([value,icon,label])=>`<label class="answer-label"><input type="radio" name="vaccineAnswer" value="${value}" ${a.answer===value?'checked':''} required><span><span class="answer-icon" aria-hidden="true">${icon}</span>${label}</span></label>`).join('');
    let follow='';
    if(a.answer==='yes'&&!v.annual){
      const options=[['','Selecione a quantidade'],['1','1 dose'],['2','2 doses'],['3','3 doses'],['4','4 doses'],['5','5 doses ou mais'],['unknown','Não sei quantas']];
      follow+=`<div class="dose-field"><label for="vaccineDoses">${perPregnancy?'Quantas doses recebeu nesta gestação?':'Quantas doses você recebeu?'} <span class="required">*</span></label><select id="vaccineDoses" required>${options.map(([value,label])=>`<option value="${value}" ${a.doses===value?'selected':''}>${label}</option>`).join('')}</select><small>Inclua somente as doses que você acredita ter recebido. Não é necessário adivinhar.</small></div>`;
    }
    if(a.answer==='yes'&&v.booster){
      const options=[['','Selecione uma opção'],['recent','Há até 5 anos'],['middle','Há mais de 5 e menos de 10 anos'],['old','Há 10 anos ou mais'],['unknown','Não sei quando foi']];
      follow+=`<div class="dose-field"><label for="vaccineBooster">Há quanto tempo foi a última dose contra tétano/difteria? <span class="required">*</span></label><select id="vaccineBooster" required>${options.map(([value,label])=>`<option value="${value}" ${a.booster===value?'selected':''}>${label}</option>`).join('')}</select><small>Essa informação ajuda a identificar se é necessário conferir um reforço.</small></div>`;
    }
    $('questionArea').innerHTML=`<div class="question-counter">VACINA ${String(n).padStart(2,'0')} / ${VACCINES.length}</div><span class="question-badge ${v.type==='conditional'?'conditional':v.type==='special'?'special':''}">${esc(v.label)}</span><h2 id="currentQuestion" tabindex="-1">${esc(v.name)}</h2><p class="question-desc">${esc(v.desc)}</p><div class="vaccine-quick-guide" aria-label="Informações sobre esquema e aplicação"><div><strong>Esquema e intervalo</strong><p>${esc(v.timing)}</p></div><div><strong>Como é aplicada</strong><p>${esc(v.route)}</p></div></div>${applicabilityHtml(v)}<form id="vaccineForm" class="question-form"><fieldset class="quiz-fieldset"><legend>${esc(title)} <span class="required" aria-label="obrigatório">*</span></legend><div class="answer-options">${optionHtml}</div></fieldset>${follow}</form><p class="quiz-tiny-tip">Escolha uma opção em cada pergunta. As doses são obrigatórias quando você marca “Sim”; você também pode responder “Não sei quantas”.</p>`;
    $('quizNext').innerHTML=state.index===VACCINES.length-1?'Ver meu resultado <span aria-hidden="true">→</span>':'Continuar <span aria-hidden="true">→</span>';
    updateQuizGate();
    if(focusTarget==='selected'){
      const input=$('vaccineForm').querySelector('input[name="vaccineAnswer"]:checked');input?.focus({preventScroll:true});
    }else if(focusTarget!=='silent'){$('currentQuestion').focus({preventScroll:true});}
    announce(`Pergunta ${n} de ${VACCINES.length}. ${v.name}.`);
  }
  function recordResponse(event){
    const v=VACCINES[state.index];
    if(event.target.matches('input[name="vaccineAnswer"]')){
      const prev=vaccineAnswer(v);const value=event.target.value;
      state.answers[v.id]={answer:value,doses:value==='yes'?prev.doses:'',booster:value==='yes'?prev.booster:''};
      renderQuestion('selected');
    }
    if(event.target.id==='vaccineDoses') {state.answers[v.id].doses=event.target.value;$('quizError').textContent='';updateQuizGate();}
    if(event.target.id==='vaccineBooster') {state.answers[v.id].booster=event.target.value;$('quizError').textContent='';updateQuizGate();}
  }
  function nextQuestion(){
    const v=VACCINES[state.index],a=vaccineAnswer(v);
    if(!a.answer){$('quizError').textContent='Selecione “Sim”, “Não” ou “Não sei” para continuar.';$('quizError').focus();return;}
    if(a.answer==='yes'&&!v.annual&&!a.doses){$('quizError').textContent='Informe quantas doses recebeu ou selecione “Não sei quantas”.';$('vaccineDoses').focus();return;}
    if(a.answer==='yes'&&v.booster&&!a.booster){$('quizError').textContent='Informe há quanto tempo foi a última dose, ou selecione “Não sei quando foi”.';$('vaccineBooster').focus();return;}
    if(state.index===VACCINES.length-1){const complete=VACCINES.every(x=>isCurrentQuestionComplete(x,vaccineAnswer(x)));if(!complete){announce('Faltam respostas no questionário.');return;}state.results=VACCINES.map(evaluateVaccine);state.resultFilter='all';showView('result');}
    else{state.index++;renderQuestion();window.scrollTo({top:0,behavior:'instant'});}
  }
  function isRisk(){return Object.values(state.risks).some(v=>v==='yes'||v==='unknown');}
  function riskReview(v){
    const potentiallyLive=['scr','yellow','varicella','dengue'];
    return potentiallyLive.includes(v.id)&&(['yes','unknown'].includes(state.risks.pregnancy)||['yes','unknown'].includes(state.risks.immune));
  }

  function profileRecommendation(v){
    const r=state.risks,age=state.age;
    const pregnant=r.pregnancy==='yes', pregnancyUnknown=r.pregnancy==='unknown';
    const week=r.gestationalWeeks==='unknown'?null:Number(r.gestationalWeeks);
    const breastfeeding=r.lactation==='yes', breastfeedingUnknown=r.lactation==='unknown';
    const immune=r.immune==='yes', immuneUnknown=r.immune==='unknown';
    const chronic=r.chronic==='yes', chronicUnknown=r.chronic==='unknown';
    const health=r.healthwork==='yes', indigenous=r.indigenous==='yes';
    const travel=r.travel==='yes', exposure=r.exposure==='yes';
    const dengueRecent=r.dengueHistory==='yes';
    const chickenpox=r.varicellaHistory;
    const pniAge=age<=24?'adulto jovem (20 a 24 anos)':'adulto (25 a 59 anos)';
    const result=(status,label,reason)=>({status,label,reason,pniAge});
    const live=['scr','yellow','varicella','dengue','bcg'];

    if(pregnant){
      if(v.id==='scr'||v.id==='varicella')
        return result('defer','Adiar durante a gestação','São vacinas vivas atenuadas e não devem ser aplicadas durante a gestação. Se houver indicação, a equipe avalia a atualização após o parto.');
      if(v.id==='dengue')
        return result('defer','Não aplicar durante a gestação','A vacina dengue atenuada é contraindicada durante a gestação. Além disso, a estratégia adulta do SUS com Butantan-DV está temporariamente suspensa.');
      if(v.id==='yellow'){
        if(travel) return result('special','Exceção: avaliação de risco-benefício','Durante a gestação, febre amarela não é vacinação de rotina. Só pode ser considerada quando o risco epidemiológico é alto, a viagem/residência não pode ser adiada e a equipe de saúde avalia o risco-benefício.');
        return result('defer','Não aplicar de rotina durante a gestação','A vacina é viva atenuada. Durante a gestação, deve ser adiada, salvo situação epidemiológica excepcional com avaliação de risco-benefício.');
      }
      if(v.id==='hpv') return result('defer','Adiar até depois da gestação','A vacinação contra HPV deve ser adiada durante a gestação. Se uma dose foi aplicada inadvertidamente, a equipe orienta a continuidade após a gravidez.');
      if(v.id==='dtpa'){
        if(week===null) return result('special','Confirmar a semana gestacional','O PNI recomenda dTpa a partir da 20ª semana, em cada gestação. A semana não foi informada; confirme no pré-natal.');
        if(week<20) return result('scheduled','Prevista a partir da 20ª semana','A recomendação do PNI é 1 dose a partir da 20ª semana, em cada gestação. Ainda não chegou à janela indicada.');
        return result('targeted','Indicação vinculada à gestação','O PNI recomenda 1 dose de dTpa a partir da 20ª semana, em cada gestação. A unidade confere o intervalo com doses contendo difteria e tétano.');
      }
      if(v.id==='rsv'){
        if(week===null) return result('special','Confirmar a semana gestacional','O PNI recomenda 1 dose de VSR a partir da 28ª semana, em cada gestação. Confirme a semana no pré-natal.');
        if(week<28) return result('scheduled','Prevista a partir da 28ª semana','A dose de VSR é recomendada a partir da 28ª semana, em cada gestação.');
        return result('targeted','Indicação vinculada à gestação','O PNI recomenda 1 dose de VSR a partir da 28ª semana, em cada gestação.');
      }
      if(v.id==='covid') return result('targeted','Indicação vinculada à gestação','O PNI recomenda 1 dose de Covid-19 a cada gestação.');
      if(v.id==='influenza') return result('targeted','Indicação na gestação','O PNI recomenda 1 dose de influenza por temporada durante a gestação.');
      if(v.id==='hepB'||v.id==='dt') return result('routine','Calendário do PNI + gestação','A gestação mantém a necessidade de conferir hepatite B e dT conforme o histórico vacinal, completando o esquema quando necessário.');
    }

    if(pregnancyUnknown && live.includes(v.id))
      return result('special','Confirmar possibilidade de gestação','Como a situação gestacional não está confirmada e esta vacina pode exigir adiamento, confirme a possibilidade de gestação com a equipe antes de decidir.');

    if((immune||immuneUnknown) && ['scr','yellow','varicella','dengue','bcg'].includes(v.id))
      return result('special','Avaliação clínica / CRIE','Você informou imunossupressão ou não soube informar. Vacinas vivas podem ter contraindicações ou exigir planejamento específico. O CRIE deve avaliar condição, tratamento e momento adequado.');
    if((immune||immuneUnknown||chronic||chronicUnknown) && ['pcv','ppsv','hib','menacwy','menb','rsv','covid'].includes(v.id))
      return result('special','Avaliação clínica / CRIE','A condição informada pode modificar a indicação e o esquema de vacinas especiais. O questionário não identifica diagnóstico nem tratamento; procure avaliação no CRIE ou na unidade de saúde.');

    switch(v.id){
      case 'hepB':
      case 'dt':
        return result('routine','Calendário de rotina do PNI',`Faz parte da conferência do calendário do ${pniAge}, conforme histórico de doses e datas.`);
      case 'yellow':
        if(breastfeeding) return result('special','Avaliar amamentação e febre amarela','A vacina pode exigir adiamento durante a amamentação, especialmente quando o bebê tem menos de 6 meses; em risco epidemiológico excepcional, o serviço avalia o risco-benefício.');
        return result('routine','Calendário do PNI — confirmar histórico','O PNI prevê conferência de 1 dose para adultos. A necessidade depende do registro anterior e da avaliação de condições clínicas e epidemiológicas.');
      case 'scr': {
        const n=health?2:(age<=29?2:1);
        return result('routine','Calendário de rotina do PNI',`Referência para ${pniAge}: ${n} dose(s) no total, conforme histórico. Trabalhadores da saúde precisam de 2 doses em qualquer idade.`);
      }
      case 'hpv':
        if(age<=24) return result('routine','Calendário do PNI para adulto jovem','O calendário do PNI inclui HPV para jovens de 20 a 24 anos; a referência atual é 1 dose, conforme histórico vacinal.');
        if(age<=45) return result('expanded','Proteção ampliada — SBIm / avaliação','Não é uma vacina universal de rotina para todos os adultos de 25 a 45 anos no PNI. A SBIm e indicações para produtos específicos podem ampliar a avaliação; confira produto, idade e elegibilidade.');
        return result('special','Avaliação individual','Acima de 45 anos, a indicação não deve ser deduzida automaticamente deste questionário.');
      case 'influenza':
        if(health||indigenous) return result('targeted','Prioridade por grupo','A vacinação anual é considerada para grupos prioritários, incluindo trabalhadores da saúde e população indígena, conforme campanha e disponibilidade do PNI.');
        return result('expanded','Proteção ampliada — SBIm','A SBIm recomenda vacinação anual para adultos. No PNI, a oferta gratuita depende dos grupos e da estratégia/campanha vigente.');
      case 'covid':
        return result('notRoutine','Não é rotina universal para este perfil','No calendário do PNI consultado, a recomendação para adultos depende de grupos especiais; para gestantes há 1 dose a cada gestação. Sem esse critério, confirme se outra condição clínica ou campanha vigente se aplica.');
      case 'hepA':
        return result('expanded','Proteção ampliada — SBIm','A SBIm recomenda avaliar vacinação de adultos suscetíveis. Não é uma dose universal do calendário geral do PNI para todos os adultos.');
      case 'dtpa':
        if(health) return result('targeted','Indicação por trabalho na saúde','O PNI recomenda 1 dose de dTpa para profissionais de saúde, parteiras tradicionais e estagiários que atuam com recém-nascidos, conforme histórico e intervalos.');
        return result('expanded','Proteção ampliada / indicação específica','Fora da gestação e de grupos profissionais definidos, a dTpa deve ser avaliada conforme histórico, recomendação SBIm e situação individual.');
      case 'varicella':
        if(chickenpox==='yes') return result('notRoutine','Histórico de doença informado','Você informou varicela prévia. Isso geralmente altera a avaliação de suscetibilidade; confirme esse histórico e os registros com a equipe.');
        if(health||indigenous) return result('targeted','Indicação por grupo e suscetibilidade','O PNI prevê avaliação de 2 doses para trabalhadores da saúde e povos indígenas sem história de varicela ou com dúvida, conforme histórico vacinal.');
        return result('expanded','Proteção ampliada — se suscetível','Não é rotina para todos os adultos no PNI. A SBIm pode recomendar para adultos suscetíveis; é necessário avaliar histórico de doença e doses.');
      case 'dengue':
        if(chronic||chronicUnknown) return result('special','Avaliação individual por condição clínica','O Ministério da Saúde informa que os dados de segurança da Butantan-DV em pessoas com condições crônicas são limitados; a avaliação deve considerar o risco-benefício. A estratégia adulta do SUS está temporariamente suspensa.');
        if(breastfeedingUnknown) return result('special','Confirmar amamentação','A vacina dengue atenuada tem contraindicação durante a amamentação; confirme essa informação antes de qualquer avaliação.');
        if(breastfeeding) return result('defer','Não aplicar durante a amamentação','O guia do Ministério da Saúde contraindica a Butantan-DV durante a amamentação. A estratégia adulta do SUS está temporariamente suspensa.');
        if(dengueRecent) return result('defer','Adiar e avaliar após dengue recente','O guia técnico da Butantan-DV orienta aguardar pelo menos 6 meses após recuperação de dengue. A estratégia adulta do SUS também está temporariamente suspensa.');
        if(immune) return result('special','Contraindicação para Butantan-DV em imunodeficiência','O guia do Ministério contraindica a vacina atenuada em pessoas com imunodeficiência ou uso de terapia imunossupressora. A estratégia adulta do SUS está suspensa.');
        return result('paused','Estratégia adulta do SUS temporariamente suspensa','O Ministério da Saúde interrompeu temporariamente a estratégia com Butantan-DV em 08/06/2026 e a notícia permanecia atualizada em 26/10/2026. Qdenga no SUS é oferecida a adolescentes de 10 a 14 anos; não classifique dengue como pendência de rotina para este adulto.');
      case 'zoster':
        if(age>=50) return result('expanded','Proteção ampliada — a partir de 50 anos','A SBIm recomenda vacina recombinante contra herpes-zóster a partir dos 50 anos; a indicação e o acesso no SUS dependem de critérios e disponibilidade.');
        return result('special','Somente com condição clínica específica','Antes dos 50 anos, a indicação depende de risco clínico particular e avaliação profissional.');
      case 'menacwy':
      case 'menb':
      case 'hib':
      case 'ppsv':
        return result('special','Somente por risco ou condição específica','Não é uma vacina de rotina universal para adultos. A indicação depende de diagnóstico, risco epidemiológico, exposição ou critérios do CRIE.');
      case 'pcv':
        if(indigenous) return result('targeted','Indicação do PNI para população indígena','O calendário do PNI prevê VPC20 para pessoas indígenas adultas sem histórico de vacina pneumocócica conjugada. A unidade confere produto e doses anteriores.');
        return result('special','Avaliação por condição clínica','No PNI, a recomendação para esta faixa etária é específica para grupos definidos. Outras indicações podem existir por condição clínica e devem ser avaliadas pelo CRIE.');
      case 'rsv':
        return result('special','Não é rotina universal para adultos de 20 a 59 anos','No PNI, a recomendação nesta faixa etária é 1 dose a partir da 28ª semana de cada gestação. Outras situações exigem avaliação clínica.');
      case 'bcg':
        return result('special','Situação específica não coberta pelo perfil','BCG não é vacina de rotina para adultos. Pode ser considerada em situações específicas, como contato de hanseníase, que não é identificado pelo questionário.');
      case 'polio':
        if(travel) return result('special','Avaliação para viagem','A indicação depende do destino, histórico e exigências sanitárias. O questionário não pergunta o país ou a região; confirme com serviço de saúde do viajante.');
        return result('notRoutine','Não é reforço de rotina para todos os adultos','Para adultos, a VIP é considerada em situações especiais, como viagem ou exposição ocupacional.');
      case 'rabies':
        if(exposure) return result('special','Avaliação de pré-exposição','A atividade relatada pode envolver risco, mas a indicação depende do tipo e frequência de contato com animais/vírus e deve ser avaliada pelo serviço de saúde.');
        return result('notRoutine','Não é vacina de rotina para todos os adultos','A vacinação pré-exposição é reservada a atividades com risco específico. Exposição/mordida exige atendimento imediato.');
      case 'mpox':
        return result('special','Elegibilidade por critérios específicos','A vacina mpox é destinada a grupos definidos e/ou estratégias pós-exposição. As perguntas atuais não determinam esses critérios; a elegibilidade deve ser confirmada no serviço de saúde.');
      default:
        return result('special','Avaliação individual','A indicação depende de informações que o questionário ainda não coleta.');
    }
  }

  function buildPersonalizedPlan(){
    const buckets=[
      {id:'routine',title:'Calendário do SUS para sua faixa etária',hint:`Referência PNI para ${state.age<=24?'adulto jovem (20–24 anos)':'adulto (25–59 anos)'}. A unidade confere histórico e registros.`,items:[]},
      {id:'targeted',title:'Indicações acrescentadas pelo seu perfil',hint:'As respostas positivas acionaram estas recomendações ou janelas específicas.',items:[]},
      {id:'expanded',title:'Proteção ampliada e recomendações SBIm',hint:'Não significa oferta universal ou obrigatoriedade pelo SUS.',items:[]},
      {id:'special',title:'Avaliação profissional / CRIE',hint:'As respostas apontam fatores que precisam de avaliação específica; não são uma prescrição.',items:[]},
      {id:'defer',title:'Adiar ou não aplicar agora',hint:'Há situações em que o momento atual modifica a segurança ou a janela de vacinação.',items:[]},
      {id:'scheduled',title:'Janela futura',hint:'A indicação depende de atingir a semana gestacional indicada.',items:[]},
      {id:'paused',title:'Estratégia temporariamente suspensa',hint:'Não transformar em pendência enquanto a estratégia pública estiver suspensa.',items:[]},
      {id:'notRoutine',title:'Não é rotina para o perfil informado',hint:'Não significa que nunca possa ser indicada; as respostas atuais não apontam uma indicação de rotina.',items:[]}
    ];
    for(const x of state.results){
      const item={name:x.v.name,answer:x.answer.answer==='yes'?'Você informou que recebeu doses.':x.answer.answer==='no'?'Você informou que não recebeu.':'Histórico não confirmado.',headline:x.profile.label,reason:x.profile.reason,answerStatus:x.headline};
      const bucket=buckets.find(b=>b.id===x.profile.status)||buckets.find(b=>b.id==='special');
      bucket.items.push(item);
    }
    return buckets.filter(b=>b.items.length);
  }


  function evaluateVaccine(v){
    const a=vaccineAnswer(v),profile=profileRecommendation(v);
    let kind='verify',headline=profile.label,message=profile.reason;
    const reasons=[];
    if(profile.status==='routine'||profile.status==='targeted'){
      if(a.answer==='unknown'){
        kind='verify';headline='Histórico não confirmado';message='Você não sabe se recebeu esta vacina. Confira sua carteira antes de definir doses.';
      }else if(a.answer==='no'){
        kind='attention';headline='Possível dose pendente a conferir';message='O calendário ou a indicação do seu perfil inclui esta vacina. A unidade deve conferir o esquema e as datas antes de orientar a aplicação.';
      }else if(a.answer==='yes'){
        kind='reported';headline='Vacinação informada';message='Você relatou doses. O número e os intervalos precisam ser conferidos no registro para confirmar o esquema.';
        if(a.doses==='unknown'){kind='verify';headline='Quantidade de doses desconhecida';message='Você informou que recebeu a vacina, mas não sabe quantas doses. Confira a carteira.';}
        else if(v.id==='dt'&&a.booster==='old'){kind='attention';headline='Reforço pode estar no prazo de conferência';message='Você informou última dose há 10 anos ou mais. O reforço dT costuma ser verificado a cada 10 anos, ou antes em risco específico.';}
        else if(v.id==='dt'&&a.booster==='unknown'){kind='verify';headline='Data do último reforço desconhecida';message='Confira o registro para saber quando foi a última dose.';}
        else if(v.id==='influenza'){kind='reported';headline='Vacinação da temporada informada';message='Você informou vacinação contra influenza na temporada atual; confira a data e o registro.';}
        else {
          let required=null;
          if(v.id==='hepB'||v.id==='dt')required=3;
          if(v.id==='scr')required=(state.risks.healthwork==='yes'||state.age<=29)?2:1;
          if(v.id==='yellow')required=1;
          if(v.id==='hpv'&&state.age<=24)required=1;
          if(v.id==='dtpa'&&state.risks.pregnancy==='yes')required=1;
          if(v.id==='rsv'&&state.risks.pregnancy==='yes')required=1;
          if(v.id==='covid'&&state.risks.pregnancy==='yes')required=1;
          if(v.id==='varicella'&&(state.risks.healthwork==='yes'||state.risks.indigenous==='yes'))required=2;
          if(v.id==='pcv'&&state.risks.indigenous==='yes')required=1;
          if(required!==null&&Number(a.doses)<required){
            kind='attention';headline='Quantidade informada abaixo da referência';message=`Você informou ${a.doses} dose(s), enquanto a referência usada nesta triagem considera ${required}. A unidade precisa conferir datas, produtos e validade das doses.`;
          }
        }
      }
    }else if(profile.status==='expanded'){
      if(a.answer==='yes'){kind='reported';headline='Vacinação informada';message='Você informou doses desta vacina. A recomendação ampliada depende de suscetibilidade, produto, idade e histórico.';}
      else if(a.answer==='unknown'){kind='verify';headline='Histórico não confirmado';message='Confira a carteira e a suscetibilidade antes de avaliar esta recomendação ampliada.';}
    }
    if(v.id==='dengue'&&state.risks.dengueHistory==='yes')
      reasons.push('Você informou dengue nos últimos seis meses; o guia técnico da Butantan-DV orienta aguardar pelo menos seis meses após recuperação. A estratégia adulta do SUS também está temporariamente suspensa.');
    if(v.id==='yellow'&&state.risks.travel==='yes')
      reasons.push('Você informou viagem ou risco epidemiológico. A indicação depende da área exata, do histórico e das condições clínicas.');
    if(v.id==='rabies'&&state.risks.exposure==='yes')
      reasons.push('Você informou atividade potencialmente exposta. A indicação pré-exposição depende do tipo e frequência do contato.');
    if(v.id==='dengue'&&state.risks.pregnancy==='yes')
      reasons.push('A vacina dengue atenuada é contraindicada durante a gestação.');
    if(v.id==='dengue'&&state.risks.lactation==='yes')
      reasons.push('O guia técnico da Butantan-DV também contraindica o uso durante a amamentação.');
    return {v,answer:a,profile,kind,headline,message,reasons};
  }

  function renderResults(){
    if(!state.results.length){showView('home');return;}
    $('resultIntro').textContent=`Consulta de ${state.age} anos · ${state.gender}. Organizada a partir de ${VACCINES.length} perguntas sobre vacinas, além do seu perfil.`;
    const plan=buildPersonalizedPlan();
    $('personalizedPlan').innerHTML=plan.map(group=>`<section class="personal-plan-group plan-${group.id}"><div><h3>${esc(group.title)}</h3><p>${esc(group.hint)}</p></div><ul>${group.items.map(item=>`<li><strong>${esc(item.name)}</strong><span>${esc(item.headline)}</span><small>${esc(item.reason)}</small><small class="plan-answer">${esc(item.answer)}</small><small class="plan-answer">Resultado do histórico: ${esc(item.answerStatus)}</small></li>`).join('')}</ul></section>`).join('');

    const attention=state.results.filter(x=>x.kind==='attention').length,verify=state.results.filter(x=>x.kind==='verify').length,reported=state.results.filter(x=>x.kind==='reported').length;
    $('resultSummary').innerHTML=[['attention',attention,'Possíveis pendências','Pontos que podem exigir atualização após conferência.','orange-num'],['verify',verify,'Informações a verificar','Histórico incerto ou indicação que depende de avaliação.',''],['reported',reported,'Vacinas informadas','Doses relatadas, não necessariamente comprovadas.','green-num']].map(([,n,title,sub,cls])=>`<article class="summary-card ${cls}"><div class="big-num">${n}</div><h3>${title}</h3><p>${sub}</p></article>`).join('');
    document.querySelectorAll('[data-filter]').forEach(b=>{const active=b.dataset.filter===state.resultFilter;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
    const filtered=state.results.filter(x=>state.resultFilter==='all'||x.kind===state.resultFilter);
    $('resultsCount').textContent=`${filtered.length} ${filtered.length===1?'vacina exibida':'vacinas exibidas'} de ${VACCINES.length}`;
    $('resultList').innerHTML=filtered.map(x=>{
      const label=x.kind==='attention'?'! Possível pendência':x.kind==='verify'?'? Conferir':'✓ Relato de dose';
      const dose=x.answer.answer==='yes'?(x.v.annual?'Vacinação informada em 2026':`Doses informadas: ${x.answer.doses==='unknown'?'quantidade desconhecida':x.answer.doses==='5'?'5 ou mais':x.answer.doses}`):x.answer.answer==='no'?'Não relatou vacinação':'Não sabe se foi vacinado(a)';
      return `<article class="result-item"><div><h3>${esc(x.v.name)}</h3><p>${esc(dose)}</p></div><span class="status-label ${x.kind}">${label}</span><div class="result-info"><p><strong>${esc(x.headline)}.</strong> ${esc(x.message)}</p><p class="pdf-reference"><strong>Aplicabilidade no seu perfil:</strong> ${esc(x.profile.label)} — ${esc(x.profile.reason)}</p><div class="result-details">${applicabilityHtml(x.v)}<p><strong>Esquema e intervalo:</strong> ${esc(x.v.timing)}</p><p><strong>Como é aplicada:</strong> ${esc(x.v.route)}</p><p><strong>O que conferir:</strong> ${esc(x.v.guide)}</p>${x.reasons.map(t=>`<p>${esc(t)}</p>`).join('')}<a target="_blank" rel="noopener noreferrer" href="${safeExternal(SOURCE[x.v.source])}">Ver fonte técnica ↗</a></div></div></article>`;
    }).join('');
  }
  function answerDescription(x){
    const a=x.answer,v=x.v;
    if(a.answer==='no') return 'Resposta: Não — não relatou vacinação.';
    if(a.answer==='unknown') return 'Resposta: Não sei — histórico não confirmado.';
    if(v.annual) return 'Resposta: Sim — informou vacinação contra influenza em 2026.';
    const doses=a.doses==='unknown'?'quantidade não lembrada':a.doses==='5'?'5 doses ou mais':`${a.doses} ${a.doses==='1'?'dose':'doses'}`;
    let line=`Resposta: Sim — ${doses}.`;
    if(v.booster){const booster={recent:'última dose há até 5 anos',middle:'última dose há mais de 5 e menos de 10 anos',old:'última dose há 10 anos ou mais',unknown:'não lembra quando foi a última dose'}[a.booster]||'data da última dose não informada';line+=` Informação complementar: ${booster}.`;}
    return line;
  }
  function statusDescription(kind){
    return kind==='attention'?'Possível pendência':kind==='verify'?'Precisa conferir':'Vacinação informada';
  }
  function buildPdfReport(){
    const report=$('pdfReport');
    const generated=new Intl.DateTimeFormat('pt-BR',{dateStyle:'long',timeStyle:'short'}).format(new Date());
    const entries=state.results.map(x=>`<article class="pdf-vaccine-item"><div class="pdf-vaccine-top"><h3>${esc(x.v.name)}</h3><span class="pdf-status">${statusDescription(x.kind)}</span></div><p class="pdf-answer">${esc(answerDescription(x))}</p><p><strong>${esc(x.headline)}.</strong> ${esc(x.message)}</p>${applicabilityInfo(x.v)?`<p class="pdf-reference"><strong>${esc(applicabilityInfo(x.v).label)}:</strong> ${esc(applicabilityInfo(x.v).text)}</p>`:'' }<p class="pdf-reference"><strong>Esquema e intervalo:</strong> ${esc(x.v.timing)}</p><p class="pdf-reference"><strong>Como é aplicada:</strong> ${esc(x.v.route)}</p><p class="pdf-reference"><strong>O que conferir:</strong> ${esc(x.v.guide)}</p>${x.reasons.map(reason=>`<p class="pdf-reference">${esc(reason)}</p>`).join('')}</article>`).join('');
    report.innerHTML=`<header class="pdf-report-header"><p class="pdf-report-brand">VacinAí.</p><h1 class="pdf-report-subtitle">Resumo da consulta educativa</h1><div class="pdf-report-meta"><span><strong>Idade informada:</strong> ${esc(state.age)} anos</span><span><strong>Data de geração:</strong> ${esc(generated)}</span><span><strong>Vacinas avaliadas:</strong> ${state.results.length}</span></div></header><div class="pdf-report-disclaimer"><strong>Importante: material educativo</strong>Este documento organiza as respostas informadas por você. Não comprova doses, imunidade ou conclusão de esquemas; não faz diagnóstico nem prescreve vacinas, doses ou datas. Não substitui a conferência da carteira e a avaliação na unidade de saúde. A equipe de vacinação deve confirmar indicações, intervalos, contraindicações e disponibilidade.</div><h2 class="pdf-report-section-title">Lista completa de vacinas e respostas</h2>${entries}<footer class="pdf-report-foot">Documento gerado localmente pelo VacinAí. As respostas não são enviadas a um servidor pelo protótipo. Leve este resumo e sua carteira de vacinação à unidade de saúde para conferência. Fontes de referência: Ministério da Saúde e SBIm; consulte as versões atualizadas.</footer>`;
  }
  function exportResultsPdf(){
    if(!state.results.length){announce('Conclua o questionário antes de gerar o PDF.');return;}
    buildPdfReport();
    preventShortFinalLines($('pdfReport'));
    const originalTitle=document.title;
    document.title=`VacinAí - Resumo educativo - ${state.age} anos`;
    const restore=()=>{document.title=originalTitle;window.removeEventListener('afterprint',restore);};
    window.addEventListener('afterprint',restore);
    announce('Relatório completo preparado. Na impressão, selecione Salvar como PDF.');
    window.print();
    // Fallback para navegadores que não disparam afterprint imediatamente.
    setTimeout(restore,60000);
  }
  function renderCalendar(){
    document.querySelectorAll('[data-calendar-filter]').forEach(b=>{const active=b.dataset.calendarFilter===state.calendarFilter;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
    const query=state.calendarQuery.toLocaleLowerCase('pt-BR');
    const filtered=VACCINES.filter(v=>(state.calendarFilter==='all'||v.type===state.calendarFilter)&&(v.name+' '+v.desc+' '+v.guide+' '+v.timing+' '+v.route).toLocaleLowerCase('pt-BR').includes(query));
    $('calendarCount').textContent=`${filtered.length} ${filtered.length===1?'vacina encontrada':'vacinas encontradas'} · ${VACCINES.length} no catálogo`;
    $('calendarCards').innerHTML=filtered.length?filtered.map(v=>`<article class="calendar-card"><div class="calendar-card-top"><span class="calendar-icon" aria-hidden="true">✳</span><span class="category-chip ${v.type==='conditional'?'conditional':v.type==='special'?'special':''}">${esc(v.label)}</span></div><h2>${esc(v.name)}</h2><p>${esc(v.desc)}</p>${applicabilityHtml(v)}<div class="calendar-detail"><strong>Esquema e intervalo</strong>${esc(v.timing)}</div><div class="calendar-detail"><strong>Como é aplicada</strong>${esc(v.route)}</div><div class="calendar-detail"><strong>O que conferir</strong>${esc(v.guide)}</div><a href="${safeExternal(SOURCE[v.source])}" target="_blank" rel="noopener noreferrer">Fonte técnica ↗</a></article>`).join(''):'<div class="notice-panel"><p>Nenhuma vacina encontrada com esse filtro. Tente outra palavra ou selecione “Todas”.</p></div>';
  }
  function restart(){state.age=null;state.gender='';state.risks={};state.answers={};state.index=0;state.results=[];state.resultFilter='all';$('profileForm').reset();renderRisk();$('profileError').textContent='';showView('home');}
  function addScript(url,success,fail){const s=document.createElement('script');s.src=url;s.async=true;s.onload=success;s.onerror=fail;document.body.appendChild(s);}

  function initializeTheme(){
    const button=$('themeToggle');
    const icon=$('themeIcon');
    const label=$('themeLabel');
    const meta=document.querySelector('meta[name="theme-color"]');
    const setTheme=(dark,save=true)=>{
      document.body.classList.toggle('dark-theme',dark);
      button.setAttribute('aria-pressed',String(dark));
      button.setAttribute('aria-label',dark?'Ativar modo claro':'Ativar modo escuro');
      button.title=dark?'Ativar modo claro':'Ativar modo escuro';
      icon.textContent=dark?'☀':'☾';
      label.textContent=dark?'Modo claro':'Modo escuro';
      if(meta) meta.setAttribute('content',dark?'#0B1220':'#F5F6FA');
      if(save){
        try{localStorage.setItem('vacinai-theme',dark?'dark':'light');}
        catch(error){/* O tema continua funcionando mesmo sem armazenamento local. */}
      }
    };
    let saved='light';
    try{saved=localStorage.getItem('vacinai-theme')||'light';}
    catch(error){saved='light';}
    setTheme(saved==='dark',false);
    button.addEventListener('click',()=>{
      const dark=!document.body.classList.contains('dark-theme');
      setTheme(dark,true);
      announce(dark?'Modo escuro ativado':'Modo claro ativado');
    });
  }
  function initializeAccessibility(){
    $('accessToggle').addEventListener('click',()=>{const open=$('accessPanel').classList.toggle('hidden')===false;$('accessToggle').setAttribute('aria-expanded',String(open));if(open)$('accessClose').focus();});
    $('accessClose').addEventListener('click',()=>{$('accessPanel').classList.add('hidden');$('accessToggle').setAttribute('aria-expanded','false');$('accessToggle').focus();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('accessPanel').classList.contains('hidden')){$('accessClose').click();}});
    let font=16;const applyFont=()=>{document.documentElement.style.fontSize=`${font}px`;document.documentElement.style.setProperty('--base-size',`${font}px`);announce(`Texto ajustado para ${font} pixels`);};
    $('fontIncrease').addEventListener('click',()=>{font=Math.min(22,font+2);applyFont();});
    $('fontDecrease').addEventListener('click',()=>{font=Math.max(14,font-2);applyFont();});
    $('contrastToggle').addEventListener('click',e=>{const on=document.body.classList.toggle('high-contrast');e.currentTarget.setAttribute('aria-pressed',String(on));announce(`Alto contraste ${on?'ativado':'desativado'}`);});
    $('motionToggle').addEventListener('click',e=>{const on=document.body.classList.toggle('reduce-motion');e.currentTarget.setAttribute('aria-pressed',String(on));announce(`Redução de movimento ${on?'ativada':'desativada'}`);});
    let vlibrasRequested=false;
    $('vlibrasToggle').addEventListener('click',()=>{
      if(vlibrasRequested){$('accessStatus').textContent='VLibras já solicitado. Utilize o botão do widget no canto da página, quando disponível.';return;}
      vlibrasRequested=true;$('accessStatus').textContent='Carregando VLibras oficial…';
      addScript('https://vlibras.gov.br/app/vlibras-plugin.js',()=>{$('accessStatus').textContent='Script oficial do VLibras carregado. Use o botão do widget que aparecer na página.';announce('VLibras carregado');},()=>{$('accessStatus').textContent='Não foi possível carregar o VLibras. Confira a internet ou tente a extensão do navegador.';vlibrasRequested=false;});
    });
    $('handtalkToggle').addEventListener('click',()=>{$('handtalkConfig').classList.toggle('hidden');if(!$('handtalkConfig').classList.contains('hidden'))$('handtalkToken').focus();});
    let handtalkLoaded=false;
    $('handtalkLoad').addEventListener('click',()=>{
      const token=$('handtalkToken').value.trim();if(!token){$('accessStatus').textContent='Insira um token Hand Talk válido para continuar.';$('handtalkToken').focus();return;}
      if(handtalkLoaded){$('accessStatus').textContent='A integração Hand Talk já foi solicitada nesta sessão.';return;}
      $('accessStatus').textContent='Carregando a integração licenciada Hand Talk…';
      addScript('https://plugin.handtalk.me/web/latest/handtalk.min.js',()=>{
        if(typeof window.HT!=='function'){$('accessStatus').textContent='A biblioteca Hand Talk não disponibilizou o inicializador esperado.';return;}
        try{new window.HT({token});handtalkLoaded=true;$('accessStatus').textContent='Integração Hand Talk iniciada. A ativação depende da validação do token pelo fornecedor.';$('handtalkToken').value='';}catch(e){$('accessStatus').textContent='Não foi possível iniciar o Hand Talk. Verifique o token e as permissões da conta.';}
      },()=>{$('accessStatus').textContent='O script Hand Talk não carregou. Verifique a conexão e a licença.';});
    });
  }

  // Evita viúvas tipográficas: mantém as últimas três palavras juntas.
  // Assim, a última linha pode ter três palavras, mas não fica com apenas uma ou duas.
  function preventShortFinalLines(root=document){
    const selector='p, li, small, .calendar-detail, .question-desc, .pdf-reference, .pdf-answer';
    root.querySelectorAll(selector).forEach(el=>{
      if(el.closest('button, input, textarea, select, script, style, [aria-hidden="true"]')) return;
      const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
      const nodes=[];
      let node;
      while((node=walker.nextNode())){
        if(node.nodeValue) nodes.push(node);
      }
      if(!nodes.length) return;

      let combined='';
      const positions=[];
      for(const textNode of nodes){
        const value=textNode.nodeValue;
        for(let i=0;i<value.length;i++){
          positions.push({node:textNode,offset:i});
        }
        combined+=value;
      }

      const words=[...combined.matchAll(/\S+/gu)];
      if(words.length<3) return;
      const lastThree=words.slice(-3);

      // If the last three words are already non-breaking, this is a no-op.
      for(let gap=0;gap<2;gap++){
        const from=lastThree[gap].index+lastThree[gap][0].length;
        const to=lastThree[gap+1].index;
        for(let i=from;i<to;i++){
          if(/\s/u.test(combined[i]) && combined[i]!=='\u00A0'){
            const point=positions[i];
            const value=point.node.nodeValue;
            point.node.nodeValue=value.slice(0,point.offset)+'\u00A0'+value.slice(point.offset+1);
            break;
          }
        }
      }
    });
  }

  function initializeOrphanPrevention(){
    preventShortFinalLines(document);
    const observer=new MutationObserver(records=>{
      let relevant=false;
      for(const record of records){
        if(record.type==='childList'||record.type==='characterData'){
          relevant=true;
          break;
        }
      }
      if(relevant) preventShortFinalLines(document);
    });
    observer.observe(document.body,{childList:true,characterData:true,subtree:true});
    // Keep a reference to avoid losing the observer during this page session.
    window.__vacinaiTextWrapObserver=observer;
  }

  function init(){
    renderRisk();initializeTheme();initializeAccessibility();initializeOrphanPrevention();
    document.addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b){e.preventDefault();showView(b.dataset.view);}});
    $('startButton').addEventListener('click',()=>showView('profile'));
    $('riskQuestions').addEventListener('change',e=>{
      if(e.target.name==='risk_pregnancy'){
        const wrap=$('gestationalWeekField'),week=$('gestationalWeeks'),yes=e.target.value==='yes';
        wrap?.classList.toggle('hidden',!yes);
        if(week){week.required=yes;if(!yes)week.value='';}
      }
    });
    $('profileForm').addEventListener('submit',profileSubmit);
    $('questionArea').addEventListener('change',recordResponse);
    $('quizBack').addEventListener('click',()=>{if(state.index>0){state.index--;renderQuestion();window.scrollTo({top:0,behavior:'instant'});}else showView('profile');});
    $('quizNext').addEventListener('click',nextQuestion);
    $('restart').addEventListener('click',restart);
    $('printResults').addEventListener('click',exportResultsPdf);
    $('resultFilters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(b){state.resultFilter=b.dataset.filter;renderResults();}});
    $('calendarSearch').addEventListener('input',e=>{state.calendarQuery=e.target.value;renderCalendar();});
    $('calendarFilters').addEventListener('click',e=>{const b=e.target.closest('[data-calendar-filter]');if(b){state.calendarFilter=b.dataset.calendarFilter;renderCalendar();}});
    // Exposição restrita para testes automatizados locais; não envia dados à rede.
    if(location.hostname==='localhost'||location.hostname==='127.0.0.1')window.__VACINAI_TEST__={VACCINES,state,RISK_QUESTIONS,profileRecommendation,evaluateVaccine,buildPersonalizedPlan};
  }
  document.addEventListener('DOMContentLoaded',init);
})();
