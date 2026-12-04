/* Emoji-quiz – spillets logik. Spørgsmål ligger i templates/, udseende i themes.js. */
{
const L={
da:{brand:'Emoji-quiz',lead:'Gæt titler, navne og begreber ud fra emojis. Den første, der rækker hånden op i Teams, får lov at gætte. Vi starter let og slutter svært.',
 leadBoth:' Man må svare på dansk eller engelsk.',
 topic:'Emne',look:'Udseende',auto:'Automatisk (passer til emnet)',aud:'Deltagere',audAll:'Dansk og engelsk – alle kan være med',audDa:'Kun dansk',
 players:'Deltagere',namePh:'Navn – eller flere adskilt med komma',add:'Tilføj',noPlayers:'Ingen deltagere endnu. Skriv navnene på dem, der er med til mødet.',
 questions:'Spørgsmål',per:p=>`${p} point pr. rigtigt svar`,of:'af',minus:'Minuspoint for forkert svar (−1)',fresh:'Brug helst spørgsmål, vi ikke har haft før',
 lang:'Sprog på skærmen',qn:n=>`${n} spørgsmål`,
 used:n=>`${n} spørgsmål er brugt i tidligere runder.`,reset:'Nulstil',start:n=>`Start quizzen · ${n} spørgsmål`,edit:'Rediger spørgsmål og emner',
 how:'Sådan spiller I',how1:'Del dette browservindue i Teams.',how2:'Første hånd oppe må gætte. Klik på personens navn og vælg Rigtigt eller Forkert.',how3:'Ved forkert svar går turen videre til næste hånd.',
 keyT:'Svarark til dig',keyP:'Åbn quizzen i et ekstra browservindue og sæt <code>#svarark</code> bag på adressen. Så kan du se svarene, mens du kun deler quiz-vinduet.',
 kbT:'Tastaturgenveje',kb:'1–9 vælg deltager · R rigtigt · F forkert · H hint · V vis svar · → næste · Ctrl+Z fortryd',
 diff:{1:'Let',2:'Mellem',3:'Svær'},pts:p=>`${p} point`,q:(i,n)=>`Spørgsmål ${i} af ${n}`,undo:'Fortryd',finish:'Afslut',
 who:'Hvem rakte hånden op først?',guess:'Gætter nu',ok:'Rigtigt',bad:'Forkert',allOut:'Alle har gættet forkert – tid til at vise svaret.',
 hint:'Vis hint',reveal:'Vis svar',noHint:'Der er ikke noget hint til dette spørgsmål',got:(n,p)=>`<b>${n}</b> fik +${p} point`,nobody:'Ingen fik den denne gang',
 answer:'Svaret er',next:'Næste spørgsmål',last:'Se slutstillingen',board:'Stilling',latePh:'Tilføj deltager…',
 wins:n=>`${n} vinder quizzen!`,share:n=>`${n} deler førstepladsen!`,and:' og ',over:'Quizzen er slut',thanks:'Tak for spillet!',
 again:'Spil igen med nye spørgsmål',toSetup:'Til opsætning'},
en:{brand:'Emoji Quiz',lead:'Guess titles, names and terms from emojis. The first person to raise their hand in Teams gets to guess. We start easy and finish hard.',
 leadBoth:' You can answer in English or Danish.',
 topic:'Topic',look:'Look',auto:'Automatic (matches the topic)',aud:'Players',audAll:'Danish and English – everyone can play',audDa:'Danish only',
 players:'Players',namePh:'Name – or several separated by commas',add:'Add',noPlayers:'No players yet. Add the names of everyone in the meeting.',
 questions:'Questions',per:p=>`${p} point${p>1?'s':''} per correct answer`,of:'of',minus:'Minus points for wrong answers (−1)',fresh:'Prefer questions we haven’t played before',
 lang:'Screen language',qn:n=>`${n} questions`,
 used:n=>`${n} questions were used in earlier rounds.`,reset:'Reset',start:n=>`Start the quiz · ${n} questions`,edit:'Edit questions and topics',
 how:'How to play',how1:'Share this browser window in Teams.',how2:'First hand up gets to guess. Click the person’s name and choose Correct or Wrong.',how3:'If the answer is wrong, the next hand gets a turn.',
 keyT:'Answer sheet for you',keyP:'Open the quiz in a second browser window and add <code>#svarark</code> to the end of the address. You can see the answers while sharing only the quiz window.',
 kbT:'Keyboard shortcuts',kb:'1–9 pick player · R correct · F wrong · H hint · V show answer · → next · Ctrl+Z undo',
 diff:{1:'Easy',2:'Medium',3:'Hard'},pts:p=>`${p} point${p>1?'s':''}`,q:(i,n)=>`Question ${i} of ${n}`,undo:'Undo',finish:'End',
 who:'Who raised their hand first?',guess:'Now guessing',ok:'Correct',bad:'Wrong',allOut:'Everyone guessed wrong – time to show the answer.',
 hint:'Show hint',reveal:'Show answer',noHint:'No hint for this question',got:(n,p)=>`<b>${n}</b> gets +${p} point${p>1?'s':''}`,nobody:'Nobody got this one',
 answer:'The answer is',next:'Next question',last:'See final scores',board:'Scores',latePh:'Add player…',
 wins:n=>`${n} wins the quiz!`,share:n=>`${n} share first place!`,and:' and ',over:'The quiz is over',thanks:'Thanks for playing!',
 again:'Play again with new questions',toSetup:'Back to setup'}
};
const PTS={1:1,2:2,3:3},DCLS={1:'d1',2:'d2',3:'d3'};
const LS_S='emojiquiz.state.v2',LS_C='emojiquiz.custom.v1',LS_Q=id=>'emojiquiz.q.'+id;
const load=(k,f)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):f}catch(e){return f}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const drop=k=>{try{localStorage.removeItem(k)}catch(e){}};
const clone=o=>JSON.parse(JSON.stringify(o));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const qkey=q=>q.e+'|'+q.a;
const newCur=()=>({out:[],active:null,hint:false,revealed:false,winner:null});
const BUILTIN=(window.QUIZ_TEMPLATES||[]).filter(t=>t&&t.id&&Array.isArray(t.questions));
const SKINS=window.QUIZ_SKINS||{};
const DEF_SET={n1:5,n2:6,n3:5,minus:false,fresh:true,aud:'all',lang:'da',tpl:BUILTIN[0]?.id||'',skin:'auto'};
const fresh=()=>({phase:'setup',players:[],settings:{...DEF_SET},used:[],game:null});
let custom=load(LS_C,[]);
let S=load(LS_S,null)||fresh();
S.settings={...DEF_SET,...S.settings};
let undo=[];
const ui={editor:false,io:false,msg:'',resetArm:false,delArm:false,newTpl:false,flash:null};
const app=document.getElementById('app'),modal=document.getElementById('modal');

