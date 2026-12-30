"use strict";
/* Four Lanes — deeper exploration (phase 3): Ikigai map, An ordinary Tuesday (futures), Letters to myself, monthly review.
   All of it lives in the private store (mind.js). Nothing here pushes you to monetize an interest or pick one purpose. */

const expTask=(title,minutes,notes,folder)=>addTask({text:clip(title,200),dur:Math.max(10,Math.min(240,Number(minutes)||30)),notes:notes||"",folder:folder||null,src:"experiment"});

/* ---------- Ikigai ---------- */
const IK=[["love","What I love","Love"],["good","What I'm good at or want to develop","Good at"],["help","What could help other people","Helps others"],["paid","What I could be paid for","Paid for"]];
const IK_PAIR={"good+love":"Passion","help+love":"Mission","help+paid":"Vocation","good+paid":"Profession"};
const IK_C={love:[200,128,"var(--book)"],good:[128,200,"var(--school)"],help:[272,200,"var(--german)"],paid:[200,272,"var(--work)"]};
const IK_P={love:[200,48],good:[44,200],help:[356,200],paid:[200,356],"good+love":[146,146],"help+love":[254,146],"help+paid":[254,254],"good+paid":[146,254],center:[200,200]};
function ikRegion(areas){const a=[...new Set(areas||[])].filter(x=>IK_C[x]).sort();if(a.length===1)return a[0];if(a.length===2&&IK_PAIR[a.join("+")])return a.join("+");return a.length?"center":"love";}
function ikRegionName(r){if(IK_C[r])return IK.find(x=>x[0]===r)[2];if(IK_PAIR[r])return IK_PAIR[r];return "Where three or more meet";}
function ikSvg(small){
  const cnt={}; M.ikigai.items.forEach(i=>{const r=ikRegion(i.areas);cnt[r]=(cnt[r]||0)+1;});
  const sel=ui.ikReg;
  return `<svg class="ik-svg ${small?"sm":""}" viewBox="0 0 400 400" role="img" aria-label="Ikigai map: four overlapping circles">
    ${Object.entries(IK_C).map(([k,[x,y,c]])=>`<circle cx="${x}" cy="${y}" r="108" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-opacity=".55" stroke-width="1.2"/>`).join("")}
    ${small?"":Object.entries(IK_P).map(([k,[x,y]])=>{const n=cnt[k]||0,lab=ikRegionName(k);return `<g class="ik-r ${sel===k?"on":""} ${n?"":"empty"}" data-act="ik-reg" data-v="${k}" role="button" tabindex="0" aria-label="${esc(lab)}: ${n} ${n===1?"entry":"entries"}"><circle cx="${x}" cy="${y}" r="${IK_C[k]?30:26}" class="ik-hit"/><text x="${x}" y="${y-3}" text-anchor="middle" class="ik-l">${esc(k==="center"?"3+ overlap":lab)}</text><text x="${x}" y="${y+13}" text-anchor="middle" class="ik-n">${n||"·"}</text></g>`;}).join("")}
  </svg>`;
}
function viewIkigai(){
  const ok=mindOk(), items=M.ikigai.items, reg=ui.ikReg, sel=ui.ikSel||[], ai=M.ikigai.ai, busy=ui.ikBusy;
  const shown=reg?items.filter(i=>ikRegion(i.areas)===reg):items;
  const areasNew=ui.ikAreas||["love"];
  return `<div class="reflect ikigai">${refBack()}${mindBlocker()}
    <h2>Ikigai map</h2><p class="muted">Put things in one or more circles. The overlaps are worth noticing, not a verdict. Some interests should stay hobbies.</p>
    <div class="ik-wrap"><div class="ik-dia">${ikSvg()}${reg?`<p class="small">Showing <b>${esc(ikRegionName(reg))}</b> · <button class="lnk sm" data-act="ik-reg" data-v="">show all</button></p>`:`<p class="muted small">Tap a region to filter the list.</p>`}</div>
      <div class="ik-side">
        <div class="ik-add"><input placeholder="Add an entry, e.g. “storytelling”, “Excel models”" data-enter="ik-add" data-fk="ik-add" ${ok?"":"disabled"}>
          <div class="chips">${IK.map(([k,,s])=>`<button class="fchip" data-act="ik-area-new" data-v="${k}" aria-pressed="${areasNew.includes(k)}">${s}</button>`).join("")}</div></div>
        <div class="ik-list">${shown.map(i=>`<div class="ik-i ${sel.includes(i.id)?"sel":""}"><label class="tgl"><input type="checkbox" data-ch="ik-sel" data-id="${i.id}" ${sel.includes(i.id)?"checked":""} aria-label="Select to connect"></label>
          <input class="ghost" value="${esc(i.text)}" data-ch="ik-f" data-id="${i.id}" aria-label="Entry">
          <span class="ik-tags">${IK.map(([k,,s])=>`<button class="ik-t ${(i.areas||[]).includes(k)?"on":""}" style="--c:${IK_C[k][2]}" data-act="ik-area" data-id="${i.id}" data-v="${k}" title="${esc(s)}" aria-pressed="${(i.areas||[]).includes(k)}">${s[0]}</button>`).join("")}</span>
          <button class="ib xs" data-act="ik-del" data-id="${i.id}" aria-label="Remove">×</button></div>`).join("")||`<p class="muted small">${reg?"Nothing in this region yet.":"Nothing yet. Start with three things you love."}</p>`}</div>
        ${sel.length>=2?`<div class="ik-conn"><span>${sel.length} selected</span><button class="btn sm primary" data-act="ik-connect">Connect them</button><button class="btn sm" data-act="ik-clear">Clear</button></div>`:items.length>=2?`<p class="muted small">Tick two or more entries to connect them.</p>`:""}
      </div></div>
    ${M.ikigai.links.length?`<section class="sec"><h3>Connections</h3>${M.ikigai.links.map(ikLinkRow).join("")}</section>`:""}
    <section class="sec"><div class="row-btns"><button class="btn sm" data-act="ik-ai" ${ok&&!busy&&items.length>=3?"":"disabled"}>${busy?"Claude is looking at your map…":ai?"Look at my map again":"Ask Claude what it sees"}</button>${items.length<3?`<span class="muted small">Add at least 3 entries first.</span>`:""}</div>
      ${ui.ikErr?`<p class="warn small">${esc(ui.ikErr)}</p>`:""}${ai&&ai.r?ikAiView(ai):""}</section>
  </div>`;
}
function ikText(ids){return ids.map(id=>(M.ikigai.items.find(i=>i.id===id)||{}).text).filter(Boolean);}
function ikLinkRow(l){const t=ikText(l.items);if(!t.length)return "";
  return `<div class="ik-link"><b>${t.map(esc).join(" + ")}</b>
    <input class="ghost" placeholder="What connects them? (optional)" value="${esc(l.note||"")}" data-ch="ikl-f" data-f="note" data-id="${l.id}">
    ${l.exp?`<div class="ik-exp"><span class="eyebrow">Experiment</span><input class="ghost ik-et" value="${esc(l.exp.title)}" data-ch="ikl-exp" data-f="title" data-id="${l.id}"><small class="muted">${esc(l.exp.steps||"")} ${l.exp.minutes?"· ≈ "+l.exp.minutes+" min":""}</small>
      <span class="row-btns">${l.taskId&&tById(l.taskId)?`<span class="muted small">In your planner</span>`:`<button class="btn xs" data-act="ikl-plan" data-id="${l.id}">Add to planner</button>`}</span></div>`:
      `<span class="row-btns"><button class="btn xs" data-act="ikl-exp-new" data-id="${l.id}">Write an experiment</button><button class="btn xs" data-act="ikl-exp-ai" data-id="${l.id}" ${ui.iklBusy===l.id?"disabled":""}>${ui.iklBusy===l.id?"Thinking…":"Suggest an experiment"}</button></span>`}
    <button class="ib xs ik-ldel" data-act="ikl-del" data-id="${l.id}" aria-label="Remove connection">×</button></div>`;}
