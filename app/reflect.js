"use strict";
/* Four Lanes — Reflection, journal, emotional core, direction, memory page and the "I'm stuck" panel. Data lives in mind.js. */

const lakeArt=()=>`<svg class="ref-art" viewBox="0 0 320 90" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1" stroke-linejoin="round"><path d="M0 62 L48 30 L70 44 L104 14 L140 46 L162 34 L206 60"/><path d="M150 62 L196 24 L222 40 L250 18 L290 50 L320 40"/><path d="M96 22 l8-8 8 9 M244 24 l6-6 7 8" stroke-width=".8"/><path d="M0 66 H320" /><path d="M20 72 H90 M120 72 H210 M232 72 H300 M48 78 H150 M178 78 H262 M80 84 H200" stroke-width=".6" opacity=".7"/></g></svg>`;
const notebookArt=()=>`<svg class="ref-art sm" viewBox="0 0 120 60" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1"><path d="M10 10 h44 q6 0 6 6 v34 q0-5-6-5 H10z M110 10 H66 q-6 0-6 6 v34 q0-5 6-5 h44z"/><path d="M18 20h30M18 27h30M18 34h24M72 20h30M72 27h30M72 34h20" stroke-width=".6"/></g></svg>`;
const letterArt=()=>`<svg class="ref-art sm" viewBox="0 0 120 60" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1"><rect x="14" y="10" width="80" height="44" rx="2"/><path d="M14 12 L54 38 L94 12"/><path d="M98 16 q8 10 2 26" stroke-width=".7"/><path d="M24 48 h22" stroke-width=".6"/></g></svg>`;
const refBack=()=>`<button class="lnk ref-back" data-act="ref-sec" data-v="">← Reflection</button>`;
ACT["ref-sec"]=el=>{ui.refSec=el.dataset.v||null;if(el.dataset.key)ui.coreKey=el.dataset.key;ui.goalsTab="reflection";if(ui.route.view!=="goals")ui.route={view:"goals"};saveUi();render();window.scrollTo(0,0);};
function goReflect(sec,extra){ui.goalsTab="reflection";ui.refSec=sec;Object.assign(ui,extra||{});go({view:"goals"});}