/* ---------- emner og sprog ---------- */
const allTpl=()=>[...BUILTIN,...custom];
const isCustom=id=>custom.some(t=>t.id===id);
function tpl(){const a=allTpl();return a.find(t=>t.id===S.settings.tpl)||a[0]||{id:'tom',icon:'❓',name:{da:'Tom',en:'Empty'},skin:'quiz',questions:[]}}
function qsOf(t){if(isCustom(t.id))return load(LS_Q(t.id),[]);return load(LS_Q(t.id),null)||clone(t.questions)}
let questions=qsOf(tpl());
const saveQ=()=>save(LS_Q(tpl().id),questions);
const daOnly=()=>S.settings.aud==='da';
const lang=()=>daOnly()?'da':(S.settings.lang==='en'?'en':'da');
const T=()=>L[lang()];
const nm=o=>o?.name?.[lang()]||o?.name?.da||'';
const skinId=()=>S.settings.skin!=='auto'&&SKINS[S.settings.skin]?S.settings.skin:(SKINS[tpl().skin]?tpl().skin:'quiz');
const skin=()=>SKINS[skinId()]||{vars:{},fx:{type:'dust',colors:['#fff']},ornament:'⭐',garland:'❓',greet:{da:'',en:''},name:{da:'',en:''}};
const persist=()=>save(LS_S,S);
const P=id=>S.players.find(p=>p.id===id);
function act(fn){undo.push(JSON.stringify(S));if(undo.length>80)undo.shift();fn();persist();render()}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function ranks(so){const r=[];so.forEach((p,i)=>r.push(i&&p.score===so[i-1].score?r[i-1]:i+1));return r}
const valid=(qs=questions)=>qs.filter(q=>q.e&&q.a&&(daOnly()||q.int!==false));
const counts=()=>[1,2,3].map(d=>valid().filter(q=>+q.d===d).length);
function catTxt(q){const da=q.c||'',en=q.cEn||da;if(daOnly())return esc(da);if(en!==da)return `${esc(da)} · ${esc(en)}`;return esc(da)}
function hintTxt(q){
  if(daOnly())return '💡 '+esc(q.h||q.hEn||T().noHint);
  const en=lang()==='en',main=en?(q.hEn||q.h):(q.h||q.hEn),other=en?q.h:q.hEn;
  if(!main)return '💡 '+esc(T().noHint);
  return `💡 ${esc(main)}${other&&other!==main?`<small>${esc(other)}</small>`:''}`;
}
function pick(d,n){
  let pool=shuffle(valid().filter(q=>+q.d===d));
  if(S.settings.fresh)pool.sort((a,b)=>S.used.includes(qkey(a))-S.used.includes(qkey(b)));
  return pool.slice(0,n);
}
function start(){
  const s=S.settings,qs=[...pick(1,s.n1),...pick(2,s.n2),...pick(3,s.n3)].map(clone);
  if(!qs.length||!S.players.length)return;
  act(()=>{S.players.forEach(p=>p.score=0);S.game={qs,i:0,cur:newCur(),tpl:tpl().id};S.phase='play'});
  undo=[];render();
}
function addFrom(id){
  const inp=document.getElementById(id);if(!inp)return;
  const names=inp.value.split(/[,;\n]/).map(s=>s.trim()).filter(Boolean);if(!names.length)return;
  act(()=>names.forEach(n=>S.players.push({id:uid(),name:n.slice(0,40),score:0})));
  document.getElementById(id)?.focus();
}