function ikSave(){mSave("ikigai");}
KEY["ik-add"]=el=>{const v=el.value.trim();if(!v||!mindOk())return;M.ikigai.items.push({id:"i"+uid(),text:clip(v,120),areas:(ui.ikAreas||["love"]).slice(),created:today()});ikSave();render();};
ACT["ik-area-new"]=el=>{const a=(ui.ikAreas||["love"]).slice(),v=el.dataset.v,i=a.indexOf(v);if(i>=0){if(a.length>1)a.splice(i,1);}else a.push(v);ui.ikAreas=a;render();};
ACT["ik-area"]=el=>{const it=M.ikigai.items.find(x=>x.id===el.dataset.id);if(!it)return;const a=it.areas||(it.areas=[]),i=a.indexOf(el.dataset.v);if(i>=0){if(a.length>1)a.splice(i,1);}else a.push(el.dataset.v);ikSave();render();};
CH["ik-f"]=el=>{const it=M.ikigai.items.find(x=>x.id===el.dataset.id);if(!it)return;const v=el.value.trim();if(!v){toast("Empty entries aren't saved. Use × to remove it.");render();return;}it.text=clip(v,120);ikSave();};
ACT["ik-del"]=el=>{const id=el.dataset.id;M.ikigai.items=M.ikigai.items.filter(x=>x.id!==id);M.ikigai.links.forEach(l=>{l.items=l.items.filter(x=>x!==id);});M.ikigai.links=M.ikigai.links.filter(l=>l.items.length>=2);ui.ikSel=(ui.ikSel||[]).filter(x=>x!==id);ikSave();render();};
ACT["ik-reg"]=el=>{ui.ikReg=el.dataset.v&&ui.ikReg!==el.dataset.v?el.dataset.v:null;render();};
CH["ik-sel"]=el=>{const s=new Set(ui.ikSel||[]);el.checked?s.add(el.dataset.id):s.delete(el.dataset.id);ui.ikSel=[...s];render();};
ACT["ik-clear"]=()=>{ui.ikSel=[];render();};
ACT["ik-connect"]=()=>{const ids=(ui.ikSel||[]).slice();if(ids.length<2||!mindOk())return;M.ikigai.links.unshift({id:"l"+uid(),items:ids,note:"",exp:null,taskId:null,src:"you",created:today()});ui.ikSel=[];ikSave();render();};
CH["ikl-f"]=el=>{const l=M.ikigai.links.find(x=>x.id===el.dataset.id);if(l){l[el.dataset.f]=el.value;ikSave();}};
CH["ikl-exp"]=el=>{const l=M.ikigai.links.find(x=>x.id===el.dataset.id);if(l&&l.exp){l.exp[el.dataset.f]=el.value;ikSave();}};
ACT["ikl-exp-new"]=el=>{const l=M.ikigai.links.find(x=>x.id===el.dataset.id);if(!l)return;l.exp={title:"Try: "+ikText(l.items).join(" + "),steps:"",minutes:45};ikSave();render();};
ACT["ikl-del"]=el=>{M.ikigai.links=M.ikigai.links.filter(x=>x.id!==el.dataset.id);ikSave();render();};
ACT["ikl-plan"]=el=>{const l=M.ikigai.links.find(x=>x.id===el.dataset.id);if(!l||!l.exp)return;const t=expTask(l.exp.title,l.exp.minutes,[l.exp.steps,"From your Ikigai map: "+ikText(l.items).join(" + ")].filter(Boolean).join("\n"));if(t){l.taskId=t.id;ikSave();render();toastUndo("Added to your Inbox. Schedule it whenever you like.");}};
function ikMapData(){return M.ikigai.items.map(i=>`[${i.id}] ${dataSafe(i.text)} — ${(i.areas||[]).map(a=>IK.find(x=>x[0]===a)[2]).join(", ")}`).join("\n");}
ACT["ikl-exp-ai"]=async el=>{const l=M.ikigai.links.find(x=>x.id===el.dataset.id);if(!l)return;ui.iklBusy=l.id;render();
  const mems=memRelevant(ikText(l.items).join(" "),{cats:["prefs","values","motivation","temporary"],k:5});
  try{const r=await mindAI([MIND_VOICE,"",`Task: they connected these interests: ${ikText(l.items).map(dataSafe).join(" + ")}${l.note?` (their note: ${dataSafe(l.note)})`:""}. Suggest ONE small, low-stakes experiment (30-120 minutes) that lets them find out whether this combination is interesting to them. Exploration, not a business plan. Use their real projects if relevant.`,`Return only JSON: {"title":str (imperative, max 80 chars),"steps":str (1-3 short lines),"minutes":number}`,`<data name="map">${ikMapData()}</data>`,"<data name=\"projects\">"+FOLD().filter(f=>!f.archived&&fPath(f.id).length<=2).map(f=>dataSafe(fPathLabel(f.id))).join("; ")+"</data>",mems.length?"<data name=\"approved_memories\">"+mems.map(memLine).join("\n")+"</data>":""].join("\n"));
    const cur=M.ikigai.links.find(x=>x.id===l.id);if(cur&&str(r&&r.title)){cur.exp={title:str(r.title,90),steps:str(r.steps,300),minutes:Math.max(15,Math.min(180,Math.round(Number(r.minutes)||45))),ai:true};ikSave();memMarkUsed(mems.map(m=>m.id),"Ikigai experiment");}}
  catch(e){toast(aiErrText(e));}
  ui.iklBusy=null;render();};