/* ---------- Reflection home ---------- */
function viewReflection(){
  if(ui.refSec==="journal")return viewJournal();
  if(ui.refSec==="direction")return viewDirection();
  if(ui.refSec==="core"&&ui.coreKey)return viewCore(ui.coreKey);
  if(ui.refSec==="ikigai")return viewIkigai();
  if(ui.refSec==="future")return viewFuture();
  if(ui.refSec==="letters")return viewLetters();
  const ok=mindOk(), d=M.direction, ents=journalList().slice(0,3), cores=Object.keys(M.C).filter(k=>coreTitle(k));
  const gs=activeGoals(), byState=k=>gs.filter(g=>goalState(g)===k);
  const sec=(k,title,body,short)=>`<details class="ref-sec" ${ui.expanded["ref-"+k]===false?"":"open"} data-tg="ref-${k}"><summary><h3>${title}</h3>${short||""}</summary><div class="ref-body">${body}</div></details>`;
  return `<div class="reflect">
    ${mindBlocker()}
    <div class="ref-top"><button class="btn primary" data-act="j-new" ${ok?"":"disabled"}>Write in your journal</button><button class="btn" data-act="stuck-open">I'm stuck</button><span class="js-mstat mstat" data-s="ok">${mStatusText()}</span></div>
    ${sec("direction","My direction",`<div class="dir-card">${lakeArt()}${d.text?`<blockquote class="dir-q">${esc(d.text)}</blockquote>`:`<p class="muted">What kind of life are you trying to build? Write it in your own words, or answer a few questions and let Claude draft one for you to edit.</p>`}
        <div class="row-btns"><button class="btn sm" data-act="ref-sec" data-v="direction" ${ok?"":"disabled"}>${d.text?"Revisit":"Write my direction"}</button>${d.versions&&d.versions.length?`<span class="muted small">${plural(d.versions.length,"earlier version")}</span>`:""}</div></div>`,`<button class="lnk sm" data-act="ref-sec" data-v="direction">Open</button>`)}
    ${sec("priorities","Current priorities",gs.length?GOAL_STATES.map(([k,l])=>{const list=byState(k);return list.length?`<div class="prio-grp"><h4>${l} <small>${list.length}</small></h4>${list.map(g=>`<div class="prio-row"><button class="lnk" data-act="goal-open" data-id="${g.id}">${esc(g.title)}</button>${goalStateSeg(g)}</div>`).join("")}</div>`:"";}).join("")+prioOverload():`<p class="muted">No goals yet. Add one in Overview; a title is enough.</p>`,`<button class="lnk sm" data-act="goals-tab" data-v="overview">All goals</button>`)}
    ${sec("core","Emotional core",`${notebookArt()}<p class="muted small">Why a goal or project matters to you, what scares you about it, and what to read when you want to quit. Private, and nothing is required.</p>
        ${cores.length?`<div class="core-list">${cores.map(k=>`<button class="core-li" data-act="ref-sec" data-v="core" data-key="${k}"><b>${esc(coreTitle(k))}</b><small>${M.C[k].updated?"edited "+fmt(iso(new Date(M.C[k].updated))):""}</small></button>`).join("")}</div>`:""}
        <label class="inline">Open the emotional core for <select data-ch="core-pick" ${ok?"":"disabled"}><option value="">Choose a goal or project…</option>${coreOptions()}</select></label>`)}
    ${sec("ikigai","Ikigai map",`<div class="ik-mini">${ikSvg(true)}<div><p class="muted small">What you love, what you're good at, what could help others, what could pay. Look for overlaps and turn them into small experiments.</p><p class="small">${M.ikigai.items.length?`${plural(M.ikigai.items.length,"entry").replace("entrys","entries")} · ${plural(M.ikigai.links.length,"connection")}`:""}</p><button class="btn sm" data-act="ref-sec" data-v="ikigai" ${ok?"":"disabled"}>${M.ikigai.items.length?"Open the map":"Start the map"}</button></div></div>`,`<button class="lnk sm" data-act="ref-sec" data-v="ikigai">Open</button>`)}
    ${sec("future","An ordinary Tuesday",`<p class="muted small">An ordinary day in a life you'd want, 1 to 10 years out. Keep as many versions as you like.</p>${M.futures.list.slice(0,3).map(x=>`<button class="core-li" data-act="fut-go" data-id="${x.id}"><b>${esc(x.title||"Untitled future")}</b><small>${x.horizon} year${x.horizon>1?"s":""} out</small></button>`).join("")}<div class="row-btns"><button class="btn sm" data-act="ref-sec" data-v="future" ${ok?"":"disabled"}>${M.futures.list.length?"All futures":"Imagine one"}</button></div>`,`<button class="lnk sm" data-act="ref-sec" data-v="future">Open</button>`)}
    ${sec("letters","Letters to myself",`${letterArt()}<p class="muted small">Messages for specific moments: when you feel behind, want to quit, or forget why you started. Shown exactly as you wrote them.</p><p class="small">${M.letters.list.length?plural(M.letters.list.length,"letter")+(M.letters.list.some(sealed)?` · ${M.letters.list.filter(sealed).length} sealed`:""):""}</p><div class="row-btns"><button class="btn sm" data-act="ref-sec" data-v="letters" ${ok?"":"disabled"}>${M.letters.list.length?"Open letters":"Write the first one"}</button></div>`,`<button class="lnk sm" data-act="ref-sec" data-v="letters">Open</button>`)}
    ${sec("journal","Reflection journal",`${ents.length?ents.map(e=>`<button class="j-li" data-act="j-open" data-id="${e.id}"><span class="j-d">${fmt(e.date||today())}</span><span class="j-x">${esc(e.title||clip(e.text,90)||"Empty entry")}</span>${e.analysis?`<span class="tag-ai">AI</span>`:""}</button>`).join(""):`<p class="muted">Open it, write, done. It saves as you type. No moods, tags or forms.</p>`}
        <div class="row-btns"><button class="btn sm" data-act="j-new" ${ok?"":"disabled"}>New entry</button>${journalList().length?`<button class="btn sm" data-act="ref-sec" data-v="journal">All entries · ${journalList().length}</button>`:""}</div>`,`<button class="lnk sm" data-act="ref-sec" data-v="journal">Open</button>`)}
    <div class="ref-next"><span class="eyebrow">Also</span><button class="lnk" data-act="mo-go">Monthly review →</button></div>
  </div>`;
}
document.addEventListener("toggle",ev=>{const d=ev.target;if(d.dataset&&d.dataset.tg){ui.expanded[d.dataset.tg]=d.open;saveUi();}},true);
function coreOptions(){
  const gs=activeGoals().map(g=>`<option value="g-${g.id}">Goal · ${esc(g.title)}</option>`).join("");
  const fs=FOLD().filter(f=>!f.archived&&f.kind!=="semester"&&fPath(f.id).length<=3).map(f=>`<option value="f-${f.id}">${esc(fPathLabel(f.id))}</option>`).join("");
  return `<optgroup label="Goals">${gs}</optgroup><optgroup label="Projects & folders">${fs}</optgroup>`;
}
CH["core-pick"]=el=>{if(!el.value)return;ui.coreKey=el.value;ui.refSec="core";saveUi();render();window.scrollTo(0,0);};
function coreTitle(k){if(k.startsWith("g-")){const g=S.goals.items.find(x=>x.id===k.slice(2));return g?g.title:"";}if(k.startsWith("f-")){const f=fById(k.slice(2));return f?fPathLabel(f.id):"";}return "";}
ACT["core-open"]=el=>goReflect("core",{coreKey:el.dataset.key});

/* ---------- priority states ---------- */
function goalStateSeg(g){const st=goalState(g);
  return `<span class="gstate" role="group" aria-label="Planning state for ${esc(g.title)}">${GOAL_STATES.map(([k,l])=>`<button data-act="goal-state" data-id="${g.id}" data-v="${k}" aria-pressed="${st===k}" title="${k==="priority"?"Gets the biggest share of time":k==="maintain"?"Kept alive with small, low-pressure steps":"Left out of suggestions until you bring it back"}">${l}</button>`).join("")}</span>`;}
ACT["goal-state"]=el=>{const v=el.dataset.v;goalUpd(el.dataset.id,g=>{g.state=v;if(v!=="paused")g.pausedUntil=null;},"goal state");
  toast(v==="paused"?"Paused. It's out of automatic suggestions and won't show as behind.":v==="priority"?"Marked Priority. Its tasks get planned first.":"Set to Maintain.");};
function prioOverload(){
  const pri=activeGoals().filter(g=>goalState(g)==="priority"); if(pri.length<=3&&!ui.prioAI)return "";
  const wk=mondayOf(today()), lc=learnedCapacity(wk), cap=lc?lc.actual:getPlan(wk).capacity||S.config.capacity;
  const r=ui.prioAI;
  return `<div class="notice prio-n"><p><b>${plural(pri.length,"goal")} marked Priority.</b> ${lc?`You've actually logged about ${h(cap)} a week lately`:`Your weekly budget is ${h(cap)}`}, so each gets roughly ${h(cap/Math.max(1,pri.length))} a week at most. When everything is a priority, nothing is.</p>
    ${r&&r.busy?`<p class="muted">Claude is looking at the trade-offs…</p>`:r&&r.err?`<p class="warn small">${esc(r.err)}</p>`:r&&r.res?`<div class="prio-ai"><p>${esc(r.res.summary)}</p>${r.res.moves.map(m=>{const g=S.goals.items.find(x=>x.id===m.id);return g?`<div class="prio-mv"><span><b>${esc(g.title)}</b> → ${m.to==="paused"?"Paused":"Maintain"}: ${esc(m.why)}</span>${goalState(g)===m.to?`<span class="muted small">done</span>`:`<button class="btn xs" data-act="goal-state" data-id="${g.id}" data-v="${m.to}">Set to ${m.to==="paused"?"Paused":"Maintain"}</button>`}</div>`:"";}).join("")}${r.res.cost?`<p class="muted small">${esc(r.res.cost)}</p>`:""}<p class="muted small"><span class="tag-ai">AI</span> Suggestions only. Nothing changes unless you press a button.</p></div>`:
    `<button class="btn sm" data-act="prio-ai">Ask Claude what to trade off</button>`}</div>`;
}
ACT["prio-ai"]=async()=>{
  const gs=activeGoals(), wk=mondayOf(today()), lc=learnedCapacity(wk);
  ui.prioAI={busy:true};render();
  const dls=allDeadlines().filter(d=>d.official&&d.date>=today()&&daysBetween(today(),d.date)<=60).slice(0,12);
  const mems=memRelevant(gs.map(g=>g.title+" "+(g.why||"")).join(" "),{cats:["values","goals","temporary","prefs"],k:6});
  const prompt=[MIND_VOICE,"","Task: too many goals are marked Priority for the time available. Suggest realistic trade-offs. Explain what would get less attention. Never suggest pausing something with an official deadline in the next 30 days.",
    `Return only JSON: {"summary":str (2-3 sentences, with numbers),"moves":[{"id":goal id,"to":"maintain"|"paused","why":str}] (only goals currently Priority, max 3),"cost":str (what they give up by keeping all of them, 1 sentence)}`,
    `<data name="capacity">Weekly budget ${h(getPlan(wk).capacity||S.config.capacity)}.${lc?` Recently logged on average ${h(lc.actual)} per week.`:""}</data>`,
    "<data name=\"goals\">",...gs.map(g=>`[${g.id}] `+goalCtxLine(g).slice(2)),"</data>",
    dls.length?"<data name=\"official_deadlines\">"+dls.map(d=>`${d.date} ${dataSafe(d.title)} (${dataSafe(fLabel(d.folder))})`).join("\n")+"</data>":"",
    mems.length?"<data name=\"approved_memories\">"+mems.map(memLine).join("\n")+"</data>":""].join("\n");
  try{const r=await mindAI(prompt);const ids=new Set(gs.filter(g=>goalState(g)==="priority").map(g=>g.id));
    ui.prioAI={res:{summary:str(r&&r.summary,500)||"No clear trade-off found.",moves:arr(r&&r.moves,3).filter(m=>m&&ids.has(m.id)&&["maintain","paused"].includes(m.to)).map(m=>({id:m.id,to:m.to,why:str(m.why,200)})),cost:str(r&&r.cost,240)}};
    memMarkUsed(mems.map(m=>m.id),"Priority trade-offs");}
  catch(e){ui.prioAI={err:aiErrText(e)};}
  render();
};

/* ---------- journal ---------- */
function journalList(){return Object.values(M.J).filter(e=>e&&e.id).sort((a,b)=>(b.pinned?1:0)-(a.pinned?1:0)||String(b.date||"").localeCompare(String(a.date||""))||(b.created||0)-(a.created||0));}
const J_PROMPTS=["What took more energy than it should have this week?","What did I avoid today, and what was I avoiding about it?","When did I lose track of time recently? What was I doing?","What am I doing because I think I should?","What would make tomorrow 10% easier?","What did I learn about how I work?","What's one thing I'd tell myself from a month ago?","What am I looking forward to, honestly?"];
ACT["j-new"]=el=>{
  if(!mindOk()){goReflect(null);toast("Private storage isn't available here.");return;}
  const id="j"+uid(), link=el&&el.dataset||{};
  M.J[id]={id,title:"",text:"",date:today(),folder:link.folder||null,goal:link.goal||null,pinned:false,private:false,done:false,created:Date.now(),updated:Date.now()};
  goReflect("journal",{jId:id});
  setTimeout(()=>{const t=document.querySelector(".jr-text");if(t)t.focus();},40);
};
ACT["j-open"]=el=>{const prev=ui.jId;ui.jId=el.dataset.id;jDropEmpty(prev);goReflect("journal",{jId:el.dataset.id});};
ACT["j-list"]=()=>{const prev=ui.jId;ui.jId=null;jDropEmpty(prev);saveUi();render();};
function jDropEmpty(id){const e=id&&M.J[id];if(e&&e.id!==ui.jId&&!(e.text||"").trim()&&!(e.title||"").trim()){delete M.J[id];if(mindOk())mSave("j-"+id);}}
function viewJournal(){
  const list=journalList(), q=(ui.jQ||"").toLowerCase(), shown=q?list.filter(e=>((e.title||"")+" "+e.text).toLowerCase().includes(q)):list, e=ui.jId&&M.J[ui.jId];
  return `<div class="reflect journal ${e?"has-ed":""}">${refBack()}${mindBlocker()}
    <div class="j-wrap"><aside class="j-side"><div class="j-sh"><button class="btn sm primary" data-act="j-new" ${mindOk()?"":"disabled"}>New entry</button><input type="search" placeholder="Search entries" value="${esc(ui.jQ||"")}" data-in="j-q" data-fk="j-q"></div>
      ${shown.map(x=>`<button class="j-li ${x.id===ui.jId?"act":""}" data-act="j-open" data-id="${x.id}"><span class="j-d">${x.pinned?"📌 ":""}${fmt(x.date||today())}</span><span class="j-x">${esc(x.title||clip(x.text,80)||"Empty entry")}</span>${x.private?`<span class="muted small" title="Private from AI">🔒</span>`:x.analysis?`<span class="tag-ai">AI</span>`:""}</button>`).join("")||`<p class="muted small">${q?"No entries match.":"No entries yet."}</p>`}</aside>
      <section class="j-main">${e?journalEditor(e):`<div class="j-empty">${notebookArt()}<p class="muted">Pick an entry or start a new one.</p></div>`}</section></div></div>`;
}
INP["j-q"]=el=>{ui.jQ=el.value;render();};
function linkOptions(e){const v=e.goal?"g:"+e.goal:e.folder?"f:"+e.folder:"";
  return `<option value="">Not linked</option><optgroup label="Goals">${activeGoals().map(g=>`<option value="g:${g.id}" ${v==="g:"+g.id?"selected":""}>${esc(g.title)}</option>`).join("")}</optgroup><optgroup label="Projects">${FOLD().filter(f=>!f.archived&&f.kind!=="semester").map(f=>`<option value="f:${f.id}" ${v==="f:"+f.id?"selected":""}>${esc(fPathLabel(f.id))}</option>`).join("")}</optgroup>`;}
function journalEditor(e){
  const ok=mindOk(), busy=ui.anBusy===e.id, err=ui.anErr&&ui.anErr.id===e.id?ui.anErr.text:"";
  return `<article class="jr"><button class="lnk only-m" data-act="j-list">← All entries</button>
    <div class="jr-meta"><input class="jr-title" placeholder="Untitled" value="${esc(e.title||"")}" data-in="j-f" data-f="title" data-id="${e.id}" data-fk="jr-title" ${ok?"":"disabled"} aria-label="Title (optional)"><input type="date" class="sm" value="${e.date||""}" data-ch="j-f" data-f="date" data-id="${e.id}" aria-label="Date"><span class="js-mstat mstat" data-s="ok">${mStatusText()}</span></div>
    <textarea class="jr-text" data-in="j-text" data-id="${e.id}" data-fk="jr-text" placeholder="Write. It saves as you go." ${ok?"":"disabled"}>${esc(e.text||"")}</textarea>
    <details class="jr-prompts"><summary>Need a prompt?</summary>${J_PROMPTS.map(p=>`<button class="fchip" data-act="j-prompt" data-id="${e.id}" data-v="${esc(p)}">${esc(p)}</button>`).join("")}</details>
    <div class="jr-bar">
      <select class="sm" data-ch="j-f" data-f="link" data-id="${e.id}" aria-label="Link to a goal or project">${linkOptions(e)}</select>
      <button class="btn xs" data-act="j-tg" data-f="pinned" data-id="${e.id}" aria-pressed="${!!e.pinned}">📌 ${e.pinned?"Pinned":"Pin"}</button>
      <button class="btn xs" data-act="j-tg" data-f="private" data-id="${e.id}" aria-pressed="${!!e.private}" title="Private entries are never sent to Claude">🔒 ${e.private?"Private from AI":"Keep from AI"}</button>
      <button class="btn xs" data-act="j-sel" data-v="task" data-id="${e.id}" title="Select text in the entry first">Selection → task</button>
      <button class="btn xs" data-act="j-sel" data-v="memory" data-id="${e.id}" title="Select text in the entry first">Selection → memory</button>
      <span class="grow"></span>
      <button class="ib" data-act="j-del" data-id="${e.id}" aria-label="Delete entry" title="Delete entry">🗑</button></div>
    ${ui.memDraft&&ui.memDraft.src&&ui.memDraft.src.id===e.id?memForm():""}
    <div class="jr-done">${e.done?`<span class="muted small">Finished ${e.doneAt?fmt(iso(new Date(e.doneAt))):""}</span>`:`<button class="btn sm" data-act="j-finish" data-id="${e.id}" ${ok?"":"disabled"}>Finish entry</button><span class="muted small">${M.settings.autoAnalyze&&!e.private?"Claude reads it when you finish.":"Drafts are never analyzed on their own."}</span>`}
      ${e.private?`<span class="muted small">🔒 Not sent to Claude.</span>`:`<button class="btn sm" data-act="j-analyze" data-id="${e.id}" ${busy||!ok?"disabled":""}>${busy?"Claude is reading…":e.analysis?"Analyze again":"Ask Claude to analyze"}</button>`}</div>
    ${err?`<p class="warn small">${esc(err)}</p>`:""}
    ${e.analysis&&!e.private?analysisView(e):""}
  </article>`;
}
function jUpd(id,fn){const e=M.J[id];if(!e||!mindOk())return null;fn(e);e.updated=Date.now();mSave("j-"+id);return e;}
INP["j-text"]=el=>jUpd(el.dataset.id,e=>{e.text=el.value;});
INP["j-f"]=el=>jUpd(el.dataset.id,e=>{e[el.dataset.f]=el.value;});
CH["j-f"]=el=>{const f=el.dataset.f;jUpd(el.dataset.id,e=>{if(f==="link"){const [k,v]=(el.value||":").split(":");e.goal=k==="g"?v:null;e.folder=k==="f"?v:(k==="g"?((S.goals.items.find(g=>g.id===v)||{}).folder||null):null);}else e[f]=el.value;});render();};
ACT["j-tg"]=el=>{jUpd(el.dataset.id,e=>{e[el.dataset.f]=!e[el.dataset.f];});render();};
ACT["j-prompt"]=el=>{const ta=document.querySelector(".jr-text");jUpd(el.dataset.id,e=>{e.text=(e.text?e.text.replace(/\s*$/,"")+"\n\n":"")+el.dataset.v+"\n";if(!e.title)e.title=el.dataset.v;});render();setTimeout(()=>{const t=document.querySelector(".jr-text");if(t){t.focus();t.selectionStart=t.selectionEnd=t.value.length;}},30);};
ACT["j-finish"]=el=>{const e=jUpd(el.dataset.id,x=>{x.done=true;x.doneAt=Date.now();});render();if(e&&M.settings.autoAnalyze&&!e.private)analyzeEntry(e.id,true);};
ACT["j-analyze"]=el=>analyzeEntry(el.dataset.id,false);
ACT["j-sel"]=el=>{const ta=document.querySelector(".jr-text"),e=M.J[el.dataset.id];if(!ta||!e)return;
  const sel=ta.value.slice(ta.selectionStart,ta.selectionEnd).trim(); if(!sel){toast("Select some text in the entry first.");return;}
  if(el.dataset.v==="task"){const t=addTask({text:clip(sel,200),folder:e.folder||null});if(t)toastUndo("Task added"+(e.folder?" to "+fLabel(e.folder):" to Inbox")+".");return;}
  ui.memDraft={text:clip(sel,280),cat:"lessons",origin:"stated",src:{type:"journal",id:e.id,label:e.title||fmt(e.date||today())},folders:e.folder?[e.folder]:[],goals:e.goal?[e.goal]:[]};render();};
ACT["j-del"]=el=>{const e=M.J[el.dataset.id];if(!e)return;
  const mems=M.memory.items.filter(m=>m.src&&m.src.type==="journal"&&m.src.id===e.id);
  confirmBox("Delete this entry?",`“${clip(e.title||e.text,80)||"Empty entry"}” will be removed from your account.`,"Delete",()=>{
    delete M.J[e.id];mSave("j-"+e.id);mindTrash={kind:"entry",entry:e,mems:[]};ui.jId=null;saveUi();render();
    if(!mems.length){toast("Entry deleted.",{act:"mind-undo",label:"Undo"});return;}
    setTimeout(()=>confirmBox(`Also delete ${plural(mems.length,"memory").replace("memorys","memories")} that came from it?`,mems.map(m=>"• "+m.text).join("  "),"Delete them too",()=>{
      M.memory.items=M.memory.items.filter(m=>!mems.includes(m));mSave("memory");if(mindTrash&&mindTrash.entry===e)mindTrash.mems=mems;render();
      toast(`Entry and ${plural(mems.length,"memory").replace("memorys","memories")} deleted.`,{act:"mind-undo",label:"Undo"});}),40);});};
function analysisView(e){
  const a=e.analysis, r=a.r||{}, stale=a.hash!==entryHash(e), BASIS={written:"You wrote",across:"Across entries",interpretation:"Interpretation"};
  const entLink=id=>M.J[id]?`<button class="lnk sm" data-act="j-open" data-id="${id}">${esc(M.J[id].title||fmt(M.J[id].date||today()))}</button>`:"";
  return `<section class="an"><details open><summary><span class="tag-ai">AI</span> Claude's reading <small class="muted">${new Date(a.at).toLocaleDateString("en-GB",{day:"numeric",month:"short"})}</small></summary>
    ${stale?`<p class="muted small">You've edited the entry since this was written.</p>`:""}
    ${!r.enough?`<p class="muted">Not enough here to say anything real yet. That's fine; not every entry needs a reading.</p>`:""}
    ${r.noticed&&r.noticed.length?`<h4>What I noticed</h4><ul class="an-l">${r.noticed.map(n=>`<li><span class="basis b-${n.basis}">${BASIS[n.basis]}</span> ${esc(n.text)}</li>`).join("")}</ul>`:""}
    ${r.pattern?`<h4>A possible pattern</h4><p>${esc(r.pattern.text)}</p>${r.pattern.entries.length?`<p class="muted small">Seen in: ${r.pattern.entries.map(entLink).join(", ")}</p>`:`<p class="muted small">Tentative: based on this entry alone.</p>`}`:""}
    ${r.question?`<h4>Something worth questioning</h4><p class="an-q">${esc(r.question)}</p>`:""}
    ${r.try&&r.try.length?`<h4>What you could try</h4>${r.try.map((t,i)=>`<div class="an-try"><span>${esc(t)}</span><button class="btn xs" data-act="an-task" data-id="${e.id}" data-i="${i}">+ Task</button></div>`).join("")}`:""}
    ${r.memories&&r.memories.length?`<h4>Suggested memories</h4><p class="muted small">Nothing is remembered unless you save it.</p>${r.memories.map((m,i)=>memProposal(e,m,i)).join("")}`:""}
    <p class="muted small an-src">Based on this entry${a.used.entries.length?`, ${plural(a.used.entries.length,"earlier entry").replace("entrys","entries")} (${a.used.entries.map(entLink).join(", ")})`:""}${a.used.memories.length?` and ${plural(a.used.memories.length,"saved memory").replace("memorys","memories")}`:""}. Private entries are never included.</p>
  </details></section>`;
}
function memProposal(e,m,i,h){const H=h?` data-h="${h}"`:"";
  if(m.status==="saved")return `<div class="memp done"><span>✓ Saved: ${esc(m.text)}</span></div>`;
  if(m.status==="dismissed"||m.status==="blocked")return "";
  const up=m.updates&&memById(m.updates);
  return `<div class="memp"><textarea rows="2" data-in="memp-t" data-id="${e.id}" data-i="${i}"${H}>${esc(m.text)}</textarea>
    <div class="memp-m"><select class="sm" data-ch="memp-c" data-id="${e.id}" data-i="${i}"${H}>${MEM_CATS.map(([k,l])=>`<option value="${k}" ${m.category===k?"selected":""}>${l}</option>`).join("")}</select>
      <span class="badge">${m.origin==="stated"?"You said this":"Interpretation"}</span><span class="badge">${m.confidence} confidence</span>${m.term==="temp"?`<span class="badge">Temporary${m.review?" · review "+fmt(m.review):""}</span>`:""}${m.sensitive?`<span class="badge warn-b">Sensitive</span>`:""}</div>
    ${up?`<p class="muted small">Updates an existing memory: “${esc(up.text)}”</p>`:""}${m.evidence?`<p class="muted small">Because: ${esc(m.evidence)}</p>`:""}
    <div class="row-btns"><button class="btn xs primary" data-act="memp-save" data-id="${e.id}" data-i="${i}"${H}>${up?"Update memory":"Save"}</button><button class="btn xs" data-act="memp-x" data-id="${e.id}" data-i="${i}" data-v="dismissed"${H}>Dismiss</button><button class="btn xs" data-act="memp-x" data-id="${e.id}" data-i="${i}" data-v="blocked"${H} title="Dismiss and don't suggest this again">Don't remember this</button></div></div>`;
}
// proposals live on a journal entry, or (data-h="w:<week>") on a weekly review
const mpDoc=el=>el.dataset.h&&el.dataset.h.startsWith("w:")?"w-"+el.dataset.h.slice(2):"j-"+el.dataset.id;
const mprop=(el)=>{if(el.dataset.h&&el.dataset.h.startsWith("w:")){const w=M.W[el.dataset.h.slice(2)];return w&&w.ai&&w.ai.r.memories[Number(el.dataset.i)];}const e=M.J[el.dataset.id];return e&&e.analysis&&e.analysis.r.memories[Number(el.dataset.i)];};
INP["memp-t"]=el=>{const m=mprop(el);if(m){m.text=el.value;mSave(mpDoc(el));}};
CH["memp-c"]=el=>{const m=mprop(el);if(m){m.category=el.value;mSave(mpDoc(el));}};
ACT["memp-save"]=el=>{const wk=el.dataset.h&&el.dataset.h.startsWith("w:")?el.dataset.h.slice(2):null;const e=wk?{id:wk,title:"Week of "+fmt(wk),folder:null,goal:null,date:wk}:M.J[el.dataset.id],m=mprop(el);if(!e||!m||!mindOk())return;
  const up=m.updates&&memById(m.updates);
  if(up){up.history=[{text:up.text,at:today()}].concat(up.history||[]).slice(0,5);up.text=clip(m.text,280);up.cat=m.category;up.confirmed=today();up.evidence=m.evidence||up.evidence;up.approved=true;mSave("memory");}
  else{const n=memAdd({text:m.text,cat:m.category,origin:m.origin,confidence:m.confidence,term:m.term,review:m.review,sensitive:m.sensitive,evidence:m.evidence,src:wk?{type:"review",id:wk,label:"Weekly review "+fmt(wk)}:{type:"journal",id:e.id,label:e.title||fmt(e.date||today())},folders:e.folder?[e.folder]:[],goals:e.goal?[e.goal]:[]});if(!n)return;}
  m.status="saved";mSave(mpDoc(el));render();toast(up?"Memory updated.":"Saved to memory.");};