/* ---------- udseende ---------- */
function applySkin(){
  const sk=skin(),r=document.documentElement.style;
  Object.entries(sk.vars||{}).forEach(([k,v])=>r.setProperty('--'+k,k==='title'?`"${v}"`:v));
  document.documentElement.lang=lang();
  fx.set(sk.fx);
}

/* ---------- visninger ---------- */
function vSetup(){
  const t=T(),s=S.settings,c=counts(),cur=tpl(),sk=skin();
  const total=[1,2,3].reduce((n,d,i)=>n+Math.min(s['n'+d],c[i]),0);
  return `<section class="hero">
    <div class="garland" aria-hidden="true">${esc(sk.garland)}</div>
    <h1>${t.brand}</h1>
    <div class="subtitle"><span class="emoji">${esc(cur.icon)}</span>${esc(nm(cur))}</div>
    <p class="lead">${t.lead}${daOnly()?'':t.leadBoth}</p>
  </section>
  <section class="box topicbox">
    <h2>${t.topic}</h2>
    <div class="topics">${allTpl().map(x=>{const n=valid(qsOf(x)).length;return `<button class="topic ${x.id===cur.id?'on':''} ${isCustom(x.id)?'custom':''}" data-a="tpl" data-id="${esc(x.id)}"><span class="ti emoji">${esc(x.icon)}</span><span class="tn">${esc(nm(x))}</span><span class="tc">${t.qn(n)}</span></button>`}).join('')}</div>
    <div class="optrow">
      <label class="radio"><input type="radio" name="aud" data-s="aud" value="all" ${!daOnly()?'checked':''}> ${t.audAll}</label>
      <label class="radio"><input type="radio" name="aud" data-s="aud" value="da" ${daOnly()?'checked':''}> ${L.da.audDa}</label>
    </div>
    <div class="optrow">
      <label class="radio">${t.look}: <select data-s="skin" aria-label="${t.look}"><option value="auto" ${s.skin==='auto'?'selected':''}>${t.auto}</option>${Object.entries(SKINS).map(([k,v])=>`<option value="${k}" ${s.skin===k?'selected':''}>${esc(nm(v))}</option>`).join('')}</select></label>
      ${daOnly()?'':`<span class="lang"><span class="small">${t.lang}:</span><button class="ghost ${lang()==='da'?'on':''}" data-a="lang" data-l="da">Dansk</button><button class="ghost ${lang()==='en'?'on':''}" data-a="lang" data-l="en">English</button></span>`}
    </div>
  </section>
  <section class="setup">
    <div class="box">
      <h2>${t.players} · ${S.players.length}</h2>
      <div class="addrow"><input id="pname" placeholder="${esc(t.namePh)}" autocomplete="off"><button data-a="addPlayer">${t.add}</button></div>
      <div class="chips">${S.players.map(p=>`<span class="chip">${esc(p.name)}<button class="x" data-a="delPlayer" data-id="${p.id}" aria-label="✕ ${esc(p.name)}">✕</button></span>`).join('')||`<p class="empty">${t.noPlayers}</p>`}</div>
    </div>
    <div class="box">
      <h2>${t.questions}</h2>
      ${[1,2,3].map((d,i)=>`<label class="num"><span><b class="pill ${DCLS[d]}">${t.diff[d]}</b> ${t.per(PTS[d])}</span><span><input type="number" min="0" max="${c[i]}" value="${Math.min(s['n'+d],c[i])}" data-s="n${d}" aria-label="${t.diff[d]}"> ${t.of} ${c[i]}</span></label>`).join('')}
      <label class="chk"><input type="checkbox" data-s="minus" ${s.minus?'checked':''}> ${t.minus}</label>
      <label class="chk"><input type="checkbox" data-s="fresh" ${s.fresh?'checked':''}> ${t.fresh}</label>
      ${S.used.length?`<p class="small">${t.used(S.used.length)} <button class="link" data-a="clearUsed">${t.reset}</button></p>`:''}
      <div class="row"><button class="gold big" data-a="start" ${S.players.length&&total?'':'disabled'}>${t.start(total)}</button><button class="ghost" data-a="openEditor">${t.edit}</button></div>
    </div>
  </section>
  <section class="tips">
    <div><h3>${t.how}</h3><ol><li>${t.how1}</li><li>${t.how2}</li><li>${t.how3}</li></ol></div>
    <div><h3>${t.keyT}</h3><p>${t.keyP}</p></div>
    <div><h3>${t.kbT}</h3><p>${t.kb}</p></div>
  </section>`;
}
function vBoard(){
  const t=T(),so=[...S.players].sort((a,b)=>b.score-a.score),r=ranks(so),max=Math.max(1,...so.map(p=>p.score));
  return `<aside class="board"><h2>${t.board}</h2><ol>${so.map((p,i)=>`<li class="${ui.flash===p.id?'pop':''}"><span class="rk">${r[i]}.</span><span class="nm">${esc(p.name)}</span><span class="sc">${p.score}</span><i style="width:${Math.max(0,p.score)/max*100}%"></i></li>`).join('')}</ol>
  <div class="addrow"><input id="late" placeholder="${esc(t.latePh)}" autocomplete="off"><button class="ghost" data-a="addLate" aria-label="${t.add}">+</button></div></aside>`;
}
const altShown=q=>q.alt&&!daOnly();
function vPanel(q,c,p){
  const t=T(),g=S.game;
  if(c.revealed){
    const w=P(c.winner),last=g.i===g.qs.length-1;
    return `<div class="result">${w?'🎉 '+t.got(esc(w.name),p):t.nobody}<span class="ans">${t.answer}: <b>${esc(q.a)}</b>${altShown(q)?` · ${esc(q.alt)}`:''}</span></div>
    <div class="row"><button class="gold big" data-a="next">${last?t.last:t.next} ➜</button></div>`;
  }
  const a=P(c.active),allOut=S.players.length&&S.players.every(x=>c.out.includes(x.id));
  return `<p class="lbl">${t.who}</p>
  <div class="who">${S.players.map((x,i)=>{const out=c.out.includes(x.id);return `<button class="pbtn ${c.active===x.id?'on':''} ${out?'out':''}" data-a="pick" data-id="${x.id}" ${out?'disabled':''}>${i<9?`<kbd>${i+1}</kbd>`:''}${esc(x.name)}</button>`}).join('')}</div>
  ${a?`<div class="judge"><span>${t.guess}: <b>${esc(a.name)}</b></span><button class="ok big" data-a="ok">✅ ${t.ok} +${p}</button><button class="big" data-a="bad">❌ ${t.bad}${S.settings.minus?' −1':''}</button></div>`:''}
  ${allOut?`<p class="note">${t.allOut}</p>`:''}
  <div class="row aux"><button class="ghost" data-a="hint" ${c.hint?'disabled':''}>💡 ${t.hint}</button><button class="ghost" data-a="reveal">👀 ${t.reveal}</button></div>`;
}
function vPlay(){
  const t=T(),g=S.game,q=g.qs[g.i],c=g.cur,d=PTS[q.d]?+q.d:1,p=PTS[d],cur=allTpl().find(x=>x.id===g.tpl)||tpl();
  return `<header class="top">
    <div class="brand"><span class="emoji">${esc(cur.icon)}</span> ${t.brand} · ${esc(nm(cur))}</div>
    <div class="prog">${t.q(g.i+1,g.qs.length)}<div class="bar"><i style="width:${(g.i+(c.revealed?1:0))/g.qs.length*100}%"></i></div></div>
    <div class="tools">${daOnly()?'':`<button class="ghost" data-a="lang" data-l="${lang()==='da'?'en':'da'}" title="Dansk / English">${lang()==='da'?'EN':'DA'}</button>`}<button class="ghost" data-a="undo" ${undo.length?'':'disabled'}>↶ ${t.undo}</button><button class="ghost" data-a="finish">${t.finish}</button></div>
  </header>
  <main class="play">
    <section>
      <div class="tag">
        <span class="bow emoji" aria-hidden="true">${esc(skin().ornament)}</span>
        <div class="meta"><span class="pill ${DCLS[d]}">${t.diff[d]} · ${t.pts(p)}</span><span class="cat">${catTxt(q)}</span></div>
        <div class="emo">${esc(q.e)}</div>
        ${c.revealed?'':`<div class="hintline">${c.hint?hintTxt(q):''}</div>`}
        ${c.revealed?`<div class="answer"><em>✅ ${t.answer}</em><b>${esc(q.a)}</b>${altShown(q)?`<span>${esc(q.alt)}</span>`:''}</div>`:''}
      </div>
      <div class="panel">${vPanel(q,c,p)}</div>
      <p class="keys">${t.kb}</p>
    </section>
    ${vBoard()}
  </main>`;
}
function vEnd(){
  const t=T(),so=[...S.players].sort((a,b)=>b.score-a.score),r=ranks(so),greet=skin().greet?.[lang()]||'';
  const tops=so.filter(p=>so[0]&&p.score===so[0].score);
  const title=!so.length?t.over:tops.length>1?t.share(tops.map(p=>esc(p.name)).join(t.and)):t.wins(esc(so[0].name));
  const pod=[1,0,2].filter(i=>so[i]).map(i=>`<div class="step s${i+1}"><div class="who2">${esc(so[i].name)}</div><div class="pts">${t.pts(so[i].score)}</div><div class="blk">${r[i]}</div></div>`).join('');
  return `<section class="end"><div class="garland" aria-hidden="true">🎉🏆${esc(skin().ornament)}🎉</div><h1>${title}</h1><p class="lead">${t.thanks} ${esc(greet)}</p>
  <div class="podium">${pod}</div>
  <ol class="final">${so.map((p,i)=>`<li><span>${r[i]}.</span><span>${esc(p.name)}</span><b>${p.score}</b></li>`).join('')}</ol>
  <div class="row center"><button class="gold big" data-a="again">${t.again}</button><button class="ghost" data-a="toSetup">${t.toSetup}</button></div></section>`;
}
function vKey(){
  const g=S.game;
  if(!g||S.phase==='setup')return `<section class="keysheet"><h1>Svarark</h1><p>Start quizzen i det andet vindue, så dukker svarene op her automatisk.</p></section>`;
  return `<section class="keysheet"><h1>Svarark</h1><p class="small">Kun til dig – del ikke dette vindue i Teams. Det følger automatisk med quizzen.</p>
  <ol>${g.qs.map((q,i)=>`<li class="${i===g.i?'now':''} ${i<g.i?'done':''}"><span class="ke">${esc(q.e)}</span><span><b>${i+1}. ${esc(q.a)}</b>${q.alt?` · ${esc(q.alt)}`:''}<small>${L.da.diff[q.d]||''} · ${esc(q.c)}${q.h?' · Hint: '+esc(q.h):''}</small></span></li>`).join('')}</ol></section>`;
}
function vEditor(){
  const cur=tpl(),cus=isCustom(cur.id),all=[1,2,3].map(d=>questions.filter(q=>+q.d===d).length),nInt=questions.filter(q=>q.int!==false).length,cats=[...new Set(questions.map(q=>q.c).filter(Boolean))];
  const skinOpts=sel=>Object.entries(SKINS).map(([k,v])=>`<option value="${k}" ${sel===k?'selected':''}>${esc(v.name.da)}</option>`).join('');
  return `<div class="sheet" role="dialog" aria-modal="true" aria-label="Rediger spørgsmål">
  <div class="sheethead"><h2><span class="emoji">${esc(cur.icon)}</span> ${esc(cur.name.da)} – spørgsmål</h2><button data-a="closeEditor">Gem og luk</button></div>
  ${cus?`<div class="tplmeta"><label>Ikon<input data-m="icon" value="${esc(cur.icon)}" class="qe"></label><label>Navn (dansk)<input data-m="da" value="${esc(cur.name.da)}"></label><label>Navn (engelsk)<input data-m="en" value="${esc(cur.name.en)}"></label><label>Standardudseende<select data-m="skin">${skinOpts(cur.skin)}</select></label></div>`:''}
  <p class="small">${questions.length} spørgsmål · ${all[0]} lette · ${all[1]} mellem · ${all[2]} svære · ${nInt} kan besvares af alle. Ændringer gemmes automatisk i denne browser. Quizzen spiller altid de lette først, så mellem og til sidst de svære. Fjern fluebenet i “Alle”, hvis spørgsmålet kræver kendskab til dansk kultur – så kommer det kun med, når der spilles “Kun dansk”.</p>
  <div class="qhead"><span>Emojis</span><span>Svar</span><span>Også godkendt</span><span>Kategori</span><span>Sværhed</span><span>Hint (dansk)</span><span>Hint (engelsk)</span><span>Alle</span><span></span></div>
  <div class="qlist">${questions.map((q,i)=>`<div class="qrow">
    <input class="qe" data-i="${i}" data-f="e" value="${esc(q.e)}" placeholder="🎬🍿" aria-label="Emojis">
    <input data-i="${i}" data-f="a" value="${esc(q.a)}" placeholder="Svar" aria-label="Svar">
    <input data-i="${i}" data-f="alt" value="${esc(q.alt)}" placeholder="Fx engelsk titel" aria-label="Også godkendt">
    <input data-i="${i}" data-f="c" value="${esc(q.c)}" list="cats" placeholder="Kategori" aria-label="Kategori">
    <select data-i="${i}" data-f="d" aria-label="Sværhed">${[1,2,3].map(d=>`<option value="${d}" ${+q.d===d?'selected':''}>${L.da.diff[d]}</option>`).join('')}</select>
    <input data-i="${i}" data-f="h" value="${esc(q.h)}" placeholder="Hint på dansk" aria-label="Hint på dansk">
    <input data-i="${i}" data-f="hEn" value="${esc(q.hEn)}" placeholder="Hint in English" aria-label="Hint på engelsk">
    <label class="qint"><input type="checkbox" data-i="${i}" data-f="int" ${q.int!==false?'checked':''}> Alle</label>
    <button class="x dark" data-a="qdel" data-i="${i}" aria-label="Slet spørgsmål">✕</button></div>`).join('')||'<p class="small">Ingen spørgsmål endnu – klik “Tilføj spørgsmål”.</p>'}</div>
  <datalist id="cats">${cats.map(c=>`<option value="${esc(c)}">`).join('')}</datalist>
  <div class="row"><button class="ok" data-a="qadd">+ Tilføj spørgsmål</button><button class="ghost dark" data-a="qio">Backup og eksport</button>
    ${cus?`<button class="ghost dark" data-a="tdel">${ui.delArm?'Klik igen for at slette emnet':'Slet emnet'}</button>`:`<button class="ghost dark" data-a="qreset">${ui.resetArm?'Klik igen for at gendanne':'Gendan standardspørgsmål'}</button>`}
    <button class="ghost dark" data-a="tnew">+ Nyt emne</button></div>
  ${ui.newTpl?`<div class="newtpl"><label>Ikon<input id="ntIcon" value="⭐" class="qe"></label><label>Navn<input id="ntName" placeholder="Fx Sport"></label><label>Start med<select id="ntFrom"><option value="">Tomt emne</option><option value="copy">Kopi af ${esc(cur.name.da)}</option></select></label><button class="ok" data-a="tcreate">Opret emne</button></div>`:''}
  ${ui.io?`<div class="io"><p class="small"><b>Backup:</b> Kopiér listen for at gemme spørgsmålene, eller indsæt en tidligere backup og klik “Indlæs fra tekst”.<br><b>Skabelonfil:</b> “Eksportér som skabelonfil” laver tekst, du kan indsætte i <code>templates/egne.js</code>, så emnet bliver en fast del af quizzen.</p>
  <textarea id="qjson" rows="9" spellcheck="false">${esc(JSON.stringify(questions,null,1))}</textarea>
  <div class="row"><button data-a="qcopy">Kopiér</button><button class="ok" data-a="qimport">Indlæs fra tekst</button><button class="ghost dark" data-a="qexport">Eksportér som skabelonfil</button><span class="small msg">${esc(ui.msg)}</span></div></div>`:''}
  </div>`;
}
function render(){
  applySkin();
  if(location.hash==='#svarark'){app.innerHTML=vKey();document.querySelector('.now')?.scrollIntoView({block:'center'});return}
  if(S.phase==='play'&&!S.game)S.phase='setup';
  app.innerHTML=S.phase==='play'?vPlay():S.phase==='end'?vEnd():vSetup();
  document.title=`${T().brand} · ${nm(tpl())}`;
  if(ui.flash)setTimeout(()=>{ui.flash=null},900);
}
function renderEditor(){modal.classList.toggle('open',ui.editor);modal.innerHTML=ui.editor?vEditor():''}
function switchTpl(id){S.settings.tpl=id;questions=qsOf(tpl());persist()}