ACT["ik-ai"]=async()=>{ui.ikBusy=true;ui.ikErr=null;render();
  const ids=new Set(M.ikigai.items.map(i=>i.id)), mems=memRelevant(M.ikigai.items.map(i=>i.text).join(" "),{cats:["values","goals","prefs","motivation"],k:6});
  const prompt=[MIND_VOICE,"","Task: look at their Ikigai-style map (four areas: love, good at or want to develop, could help others, could be paid for). Identify overlaps, transferable skills, possible career directions, connections between their personal projects, chances to combine interests, skills worth developing, conflicts, and interests that deserve to stay hobbies. Don't push monetizing everything or one ultimate purpose. Be specific to their entries. Suggest up to 3 small experiments (30-120 min), each built from 2-3 entry ids.",
    `Return only JSON: {"overlaps":[str],"skills":[str],"careers":[str],"connections":[str],"combine":[str],"develop":[str],"conflicts":[str],"hobbies":[str],"experiments":[{"title":str,"steps":str,"minutes":number,"items":[ids]}]} (each list max 3; empty lists are fine)`,
    `<data name="map">${ikMapData()}</data>`,M.direction.text?`<data name="direction">${dataSafe(M.direction.text)}</data>`:"","<data name=\"goals\">"+activeGoals().slice(0,8).map(goalCtxLine).join("\n")+"</data>",mems.length?"<data name=\"approved_memories\">"+mems.map(memLine).join("\n")+"</data>":""].join("\n");
  try{const r=await mindAI(prompt);const L=k=>arr(r&&r[k],3).map(x=>str(x,260)).filter(Boolean);
    M.ikigai.ai={at:Date.now(),r:{overlaps:L("overlaps"),skills:L("skills"),careers:L("careers"),connections:L("connections"),combine:L("combine"),develop:L("develop"),conflicts:L("conflicts"),hobbies:L("hobbies"),
      experiments:arr(r&&r.experiments,3).map(x=>({title:str(x&&x.title,90),steps:str(x&&x.steps,300),minutes:Math.max(15,Math.min(180,Math.round(Number(x&&x.minutes)||45))),items:arr(x&&x.items,3).filter(id=>ids.has(id))})).filter(x=>x.title&&x.items.length>=2)}};
    ikSave();memMarkUsed(mems.map(m=>m.id),"Ikigai map");}
  catch(e){ui.ikErr=aiErrText(e);}
  ui.ikBusy=false;render();};