ACT["memp-x"]=el=>{const m=mprop(el);if(!m)return;m.status=el.dataset.v;if(el.dataset.v==="blocked"){M.memory.blocked=(M.memory.blocked||[]).concat({text:m.text,at:today()});mSave("memory");}mSave(mpDoc(el));render();};
ACT["an-task"]=el=>{const e=M.J[el.dataset.id];const t=e&&e.analysis.r.try[Number(el.dataset.i)];if(!t)return;const x=addTask({text:clip(t,200),folder:e.folder||null});if(x)toastUndo("Task added.");};

/* ---------- memory form + page ---------- */
function memForm(){const d=ui.memDraft;
  return `<div class="memf"><h4>${d.src&&d.src.type==="journal"?"Remember this":"Add a memory"}</h4><textarea rows="2" id="mf-t" data-fk="mf-t" placeholder="One sentence, e.g. “I start studying more easily with a 5-question quiz.”">${esc(d.text||"")}</textarea>
    <div class="memp-m"><select class="sm" id="mf-c">${MEM_CATS.map(([k,l])=>`<option value="${k}" ${d.cat===k?"selected":""}>${l}</option>`).join("")}</select>
      <select class="sm" id="mf-term"><option value="long">Long-term</option><option value="temp" ${d.term==="temp"?"selected":""}>Temporary</option></select>
      <label class="inline small">Review on <input type="date" class="sm" id="mf-r" value="${d.review||""}"></label>
      <select class="sm" id="mf-f"><option value="">No project</option>${FOLD().filter(f=>!f.archived).map(f=>`<option value="${f.id}" ${(d.folders||[])[0]===f.id?"selected":""}>${esc(fPathLabel(f.id))}</option>`).join("")}</select></div>
    <div class="row-btns"><button class="btn xs primary" data-act="mf-save">Save memory</button><button class="btn xs" data-act="mf-cancel">Cancel</button></div></div>`;}