/* ---------- handlinger ---------- */
const cur=()=>S.game.cur,pts=()=>PTS[S.game.qs[S.game.i].d]||1;
const H={
  addPlayer:()=>addFrom('pname'),
  addLate:()=>addFrom('late'),
  delPlayer:b=>act(()=>{S.players=S.players.filter(p=>p.id!==b.dataset.id)}),
  start,again:start,
  tpl:b=>{switchTpl(b.dataset.id);render()},
  lang:b=>{S.settings.lang=b.dataset.l==='en'?'en':'da';persist();render()},
  clearUsed:()=>act(()=>{S.used=[]}),
  pick:b=>{const c=cur();if(c.revealed||c.out.includes(b.dataset.id))return;act(()=>{c.active=c.active===b.dataset.id?null:b.dataset.id})},
  ok:()=>{const c=cur();if(!c.active||c.revealed)return;act(()=>{const p=P(c.active);p.score+=pts();c.winner=p.id;c.revealed=true;c.active=null;ui.flash=p.id})},
  bad:()=>{const c=cur();if(!c.active||c.revealed)return;act(()=>{const p=P(c.active);if(S.settings.minus)p.score-=1;c.out.push(p.id);c.active=null})},
  hint:()=>{const c=cur();if(c.hint||c.revealed)return;act(()=>{c.hint=true})},
  reveal:()=>{const c=cur();if(c.revealed)return;act(()=>{c.revealed=true;c.active=null})},
  next:()=>{if(!cur().revealed)return;act(()=>{const g=S.game,k=qkey(g.qs[g.i]);if(!S.used.includes(k))S.used.push(k);if(g.i<g.qs.length-1){g.i++;g.cur=newCur()}else S.phase='end'})},
  undo:()=>{const s=undo.pop();if(s){S=JSON.parse(s);persist();render()}},
  finish:()=>act(()=>{S.phase='end'}),
  toSetup:()=>{act(()=>{S.phase='setup';S.game=null});undo=[]},
  openEditor:()=>{ui.editor=true;ui.resetArm=ui.delArm=ui.newTpl=false;renderEditor()},
  closeEditor:()=>{ui.editor=false;ui.io=false;ui.newTpl=false;ui.msg='';renderEditor();render()},
  qadd:()=>{questions.push({d:1,int:true,c:'',cEn:'',e:'',a:'',alt:'',h:'',hEn:''});saveQ();renderEditor();const r=modal.querySelectorAll('.qrow .qe');r[r.length-1]?.focus()},
  qdel:b=>{questions.splice(+b.dataset.i,1);saveQ();renderEditor()},
  qio:()=>{ui.io=!ui.io;ui.msg='';renderEditor()},
  qreset:()=>{if(!ui.resetArm){ui.resetArm=true;renderEditor();return}drop(LS_Q(tpl().id));questions=qsOf(tpl());ui.resetArm=false;ui.msg='Standardspørgsmålene er gendannet.';renderEditor()},
  tnew:()=>{ui.newTpl=!ui.newTpl;renderEditor();document.getElementById('ntName')?.focus()},
  tcreate:()=>{const name=document.getElementById('ntName').value.trim();if(!name){document.getElementById('ntName').focus();return}
    const icon=document.getElementById('ntIcon').value.trim()||'⭐',copy=document.getElementById('ntFrom').value==='copy';
    const id='egen-'+uid(),src=tpl();custom.push({id,icon,name:{da:name,en:name},skin:copy?src.skin:'quiz',questions:[]});save(LS_C,custom);
    save(LS_Q(id),copy?clone(questions):[]);switchTpl(id);ui.newTpl=false;renderEditor()},
  tdel:()=>{if(!ui.delArm){ui.delArm=true;renderEditor();return}const id=tpl().id;custom=custom.filter(t=>t.id!==id);save(LS_C,custom);drop(LS_Q(id));ui.delArm=false;switchTpl(allTpl()[0]?.id||'');renderEditor()},
  qcopy:async()=>{const t=document.getElementById('qjson');try{await navigator.clipboard.writeText(t.value);ui.msg='Kopieret!'}catch(e){t.select();ui.msg='Markeret – tryk Ctrl+C for at kopiere.'}modal.querySelector('.msg').textContent=ui.msg},
  qexport:()=>{const c=tpl(),obj={id:isCustom(c.id)?c.id.replace(/^egen-/,'fast-'):c.id+'-kopi',icon:c.icon,name:c.name,skin:c.skin,questions};
    document.getElementById('qjson').value='QUIZ_TEMPLATES.push('+JSON.stringify(obj,null,1)+');\n';ui.msg='Kopiér teksten ind i templates/egne.js og genindlæs quizzen.';modal.querySelector('.msg').textContent=ui.msg},
  qimport:()=>{try{const arr=JSON.parse(document.getElementById('qjson').value);if(!Array.isArray(arr)||!arr.every(q=>q&&typeof q.e==='string'&&typeof q.a==='string'))throw 0;
    questions=arr.map(q=>({d:[1,2,3].includes(+q.d)?+q.d:1,int:q.int!==false,c:String(q.c||''),cEn:String(q.cEn||''),e:q.e,a:q.a,alt:String(q.alt||''),h:String(q.h||''),hEn:String(q.hEn||'')}));saveQ();ui.msg=`${questions.length} spørgsmål indlæst.`}
    catch(e){ui.msg='Teksten kunne ikke læses. Den skal være en liste af spørgsmål med mindst emojis (e) og svar (a).'}renderEditor()}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled&&H[b.dataset.a])H[b.dataset.a](b)});
