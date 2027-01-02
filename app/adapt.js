"use strict";
/* Four Lanes — adaptive planning (phase 2): why a session was planned, ideas for a day focus, sorting out missed
   sessions, trimming an overfull day, the private weekly reflection with Claude's insight, and priority-aware weeks. */

/* ---------- why was this planned? ---------- */
function goalForFolder(fid){if(!fid||!fById(fid))return null;const fp=fPath(fid).map(f=>f.id);return activeGoals().find(g=>g.folder&&fp.includes(g.folder))||null;}
function taskWhy(t,date,focus){
  const r=[];
  if(t.pin===date)r.push("you made it the day's priority");
  if(t.due){const d=daysBetween(date,t.due);r.push(d<0?`it's overdue since ${fmt(t.due)}`:`it's due ${fmt(t.due)} (${inLabel(d)})`);}
  if(t.date&&t.date<date)r.push(`it was planned for ${fmt(t.date)}`);
  if(t.postponed)r.push(`it's been postponed ${plural(t.postponed,"time")}`);
  const g=goalForFolder(taskFolder(t)); if(g&&goalState(g)==="priority")r.push(`it belongs to your Priority goal “${g.title}”`);
  if(focus&&inFolders(t,new Set(subtree(focus))))r.push(`it's in the day's focus, ${fLabel(focus)}`);
  if(!r.length)r.push(`it's the next open task in ${fLabel(taskFolder(t))}`);
  return r;
}
function blockWhy(b,date){
  if(b.why)return [b.why];
  if(b.prepId)return ["it's a session from your exam prep plan"];
  if(b.hw){const c=courseById(b.hw.cid);return [`it's open homework${c?" for "+c.name:""}`];}
  if(b.taskId){const t=tById(b.taskId);return t?taskWhy(t,date,focusFolderOf(date)):[];}
  if(b.gen){const f=b.folder||focusFolderOf(date);return [`${f?fLabel(f):"the focus"} is the day's focus and had no open tasks left, so this is a study block`];}
  return [];
}
function whyBlock(b,date){
  if(b.done||!(b.gen||b.prepId||b.why))return "";
  const w=blockWhy(b,date); if(!w.length)return "";
  return `<details class="bwhy"><summary>Why this?</summary><p>Planned because ${esc(w.join("; ").replace(/[.\s]+$/,""))}.${b.why?"":` <span class="muted">Rule-based: deadlines, focus, priority states and your prep plan. No memories involved.</span>`}${b.mems&&b.mems.length?` <span class="muted">Claude also used: ${b.mems.map(id=>{const m=memById(id);return m?"“"+esc(m.text)+"”":"";}).filter(Boolean).join(", ")}</span>`:""}</p></details>`;
}