ACT["mf-cancel"]=()=>{ui.memDraft=null;render();};
ACT["mf-save"]=()=>{const d=ui.memDraft||{},t=document.getElementById("mf-t").value.trim();if(!t){toast("Write the memory first.");return;}
  const f=document.getElementById("mf-f").value;
  const m=memAdd({text:t,cat:document.getElementById("mf-c").value,term:document.getElementById("mf-term").value,review:document.getElementById("mf-r").value||null,origin:"stated",confidence:"high",src:d.src||{type:"manual"},folders:f?[f]:[],goals:d.goals||[]});
  if(!m)return; const dup=memSimilar(m.text,m.id);
  ui.memDraft=null;render();toast(dup?`Saved. It looks similar to “${clip(dup.text,60)}”; merge them in Memory if they're the same.`:"Saved to memory.");};
ACT["mem-new"]=()=>{if(!mindOk())return;ui.memDraft={text:"",cat:"prefs"};render();setTimeout(()=>{const t=document.getElementById("mf-t");if(t)t.focus();},30);};
function srcLabel(m){const s=m.src||{};if(s.type==="journal")return M.J[s.id]?`<button class="lnk sm" data-act="j-open" data-id="${s.id}">Journal · ${esc(s.label||"entry")}</button>`:`<span class="muted">Journal entry (deleted)</span>`;
  if(s.type==="core")return `<button class="lnk sm" data-act="core-open" data-key="${s.id}">Emotional core · ${esc(coreTitle(s.id)||s.label||"")}</button>`;
  if(s.type==="direction")return `<button class="lnk sm" data-act="ref-sec" data-v="direction">My direction</button>`;
  if(s.type==="review")return `<button class="lnk sm" data-act="rv-open" data-wk="${s.id}">${esc(s.label||"Weekly review")}</button>`;
  if(s.type==="import")return "Imported"; return "Added by you";}