document.addEventListener('input',e=>{const t=e.target,f=t.dataset.f,m=t.dataset.m;
  if(f&&t.dataset.i!=null){const q=questions[+t.dataset.i];if(q){q[f]=f==='d'?+t.value:f==='int'?t.checked:t.value;if(f==='c'&&!q.cEn)q.cEn='';saveQ()}}
  if(m){const c=custom.find(x=>x.id===tpl().id);if(!c)return;if(m==='icon')c.icon=t.value;else if(m==='skin')c.skin=t.value;else c.name[m]=t.value;save(LS_C,custom)}});
document.addEventListener('change',e=>{const t=e.target,k=t.dataset.s;if(!k)return;
  S.settings[k]=t.type==='checkbox'?t.checked:(k==='aud'||k==='skin')?t.value:Math.max(0,parseInt(t.value,10)||0);persist();render()});
document.addEventListener('keydown',e=>{
  const t=e.target;
  if(e.key==='Enter'&&(t.id==='pname'||t.id==='late')){e.preventDefault();addFrom(t.id);return}
  if(ui.editor){if(e.key==='Escape')H.closeEditor();return}
  if(/INPUT|TEXTAREA|SELECT/.test(t.tagName))return;
  if(S.phase!=='play'||location.hash==='#svarark')return;
  const k=e.key.toLowerCase();
  if((e.ctrlKey||e.metaKey)&&k==='z'){e.preventDefault();H.undo();return}
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(/^[1-9]$/.test(k)){const p=S.players[+k-1];if(p)H.pick({dataset:{id:p.id}})}
  else if(k==='r')H.ok();else if(k==='f')H.bad();else if(k==='h')H.hint();else if(k==='v')H.reveal();
  else if(k==='arrowright'||k===' '){e.preventDefault();H.next()}
});
/* svarark: følg med i det andet vindue */
let lastRaw=null;
const reload=raw=>{S=JSON.parse(raw);S.settings={...DEF_SET,...S.settings};custom=load(LS_C,[]);questions=qsOf(tpl());render()};
addEventListener('storage',e=>{if(e.key===LS_S&&e.newValue&&!ui.editor)reload(e.newValue)});
setInterval(()=>{if(location.hash!=='#svarark')return;try{const raw=localStorage.getItem(LS_S);if(raw&&raw!==lastRaw){lastRaw=raw;reload(raw)}}catch(e){}},1000);
addEventListener('hashchange',render);