function ikAiView(a){const r=a.r,S2=(t,l)=>l.length?`<h4>${t}</h4><ul class="an-l">${l.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:"";
  return `<div class="an"><h4><span class="tag-ai">AI</span> What Claude sees <small class="muted">${new Date(a.at).toLocaleDateString("en-GB",{day:"numeric",month:"short"})}</small></h4><p class="muted small">Observations to explore, not a plan for your life.</p>
    ${S2("Overlaps",r.overlaps)}${S2("Transferable skills",r.skills)}${S2("Possible directions",r.careers)}${S2("Connections between projects",r.connections)}${S2("Worth combining",r.combine)}${S2("Skills worth developing",r.develop)}${S2("Possible conflicts",r.conflicts)}${S2("Fine as hobbies",r.hobbies)}
    ${r.experiments.length?`<h4>Small experiments</h4>${r.experiments.map((x,i)=>`<div class="an-try"><span><b>${esc(x.title)}</b><br><small class="muted">${esc(ikText(x.items).join(" + "))} · ${esc(x.steps)} · ≈ ${x.minutes} min</small></span>${x.taken?`<span class="muted small">kept</span>`:`<button class="btn xs" data-act="ik-take" data-i="${i}">Keep as connection</button>`}</div>`).join("")}`:""}</div>`;}
ACT["ik-take"]=el=>{const x=M.ikigai.ai.r.experiments[Number(el.dataset.i)];if(!x)return;M.ikigai.links.unshift({id:"l"+uid(),items:x.items,note:"",exp:{title:x.title,steps:x.steps,minutes:x.minutes,ai:true},taskId:null,src:"ai",created:today()});x.taken=true;ikSave();render();};

/* ---------- An ordinary Tuesday ---------- */
const FUT_Q=[["wake","Where do I wake up?"],["home","What does my home look like?"],["work","What kind of work do I do?"],["freedom","How much freedom do I have over my schedule?"],["create","What am I creating?"],["learn","What am I learning?"],["evening","How do I spend my evenings?"],["people","Who is part of my life?"],["solved","What problems have I resolved?"],["tolerate","What do I no longer have to tolerate?"],["meaning","What makes this life meaningful to me?"]];
function futById(id){return M.futures.list.find(f=>f.id===id);}
function viewFuture(){
  const ok=mindOk(), f=ui.futId&&futById(ui.futId);
  if(f)return futEditor(f);
  return `<div class="reflect future">${refBack()}${mindBlocker()}<h2>An ordinary Tuesday</h2>
    <p class="muted">Describe one ordinary day in a life you'd want, a few years out. Not a highlight reel: a Tuesday. Save as many versions as you like; none of them is a commitment.</p>
    <div class="row-btns">${[1,3,5,10].map(y=>`<button class="btn sm" data-act="fut-new" data-y="${y}" ${ok?"":"disabled"}>+ ${y} year${y>1?"s":""} from now</button>`).join("")}</div>
    <div class="fut-list">${M.futures.list.map(x=>`<button class="core-li" data-act="fut-open" data-id="${x.id}"><b>${esc(x.title||"Untitled future")}</b><small>${x.horizon} year${x.horizon>1?"s":""} out · ${fmt(iso(new Date(x.updated||x.created)))}</small></button>`).join("")||`<p class="muted small">No futures yet.</p>`}</div></div>`;
}
ACT["fut-new"]=el=>{if(!mindOk())return;const y=Number(el.dataset.y)||5,id="u"+uid();M.futures.list.unshift({id,title:"",horizon:y,text:"",answers:{},ai:null,created:Date.now(),updated:Date.now()});mSave("futures");ui.futId=id;render();setTimeout(()=>{const t=document.querySelector(".fut-text");if(t)t.focus();},40);};
ACT["fut-open"]=el=>{ui.futId=el.dataset.id;render();window.scrollTo(0,0);};
ACT["fut-list"]=()=>{ui.futId=null;render();};
function futUpd(id,fn){const f=futById(id);if(!f||!mindOk())return;fn(f);f.updated=Date.now();mSave("futures");}
function futEditor(f){const ok=mindOk(), busy=ui.futBusy===f.id;
  return `<div class="reflect future">${refBack()}<button class="lnk sm" data-act="fut-list">← All futures</button>${mindBlocker()}
    <section class="core-book"><span class="eyebrow">An ordinary Tuesday</span>
      <div class="jr-meta"><input class="jr-title" placeholder="Name this future (optional)" value="${esc(f.title||"")}" data-in="fut-f" data-f="title" data-id="${f.id}" ${ok?"":"disabled"}>
        <select class="sm" data-ch="fut-h" data-id="${f.id}">${[1,3,5,10].map(y=>`<option value="${y}" ${f.horizon===y?"selected":""}>${y} year${y>1?"s":""} from now</option>`).join("")}</select></div>
      <textarea class="core-notes fut-text" data-in="fut-f" data-f="text" data-id="${f.id}" data-fk="fut-text" placeholder="It's a Tuesday, ${f.horizon} year${f.horizon>1?"s":""} from now. I wake up…" ${ok?"":"disabled"}>${esc(f.text||"")}</textarea>
      <details class="core-sec" data-tg="fut-q" ${ui.expanded["fut-q"]?"open":""}><summary><h3>Prompts</h3><small class="muted">optional</small></summary>${FUT_Q.map(([k,q])=>`<label class="dq">${esc(q)}<textarea rows="2" data-in="fut-a" data-k="${k}" data-id="${f.id}" data-fk="fq-${k}" ${ok?"":"disabled"}>${esc((f.answers||{})[k]||"")}</textarea></label>`).join("")}</details>
      <div class="row-btns"><button class="btn sm" data-act="fut-ai" data-id="${f.id}" ${ok&&!busy?"":"disabled"}>${busy?"Claude is reading…":f.ai?"Connect to my goals again":"Connect this to my current goals"}</button><button class="btn sm" data-act="fut-del" data-id="${f.id}">Delete</button><span class="js-mstat mstat" data-s="ok">${mStatusText()}</span></div>
      ${ui.futErr?`<p class="warn small">${esc(ui.futErr)}</p>`:""}${f.ai&&f.ai.r?futAiView(f):""}</section></div>`;}
INP["fut-f"]=el=>futUpd(el.dataset.id,f=>{f[el.dataset.f]=el.value;});
INP["fut-a"]=el=>futUpd(el.dataset.id,f=>{(f.answers||(f.answers={}))[el.dataset.k]=el.value;});
CH["fut-h"]=el=>{futUpd(el.dataset.id,f=>{f.horizon=Number(el.value);});render();};
ACT["fut-del"]=el=>{const f=futById(el.dataset.id);if(!f)return;confirmBox("Delete this future?",`“${clip(f.title||f.text,80)||"Untitled future"}” will be removed.`,"Delete",()=>{M.futures.list=M.futures.list.filter(x=>x.id!==f.id);mSave("futures");ui.futId=null;render();});};
ACT["fut-ai"]=async el=>{const f=futById(el.dataset.id);if(!f)return;const ans=FUT_Q.filter(([k])=>(f.answers||{})[k]&&f.answers[k].trim());
  if((f.text||"").trim().length<40&&!ans.length){toast("Describe the day a bit more first.");return;}
  ui.futBusy=f.id;ui.futErr=null;render();
  const mems=memRelevant(f.text+" "+ans.map(([k])=>f.answers[k]).join(" "),{cats:["values","goals","prefs","temporary"],k:6});
  const prompt=[MIND_VOICE,"",`Task: they imagined an ordinary day ${f.horizon} year(s) from now. Connect it to their current goals and projects: which existing projects support this future, which capabilities they'd need to build, which ambitions compete with it or with each other, what they could realistically start now (small, within weeks), and small experiments to find out whether they'd actually want this lifestyle. Only use what's in the data; say when the description is too vague to tell.`,
    `Return only JSON: {"supports":[{"name":str (a goal or project from the data),"why":str}],"capabilities":[str],"conflicts":[str],"start":[{"title":str,"minutes":number}],"experiments":[{"title":str,"steps":str,"minutes":number}]} (each max 3)`,
    `<data name="future" horizon="${f.horizon} years">${dataSafe(f.text)}${ans.length?"\n"+ans.map(([k,q])=>`Q: ${q}\nA: ${dataSafe(f.answers[k])}`).join("\n"):""}</data>`,
    "<data name=\"goals\">"+activeGoals().map(goalCtxLine).join("\n")+"</data>","<data name=\"projects\">"+FOLD().filter(x=>!x.archived&&fPath(x.id).length<=2).map(x=>dataSafe(fPathLabel(x.id))).join("; ")+"</data>",
    M.direction.text?`<data name="direction">${dataSafe(M.direction.text)}</data>`:"",mems.length?"<data name=\"approved_memories\">"+mems.map(memLine).join("\n")+"</data>":""].join("\n");
  try{const r=await mindAI(prompt);const mins=x=>Math.max(15,Math.min(180,Math.round(Number(x)||45)));
    futUpd(f.id,x=>{x.ai={at:Date.now(),r:{supports:arr(r&&r.supports,3).filter(s=>s&&str(s.name)).map(s=>({name:str(s.name,90),why:str(s.why,220)})),capabilities:arr(r&&r.capabilities,3).map(c=>str(c,200)).filter(Boolean),conflicts:arr(r&&r.conflicts,3).map(c=>str(c,240)).filter(Boolean),
      start:arr(r&&r.start,3).filter(s=>s&&str(s.title)).map(s=>({title:str(s.title,90),minutes:mins(s.minutes)})),experiments:arr(r&&r.experiments,3).filter(s=>s&&str(s.title)).map(s=>({title:str(s.title,90),steps:str(s.steps,300),minutes:mins(s.minutes)}))}};});
    memMarkUsed(mems.map(m=>m.id),"Future life");}
  catch(e){ui.futErr=aiErrText(e);}
  ui.futBusy=null;render();};