function viewMemory(){
  const ok=mindOk(), q=(ui.memQ||"").toLowerCase(), cat=ui.memCat||"", fid=ui.memF||"";
  let items=M.memory.items.filter(m=>(!cat||m.cat===cat)&&(!fid||(m.folders||[]).some(f=>fPath(f).some(p=>p.id===fid)))&&(!q||(m.text+" "+(m.evidence||"")).toLowerCase().includes(q)));
  const pending=items.filter(m=>m.approved===false), rest=items.filter(m=>m.approved!==false);
  const groups=MEM_CATS.map(([k,l])=>[k,l,rest.filter(m=>m.cat===k)]).filter(g=>g[2].length);
  const usedF=[...new Set(M.memory.items.flatMap(m=>m.folders||[]))].filter(f=>fById(f));
  return `<div class="reflect memory">${mindBlocker()}
    <div class="mem-head">${lakeArt().replace('class="ref-art"','class="ref-art arch"')}<p class="lede">What Four Lanes remembers about how you work. Claude only sees the few memories relevant to each request, never the whole list, and never anything you disable, reject or delete.</p></div>
    <div class="mem-set"><label class="tgl"><input type="checkbox" data-ch="mind-set" data-f="memoryOn" ${M.settings.memoryOn?"checked":""} ${ok?"":"disabled"}> Use memory in suggestions</label>
      <label class="tgl"><input type="checkbox" data-ch="mind-set" data-f="autoAnalyze" ${M.settings.autoAnalyze?"checked":""} ${ok?"":"disabled"}> Analyze journal entries automatically when I finish them</label>
      <span class="grow"></span><button class="btn xs" data-act="mind-export" ${ok?"":"disabled"}>Export</button><label class="btn xs file-btn ${ok?"":"disabled"}">Import<input type="file" accept="application/json,.json" data-ch="mind-import" ${ok?"":"disabled"} hidden></label><span class="js-mstat mstat" data-s="ok">${mStatusText()}</span></div>
    ${M.settings.memoryOn?"":`<p class="notice small">Memory is off. Nothing below is used anywhere until you turn it back on.</p>`}
    <div class="mem-tools"><input type="search" placeholder="Search memories" value="${esc(ui.memQ||"")}" data-in="mem-q" data-fk="mem-q"><select class="sm" data-ch="mem-cat"><option value="">All categories</option>${MEM_CATS.map(([k,l])=>`<option value="${k}" ${cat===k?"selected":""}>${l}</option>`).join("")}</select>
      <select class="sm" data-ch="mem-fsel"><option value="">All projects</option>${usedF.map(f=>`<option value="${f}" ${fid===f?"selected":""}>${esc(fLabel(f))}</option>`).join("")}</select><button class="btn sm primary" data-act="mem-new" ${ok?"":"disabled"}>Add memory</button></div>
    ${ui.memDraft&&!(ui.memDraft.src&&ui.memDraft.src.type==="journal")?memForm():""}
    ${pending.length?`<section class="sec"><h3>Waiting for your confirmation <small>${pending.length}</small></h3><p class="muted small">Not used until you confirm.</p>${pending.map(memRow).join("")}</section>`:""}
    ${groups.map(([k,l,list])=>`<section class="sec mem-cat"><h3>${l} <small>${list.length}</small></h3>${list.map(memRow).join("")}</section>`).join("")||(!pending.length?`<p class="empty">${q||cat||fid?"No memories match.":"Nothing remembered yet. Memories come from journal analysis (only the ones you save) or from you directly."}</p>`:"")}
    ${strategyHistory()}
    ${(M.memory.blocked||[]).length?`<details class="sec"><summary><h3>Never suggest <small>${M.memory.blocked.length}</small></h3></summary>${M.memory.blocked.map((b,i)=>`<div class="mem-bl"><span>${esc(b.text)}</span><button class="ib xs" data-act="mem-unblock" data-i="${i}" aria-label="Allow again">×</button></div>`).join("")}</details>`:""}
  </div>`;
}
function memRow(m){
  const off=m.disabled, expired=m.term==="temp"&&m.review&&m.review<today();
  return `<div class="memr ${off?"off":""} ${m.approved===false?"pend":""}">
    <textarea rows="1" class="ghost memr-t" data-ch="mem-f" data-f="text" data-id="${m.id}">${esc(m.text)}</textarea>
    <div class="memr-m"><select class="sm" data-ch="mem-f" data-f="cat" data-id="${m.id}">${MEM_CATS.map(([k,l])=>`<option value="${k}" ${m.cat===k?"selected":""}>${l}</option>`).join("")}</select>
      <select class="sm" data-ch="mem-f" data-f="term" data-id="${m.id}"><option value="long">Long-term</option><option value="temp" ${m.term==="temp"?"selected":""}>Temporary</option></select>
      <label class="inline small">Review <input type="date" class="sm" value="${m.review||""}" data-ch="mem-f" data-f="review" data-id="${m.id}"></label>
      <span class="badge">${m.origin==="inferred"?"Interpretation":"You said this"}</span><span class="badge">${m.confidence}</span>${m.sensitive?`<span class="badge warn-b">Sensitive</span>`:""}${expired?`<span class="badge warn-b">Review date passed · not used</span>`:""}${off?`<span class="badge">Disabled</span>`:""}</div>
    <div class="memr-s small muted"><span>From: ${srcLabel(m)}</span><span>Added ${fmt(m.created)}${m.confirmed&&m.confirmed!==m.created?` · confirmed ${fmt(m.confirmed)}`:""}</span>${m.evidence?`<span>Because: ${esc(m.evidence)}</span>`:""}</div>
    ${(m.uses||[]).length?`<details class="memr-u"><summary class="small">Used in ${plural(m.uses.length,"suggestion")}</summary>${m.uses.map(u=>`<div class="small muted">${new Date(u.at).toLocaleDateString("en-GB",{day:"numeric",month:"short"})} · ${esc(u.what)}</div>`).join("")}</details>`:""}
    <div class="row-btns">${m.approved===false?`<button class="btn xs primary" data-act="mem-ok" data-id="${m.id}">Confirm</button><button class="btn xs" data-act="mem-rej" data-id="${m.id}">Reject</button>`:`<button class="btn xs" data-act="mem-ok" data-id="${m.id}" title="Still true">Still true</button>`}
      <button class="btn xs" data-act="mem-dis" data-id="${m.id}">${off?"Enable":"Disable"}</button><button class="btn xs" data-act="mem-del" data-id="${m.id}">Delete</button></div></div>`;
}
const memUpd=(id,fn)=>{const m=memById(id);if(!m||!mindOk())return;fn(m);mSave("memory");};
CH["mem-f"]=el=>{memUpd(el.dataset.id,m=>{const f=el.dataset.f;if(f==="text"){const v=el.value.trim();if(!v){toast("Empty memory not saved. Use Delete to remove it.");return;}m.history=[{text:m.text,at:today()}].concat(m.history||[]).slice(0,5);m.text=clip(v,280);m.confirmed=today();}else m[f]=el.value||null;});render();};
ACT["mem-ok"]=el=>{memUpd(el.dataset.id,m=>{m.approved=true;m.confirmed=today();});render();toast("Confirmed.");};
ACT["mem-rej"]=el=>{const m=memById(el.dataset.id);if(!m)return;M.memory.blocked=(M.memory.blocked||[]).concat({text:m.text,at:today()});memDelete(m.id,"Rejected. It won't be suggested again.");render();};
ACT["mem-dis"]=el=>{memUpd(el.dataset.id,m=>{m.disabled=!m.disabled;});render();};
ACT["mem-del"]=el=>{const m=memById(el.dataset.id);if(!m)return;confirmBox("Delete this memory?",`“${clip(m.text,120)}” will no longer be used anywhere.`,"Delete",()=>{memDelete(m.id,"Memory deleted.");render();});};
ACT["mem-unblock"]=el=>{M.memory.blocked.splice(Number(el.dataset.i),1);mSave("memory");render();};
INP["mem-q"]=el=>{ui.memQ=el.value;render();};
CH["mem-cat"]=el=>{ui.memCat=el.value;render();};
CH["mem-fsel"]=el=>{ui.memF=el.value;render();};
CH["mind-set"]=el=>{if(!mindOk())return;M.settings[el.dataset.f]=el.checked;mSave("settings");render();};
function strategyHistory(){
  const log=(M.stuck.log||[]).filter(x=>x.outcome); if(!log.length)return "";
  const by={}; log.forEach(x=>{const k=x.obstacle||"other";(by[k]=by[k]||[]).push(x);});
  const W={yes:"helped",partly:"partly",no:"didn't help",wrong:"wrong"};
  return `<details class="sec"><summary><h3>What has helped when you were stuck <small>${log.length}</small></h3></summary><p class="muted small">From your own feedback. Approaches that failed twice for the same obstacle stop being suggested.</p>
    ${Object.entries(by).map(([k,xs])=>`<h4>${esc(OBST[k]||k)}</h4>${xs.slice(0,8).map(x=>`<div class="small strat"><span class="o-${x.outcome}">${W[x.outcome]}</span> ${esc(x.approach||x.title)}${x.folder?` · ${esc(fLabel(x.folder))}`:""} <span class="muted">${fmt(x.date)}</span>${x.note?` <span class="muted">— ${esc(x.note)}</span>`:""}</div>`).join("")}`).join("")}</details>`;
}