/* ---------- baggrundseffekter ---------- */
const fx=(()=>{
  const cv=document.getElementById('fx'),cx=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let list=[],type='',cfg=null,run=false;
  const R=(a,b)=>a+Math.random()*(b-a);
  const size=()=>{cv.width=innerWidth*devicePixelRatio;cv.height=innerHeight*devicePixelRatio};
  addEventListener('resize',size);size();
  const make=()=>{const cols=cfg.colors||['#fff'],c=()=>cols[Math.floor(Math.random()*cols.length)];
    const n={snow:90,confetti:70,stars:110,bokeh:22,pixels:45,dust:60,bubbles:45}[type]||60;
    list=Array.from({length:n},()=>({x:Math.random(),y:Math.random(),w:R(0,6.28),c:c(),a:R(0,6.28),
      r:{snow:R(.7,2.9),confetti:R(2,4.5),stars:R(.6,1.8),bokeh:R(18,60),pixels:R(3,6),dust:R(.6,1.6),bubbles:R(1.5,5)}[type]||2,
      s:{snow:R(.0003,.0011),confetti:R(.0006,.0014),stars:0,bokeh:R(.00005,.0002),pixels:R(.0006,.0016),dust:R(.00005,.00025),bubbles:R(.0005,.0013)}[type]||.0005,
      o:{bokeh:R(.05,.14),dust:R(.15,.45),stars:R(.3,.9)}[type]??R(.4,.85)}))};
  const tick=()=>{if(!run)return;const W=cv.width,Hh=cv.height,d=devicePixelRatio;cx.clearRect(0,0,W,Hh);
    for(const p of list){
      if(type==='bubbles'){p.y-=p.s;if(p.y<-.02){p.y=1.02;p.x=Math.random()}}else if(type==='bokeh'||type==='dust'){p.y-=p.s;p.x+=Math.sin(p.w)*p.s*.6;if(p.y<-.1){p.y=1.1;p.x=Math.random()}}else{p.y+=p.s;if(p.y>1.02){p.y=-.02;p.x=Math.random()}}
      p.w+=type==='stars'?.03:.012;p.a+=.05;
      const x=(p.x+(type==='snow'||type==='bubbles'?Math.sin(p.w)*.01:0))*W,y=p.y*Hh,r=p.r*d;
      cx.globalAlpha=type==='stars'?p.o*(.45+.55*Math.sin(p.w)):p.o;
      if(type==='confetti'){cx.save();cx.translate(x,y);cx.rotate(p.a);cx.fillStyle=p.c;cx.fillRect(-r,-r*.45,r*2,r*.9);cx.restore()}
      else if(type==='pixels'){cx.fillStyle=p.c;const s=Math.round(r);cx.fillRect(Math.round(x/s)*s,Math.round(y/s)*s,s,s)}
      else if(type==='bubbles'){cx.strokeStyle=p.c;cx.lineWidth=1.2*d;cx.beginPath();cx.arc(x,y,r*d*.6,0,6.283);cx.stroke()}
      else{cx.fillStyle=p.c;cx.beginPath();cx.arc(x,y,r,0,6.283);cx.fill()}
    }
    requestAnimationFrame(tick)};
  return {set(c){if(!c||still){run=false;cx.clearRect(0,0,cv.width,cv.height);return}if(c.type===type&&cfg&&cfg.colors===c.colors)return;cfg=c;type=c.type;make();if(!run){run=true;tick()}}};
})();

if(!BUILTIN.length)app.innerHTML='<p style="padding:20vh 0;text-align:center">Ingen skabeloner fundet. Tjek at mappen <code>templates</code> ligger ved siden af index.html.</p>';
else render();
}