function futAiView(f){const r=f.ai.r,L=(t,l)=>l.length?`<h4>${t}</h4><ul class="an-l">${l.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:"";
  const act=(x,i,k)=>`<div class="an-try"><span><b>${esc(x.title)}</b>${x.steps?`<br><small class="muted">${esc(x.steps)}</small>`:""} <small class="muted">≈ ${x.minutes} min</small></span>${x.added?`<span class="muted small">added</span>`:`<button class="btn xs" data-act="fut-add" data-id="${f.id}" data-k="${k}" data-i="${i}">Add to planner</button>`}</div>`;
  return `<div class="an"><h4><span class="tag-ai">AI</span> How it connects</h4><p class="muted small">A reading of one possible future. You don't have to want it.</p>
    ${r.supports.length?`<h4>Projects that already point this way</h4><ul class="an-l">${r.supports.map(s=>`<li><b>${esc(s.name)}</b>: ${esc(s.why)}</li>`).join("")}</ul>`:""}
    ${L("Capabilities you'd need",r.capabilities)}${L("What competes with it",r.conflicts)}
    ${r.start.length?`<h4>What you could start now</h4>${r.start.map((x,i)=>act(x,i,"start")).join("")}`:""}
    ${r.experiments.length?`<h4>Experiments: do you actually want this?</h4>${r.experiments.map((x,i)=>act(x,i,"experiments")).join("")}`:""}</div>`;}
ACT["fut-add"]=el=>{const f=futById(el.dataset.id),x=f&&f.ai&&f.ai.r[el.dataset.k][Number(el.dataset.i)];if(!x)return;const t=expTask(x.title,x.minutes,[x.steps,"From your future: "+(f.title||f.horizon+" years out")].filter(Boolean).join("\n"));if(t){futUpd(f.id,()=>{x.added=true;});render();toastUndo("Added to your Inbox.");}};

/* ---------- Letters to myself ---------- */
const LETTER_OCC=[["behind","Read when I feel behind"],["create","Read when I hate everything I create"],["compare","Read when I compare myself to other people"],["quit","Read when I want to quit"],["why","Read when I forget why I started"],["doubt","Read when I doubt my abilities"],["date","Open on a date"],["milestone","Open at a milestone"],["custom","Something else"]];
const LETTER_OCC_MAP=Object.fromEntries(LETTER_OCC);
const OCC_OBS={behind:["overwhelmed","motivation","exhausted"],create:["fear"],compare:["fear","motivation"],quit:["motivation","goal"],why:["why","motivation","goal"],doubt:["fear","understand"]};
const letById=id=>M.letters.list.find(l=>l.id===id);
const sealed=l=>l.openOn&&l.openOn>today();
function lettersFor(obstacle,folder,goal){const fp=folder?fPath(folder).map(f=>f.id):[];
  return M.letters.list.filter(l=>!sealed(l)&&(l.text||"").trim()).map(l=>{let s=0;if(l.obstacle&&l.obstacle===obstacle)s+=3;if((OCC_OBS[l.occasion]||[]).includes(obstacle))s+=2;if(l.goal&&l.goal===goal)s+=2;if(l.folder&&fp.includes(l.folder))s+=2;if((l.folder||l.goal)&&!(l.goal===goal||fp.includes(l.folder)))s-=2;return {l,s};}).filter(x=>x.s>=2).sort((a,b)=>b.s-a.s).map(x=>x.l);}
function viewLetters(){
  const ok=mindOk(), l=ui.letId&&letById(ui.letId);
  if(l)return letterView(l);
  const list=M.letters.list.slice().sort((a,b)=>(b.created||0)-(a.created||0));
  return `<div class="reflect letters">${refBack()}${mindBlocker()}<h2>Letters to myself</h2>
    <p class="muted">Messages from you, for specific moments. Four Lanes may point you to one when it fits, and always shows it exactly as you wrote it. Claude never writes these.</p>
    <div class="row-btns"><button class="btn sm primary" data-act="let-new" ${ok?"":"disabled"}>Write a letter</button></div>
    <div class="let-list">${list.map(x=>`<button class="let-li ${sealed(x)?"sealed":""}" data-act="let-open" data-id="${x.id}"><span class="let-occ">${esc(x.occasion==="custom"&&x.title?x.title:LETTER_OCC_MAP[x.occasion]||"Letter")}</span><small>${sealed(x)?`Sealed until ${fmt(x.openOn)}`:`Written ${fmt(iso(new Date(x.created)))}`}${x.folder?" · "+esc(fLabel(x.folder)):x.goal&&S.goals.items.find(g=>g.id===x.goal)?" · "+esc(S.goals.items.find(g=>g.id===x.goal).title):""}${(x.reads||[]).length?` · read ${plural(x.reads.length,"time")}`:""}</small></button>`).join("")||`<p class="muted small">No letters yet. Write the first one on a good day, for a bad one.</p>`}</div></div>`;
}
ACT["let-new"]=()=>{if(!mindOk())return;const id="w"+uid();M.letters.list.unshift({id,occasion:"behind",title:"",text:"",folder:null,goal:null,obstacle:null,openOn:null,milestone:"",created:Date.now(),updated:Date.now(),reads:[],editing:true});mSave("letters");ui.letId=id;render();setTimeout(()=>{const t=document.querySelector(".let-text");if(t)t.focus();},40);};
ACT["let-open"]=el=>{const l=letById(el.dataset.id);if(!l)return;ui.letId=l.id;ui.letEdit=false;render();window.scrollTo(0,0);};
ACT["let-list"]=()=>{const l=ui.letId&&letById(ui.letId);if(l&&!(l.text||"").trim()){M.letters.list=M.letters.list.filter(x=>x!==l);mSave("letters");}ui.letId=null;render();};
function letUpd(id,fn){const l=letById(id);if(!l||!mindOk())return;fn(l);l.updated=Date.now();mSave("letters");}
function letterView(l){const ok=mindOk(), edit=l.editing||ui.letEdit, sl=sealed(l)&&!edit;
  if(sl)return `<div class="reflect letters">${refBack()}<button class="lnk sm" data-act="let-list">← All letters</button><section class="letter sealed-v"><p class="let-occ">${esc(LETTER_OCC_MAP[l.occasion]||"Letter")}</p><p>Sealed until <b>${fmtFull(l.openOn)}</b>. Written ${fmt(iso(new Date(l.created)))}.</p><button class="btn sm" data-act="let-early" data-id="${l.id}">Open early</button></section></div>`;
  if(edit)return `<div class="reflect letters">${refBack()}<button class="lnk sm" data-act="let-list">← All letters</button>${mindBlocker()}
    <section class="letter editing"><div class="let-meta"><select class="sm" data-ch="let-f" data-f="occasion" data-id="${l.id}">${LETTER_OCC.map(([k,v])=>`<option value="${k}" ${l.occasion===k?"selected":""}>${v}</option>`).join("")}</select>
      ${l.occasion==="custom"?`<input class="sm" placeholder="Read when…" value="${esc(l.title||"")}" data-in="let-i" data-f="title" data-id="${l.id}">`:""}
      ${l.occasion==="date"?`<label class="inline small">Open on <input type="date" class="sm" min="${addDays(today(),1)}" value="${l.openOn||""}" data-ch="let-f" data-f="openOn" data-id="${l.id}"></label>`:""}
      ${l.occasion==="milestone"?`<input class="sm" placeholder="Which milestone? e.g. first draft finished" value="${esc(l.milestone||"")}" data-in="let-i" data-f="milestone" data-id="${l.id}">`:""}</div>
      <textarea class="let-text" data-in="let-i" data-f="text" data-id="${l.id}" data-fk="let-text" placeholder="Dear me," ${ok?"":"disabled"}>${esc(l.text||"")}</textarea>
      <div class="let-meta"><label class="inline small">About <select class="sm" data-ch="let-link" data-id="${l.id}"><option value="">Anything</option><optgroup label="Goals">${activeGoals().map(g=>`<option value="g:${g.id}" ${l.goal===g.id?"selected":""}>${esc(g.title)}</option>`).join("")}</optgroup><optgroup label="Projects">${FOLD().filter(f=>!f.archived&&f.kind!=="semester").map(f=>`<option value="f:${f.id}" ${!l.goal&&l.folder===f.id?"selected":""}>${esc(fPathLabel(f.id))}</option>`).join("")}</optgroup></select></label>
        <label class="inline small">For when <select class="sm" data-ch="let-f" data-f="obstacle" data-id="${l.id}"><option value="">Any obstacle</option>${OBSTACLES.filter(o=>o[0]!=="other").map(([k,v])=>`<option value="${k}" ${l.obstacle===k?"selected":""}>${v}</option>`).join("")}</select></label></div>
      <div class="row-btns"><button class="btn sm primary" data-act="let-done" data-id="${l.id}">Done</button><button class="btn sm" data-act="let-del" data-id="${l.id}">Delete</button><span class="js-mstat mstat" data-s="ok">${mStatusText()}</span></div></section></div>`;
  return `<div class="reflect letters">${refBack()}<button class="lnk sm" data-act="let-list">← All letters</button>
    <section class="letter"><p class="let-occ">${esc(l.occasion==="custom"&&l.title?l.title:LETTER_OCC_MAP[l.occasion]||"Letter")}${l.occasion==="milestone"&&l.milestone?": "+esc(l.milestone):""}</p>
      <div class="let-body">${esc(l.text).replace(/\n/g,"<br>")}</div><p class="let-sign muted small">You wrote this on ${fmtFull(iso(new Date(l.created)))}.</p></section>
    <div class="row-btns"><button class="btn sm" data-act="let-edit" data-id="${l.id}">Edit</button></div></div>`;}
INP["let-i"]=el=>letUpd(el.dataset.id,l=>{l[el.dataset.f]=el.value;});
CH["let-f"]=el=>{letUpd(el.dataset.id,l=>{l[el.dataset.f]=el.value||null;if(el.dataset.f==="occasion"&&el.value!=="date")l.openOn=null;});render();};
CH["let-link"]=el=>{const [k,v]=(el.value||":").split(":");letUpd(el.dataset.id,l=>{l.goal=k==="g"?v:null;l.folder=k==="f"?v:null;});};
ACT["let-done"]=el=>{const x=letById(el.dataset.id);if(x&&!(x.text||"").trim()){toast("Write the letter first.");return;}if(x&&x.occasion==="date"&&!x.openOn){toast("Pick the date it should open on.");return;}letUpd(el.dataset.id,l=>{l.editing=false;});ui.letEdit=false;const l=letById(el.dataset.id);render();toast(l&&sealed(l)?`Sealed until ${fmtLong(l.openOn)}.`:"Letter saved.");};
ACT["let-edit"]=()=>{ui.letEdit=true;render();};
ACT["let-early"]=el=>confirmBox("Open it early?","Past you sealed this for a reason. It's yours to open anyway.","Open",()=>{letUpd(el.dataset.id,l=>{l.openOn=null;l.reads=(l.reads||[]).concat(today());});render();});
ACT["let-del"]=el=>{const l=letById(el.dataset.id);if(!l)return;confirmBox("Delete this letter?","It will be removed for good.","Delete",()=>{M.letters.list=M.letters.list.filter(x=>x.id!==l.id);mSave("letters");ui.letId=null;render();});};
// reading a letter (from the list, I'm stuck or Today) records the date
function letterRead(id){letUpd(id,l=>{l.reads=(l.reads||[]).concat(today()).slice(-30);});}
const letOpenBase=ACT["let-open"];ACT["let-open"]=el=>{const l=letById(el.dataset.id);if(l&&!sealed(l)&&!l.editing)letterRead(l.id);letOpenBase(el);};
function letterNudge(){if(!mindOk())return "";const l=M.letters.list.find(x=>x.occasion==="date"&&x.openOn&&x.openOn<=today()&&!(x.reads||[]).length&&(x.text||"").trim());if(!l)return "";
  return `<div class="st-nudge small"><span>✉ A letter from ${fmt(iso(new Date(l.created)))} is ready to open.</span><button class="btn xs" data-act="let-go" data-id="${l.id}">Open it</button></div>`;}
ACT["let-go"]=el=>{ui.letId=el.dataset.id;ui.letEdit=false;letterRead(el.dataset.id);goReflect("letters",{});};
function stuckLetter(s){if(!mindOk()||!s.obstacle)return "";const c=s.ctx,l=lettersFor(s.obstacle,c.folder,c.goal)[0];if(!l)return "";
  return (ui.stuckLetter===l.id?`<blockquote class="cq quit"><small class="muted">${esc(LETTER_OCC_MAP[l.occasion]||"Your letter")} · you wrote this on ${fmt(iso(new Date(l.created)))}</small><br>${esc(l.text).replace(/\n/g,"<br>")}</blockquote>`:
    `<div class="st-let small">✉ You wrote a letter for moments like this: <b>${esc(l.occasion==="custom"&&l.title?l.title:LETTER_OCC_MAP[l.occasion])}</b> <button class="btn xs" data-act="stuck-letter" data-id="${l.id}">Read it</button></div>`);}
ACT["stuck-letter"]=el=>{ui.stuckLetter=el.dataset.id;letterRead(el.dataset.id);renderStuck();};

/* ---------- monthly review ---------- */
const monthKey=d=>d.slice(0,7);
function defaultMonth(){const t=today();return parseD(t).getDate()<=7?monthKey(addDays(t.slice(0,8)+"01",-1)):monthKey(t);}
function monthDays(mk){const out=[];let d=mk+"-01";while(d.startsWith(mk)){out.push(d);d=addDays(d,1);}return out;}
function monthFacts(mk){
  const days=monthDays(mk), first=days[0], last=days[days.length-1];
  const proj={}; let doneMin=0, planMin=0;
  days.forEach(d=>dayBlocks(d).forEach(b=>{if(b.locked)return;const f=blockFolder(b),p=f?fPath(f):[],k=p.length?p[Math.min(p.length,3)-1].id:"_";const x=proj[k]||(proj[k]={p:0,d:0});x.p+=blockMin(b);planMin+=blockMin(b);if(b.done){const m=b.actual||blockMin(b);x.d+=m;doneMin+=m;}}));
  const lanes={}; days.forEach(d=>{const l=(S.log.days||{})[d]||{};Object.entries(l).forEach(([k,v])=>{lanes[k]=(lanes[k]||0)+Number(v||0);});});
  const tasks=S.tasks.items.filter(t=>t.doneAt&&t.doneAt>=first&&t.doneAt<=last);
  const dls=allDeadlines({done:true}).filter(d=>d.date>=first&&d.date<=last);
  const pri=activeGoals().filter(g=>goalState(g)==="priority"), priSet=new Set(pri.flatMap(g=>g.folder&&fById(g.folder)?subtree(g.folder):[]));
  let priMin=0; days.forEach(d=>dayBlocks(d).forEach(b=>{if(b.done&&priSet.has(blockFolder(b)))priMin+=b.actual||blockMin(b);}));
  const stuck=(M.stuck.log||[]).filter(x=>x.date>=first&&x.date<=last);
  const ents=Object.values(M.J).filter(e=>!e.private&&e.date>=first&&e.date<=last&&(e.text||"").trim()).sort((a,b)=>a.date<b.date?-1:1);
  const weeks=Object.keys(M.W).filter(wk=>addDays(wk,6)>=first&&wk<=last).sort();
  return {mk,first,last,proj:Object.entries(proj).map(([k,v])=>({k,name:k==="_"?"No project":fLabel(k),...v})).sort((a,b)=>b.d-a.d||b.p-a.p),doneMin,planMin,lanes,tasks,dls,pri,priMin,stuck,ents,weeks};
}
function viewMonthly(){
  const mk=ui.monthKey||defaultMonth(), F=monthFacts(mk), m=M.months[mk]||{}, ok=mindOk(), busy=ui.moBusy===mk, label=parseD(mk+"-01").toLocaleDateString("en-US",{month:"long",year:"numeric"});
  const tot=F.doneMin||1, shareBar=v=>`<span class="mo-bar"><span style="width:${Math.round(v/tot*100)}%"></span></span>`;
  const obs={}; F.stuck.forEach(x=>{obs[x.obstacle]=(obs[x.obstacle]||0)+1;});
  return `<div class="monthly"><div class="rangenav"><button class="ib" data-act="mo-nav" data-v="-1" aria-label="Previous month">‹</button><h2>${label}</h2><button class="ib" data-act="mo-nav" data-v="1" aria-label="Next month" ${mk>=monthKey(today())?"disabled":""}>›</button></div>
    <p class="lede">The facts first ${ruleTag}, then an optional read by Claude. Only conclusions the data supports.</p>
    <section class="sec"><h3>Where the time went</h3><p class="muted small">${hm(F.doneMin)} done of ${hm(F.planMin)} planned in sessions · ${plural(F.tasks.length,"task")} completed${F.dls.length?` · deadlines: ${F.dls.filter(d=>d.done).length} met, ${F.dls.filter(d=>!d.done&&d.date<today()).length} missed`:""}</p>
      ${F.proj.slice(0,8).map(x=>`<div class="mo-row"><span>${esc(x.name)}</span><small class="muted">${hm(x.d)} / ${hm(x.p)} planned</small>${shareBar(x.d)}</div>`).join("")||`<p class="empty sm">No sessions this month.</p>`}</section>
    ${F.pri.length?`<section class="sec"><h3>Stated vs actual</h3><p>${plural(F.pri.length,"goal")} marked Priority (${F.pri.map(g=>esc(g.title)).join(", ")}) got <b>${F.doneMin?Math.round(F.priMin/F.doneMin*100):0}%</b> of the session time you actually did.${F.doneMin&&F.priMin/F.doneMin<.4?" That's less than half: either the priorities or the schedule isn't telling the truth.":""}</p></section>`:""}
    ${F.stuck.length?`<section class="sec"><h3>When you got stuck</h3><p class="small">${Object.entries(obs).sort((a,b)=>b[1]-a[1]).map(([k,n])=>`${esc(OBST[k]||k)} ×${n}`).join(" · ")}</p></section>`:""}
    <section class="sec"><h3>Your notes <small class="muted">private</small></h3><textarea rows="3" data-in="mo-note" data-mk="${mk}" placeholder="Anything you want to remember about this month" ${ok?"":"disabled"}>${esc(m.note||"")}</textarea>
      <p class="muted small">${F.ents.length?`${plural(F.ents.length,"journal entry").replace("entrys","entries")}`:"No journal entries"} and ${plural(F.weeks.length,"weekly reflection")} this month.</p>
      <div class="row-btns"><button class="btn sm" data-act="mo-ai" data-mk="${mk}" ${ok&&!busy?"":"disabled"}>${busy?"Claude is reading the month…":m.ai?"Read the month again":"Ask Claude for a monthly read"}</button></div>
      ${ui.moErr?`<p class="warn small">${esc(ui.moErr)}</p>`:""}${m.ai&&m.ai.r?moAiView(m.ai):""}</section></div>`;
}
ACT["mo-nav"]=el=>{const mk=ui.monthKey||defaultMonth();const d=parseD(mk+"-01");d.setMonth(d.getMonth()+Number(el.dataset.v));ui.monthKey=iso(d).slice(0,7);render();};
INP["mo-note"]=el=>{if(!mindOk())return;const m=M.months[el.dataset.mk]||(M.months[el.dataset.mk]={});m.note=el.value;mSave("months");};
ACT["mo-ai"]=async el=>{const mk=el.dataset.mk,F=monthFacts(mk),m=M.months[mk]||{};ui.moBusy=mk;ui.moErr=null;render();
  const gs=activeGoals(), gids=new Set(gs.map(g=>g.id)), eids=new Set(F.ents.map(e=>e.id)), wks=new Set(F.weeks);
  const mems=memRelevant(F.ents.map(e=>e.text).join(" ").slice(0,3000)+" "+(m.note||""),{cats:["patterns","obstacles","strategies","values","goals","temporary"],k:8,min:.9});
  const prompt=[MIND_VOICE,"",`Task: a monthly review of ${mk}. Explore, using only the data: changes in interests, changes in priorities, progress toward goals that matter, recurring obstacles, strategies that worked, projects that took a disproportionate share of time, gaps between stated priorities and actual activity, and goals that may need reconsidering. Draw only conclusions the data supports; if it's thin, say so and leave lists empty. Reference journal entries and weeks by their ids so they can be linked.`,
    `Return only JSON: {"interests":str|null,"priorities":str|null,"progress":[{"goal_id":id,"text":str}],"obstacles":[str],"strategies":[str],"disproportionate":[{"name":str,"note":str}],"mismatch":str|null,"reconsider":[{"goal_id":id,"why":str}],"refs":{"entries":[ids],"weeks":[week ids]}} (lists max 3)`,
    `<data name="month_facts">Sessions: ${hm(F.doneMin)} done of ${hm(F.planMin)} planned. Tasks completed: ${F.tasks.length}.\nBy project (done/planned): ${F.proj.slice(0,10).map(x=>`${dataSafe(x.name)} ${hm(x.d)}/${hm(x.p)}`).join("; ")}\nLogged hours by lane: ${Object.entries(F.lanes).map(([k,v])=>`${(LANE[k]||{}).name||k} ${h(v)}`).join("; ")}\nDeadlines: ${F.dls.map(d=>`${d.date} ${dataSafe(d.title)} ${d.done?"met":d.date<today()?"missed":"open"}`).join("; ")||"none"}\nPriority goals' share of done session time: ${F.doneMin?Math.round(F.priMin/F.doneMin*100):0}%\nI'm-stuck moments: ${F.stuck.map(x=>`${OBST[x.obstacle]||x.obstacle}${x.approach?" → tried "+dataSafe(x.approach):""}${x.outcome?" ("+x.outcome+")":""}`).join("; ")||"none"}</data>`,
    "<data name=\"goals\">"+gs.map(g=>`[${g.id}] `+goalCtxLine(g).slice(2)).join("\n")+"</data>",
    F.ents.length?"<data name=\"journal\">"+F.ents.slice(-12).map(e=>`[${e.id}] ${e.date}: ${clip(dataSafe(e.text),400)}`).join("\n")+"</data>":"",
    F.weeks.length?"<data name=\"weekly_reflections\">"+F.weeks.map(wk=>{const w=M.W[wk];return `[${wk}] `+WR_Q.filter(([k])=>(w.answers||{})[k]).map(([k,q])=>`${q} ${dataSafe(clip(w.answers[k],200))}`).join(" | ")+(w.ai&&w.ai.r&&w.ai.r.insight?" | insight then: "+dataSafe(w.ai.r.insight):"");}).join("\n")+"</data>":"",
    m.note?`<data name="their_note">${dataSafe(m.note)}</data>`:"",mems.length?"<data name=\"approved_memories\">"+mems.map(memLine).join("\n")+"</data>":""].join("\n");
  try{const r=await mindAI(prompt);
    const res={interests:str(r&&r.interests,400)||null,priorities:str(r&&r.priorities,400)||null,progress:arr(r&&r.progress,3).filter(p=>p&&gids.has(p.goal_id)).map(p=>({goal_id:p.goal_id,text:str(p.text,240)})),obstacles:arr(r&&r.obstacles,3).map(x=>str(x,240)).filter(Boolean),strategies:arr(r&&r.strategies,3).map(x=>str(x,240)).filter(Boolean),
      disproportionate:arr(r&&r.disproportionate,3).filter(x=>x&&str(x.name)).map(x=>({name:str(x.name,80),note:str(x.note,220)})),mismatch:str(r&&r.mismatch,400)||null,reconsider:arr(r&&r.reconsider,3).filter(p=>p&&gids.has(p.goal_id)).map(p=>({goal_id:p.goal_id,why:str(p.why,240)})),
      refs:{entries:arr(r&&r.refs&&r.refs.entries,6).filter(x=>eids.has(x)),weeks:arr(r&&r.refs&&r.refs.weeks,6).filter(x=>wks.has(x))}};
    const mm=M.months[mk]||(M.months[mk]={});mm.ai={at:Date.now(),r:res};mSave("months");memMarkUsed(mems.map(x=>x.id),"Monthly review "+mk);}
  catch(e){ui.moErr=aiErrText(e);}
  ui.moBusy=null;render();};