/* ---------- direction ---------- */
const DIR_Q=[["life","What kind of life do I want to live?"],["control","What do I want to have more control over?"],["days","What do I want my ordinary days to look like?"],["create","What do I want to experience, create and contribute?"],["money","What do I want to be financially independent enough to do?"],["want","What am I pursuing because I genuinely want it?"],["should","What am I pursuing because I feel that I should?"],["limits","What am I unwilling to sacrifice to achieve my goals?"]];
function viewDirection(){
  const d=M.direction, ok=mindOk(), ai=d.ai, busy=ui.dirBusy;
  return `<div class="reflect direction">${refBack()}${mindBlocker()}
    <section class="dir-hero">${lakeArt()}<h2>My direction</h2><p class="muted">The kind of life you're trying to build. Edit it whenever it stops being true.</p>
      <textarea class="dir-text" data-in="dir-text" data-fk="dir-text" placeholder="In a few sentences: the life I'm building, and why." ${ok?"":"disabled"}>${esc(d.text||"")}</textarea>
      <div class="row-btns"><button class="btn sm" data-act="dir-keep" ${ok&&d.text?"":"disabled"}>Keep this version</button><span class="js-mstat mstat" data-s="ok">${mStatusText()}</span></div>
      ${(d.versions||[]).length?`<details class="dir-v"><summary class="small">Earlier versions · ${d.versions.length}</summary>${d.versions.map((v,i)=>`<div class="dir-vr"><span class="muted small">${fmt(v.at)}</span><p>${esc(v.text)}</p><button class="btn xs" data-act="dir-restore" data-i="${i}">Restore</button></div>`).join("")}</details>`:""}</section>
    <details class="sec" ${ui.expanded["dir-q"]===false?"":"open"} data-tg="dir-q"><summary><h3>Guided reflection <small>optional</small></h3></summary><p class="muted small">Answer any you like. Skip the rest.</p>
      ${DIR_Q.map(([k,q])=>`<label class="dq">${esc(q)}<textarea rows="2" data-in="dir-a" data-k="${k}" data-fk="dq-${k}" ${ok?"":"disabled"}>${esc((d.answers||{})[k]||"")}</textarea></label>`).join("")}
      <div class="row-btns"><button class="btn sm" data-act="dir-ai" ${ok&&!busy?"":"disabled"}>${busy?"Claude is reading…":"Ask Claude to read my answers"}</button></div>${ui.dirErr?`<p class="warn small">${esc(ui.dirErr)}</p>`:""}</details>
    ${ai&&ai.r?dirAiView(ai):""}
  </div>`;
}
INP["dir-text"]=el=>{if(!mindOk())return;M.direction.text=el.value;M.direction.updated=Date.now();mSave("direction");};
INP["dir-a"]=el=>{if(!mindOk())return;(M.direction.answers||(M.direction.answers={}))[el.dataset.k]=el.value;mSaveField("direction",{answers:{[el.dataset.k]:el.value}});};
ACT["dir-keep"]=()=>{const d=M.direction;if(!d.text)return;if((d.versions||[])[0]&&d.versions[0].text===d.text){toast("This version is already kept.");return;}d.versions=[{at:today(),text:d.text}].concat(d.versions||[]).slice(0,30);mSave("direction");render();toast("Version kept.");};
ACT["dir-restore"]=el=>{const d=M.direction,v=d.versions[Number(el.dataset.i)];if(!v)return;if(d.text&&!(d.versions||[]).some(x=>x.text===d.text))d.versions.unshift({at:today(),text:d.text});d.text=v.text;mSave("direction");render();toast("Restored. The text you had is kept in earlier versions.");};
ACT["dir-ai"]=async()=>{
  const d=M.direction, ans=DIR_Q.filter(([k])=>(d.answers||{})[k]&&d.answers[k].trim());
  if(!ans.length&&!d.text){toast("Answer at least one question first.");return;}
  ui.dirBusy=true;ui.dirErr=null;render();
  const mems=memRelevant(ans.map(([k])=>d.answers[k]).join(" ")+" "+(d.text||""),{cats:["values","goals"],k:6});
  const prompt=[MIND_VOICE,"","Task: read their answers about the life they want and suggest, tentatively: recurring values, priorities, possible conflicts between goals, connections between interests, and a concise direction statement (2-4 sentences, first person, in their voice, using their own words where possible). Ground everything in what they wrote. If answers conflict (e.g. something they pursue because they 'should' appears among priorities), say so.",
    `Return only JSON: {"values":[{"text":str,"evidence":str (short quote from their answers)}] (max 5),"priorities":[str] (max 4),"conflicts":[str] (max 3),"connections":[str] (max 3),"statement":str}`,
    "<data name=\"answers\">",...ans.map(([k,q])=>`Q: ${q}\nA: ${dataSafe(d.answers[k])}`),"</data>",
    d.text?`<data name="current_statement">${dataSafe(d.text)}</data>`:"",
    "<data name=\"goals\">",...activeGoals().slice(0,10).map(goalCtxLine),"</data>",
    mems.length?"<data name=\"approved_memories\">"+mems.map(memLine).join("\n")+"</data>":""].join("\n");
  try{const r=await mindAI(prompt);
    M.direction.ai={at:Date.now(),r:{values:arr(r&&r.values,5).filter(v=>v&&str(v.text)).map(v=>({text:str(v.text,120),evidence:str(v.evidence,200),saved:false})),priorities:arr(r&&r.priorities,4).map(x=>str(x,200)).filter(Boolean),conflicts:arr(r&&r.conflicts,3).map(x=>str(x,300)).filter(Boolean),connections:arr(r&&r.connections,3).map(x=>str(x,300)).filter(Boolean),statement:str(r&&r.statement,900)}};
    mSave("direction");memMarkUsed(mems.map(m=>m.id),"Direction reading");}
  catch(e){ui.dirErr=aiErrText(e);}
  ui.dirBusy=false;render();
};
function dirAiView(ai){const r=ai.r;
  return `<section class="sec an"><h3><span class="tag-ai">AI</span> What Claude noticed <small class="muted">${new Date(ai.at).toLocaleDateString("en-GB",{day:"numeric",month:"short"})}</small></h3><p class="muted small">Interpretations, not facts. Edit or ignore any of it.</p>
    ${r.values.length?`<h4>Values that keep coming up</h4>${r.values.map((v,i)=>`<div class="an-try"><span><b>${esc(v.text)}</b>${v.evidence?` <span class="muted small">— “${esc(v.evidence)}”</span>`:""}</span>${v.saved?`<span class="muted small">saved</span>`:`<button class="btn xs" data-act="dir-val" data-i="${i}">Save as memory</button>`}</div>`).join("")}`:""}
    ${r.priorities.length?`<h4>Priorities</h4><ul class="an-l">${r.priorities.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
    ${r.conflicts.length?`<h4>Possible conflicts</h4><ul class="an-l">${r.conflicts.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
    ${r.connections.length?`<h4>Connections</h4><ul class="an-l">${r.connections.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
    ${r.statement?`<h4>A draft direction statement</h4><textarea rows="4" data-in="dir-draft">${esc(r.statement)}</textarea><div class="row-btns"><button class="btn sm primary" data-act="dir-use">Use as my direction</button></div><p class="muted small">Your current text is kept in earlier versions.</p>`:""}</section>`;}
INP["dir-draft"]=el=>{const a=M.direction.ai;if(a&&a.r){a.r.statement=el.value;mSave("direction");}};
ACT["dir-use"]=()=>{const d=M.direction,s=d.ai&&d.ai.r.statement;if(!s)return;if(d.text&&!(d.versions||[]).some(v=>v.text===d.text))d.versions=[{at:today(),text:d.text}].concat(d.versions||[]);d.text=s;mSave("direction");render();window.scrollTo(0,0);toast("Direction updated. The old one is in earlier versions.");};
ACT["dir-val"]=el=>{const v=M.direction.ai.r.values[Number(el.dataset.i)];if(!v)return;const m=memAdd({text:v.text,cat:"values",origin:"inferred",confidence:"medium",evidence:v.evidence,src:{type:"direction"}});if(m){v.saved=true;mSave("direction");render();toast("Saved to memory.");}};

/* ---------- emotional core ---------- */
const CORE_SECS=[
  ["m","Meaning",["Why do I want to do this?","What does this mean to me personally?","What part of myself am I expressing through it?","What would achieving this change about my life?","Would I still want this if nobody knew I had achieved it?"]],
  ["p","Personal connection",["What experiences or emotions connect me to this?","Why am I the person who wants to do this?","What do I want other people to experience through it?","What would I tell my younger self about it?"]],
  ["f","Fear and resistance",["What am I afraid of?","Why do I want to continue despite that fear?","What usually makes me abandon it?","What expectations make working on it difficult?","What would I attempt if I allowed myself to be imperfect?"]],
  ["r","Intrinsic reward",["What do I gain from the process itself?","What do I enjoy even when progress is slow?","What would make this worthwhile even if nobody ever saw the result?","What would I miss if I stopped?"]],
  ["b","Boundaries and costs",["What am I willing to sacrifice?","What am I unwilling to sacrifice?","What would make this no longer worth pursuing?","When would changing direction be a reasonable decision?"]]];
const CORE_EXTRA={
  academic:{m:["What will understanding this let me do that I can't do now?"],f:["Is it the material I'm avoiding, or the feeling of not understanding it yet?"],b:["What grade is good enough, given everything else I care about?"]},
  creative:{p:["Which scene, sound or image made me want to make this?"],f:["Whose judgment am I imagining when I hate what I made?"],r:["Which part of the work do I lose track of time in?"]},
  career:{m:["What does this make possible: money, freedom, status, learning? Which one actually matters?"],b:["What kind of work would I refuse even if it paid well?"]},
  language:{m:["Who do I want to be able to talk to, and about what?"],f:["What happens in my head when I have to speak and might get it wrong?"],r:["When did using the language last feel good?"]},
  general:{}};
function coreType(k){if(k.startsWith("g-")){const g=S.goals.items.find(x=>x.id===k.slice(2));return folderType(g&&g.folder);}return folderType(k.slice(2));}
function coreGet(k){return M.C[k]||{notes:"",answers:{},quotes:[],quit:"",updated:null};}
function coreUpd(k,fn){if(!mindOk())return;const c=M.C[k]||(M.C[k]=coreGet(k));fn(c);c.updated=Date.now();mSave("c-"+k);}
function viewCore(k){
  const title=coreTitle(k); if(!title)return `<div class="reflect">${refBack()}<p class="empty">That goal or project no longer exists.</p></div>`;
  const c=coreGet(k), type=coreType(k), ok=mindOk(), ex=CORE_EXTRA[type]||{}, busy=ui.coreBusy===k;
  const TL={academic:"Academic",creative:"Creative",career:"Career",language:"Language learning",general:"General"};
  return `<div class="reflect core">${refBack()}${mindBlocker()}
    <section class="core-book"><span class="eyebrow">Emotional core · ${TL[type]}</span><h2>${esc(title)}</h2>
      <textarea class="core-notes" data-in="core-f" data-f="notes" data-key="${k}" data-fk="core-notes" placeholder="Write freely: why this matters, what it costs, what you want from it." ${ok?"":"disabled"}>${esc(c.notes||"")}</textarea>
      <div class="core-quit"><h3>When I want to quit</h3><p class="muted small">A message to yourself. The “I'm stuck” panel shows it, word for word, when you've lost the thread.</p>
        <textarea rows="3" data-in="core-f" data-f="quit" data-key="${k}" data-fk="core-quit" ${ok?"":"disabled"}>${esc(c.quit||"")}</textarea></div>
      ${CORE_SECS.map(([sk,name,qs])=>{const all=qs.concat(ex[sk]||[]);const n=all.filter((q,i)=>(c.answers||{})[sk+i]).length;
        return `<details class="core-sec" data-tg="core-${sk}" ${ui.expanded["core-"+sk]?"open":""}><summary><h3>${name}</h3><small class="muted">${n?n+" answered":"optional"}</small></summary>${all.map((q,i)=>`<label class="dq">${esc(q)}<textarea rows="2" data-in="core-a" data-q="${sk}${i}" data-key="${k}" data-fk="cq-${sk}${i}" ${ok?"":"disabled"}>${esc((c.answers||{})[sk+i]||"")}</textarea></label>`).join("")}</details>`;}).join("")}
      <div class="core-quotes"><h3>Reminders</h3><p class="muted small">Sentences worth rereading, kept exactly as written.</p>
        ${(c.quotes||[]).map((q,i)=>`<blockquote class="cq">“${esc(q.text)}”<button class="ib xs" data-act="cq-del" data-key="${k}" data-i="${i}" aria-label="Remove reminder">×</button><small class="muted">${q.src==="ai"?"picked from your writing":"added by you"} · ${fmt(q.at)}</small></blockquote>`).join("")}
        <input class="ghost add" placeholder="+ Add a quote or reminder" data-enter="cq-add" data-key="${k}" data-fk="cq-add" ${ok?"":"disabled"}>
        <div class="row-btns"><button class="btn sm" data-act="core-pick-ai" data-key="${k}" ${ok&&!busy?"":"disabled"}>${busy?"Claude is reading…":"Find sentences worth keeping"}</button></div>
        ${ui.coreErr?`<p class="warn small">${esc(ui.coreErr)}</p>`:""}
        ${ui.corePicks&&ui.corePicks.key===k?`<div class="core-picks">${ui.corePicks.list.length?ui.corePicks.list.map((s,i)=>`<div class="an-try"><span>“${esc(s)}”</span><span class="row-btns"><button class="btn xs" data-act="cpk-save" data-i="${i}">Keep as reminder</button><button class="btn xs" data-act="cpk-mem" data-i="${i}">Save as memory</button></span></div>`).join(""):`<p class="muted small">Nothing stood out as a reminder yet.</p>`}<p class="muted small"><span class="tag-ai">AI</span> Picked from your own words; only exact sentences are shown.</p></div>`:""}
      </div>
      <p class="muted small">Images aren't supported yet: they need an extra storage permission, and I'd rather ask you than turn it on quietly.</p>
      <span class="js-mstat mstat" data-s="ok">${mStatusText()}</span></section></div>`;
}
INP["core-f"]=el=>coreUpd(el.dataset.key,c=>{c[el.dataset.f]=el.value;});
INP["core-a"]=el=>{if(!mindOk())return;const k=el.dataset.key,c=M.C[k]||(M.C[k]=coreGet(k));(c.answers||(c.answers={}))[el.dataset.q]=el.value;c.updated=Date.now();
  mSaveField("c-"+k,{answers:{[el.dataset.q]:el.value},updated:c.updated});};
KEY["cq-add"]=el=>{const v=el.value.trim();if(!v)return;coreUpd(el.dataset.key,c=>{(c.quotes||(c.quotes=[])).push({text:clip(v,400),src:"you",at:today()});});render();};
ACT["cq-del"]=el=>{coreUpd(el.dataset.key,c=>{c.quotes.splice(Number(el.dataset.i),1);});render();};
function coreAllText(c){return [c.notes,c.quit,...Object.values(c.answers||{})].filter(Boolean).join("\n\n");}
ACT["core-pick-ai"]=async el=>{const k=el.dataset.key,c=coreGet(k),src=coreAllText(c);
  if(src.trim().length<40){toast("Write a bit more first.");return;}
  ui.coreBusy=k;ui.coreErr=null;render();
  try{const r=await mindAI([MIND_VOICE,"","Task: pick up to 4 sentences from their writing that would be worth rereading on a discouraged day. Copy them EXACTLY, character for character. Do not edit, merge or paraphrase. If nothing qualifies, return an empty list.",`Return only JSON: {"sentences":[str]}`,`<data name="writing">${dataSafe(src).slice(0,6000)}</data>`].join("\n"));
    const norm=normWs(src), have=new Set((c.quotes||[]).map(q=>normWs(q.text)));
    ui.corePicks={key:k,list:arr(r&&r.sentences,4).map(x=>String(x||"").trim()).filter(x=>x.length>8&&norm.includes(normWs(x))&&!have.has(normWs(x)))};}
  catch(e){ui.coreErr=aiErrText(e);}
  ui.coreBusy=null;render();};
ACT["cpk-save"]=el=>{const p=ui.corePicks,s=p&&p.list[Number(el.dataset.i)];if(!s)return;coreUpd(p.key,c=>{(c.quotes||(c.quotes=[])).push({text:s,src:"ai",at:today()});});p.list.splice(Number(el.dataset.i),1);render();};
ACT["cpk-mem"]=el=>{const p=ui.corePicks,s=p&&p.list[Number(el.dataset.i)];if(!s)return;const k=p.key,g=k.startsWith("g-")?k.slice(2):null,f=k.startsWith("f-")?k.slice(2):(g&&(S.goals.items.find(x=>x.id===g)||{}).folder)||null;
  const m=memAdd({text:s,cat:"motivation",origin:"stated",confidence:"high",src:{type:"core",id:k,label:coreTitle(k)},folders:f?[f]:[],goals:g?[g]:[],evidence:"Your own words"});if(m){p.list.splice(Number(el.dataset.i),1);render();toast("Saved to memory, word for word.");}};

/* ---------- I'm stuck panel ---------- */
ACT["stuck-open"]=el=>{const d=el&&el.dataset||{};
  ui.stuckLetter=null; ui.stuck={open:true,ctx:stuckDetect({folder:d.folder||null,goal:d.goal||null,block:d.block||null,date:d.d||null}),obstacle:null,text:"",busy:false,res:null,err:null,prev:[],logId:null,resched:addDays(today(),1)};
  ui.aiOpen=false;render();};
ACT["stuck-close"]=()=>{if(ui.stuck)ui.stuck.open=false;render();};
ACT["stuck-obs"]=el=>{const s=ui.stuck;s.obstacle=s.obstacle===el.dataset.v?null:el.dataset.v;renderStuck();};
CH["stuck-ctx"]=el=>{const s=ui.stuck,[k,v]=(el.value||":").split(":");s.ctx=stuckDetect(k==="g"?{goal:v}:k==="f"?{folder:v}:{none:true});if(k==="")s.ctx={label:""};renderStuck();};
function stuckLogUpd(fn){const s=ui.stuck;if(!s||!s.logId||!mindOk())return;const x=(M.stuck.log||[]).find(y=>y.id===s.logId);if(x){fn(x);mSave("stuck");}}
async function stuckAsk(mode){
  const s=ui.stuck; if(!s)return; if(!s.obstacle&&!s.text.trim()){toast("Pick what's in the way, or write it.");return;}
  s.mode=mode||null; s.busy=true; s.err=null; renderStuck();
  let res;
  try{const p=stuckPrompt(s);const r=await mindAI(p.prompt);res=cleanStuck(r,p);res.ai=true;memMarkUsed(res.mems,"I'm stuck: "+(s.ctx.label||OBST[s.obstacle]||""));}
  catch(e){console.error(e);s.err=aiErrText(e);res=Object.assign(stuckFallback(s),{ai:false,mems:[],material:null,hist:0});}
  if(s.res)s.prev.push({title:s.res.title,approach:s.res.approach});
  s.res=res; s.busy=false; s.fb=null;
  if(mindOk()){const id="s"+uid();M.stuck.log=[{id,at:Date.now(),date:today(),obstacle:s.obstacle||"other",text:clip(s.text,300),folder:s.ctx.folder||null,goal:s.ctx.goal||null,title:res.title,approach:res.approach,kind:res.kind,minutes:res.minutes,ai:res.ai,outcome:null,action:null}].concat(M.stuck.log||[]).slice(0,300);s.logId=id;mSave("stuck");}
  renderStuck();
}
INP["stuck-t"]=el=>{if(ui.stuck)ui.stuck.text=el.value;};
ACT["stuck-go"]=()=>stuckAsk();
ACT["stuck-easier"]=()=>stuckAsk("easier");
ACT["stuck-diff"]=()=>stuckAsk("different");
ACT["stuck-back"]=()=>{const s=ui.stuck;s.res=null;s.err=null;renderStuck();};
function stuckTask(date){const s=ui.stuck,r=s.res,c=s.ctx;
  return addTask({text:r.title,folder:c.folder||null,dur:Math.max(5,r.minutes||15),date,notes:[r.steps,r.stop?"Stop: "+r.stop:"",r.material&&S.materials.items.find(m=>m.id===r.material)?"Material: "+S.materials.items.find(m=>m.id===r.material).title:""].filter(Boolean).join("\n"),src:"stuck"},{noUndo:true,render:false});}
ACT["stuck-start"]=()=>{const s=ui.stuck,r=s&&s.res;if(!r)return;const c=s.ctx,t0=today();
  if(r.kind!=="task"){stuckLogUpd(x=>{x.action="accepted";});s.done="ok";renderStuck();return;}
  const dur=Math.max(5,r.minutes||15);
  batchUndo(["tasks","plan"],"I'm stuck: start");
  const t=stuckTask(t0);
  let st=Math.ceil((nowMin()+1)/5)*5; if(busyIntervals(t0).some(x=>x.s<st+dur&&x.e>st)){const sl=findSlot(t0,dur);if(sl)st=sl.s;}
  const id="b"+uid();
  editDay(t0,d=>{(d.blocks||(d.blocks=[])).push({id,lane:(c.folder&&laneOf(c.folder))||"other",folder:c.folder||null,sub:c.folder?courseIdForFolder(c.folder):null,taskId:t&&t.id,start:minTo(st),end:minTo(Math.min(24*60-1,st+dur)),label:r.title});},{noUndo:true,render:false});
  let started=false; if(!ui.timer){ui.timer={start:Date.now(),label:r.title,date:t0,blockId:id,lane:(c.folder&&laneOf(c.folder))||"other"};saveUi();started=true;}
  stuckLogUpd(x=>{x.action="start";x.taskId=t&&t.id;});
  s.done="started"; render(); toast(started?`Started: ${r.title}. Stop the timer when you hit the stopping point.`:`Added to today at ${minTo(st)}. Another timer is running.`,{act:"undo",label:"Undo"});};
ACT["stuck-resched"]=()=>{const s=ui.stuck;if(!s||!s.res)return;const d=document.getElementById("stuck-d");const date=d&&d.value>=today()?d.value:addDays(today(),1);
  const t=stuckTask(date); stuckLogUpd(x=>{x.action="reschedule";x.taskId=t&&t.id;}); s.done="resched"; render(); toastUndo(`Added for ${fmtLong(date)}.`);};
ACT["stuck-leave"]=()=>{const s=ui.stuck;if(!s)return;const c=s.ctx;stuckLogUpd(x=>{x.action="leave";});
  if(c.block&&c.date===today()){const b=dayBlocks(today()).find(x=>x.id===c.block);if(b&&!b.done&&!b.locked){ACT["blk-postpone"]({dataset:{d:today(),id:b.id}});}}
  s.done="leave";render();};
ACT["stuck-fb"]=el=>{const v=el.dataset.v, id=el.dataset.id;
  if(id){const x=(M.stuck.log||[]).find(y=>y.id===id);if(x&&mindOk()){x.outcome=v;mSave("stuck");}render();toast("Thanks. That shapes future suggestions.");return;}
  stuckLogUpd(x=>{x.outcome=v;});if(ui.stuck)ui.stuck.fb=v;renderStuck();};
INP["stuck-note"]=el=>stuckLogUpd(x=>{x.note=clip(el.value,300);});
function stuckCtxOptions(c){const v=c.goal?"g:"+c.goal:c.folder?"f:"+c.folder:"";
  return `<option value="">Nothing specific</option><optgroup label="Goals">${activeGoals().filter(g=>goalState(g)!=="paused").map(g=>`<option value="g:${g.id}" ${v==="g:"+g.id?"selected":""}>${esc(g.title)}</option>`).join("")}</optgroup><optgroup label="Projects">${FOLD().filter(f=>!f.archived&&f.kind!=="semester").map(f=>`<option value="f:${f.id}" ${!c.goal&&v==="f:"+f.id?"selected":""}>${esc(fPathLabel(f.id))}</option>`).join("")}</optgroup>`;}
function renderStuck(){
  const el=document.getElementById("stuck"); if(!el)return; const s=ui.stuck, open=!!(s&&s.open);
  el.hidden=!open; document.body.classList.toggle("stuck-on",open); if(!open)return;
  const c=s.ctx, r=s.res, core=coreFor(c.folder,c.goal), mat=r&&r.material&&S.materials.items.find(m=>m.id===r.material);
  const showQuit=core&&core.quit&&["motivation","why","goal","fear"].includes(s.obstacle);
  const KIND={task:"Exercise",rest:"Rest",reduce:"Do less",reconsider:"Think it over"};
  el.innerHTML=`<div class="ai-h"><b>I'm stuck</b><span class="grow"></span><button class="ib" data-act="stuck-close" aria-label="Close">×</button></div>
  <div class="st-body">
    <label class="st-ctx small">On <select class="sm" data-ch="stuck-ctx">${stuckCtxOptions(c)}</select></label>${c.label&&!c.goal&&!c.folder?`<p class="small muted">${esc(c.label)}</p>`:c.block?`<p class="small muted">Session: ${esc(c.label)}</p>`:""}
    ${!r&&!s.busy?`<h3 class="st-q">What's getting in the way?</h3><div class="chips">${OBSTACLES.map(([k,l])=>`<button class="fchip" data-act="stuck-obs" data-v="${k}" aria-pressed="${s.obstacle===k}">${l}</button>`).join("")}</div>
      <textarea rows="2" data-in="stuck-t" placeholder="Anything else? (optional)">${esc(s.text||"")}</textarea>
      <button class="btn primary" data-act="stuck-go">Give me one thing to do</button>
      ${M.settings.memoryOn&&mindOk()?`<p class="muted small">Uses your relevant memories and what helped before.</p>`:""}`:""}
    ${s.busy?`<p class="muted">Thinking about your situation…</p>`:""}
    ${!s.busy?stuckLetter(s):""}
    ${showQuit&&!s.busy?`<blockquote class="cq quit"><small class="muted">You wrote this for days like this:</small><br>“${esc(core.quit)}”</blockquote>`:""}
    ${r&&!s.busy?`<div class="st-res"><span class="badge">${KIND[r.kind]}</span>${r.ai?`<span class="tag-ai">AI</span>`:`${ruleTag}<span class="muted small"> AI unavailable: a simple rule-based suggestion.</span>`}
        <h3>${esc(r.title)}</h3>${r.why?`<p>${esc(r.why)}</p>`:""}${r.steps?`<p class="st-steps">${esc(r.steps)}</p>`:""}
        <p class="small">${r.minutes?`<b>≈ ${r.minutes} min</b> · `:""}${r.stop?`Stop: ${esc(r.stop)}`:""}</p>
        ${mat?`<a class="btn sm" href="${esc(safeUrl(mat.url))}" target="_blank" rel="noopener" data-act="mat-open" data-id="${mat.id}">${esc(mat.title)} ↗</a>`:""}
        <details class="st-why"><summary class="small">Why this suggestion?</summary><p class="small muted">${r.ai?`Based on: what you picked${s.text?" and wrote":""}${c.label?`, ${esc(c.label)}`:""}${mat?", your materials":""}${r.hist?`, ${plural(r.hist,"earlier stuck moment")} and how they went`:""}${r.mems.length?`, and ${plural(r.mems.length,"memory").replace("memorys","memories")}:`:"."}`:"No AI was used. This is a fixed rule for the obstacle you picked."}</p>${r.mems.map(id=>{const m=memById(id);return m?`<p class="small">• ${esc(m.text)}</p>`:"";}).join("")}</details>
        ${s.done?stuckDone(s):`<div class="st-acts"><button class="btn primary sm" data-act="stuck-start">${r.kind==="task"?"Start now":"Okay, doing that"}</button><button class="btn sm" data-act="stuck-easier">Make it easier</button><button class="btn sm" data-act="stuck-diff">Try something different</button>
          ${r.kind==="task"?`<span class="st-rs"><input type="date" id="stuck-d" class="sm" value="${s.resched}" min="${today()}"><button class="btn sm" data-act="stuck-resched">Reschedule</button></span>`:""}<button class="btn sm" data-act="stuck-leave">Leave it for today${c.block&&c.date===today()?" (move the session)":""}</button></div>`}
        ${stuckFeedback(s)}<button class="lnk sm" data-act="stuck-back">← Start over</button></div>`:""}
    ${s.err&&!s.busy?`<p class="warn small">${esc(s.err)}</p>`:""}
  </div>`;
}
function stuckDone(s){return `<p class="notice small">${s.done==="started"?"Timer's running. When you reach the stopping point, stop it: done is done.":s.done==="resched"?"Added as a task. It'll be waiting.":s.done==="leave"?"Left for today."+(s.ctx.block?" The session moved to the next day with room.":""):"Okay."}</p>`;}
function stuckFeedback(s){if(!s.logId)return "";
  const L=[["yes","Helped"],["partly","Partly helped"],["no","Didn't help"],["wrong","Wrong suggestion"]];
  return `<div class="st-fb"><span class="small muted">${s.fb?"Thanks, noted.":"Did it help? (You can answer later on Today.)"}</span><div class="chips">${L.map(([k,l])=>`<button class="fchip" data-act="stuck-fb" data-v="${k}" aria-pressed="${s.fb===k}">${l}</button>`).join("")}</div>${s.fb?`<input class="sm" placeholder="Why? (optional)" data-in="stuck-note">`:""}</div>`;}
// Today: one quiet line asking about the last exercise
function stuckNudge(){if(!mindOk())return "";const x=(M.stuck.log||[]).find(y=>!y.outcome&&y.action&&y.action!=="leave"&&Date.now()-y.at<3*864e5&&Date.now()-y.at>20*60*1000);if(!x)return "";
  return `<div class="st-nudge small"><span>Did “${esc(x.title)}” help?</span>${[["yes","Helped"],["partly","Partly"],["no","No"],["wrong","Wrong suggestion"]].map(([k,l])=>`<button class="btn xs" data-act="stuck-fb" data-id="${x.id}" data-v="${k}">${l}</button>`).join("")}</div>`;}
ACT["fut-go"]=el=>goReflect("future",{futId:el.dataset.id});
ACT["mo-go"]=()=>{ui.goalsTab="review";ui.rvMonthly=true;go({view:"goals"});};