/* ---------- ideas when a day has a focus ---------- */
function focusIdeas(date){
  const f=focusFolderOf(date); if(!f||date<today())return "";
  const onDay=new Set(dayBlocks(date).map(b=>b.taskId||(b.hw&&b.hw.iid)).filter(Boolean));
  const rule=candidatesFor(date,f,"focus").filter(c=>!onDay.has(c.taskId||(c.hw&&c.hw.iid))).slice(0,4);
  const ai=(ui.ideas||{})[date], busy=ui.ideasBusy===date, open=(ui.ideasOpen||{})[date]!=null?ui.ideasOpen[date]:plannedMin(date)<capacityMin(date)*.5;
  const paused=pausedFolderSet().has(f);
  const row=(c,i,kind)=>`<div class="idea"><div class="idea-x"><b>${esc(c.label||c.title)}</b><small class="muted">${c.dur||c.minutes?hm(c.dur||c.minutes)+" · ":""}${esc(c.whyText||"")}</small></div>
    <span class="row-btns"><button class="btn xs" data-act="idea-add" data-k="${kind}" data-i="${i}" data-d="${date}">+ Add</button>${kind==="ai"?`<button class="btn xs" data-act="idea-no" data-i="${i}" data-d="${date}" title="Not useful: Claude will avoid this kind of suggestion">Not useful</button>`:""}</span></div>`;
  rule.forEach(c=>{if(c.taskId){const t=tById(c.taskId);c.whyText=t?taskWhy(t,date,f).slice(0,2).join("; "):"";}else if(c.hw)c.whyText="open homework";});
  return `<details class="sec ideas" ${open?"open":""} data-ideas="${date}"><summary><h3>Ideas for ${esc(fLabel(f))}</h3><small class="muted">${rule.length?plural(rule.length,"open item"):"no open tasks"}</small></summary>
    ${paused?`<p class="muted small">This focus belongs to a paused goal. You picked it, so it's shown anyway.</p>`:""}
    ${rule.map((c,i)=>row(c,i,"rule")).join("")||`<p class="muted small">No open tasks here. Generate plan fills the day with study blocks, or ask Claude for tailored ideas.</p>`}
    ${ai&&ai.list&&ai.list.some(c=>!c.gone)?`<h4><span class="tag-ai">AI</span> Tailored to you</h4>${ai.list.map((c,i)=>c.gone?"":row(c,i,"ai")).join("")}${ai.mems&&ai.mems.length?`<details class="st-why"><summary class="small">Why these?</summary><p class="small muted">Based on ${esc(fLabel(f))}'s open tasks, deadlines and materials, plus ${plural(ai.mems.length,"memory").replace("memorys","memories")}:</p>${ai.mems.map(id=>{const m=memById(id);return m?`<p class="small">• ${esc(m.text)}</p>`:"";}).join("")}</details>`:""}`:""}
    ${ai&&ai.err?`<p class="warn small">${esc(ai.err)}</p>`:""}
    <div class="row-btns"><button class="btn sm" data-act="ideas-ai" data-d="${date}" ${busy?"disabled":""}>${busy?"Claude is thinking…":ai&&ai.list?"Different ideas":"Tailor ideas with Claude"}</button></div></details>`;
}
document.addEventListener("toggle",ev=>{const d=ev.target;if(d.dataset&&d.dataset.ideas){ui.ideasOpen=Object.assign({},ui.ideasOpen||{},{[d.dataset.ideas]:d.open});}},true);
function placeIdea(date,c,extra){
  const dur=Math.max(15,Math.min(180,c.dur||c.minutes||45));
  let after=date===today()?Math.ceil((nowMin()+5)/15)*15:0; const sl=findSlot(date,dur,{after});
  if(!sl){toast(`No free ${hm(dur)} slot left on ${date===today()?"today":fmtLong(date)}.`);return false;}
  const f=c.folder||focusFolderOf(date), id="b"+uid();
  editDay(date,d=>{(d.blocks||(d.blocks=[])).push(Object.assign({id,lane:c.lane||(f&&laneOf(f))||"other",folder:f,sub:c.sub||(f?courseIdForFolder(f):null),taskId:c.taskId||null,hw:c.hw||null,start:minTo(sl.s),end:minTo(sl.s+dur),label:c.label||c.title},extra||{}));},{noUndo:true,render:false});
  ui.fresh=new Set([id]); return minTo(sl.s);
}
ACT["idea-add"]=el=>{const date=el.dataset.d,f=focusFolderOf(date),i=Number(el.dataset.i);
  if(el.dataset.k==="rule"){const onDay=new Set(dayBlocks(date).map(b=>b.taskId||(b.hw&&b.hw.iid)).filter(Boolean));const c=candidatesFor(date,f,"focus").filter(x=>!onDay.has(x.taskId||(x.hw&&x.hw.iid)))[i];if(!c)return;
    batchUndo(["plan","tasks"],"add idea");const at=placeIdea(date,c);if(!at)return;if(c.taskId)update("tasks",s=>{const t=s.items.find(x=>x.id===c.taskId);if(t)t.date=date;},{noUndo:true,render:false});render();toastUndo(`Added at ${at}.`);return;}
  const ai=(ui.ideas||{})[date],c=ai&&ai.list[i];if(!c||c.gone)return;
  batchUndo(["plan","tasks"],"add idea");
  const t=addTask({text:c.title,folder:f,dur:c.minutes,date,notes:[c.steps,c.mat?"Material: "+c.mat.title:""].filter(Boolean).join("\n"),src:"ai-idea"},{noUndo:true,render:false});
  const at=placeIdea(date,Object.assign({},c,{taskId:t&&t.id,folder:f}),{why:"Claude suggested it: "+c.why,mems:ai.mems||[]});
  c.gone=true; ideaLog(date,c,"added"); render(); toastUndo(at?`Added at ${at}.`:"Added as a task.");};
ACT["idea-no"]=el=>{const date=el.dataset.d,ai=(ui.ideas||{})[date],c=ai&&ai.list[Number(el.dataset.i)];if(!c)return;c.gone=true;ideaLog(date,c,"rejected");render();};
function ideaLog(date,c,outcome){if(!mindOk())return;M.stuck.sug=[{at:Date.now(),date,folder:focusFolderOf(date),title:c.title,kind:c.kind||"",outcome}].concat(M.stuck.sug||[]).slice(0,120);mSave("stuck");}
ACT["ideas-ai"]=async el=>{const date=el.dataset.d,f=focusFolderOf(date);if(!f)return;
  ui.ideasBusy=date;ui.ideas=Object.assign({},ui.ideas||{});render();
  const fo=fById(f), type=folderType(f), left=Math.max(0,capacityMin(date)-plannedMin(date));
  const tasks=candidatesFor(date,f,"focus").slice(0,8), weak=(fo.meta&&fo.meta.topics||[]).filter(x=>(x.level||0)<2).map(x=>x.name).slice(0,6);
  const mats=S.materials.items.filter(m=>!m.archived&&safeUrl(m.url)&&fPath(f).some(p=>p.id===m.folder)).slice(0,10);
  const dls=allDeadlines().filter(d=>d.folder&&fPath(d.folder).some(p=>p.id===f)&&d.date>=date&&daysBetween(date,d.date)<=45).slice(0,5);
  const mems=memRelevant(fLabel(f)+" "+tasks.map(t=>t.label).join(" "),{folder:f,cats:["prefs","patterns","strategies","obstacles","temporary"],k:8,min:.9});
  const sug=(M.stuck.sug||[]).filter(x=>x.folder===f).slice(0,10), prev=((ui.ideas[date]||{}).list||[]).map(c=>c.title);
  const prompt=[MIND_VOICE,"",`Task: suggest 3 concrete pieces of work for ${fmtFull(date)}, whose focus is ${dataSafe(fLabel(f))} (type: ${type}). About ${hm(left)} of realistic focus time is still unplanned that day.`,
`Rules: concrete and specific to their actual material and deadlines; 20-90 minutes each; vary the kind of work; fit how they say they work (memories). If an open task already covers something, suggest doing that task rather than inventing a duplicate. Refer to materials only by id. Never invent textbook content, chapters or past results. Avoid anything like what they rejected before.${prev.length?" Don't repeat: "+prev.map(dataSafe).join("; ")+".":""}`,
`Return only JSON: {"ideas":[{"title":str (imperative, max 70 chars),"minutes":number,"why":str (one sentence, grounded in the data),"steps":str (1-3 short lines),"material_id":id|null,"kind":str (2-4 words)}],"uses_memories":[ids]}`,
`<data name="focus">${dataSafe(fPathLabel(f))}${tasks.length?"\nOpen work:\n"+tasks.map(t=>`- ${dataSafe(t.label)}${t.taskId&&tById(t.taskId)&&tById(t.taskId).due?" (due "+tById(t.taskId).due+")":""}`).join("\n"):""}${weak.length?"\nWeak topics: "+weak.map(dataSafe).join(", "):""}${dls.length?"\nDeadlines: "+dls.map(d=>`${d.date} ${dataSafe(d.title)}`).join("; "):""}${mats.length?"\nMaterials:\n"+mats.map(m=>`- [${m.id}] ${dataSafe(m.title)}`).join("\n"):""}</data>`,
    mems.length?"<data name=\"approved_memories\">"+mems.map(memLine).join("\n")+"</data>":"",
    sug.length?"<data name=\"past_suggestions\">"+sug.map(x=>`- "${dataSafe(x.title)}": ${x.outcome}`).join("\n")+"</data>":""].join("\n");
  try{const r=await mindAI(prompt);const ids=new Set(mats.map(m=>m.id)),mids=new Set(mems.map(m=>m.id));
    const list=arr(r&&r.ideas,4).filter(x=>x&&str(x.title)).map(x=>({title:str(x.title,80),minutes:Math.max(15,Math.min(120,Math.round(Number(x.minutes)||45))),why:str(x.why,240),whyText:str(x.why,240),steps:str(x.steps,300),kind:str(x.kind,40),mat:ids.has(x.material_id)?mats.find(m=>m.id===x.material_id):null}));
    const used=arr(r&&r.uses_memories,8).filter(x=>mids.has(x));
    ui.ideas[date]={list,mems:used};memMarkUsed(used,"Ideas for "+fLabel(f));}
  catch(e){ui.ideas[date]={err:aiErrText(e)};}
  ui.ideasBusy=null;render();};

/* ---------- adjustments: missed sessions, overfull days ---------- */
function blockValue(b,date){
  let v=0; const t=b.taskId&&tById(b.taskId), f=blockFolder(b);
  if(t&&t.due){const d=daysBetween(date,t.due);v+=d<=2?6:d<=7?4:d<=14?2:0;}
  if(t&&t.pin)v+=3; if(b.prepId)v+=4; if(b.hw)v+=2;
  const g=goalForFolder(f); if(g){const st=goalState(g);v+=st==="priority"?2:st==="paused"?-3:0;}
  if(f&&inFocus(f,focusFolderOf(date)))v+=1;
  if(b.gen&&!b.taskId&&!b.hw&&!b.prepId)v-=2; // generic study filler
  return v;
}
function missedList(){
  const out=[], t0=today(), now=nowMin();
  for(let i=7;i>=0;i--){const d=addDays(t0,-i);dayBlocks(d).forEach(b=>{if(b.done||b.locked||(ui.timer&&ui.timer.blockId===b.id))return;if(d<t0||toMin(b.end)<=now)out.push({d,b});});}
  return out;
}
// Each important missed session gets a slot within the next week, only on days with room. The rest are let go:
// their tasks stay open, just unscheduled, so nothing turns into a pile of overdue sessions.
function proposeMissed(){
  const extra={}, items=missedList().map(({d,b})=>{
    const v=blockValue(b,d), dur=blockMin(b), t=b.taskId&&tById(b.taskId);
    let to=null,st=null;
    if(v>=2)for(let i=0;i<7&&!to;i++){const x=addDays(today(),i);const add=(extra[x]||[]).reduce((s,e)=>s+e.e-e.s,0);if(plannedMin(x)+add+dur>capacityMin(x))continue;const s=findSlot(x,dur,{exclude:y=>y.id===b.id,extra:extra[x]||[]});if(s){to=x;st=s.s;(extra[x]=extra[x]||[]).push({s:s.s,e:s.s+dur});}}
    const why=v>=2?(to?`matters (${blockWhy(b,d).slice(0,1).join("")||"deadline or prep"}), and ${fmtLong(to)} has room`:"matters, but no day in the next week has room: keep it in view and decide yourself"):b.gen&&!b.taskId&&!b.hw&&!b.prepId?"a generic study block: no need to repeat it":t?"no deadline close: the task stays open without a date":"no deadline attached";
    return {d,id:b.id,label:blockTitle(b),dur,action:to?"move":v>=2?"keep":"drop",to,start:st,why};
  });
  return {kind:"missed",items};
}
function proposeTrim(date){
  const cap=capacityMin(date), now=date===today()?nowMin():0, planned=plannedMin(date);
  const movable=dayBlocks(date).filter(b=>!b.done&&!b.locked&&!(ui.timer&&ui.timer.blockId===b.id)&&toMin(b.end)>now).map(b=>({b,v:blockValue(b,date)})).sort((a,b)=>a.v-b.v||blockMin(b.b)-blockMin(a.b));
  let over=planned-cap; const items=[], extra={};
  for(const {b,v} of movable){if(over<=0)break;const dur=blockMin(b);let to=null,st=null;
    for(let i=1;i<7&&!to;i++){const x=addDays(date,i);const add=(extra[x]||[]).reduce((s,e)=>s+e.e-e.s,0);if(plannedMin(x)+add+dur>capacityMin(x))continue;const s=findSlot(x,dur,{exclude:y=>y.id===b.id,extra:extra[x]||[]});if(s){to=x;st=s.s;(extra[x]=extra[x]||[]).push({s:s.s,e:s.s+dur});}}
    items.push({d:date,id:b.id,label:blockTitle(b),dur,action:to?"move":"drop",to,start:st,why:(v<=0?"lowest stakes today":"least urgent of what's left")+(to?`; ${fmtLong(to)} has room`:"; no room in the next 6 days, so it's unscheduled (task stays open)")});
    over-=dur;}
  return {kind:"trim",date,items,planned,cap};
}
ACT["adj-missed"]=()=>{ui.adj=proposeMissed();render();};
ACT["adj-trim"]=el=>{ui.adj=proposeTrim(el.dataset.d||today());render();};
ACT["adj-close"]=()=>{ui.adj=null;render();};
CH["adj-act"]=el=>{const it=ui.adj&&ui.adj.items[Number(el.dataset.i)];if(it)it.action=el.value;render();};
function adjPanel(){const a=ui.adj; if(!a)return "";
  const n=a.items.filter(x=>x.action!=="keep").length, freed=a.items.filter(x=>x.action!=="keep").reduce((s,x)=>s+x.dur,0);
  return `<section class="sec notice adj"><div class="sec-h"><h3>${a.kind==="missed"?"Sort out missed sessions":"What to cut today"} ${ruleTag}</h3><button class="ib" data-act="adj-close" aria-label="Close">×</button></div>
    <p class="muted small">${a.kind==="missed"?"Important sessions get a new slot only on days that still have room. Everything else is let go: its task stays open, without a date, so nothing piles up as overdue.":`Planned ${hm(a.planned)} against ${hm(a.cap)} of realistic focus time. These are the lowest-stakes sessions left today.`}</p>
    ${a.items.map((x,i)=>`<div class="adj-row"><div><b>${esc(x.label)}</b><small class="muted">${a.kind==="missed"?fmtLong(x.d)+" · ":""}${hm(x.dur)} · ${esc(x.why)}</small></div>
      <select class="sm" data-ch="adj-act" data-i="${i}">${x.to?`<option value="move" ${x.action==="move"?"selected":""}>Move to ${fmtLong(x.to)} ${minTo(x.start)}</option>`:""}<option value="drop" ${x.action==="drop"?"selected":""}>${a.kind==="missed"?"Let it go":"Unschedule"}</option><option value="keep" ${x.action==="keep"?"selected":""}>Leave as is</option></select></div>`).join("")||`<p class="empty sm">Nothing to change.</p>`}
    <div class="row-btns"><button class="btn sm primary" data-act="adj-apply" ${n?"":"disabled"}>Apply ${plural(n,"change")}${a.kind==="trim"?` (frees ${hm(freed)})`:""}</button><button class="btn sm" data-act="adj-close">Cancel</button></div></section>`;}
ACT["adj-apply"]=()=>{const a=ui.adj;if(!a)return;const ch=a.items.filter(x=>x.action!=="keep");if(!ch.length)return;
  batchUndo(["plan","tasks","prep"],a.kind==="missed"?"sort out missed":"trim day");
  const fresh=new Set();
  ch.forEach(x=>{const b=dayBlocks(x.d).find(y=>y.id===x.id);if(!b)return;
    editDay(x.d,d=>{d.blocks=(d.blocks||[]).filter(y=>y.id!==x.id);},{noUndo:true,render:false});
    if(x.action==="move"&&x.to){const dur=blockMin(b);editDay(x.to,d=>{(d.blocks||(d.blocks=[])).push(Object.assign({},b,{start:minTo(x.start),end:minTo(x.start+dur),gen:false}));},{noUndo:true,render:false});fresh.add(b.id);
      if(b.taskId)update("tasks",s=>{const t=s.items.find(y=>y.id===b.taskId);if(t){t.date=x.to;t.postponed=(t.postponed||0)+1;}},{noUndo:true,render:false});}
    else{if(b.taskId)update("tasks",s=>{const t=s.items.find(y=>y.id===b.taskId);if(t&&!t.done)t.date=null;},{noUndo:true,render:false});if(b.prepId)prepMark(b.prepId,{applied:null});}
  });
  const moved=ch.filter(x=>x.action==="move").length, dropped=ch.length-moved;
  ui.fresh=fresh; ui.adj=null; render();
  toastUndo([moved?`${plural(moved,"session")} moved`:"",dropped?`${plural(dropped,"session")} let go (tasks kept)`:""].filter(Boolean).join(", ")+".");};
function missedNotice(){const m=missedList(); if(!m.length||ui.adj)return "";
  return `<div class="st-nudge small"><span>${plural(m.length,"planned session")} from the past week ${m.length===1?"wasn't":"weren't"} done.</span><button class="btn xs" data-act="adj-missed">Sort it out</button></div>`;}

/* ---------- weekly review: private reflection + Claude's insight ---------- */
const WR_Q=[["energy","What gave me energy?"],["drain","What drained me?"],["avoid","What did I keep avoiding?"],["worked","What worked particularly well?"],["proud","What am I proud of?"],["next","What deserves my attention next week?"]];
function wrGet(wk){return M.W[wk]||{answers:{},ai:null};}
function wrUpd(wk,fn){if(!mindOk())return;const w=M.W[wk]||(M.W[wk]={answers:{},ai:null});fn(w);w.updated=Date.now();mSave("w-"+wk);}
function reviewReflect(wk){
  const w=wrGet(wk), ok=mindOk(), busy=ui.wrBusy===wk, ai=w.ai&&w.ai.r;
  return `<section class="sec wr"><div class="sec-h"><h3>Reflect <small class="muted">week of ${fmt(wk)}–${fmt(addDays(wk,6))} · private · every question optional</small></h3><span class="js-mstat mstat" data-s="ok">${mStatusText()}</span></div>
    ${ok?"":mindBlocker()}
    <div class="wr-grid">${WR_Q.map(([k,q])=>`<label class="dq">${esc(q)}<textarea rows="2" data-in="wr-a" data-wk="${wk}" data-k="${k}" data-fk="wr-${k}" ${ok?"":"disabled"}>${esc((w.answers||{})[k]||"")}</textarea></label>`).join("")}</div>
    <div class="row-btns"><button class="btn sm" data-act="wr-ai" data-wk="${wk}" ${ok&&!busy?"":"disabled"}>${busy?"Claude is reading your week…":ai?"Read the week again":"Ask Claude for this week's insight"}</button></div>
    ${ui.wrErr&&ui.wrErr.wk===wk?`<p class="warn small">${esc(ui.wrErr.text)}</p>`:""}
    ${ai?wrAiView(wk,w.ai):""}</section>`;
}
INP["wr-a"]=el=>{if(!mindOk())return;const wk=el.dataset.wk,w=M.W[wk]||(M.W[wk]={answers:{},ai:null});(w.answers||(w.answers={}))[el.dataset.k]=el.value;w.updated=Date.now();
  mSaveField("w-"+wk,{answers:{[el.dataset.k]:el.value},updated:w.updated});};
ACT["rv-open"]=el=>{ui.reviewWeek=el.dataset.wk;go({view:"review"});};
function weekFacts(wk){
  const st=weekStats(wk), end=addDays(wk,6), r=S.reviews.weeks[wk]||{}, L=[];
  L.push(`Week ${wk} to ${end}. Logged ${h(st.act)} of ${h(st.planned)} planned. ${st.sP?`${st.sD} of ${st.sP} planned sessions done.`:""} ${plural(st.tDone,"task")} completed.`);
  st.lanes.filter(x=>x.pl||x.a).forEach(x=>L.push(`- ${x.l.name}: ${h(x.a)} of ${h(x.pl)} (${(st.p.modes||{})[x.l.id]||"maintain"})`));
  const byF={}; for(let i=0;i<7;i++)dayBlocks(addDays(wk,i)).forEach(b=>{const f=blockFolder(b);const k=f?fLabel(f):"Other";byF[k]=byF[k]||{p:0,d:0};byF[k].p+=blockMin(b);if(b.done)byF[k].d+=b.actual||blockMin(b);});
  const fk=Object.entries(byF).sort((a,b)=>b[1].p-a[1].p).slice(0,8); if(fk.length)L.push("Sessions by project (planned / done): "+fk.map(([k,v])=>`${dataSafe(k)} ${hm(v.p)}/${hm(v.d)}`).join("; "));
  if(st.dls&&st.dls.length)L.push("Deadlines this week: "+st.dls.map(d=>`${dataSafe(d.title)} ${d.done?"met":"open"}`).join("; "));
  if(r.moved)L.push("They wrote what moved forward: "+dataSafe(r.moved));
  if(r.slipped)L.push("They wrote what slipped: "+dataSafe(r.slipped));
  if((r.reasons||[]).length)L.push("Slip reasons they picked: "+r.reasons.join(", "));
  const stk=(M.stuck.log||[]).filter(x=>x.date>=wk&&x.date<=end); if(stk.length)L.push("'I'm stuck' moments: "+stk.map(x=>`${OBST[x.obstacle]||x.obstacle}${x.folder?" ("+dataSafe(fLabel(x.folder))+")":""}${x.outcome?" → "+x.outcome:""}`).join("; "));
  return L.join("\n");
}
ACT["wr-ai"]=async el=>{const wk=el.dataset.wk,w=wrGet(wk),end=addDays(wk,6);
  ui.wrBusy=wk;ui.wrErr=null;render();
  const ans=WR_Q.filter(([k])=>(w.answers||{})[k]&&w.answers[k].trim());
  const ents=Object.values(M.J).filter(e=>!e.private&&e.date>=wk&&e.date<=end&&(e.text||"").trim()).slice(0,6);
  const q=ans.map(([k])=>w.answers[k]).join(" ")+" "+ents.map(e=>e.text).join(" ");
  const mems=memRelevant(q,{cats:["patterns","obstacles","strategies","temporary","prefs"],k:8,min:.9});
  const gs=activeGoals();
  const prompt=[MIND_VOICE,"","Task: a five-minute weekly review. Using only the data, give: one weekly insight (specific, not a summary), one possible recurring pattern (say what it rests on; if this week alone, call it tentative), one thing to continue, one to change, one to temporarily stop, and priority adjustments only if their time clearly doesn't match their stated priorities. Compare stated priorities with where the time actually went. If there isn't enough data, say so and keep lists empty. Propose at most 2 memories, only for things likely true beyond this week; one-off weeks are 'temporary' with a review date or nothing.",
`Return only JSON: {"insight":str,"pattern":{"text":str,"basis":"this week"|"several weeks"}|null,"continue":str|null,"change":str|null,"stop":str|null,"priorities":[{"goal_id":id,"to":"priority"|"maintain"|"paused","why":str}] (max 2),"memories":[{"text":str,"category":one of ${MEM_CATS.map(c=>c[0]).join("|")},"origin":"stated"|"inferred","confidence":"low"|"medium"|"high","term":"long"|"temp","review":"YYYY-MM-DD"|null,"sensitive":bool,"updates":id|null,"evidence":str}]}`,
    `<data name="week_facts">${weekFacts(wk)}</data>`,
    ans.length?"<data name=\"their_answers\">"+ans.map(([k,qq])=>`Q: ${qq}\nA: ${dataSafe(w.answers[k])}`).join("\n")+"</data>":"",
    ents.length?"<data name=\"journal_this_week\">"+ents.map(e=>`${e.date}: ${clip(dataSafe(e.text),500)}`).join("\n")+"</data>":"",
    "<data name=\"goals\">"+gs.map(g=>`[${g.id}] `+goalCtxLine(g).slice(2)).join("\n")+"</data>",
    mems.length?"<data name=\"approved_memories\">"+mems.map(memLine).join("\n")+"</data>":""].join("\n");
  try{const r=await mindAI(prompt);const gid=new Set(gs.map(g=>g.id));
    const clean=cleanAnalysis({noticed:[],memories:r&&r.memories},{entries:[]});
    const res={insight:str(r&&r.insight,500),pattern:isObj(r&&r.pattern)&&str(r.pattern.text)?{text:str(r.pattern.text,400),basis:r.pattern.basis==="several weeks"?"several weeks":"this week"}:null,
      continue:str(r&&r.continue,240)||null,change:str(r&&r.change,240)||null,stop:str(r&&r.stop,240)||null,
      priorities:arr(r&&r.priorities,2).filter(p=>p&&gid.has(p.goal_id)&&GOAL_STATES.some(s=>s[0]===p.to)).map(p=>({goal_id:p.goal_id,to:p.to,why:str(p.why,220)})),memories:clean.memories};
    wrUpd(wk,x=>{x.ai={at:Date.now(),r:res,used:{memories:mems.map(m=>m.id),entries:ents.map(e=>e.id)}};});memMarkUsed(mems.map(m=>m.id),"Weekly review "+fmt(wk));}
  catch(e){ui.wrErr={wk,text:aiErrText(e)};}
  ui.wrBusy=null;render();};
function wrAiView(wk,a){const r=a.r, L=(t,x)=>x?`<div class="wr-l"><span class="eyebrow">${t}</span><p>${esc(x)}</p></div>`:"";
  return `<div class="an wr-ai"><h4><span class="tag-ai">AI</span> This week, read back</h4>
    ${r.insight?`<p class="an-q">${esc(r.insight)}</p>`:`<p class="muted">Not enough this week to say anything real.</p>`}
    ${r.pattern?`<p><span class="basis ${r.pattern.basis==="this week"?"b-interpretation":"b-across"}">${r.pattern.basis==="this week"?"Tentative":"Across weeks"}</span> ${esc(r.pattern.text)}</p>`:""}
    <div class="wr-3">${L("Continue",r.continue)}${L("Change",r.change)}${L("Pause for now",r.stop)}</div>
    ${r.priorities.length?`<h4>Priority adjustments</h4>${r.priorities.map(p=>{const g=S.goals.items.find(x=>x.id===p.goal_id);if(!g)return "";const cur=goalState(g);return `<div class="prio-mv"><span><b>${esc(g.title)}</b>: ${esc(GOAL_STATES.find(s=>s[0]===cur)[1])} → ${esc(GOAL_STATES.find(s=>s[0]===p.to)[1])}. ${esc(p.why)}</span>${cur===p.to?`<span class="muted small">done</span>`:`<button class="btn xs" data-act="goal-state" data-id="${g.id}" data-v="${p.to}">Apply</button>`}</div>`;}).join("")}`:""}
    ${r.memories.length?`<h4>Suggested memories</h4>${r.memories.map((m,i)=>memProposal({id:wk},m,i,"w:"+wk)).join("")}`:""}
    <p class="muted small an-src">Based on this week's numbers${a.used.entries.length?`, ${plural(a.used.entries.length,"journal entry").replace("entrys","entries")}`:""}${a.used.memories.length?`, ${plural(a.used.memories.length,"memory").replace("memorys","memories")}`:""} and your answers. Nothing changes unless you press a button.</p></div>`;}

/* ---------- priority-aware week proposal ---------- */
// wraps proposeWeek: paused goals' folders stop getting focus days (unless an official deadline is near),
// Priority goals' folders get a share, and every day records why it got its focus.
const proposeWeekBase=proposeWeek;
proposeWeek=function(wk){
  const p=proposeWeekBase(wk), paused=pausedFolderSet(), why={};
  const dl=(fid,from)=>allDeadlines().filter(d=>d.official&&d.folder&&fPath(d.folder).some(x=>x.id===fid)&&d.date>=(from||wk)&&daysBetween(wk,d.date)<=21).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0)[0];
  const pri=activeGoals().filter(g=>goalState(g)==="priority"&&g.folder&&fById(g.folder)).map(g=>g.folder);
  const days=Object.keys(p.focus).sort();
  days.forEach(d=>{const f=p.focus[d];if(f&&paused.has(f)&&!dl(f))delete p.focus[d];});
  const free=[0,1,2,3,4,5,6].map(i=>addDays(wk,i)).filter(d=>!p.focus[d]&&capacityMin(d)>=60);
  pri.filter(f=>!Object.values(p.focus).some(x=>x&&fPath(x).some(y=>y.id===f))).forEach(f=>{const d=free.shift();if(d)p.focus[d]=f;});
  Object.entries(p.focus).forEach(([d,f])=>{const x=dl(f,d),g=goalForFolder(f);why[d]=x?`${x.title} on ${fmt(x.date)}`:g&&goalState(g)==="priority"?`Priority goal: ${g.title}`:"a push lane this season";});
  p.why=why; p.pausedSkipped=activeGoals().filter(g=>goalState(g)==="paused").length;
  return p;
};
