/* Catálogo de referência — resumos das cartas fotografadas pelo usuário.
 * Valores em milhares da moeda do jogo. A carta 20 está pendente de confirmação.
 * IDs deste baralho são independentes dos IDs dos títulos de posse.
 */
const chance = (id, type, name, lines, value, extra={}) => ({
  id, class:'chance', type, name, lines:lines.split('|'), value, kind:'money', ...extra
});
const chanceData = [
  chance(1,'reves','Multa ambiental','Sua empresa recebeu uma multa|por excesso de poluição.',200),
  chance(2,'sorte','Presentes de casamento','É o dia do seu casamento:|receba os presentes dos convidados.',50,{each:true}),
  chance(3,'reves','Problema hidráulico','O encanamento da sua casa|precisa de reparos.',50),
  chance(4,'sorte','Produção musical','Um grande artista vai produzir|uma música sua.',50,{each:true}),
  chance(5,'sorte','Habeas Corpus','Use para sair da cadeia|quando precisar. Você pode|vender esta carta a outro jogador.',null,{kind:'strategic',usage:'Quando necessário',negotiable:true}),
  chance(6,'reves','Detenção','Seu peão deve ir diretamente|para a cadeia.',null,{kind:'action',action:'VÁ PARA A CADEIA'}),
  chance(7,'sorte','De volta ao início','Avance até a casa de início|e receba o valor indicado.',200),
  chance(8,'sorte','Ações em alta','Suas ações se valorizaram|na bolsa de valores.',100),
  chance(9,'reves','Passagem mais cara','O atraso na compra das passagens|da viagem em família elevou o preço.',20),
  chance(10,'reves','Roupas danificadas','Seu cachorro estragou as roupas|da família. É preciso substituí-las.',20),
  chance(11,'sorte','Profissional do ano','Você recebeu o prêmio profissional|do ano e ganhou um carro.',10),
  chance(12,'sorte','Nova jogada','Lance os dados outra vez e avance|seu peão conforme o resultado.',null,{kind:'action',action:'LANCE OS DADOS'}),
  chance(13,'sorte','Compra livre','Compre de outro jogador uma|propriedade sem construções pelo|valor do tabuleiro. O dono deve|aceitar. Use a qualquer momento.|Esta carta não pode ser negociada.',null,{kind:'strategic',usage:'A qualquer momento',negotiable:false}),
  chance(14,'reves','Manutenção do iate','Seu iate precisa passar|por manutenção.',50),
  chance(15,'sorte','Venda da casa de praia','Você vendeu sua casa|de praia.',75),
  chance(16,'sorte','Aposta vencedora','Você apostou na equipe|campeã do campeonato.',100),
  chance(17,'reves','Prejuízo na colheita','A estiagem prejudicou|a produção agrícola.',45),
  chance(18,'sorte','Seguro do iate','Seu iate naufragou, mas|estava coberto pelo seguro.',75),
  chance(19,'reves','Despesa cirúrgica','Seu filho precisou passar por|uma cirurgia de apendicite.',20),
  chance(20,'sorte','Restaurante de sucesso','Seu novo restaurante|fez muito sucesso.',60,{uncertain:true}),
  chance(21,'sorte','Licitação vencida','Você conquistou a licitação|de uma grande obra.',150),
  chance(22,'sorte','Campeão do karaokê','Você venceu uma competição|de karaokê.',25),
  chance(23,'reves','Greve de funcionários','A greve dos funcionários|causou perdas na produção.',30),
  chance(24,'reves','Obra falsificada','A obra de arte que você|comprou era falsa.',22),
  chance(25,'mista','Paridade dos dados','Considere a soma dos dados|da jogada que acabou de fazer.',100,{kind:'mixed'}),
  chance(26,'reves','Juros elevados','Você contratou um empréstimo|bancário com juros elevados.',9),
  chance(27,'reves','Renovação do escritório','Seu escritório passou|por uma reforma.',100),
  chance(28,'sorte','Prêmio da loteria','Você foi o único ganhador|da loteria.',80),
  chance(29,'reves','Pane na estrada','Seu carro apresentou uma pane|no meio da estrada.',30),
  chance(30,'reves','Naufrágio de mercadorias','O navio com sua carga naufragou.|As mercadorias não tinham seguro.',40),
  chance(31,'reves','Produção abaixo da meta','A produção de leite das fazendas|ficou abaixo do previsto e gerou perdas.',60),
  chance(32,'sorte','Campeão de tênis','Você conquistou o primeiro lugar|em um torneio de tênis.',100)
];
const chanceTypes = {
  sorte:{label:'Sorte',dark:'#102c21',deep:'#091e16',middle:'#154d34',footer:'#205c3d',line:'#429267',accent:'#86efac'},
  reves:{label:'Revés',dark:'#301017',deep:'#220b12',middle:'#591923',footer:'#722431',line:'#b94c5b',accent:'#fda4af'},
  mista:{label:'Sorte-Revés',dark:'#142d23',deep:'#321019',middle:'#172724',footer:'#284835',line:'#8da895',accent:'#edf4ed'}
};
const chanceNum = d => String(d.id).padStart(2,'0');
const chanceArt = d => './assets/chance/'+chanceNum(d)+'.webp';
const chanceLabel = d => chanceTypes[d.type].label;
const chanceTitleSize = name => Math.min(26,350/(name.length*.57));
const chanceAction = d => d.kind==='strategic' ? d.usage : d.kind==='action' ? d.action : d.kind==='mixed' ? 'Soma par: receba '+money(d.value)+'. Soma ímpar: pague '+money(d.value)+'.' : (d.type==='sorte'?'Receba ':'Pague ')+money(d.value)+(d.each?' de cada jogador':'')+(d.uncertain?' (valor provisório)':'');
function chanceFace(d, cover=false) {
  const p=chanceTypes[d.type], k='chance-'+chanceNum(d)+(cover?'-cover':'-event'), mixed=d.kind==='mixed';
  const border=cover?'#65859e':mixed?'url(#edge-'+k+')':p.line;
  const bg=cover?'url(#cover-'+k+')':mixed?'url(#mixed-'+k+')':'url(#bg-'+k+')';
  const opening=`<svg viewBox="0 0 400 440" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" aria-hidden="true">
  <defs>
    <linearGradient id="bg-${k}" x1="0" y1="0" x2="0.85" y2="1"><stop stop-color="${p.middle}"/><stop offset=".55" stop-color="${p.dark}"/><stop offset="1" stop-color="${p.deep}"/></linearGradient>
    <linearGradient id="mixed-${k}"><stop stop-color="#154d34"/><stop offset=".5" stop-color="#202927"/><stop offset="1" stop-color="#591923"/></linearGradient>
    <linearGradient id="edge-${k}"><stop stop-color="#75bc8d"/><stop offset=".5" stop-color="#aab8b0"/><stop offset="1" stop-color="#d77481"/></linearGradient>
    <linearGradient id="cover-${k}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#193e50"/><stop offset=".5" stop-color="#102b3e"/><stop offset="1" stop-color="#152337"/></linearGradient>
    <pattern id="grid-${k}" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#fff" stroke-opacity=".055" stroke-width="1"/></pattern>
    <clipPath id="clip-${k}"><rect x="1" y="1" width="398" height="438" rx="17"/></clipPath>
  </defs><g clip-path="url(#clip-${k})"><rect width="400" height="440" fill="${bg}"/><rect width="400" height="440" fill="url(#grid-${k})"/>`;
  const end=`</g><rect x="1" y="1" width="398" height="438" rx="17" fill="none" stroke="${border}" stroke-width="2"/></svg>`;
  const rule=(y)=>`<path d="M26 ${y}H374" stroke="${cover?'#65859e':p.line}" stroke-opacity=".65"/>`;
  if(cover) {
    return opening+tx(26,37,'CARTA DE EVENTO',13,'#bfd3e1',700,'start',1.6)+tx(374,37,'Nº '+chanceNum(d),14,'#bfd3e1',600,'end')+rule(53)+
      `<g fill="none" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><rect x="112" y="109" width="176" height="176" rx="27" stroke="#65859e" stroke-width="1.5" transform="rotate(45 200 197)"/><path d="M147 219V160h59m-23-23 23 23-23 23" stroke="#86efac"/><path d="M253 175v59h-59m23-23-23 23 23 23" stroke="#fda4af"/></g>`+
      tx(200,330,'SORTE-REVÉS',32,'#f1f6fa',700,'middle',1.8)+rule(358)+tx(200,394,'BANCO IMOBILIÁRIO',14,'#bfd3e1',600,'middle',2)+end;
  }
  let out=opening+tx(26,37,chanceLabel(d).toUpperCase(),16,p.accent,700,'start',1.8)+tx(374,37,'Nº '+chanceNum(d),14,p.accent,600,'end')+rule(51);
  const strategic=d.kind==='strategic';
  const imageY=56,imageH=strategic?145:mixed?177:196;
  out+=`<image x="30" y="${imageY}" width="340" height="${imageH}" href="${chanceArt(d)}" preserveAspectRatio="xMidYMid meet"/>`;
  const titleY=strategic?222:mixed?259:275;
  const bodyY=strategic?246:mixed?286:304;
  const lineStep=strategic?19:21;
  out+=tx(200,titleY,d.name,chanceTitleSize(d.name),'#fff',700,'middle',-.4)+d.lines.map((line,i)=>tx(200,bodyY+i*lineStep,line,Math.min(strategic?16.5:17,346/(line.length*.53)),'#f2f4f3',400,'middle')).join('');
  if(strategic) {
    out+=rect(0,350,400,90,p.footer)+rect(0,350,400,1.5,p.line)+tx(200,368,'UTILIZAÇÃO',10,p.accent,700,'middle',1.7)+tx(200,391,d.usage,23,'#fff',700,'middle');
    const w=d.negotiable?134:165,x=(400-w)/2, label=d.negotiable?'NEGOCIÁVEL':'NÃO NEGOCIÁVEL',lockX=x+11;
    out+=rect(x,401,w,26,p.deep,13,p.line)+`<g transform="translate(${lockX} 406)" stroke="${p.accent}" stroke-width="1.4" fill="none"><rect x="0" y="7" width="11" height="10" rx="2"/><path d="${d.negotiable?'M3 7V4a4 4 0 0 1 8 0':'M2 7V4a3.5 3.5 0 1 1 7 0v3'}"/></g>`+tx(200+7,419,label,10.5,p.accent,700,'middle',.65);
  } else if(mixed) {
    out+=rect(0,348,200,92,'#205c3d')+rect(200,348,200,92,'#722431')+rect(0,348,200,1.5,'#75bc8d')+rect(200,348,200,1.5,'#d77481')+rect(199.5,348,1,92,'#b8b8ad')+
      tx(100,370,'PAR',12,'#86efac',700,'middle',1.5)+tx(100,389,'RECEBA',10,'#d0f4df',600,'middle',1.2)+tx(100,419,'+'+money(d.value),23,'#fff',700,'middle')+
      tx(300,370,'ÍMPAR',12,'#fda4af',700,'middle',1.5)+tx(300,389,'PAGUE',10,'#ffe0e4',600,'middle',1.2)+tx(300,419,'−'+money(d.value),23,'#fff',700,'middle');
  } else if(d.kind==='action') {
    out+=rect(0,362,400,78,p.footer)+rect(0,362,400,1.5,p.line)+tx(200,386,'AÇÃO IMEDIATA',11,p.accent,700,'middle',1.7)+tx(200,417,d.action,25,'#fff',700,'middle',.5);
  } else {
    out+=rect(0,362,400,78,p.footer)+rect(0,362,400,1.5,p.line)+tx(200,382,d.type==='sorte'?'RECEBA':'PAGUE',11,p.accent,700,'middle',1.7)+tx(200,(d.each||d.uncertain)?409:421,(d.type==='sorte'?'+':'−')+money(d.value),32,'#fff',700,'middle');
    if(d.each)out+=tx(200,429,'DE CADA JOGADOR',10.5,'#e7f7ec',700,'middle',1);
    if(d.uncertain)out+=tx(200,429,'VALOR PROVISÓRIO · A CONFIRMAR',10.5,'#ffdfa0',700,'middle',.55);
  }
  return out+end;
}
function chanceAccessibility(d, cover) {
  if(cover)return 'Carta '+chanceNum(d)+' de Sorte-Revés. Mostrar informações.';
  return chanceLabel(d)+', carta '+chanceNum(d)+'. '+d.name+'. '+d.lines.join(' ')+' '+chanceAction(d)+(d.kind==='strategic'?(d.negotiable?'. Negociável.':'. Não negociável.'):'')+'. Mostrar frente.';
}
function bindChanceCard(button,d) {
  let cover=false;
  const status=button.parentElement.querySelector('.face-status strong');
  const front=button.querySelector('.front'), back=button.querySelector('.back');
  function setCover(value) {
    cover=value;
    button.classList.toggle('is-back',cover);
    button.setAttribute('aria-pressed',String(cover));
    button.setAttribute('aria-label',chanceAccessibility(d,cover));
    front.setAttribute('aria-hidden',String(cover));
    back.setAttribute('aria-hidden',String(!cover));
    status.textContent=cover?'Frente':'Verso';
  }
  button.addEventListener('click',()=>setCover(!cover));
  button.addEventListener('keydown',e=>{if(e.key==='Escape')setCover(false)});
  setCover(false);
}