function moAiView(a){const r=a.r,P=(t,x)=>x?`<h4>${t}</h4><p>${esc(x)}</p>`:"",L=(t,l)=>l.length?`<h4>${t}</h4><ul class="an-l">${l.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:"",gt=id=>(S.goals.items.find(g=>g.id===id)||{}).title||"";
  return `<div class="an"><h4><span class="tag-ai">AI</span> The month, read back <small class="muted">${new Date(a.at).toLocaleDateString("en-GB",{day:"numeric",month:"short"})}</small></h4>
    ${P("Interests",r.interests)}${P("Priorities",r.priorities)}
    ${r.progress.length?`<h4>Progress on what matters</h4><ul class="an-l">${r.progress.map(p=>`<li><b>${esc(gt(p.goal_id))}</b>: ${esc(p.text)}</li>`).join("")}</ul>`:""}
    ${L("Recurring obstacles",r.obstacles)}${L("What worked",r.strategies)}
    ${r.disproportionate.length?`<h4>Took a big share</h4><ul class="an-l">${r.disproportionate.map(x=>`<li><b>${esc(x.name)}</b>: ${esc(x.note)}</li>`).join("")}</ul>`:""}
    ${P("Stated vs actual",r.mismatch)}
    ${r.reconsider.length?`<h4>Worth reconsidering</h4>${r.reconsider.map(p=>{const g=S.goals.items.find(x=>x.id===p.goal_id);return g?`<div class="prio-mv"><span><b>${esc(g.title)}</b>: ${esc(p.why)}</span>${goalStateSeg(g)}</div>`:"";}).join("")}`:""}
    ${r.refs.entries.length||r.refs.weeks.length?`<p class="muted small">Look back at: ${r.refs.entries.map(id=>M.J[id]?`<button class="lnk sm" data-act="j-open" data-id="${id}">${esc(M.J[id].title||fmt(M.J[id].date))}</button>`:"").concat(r.refs.weeks.map(wk=>`<button class="lnk sm" data-act="rv-open" data-wk="${wk}">week of ${fmt(wk)}</button>`)).join(", ")}</p>`:""}
    <p class="muted small">Nothing changes unless you press a button.</p></div>`;}
