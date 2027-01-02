"use strict";
/* Four Lanes — views part 3: goals & deadlines, review, analytics, archive, settings, palette, AI */

/* ---------- goals ---------- */
function goalProgress(g){
  const f=g.folder&&fById(g.folder), metric=g.metric||(g.milestones&&g.milestones.length?"milestones":f&&f.kind==="book"?"book":f&&f.kind==="german"?"german":f&&f.id==="f-ects"?"ects":"tasks");
  if(metric==="milestones"&&(g.milestones||[]).length){const n=g.milestones.length,d=g.milestones.filter(m=>m.done).length;return {pct:d/n,text:`${d} of ${n} milestones`};}
  if(metric==="book"){const w=bookWords(),t=S.config.book.target||100000;return {pct:Math.min(1,w/t),text:`${fmtNum(w)} of ${fmtNum(t)} words`};}
  if(metric==="german"){const ms=S.german.milestones;if(!ms.length)return {pct:null,text:"No German milestones yet"};const d=ms.filter(m=>m.done).length;return {pct:d/ms.length,text:`${d} of ${ms.length} levels reached`};}
  if(metric==="ects"){const m=(fById("f-ects")||{}).meta||{};if(!m.need)return {pct:null,text:"Set required ECTS in the ECTS tracker"};const got=(m.ects||[]).filter(x=>x.done).reduce((s,x)=>s+(Number(x.ects)||0),0);return {pct:Math.min(1,got/m.need),text:`${got} of ${m.need} ECTS`};}
  if(metric==="tasks"&&f){const ts=tasksIn(f.id,true).filter(t=>t.kind!=="idea"&&(t.created||"")>=(g.created||"0000"));if(ts.length){const d=ts.filter(t=>t.done).length;return {pct:d/ts.length,text:`${d} of ${ts.length} tasks since the goal was set`};}}
  return {pct:null,text:"No measurable progress yet. Add milestones to track it."};
}
function goalRisk(g,pr){
  if(g.done||!g.target||pr.pct==null)return null;
  const start=g.created||today(), total=Math.max(1,daysBetween(start,g.target)), el=Math.max(0,daysBetween(start,today()));
  if(el<7)return null; const exp=Math.min(1,el/total);
  if(today()>g.target)return {level:"late",text:"Target date passed."};
  if(pr.pct<exp-.25)return {level:"risk",text:`About ${Math.round(exp*100)}% of the time is gone and ${Math.round(pr.pct*100)}% is done. At this pace you'll miss ${fmt(g.target)}: move the date or raise the weekly time.`};
  if(pr.pct<exp-.1)return {level:"tight",text:`Slightly behind the straight-line pace (${Math.round(pr.pct*100)}% done vs ${Math.round(exp*100)}% of time used).`};
  return null;
}
function goalMini(g){const pr=goalProgress(g);return `<button class="li" data-act="goal-open" data-id="${g.id}"><span>${esc(g.title)}</span><small>${pr.pct!=null?Math.round(pr.pct*100)+"%":"—"}${g.target?" · "+fmt(g.target):""}</small></button>`;}
ACT["goal-open"]=el=>{ui.goalsTab="overview";ui.openGoal=el.dataset.id;go({view:"goals"});};
function goalCard(g){
  const st=goalState(g), pr=goalProgress(g), rk=st==="paused"?null:goalRisk(g,pr), open=ui.openGoal===g.id, lane=g.folder&&laneOf(g.folder);
  const why=g.why||(lane&&!g.whyOff?(S.config.lanes[lane]||{}).why:"");
  return `<div class="goal ${g.done?"done":""} st-${st}">
    <div class="goal-h"><button class="ck ${g.done?"on":""}" data-act="goal-done" data-id="${g.id}" title="Achieved"></button>
      <input class="ghost goal-t" value="${esc(g.title)}" data-ch="goal-f" data-f="title" data-id="${g.id}">
      <button class="ib" data-act="goal-toggle" data-id="${g.id}" aria-label="Details">${open?"▾":"⋯"}</button></div>
    <div class="goal-meta">${g.folder?chip(g.folder):""}<span class="m">${GOAL_TYPES[g.type||"achievement"]}</span>${g.target?`<span class="m">by ${fmt(g.target)} · ${inLabel(daysBetween(today(),g.target))}</span>`:""}${rk?`<span class="risk r-${rk.level}">${rk.level==="risk"?"Behind":rk.level==="late"?"Passed":"Slightly behind"}</span>`:""}</div>
    ${g.done?"":`<div class="goal-st">${goalStateSeg(g)}${g.state==="paused"?(st==="paused"?`<label class="inline small">Review on <input type="date" class="sm" value="${g.pausedUntil||""}" data-ch="goal-f" data-f="pausedUntil" data-id="${g.id}"></label><span class="muted small">Out of suggestions, never shown as behind.</span>`:`<span class="muted small">Review date passed, so it's back to Maintain. <button class="lnk sm" data-act="goal-state" data-id="${g.id}" data-v="paused">Keep paused</button></span>`):""}</div>`}
    ${pr.pct!=null?`<div class="kv"><span class="muted small">${esc(pr.text)}</span>${bar(pr.pct,1,lane?`var(--${lane})`:"var(--ink)")}</div>`:`<p class="muted small">${esc(pr.text)}</p>`}
    ${rk?`<p class="muted small">${esc(rk.text)}</p>`:""}
    ${why&&!open?`<p class="why-q">“${esc(why)}”</p>`:""}
    ${!open&&g.nextAction?`<p class="small"><span class="muted">Next:</span> ${esc(g.nextAction)}</p>`:""}
    ${g.done?"":`<div class="goal-acts"><button class="btn xs" data-act="core-open" data-key="g-${g.id}">${typeof M!=="undefined"&&M.C["g-"+g.id]?"Emotional core":"+ Emotional core"}</button><button class="btn xs" data-act="stuck-open" data-goal="${g.id}">I'm stuck</button></div>`}
    ${open?`<div class="task-detail"><div class="grid2">
      <label>Type<select data-ch="goal-f" data-f="type" data-id="${g.id}">${Object.entries(GOAL_TYPES).map(([k,l])=>`<option value="${k}" ${(g.type||"achievement")===k?"selected":""}>${l}</option>`).join("")}</select></label>
      <label>Target date<input type="date" value="${g.target||""}" data-ch="goal-f" data-f="target" data-id="${g.id}"></label>
      <label>Folder<select data-ch="goal-f" data-f="folder" data-id="${g.id}">${catOptions(g.folder,{none:"None"})}</select></label>
      <label>Progress from<select data-ch="goal-f" data-f="metric" data-id="${g.id}">${[["","Automatic"],["milestones","Milestones"],["tasks","Tasks in folder"],["book","Novel word count"],["german","German levels"],["ects","ECTS tracker"]].map(([v,l])=>`<option value="${v}" ${(g.metric||"")===v?"selected":""}>${l}</option>`).join("")}</select></label></div>
      <label>Personal definition of success<textarea rows="2" data-ch="goal-f" data-f="criteria" data-id="${g.id}" placeholder="How will you know it's done, by your own standard?">${esc(g.criteria||"")}</textarea></label>
      <label>Why it matters<textarea rows="2" data-ch="goal-f" data-f="why" data-id="${g.id}" placeholder="${esc(lane?(S.config.lanes[lane]||{}).why||"":"")}">${esc(g.why||"")}</textarea></label>
      <div class="grid2">
        <label>Desired outcome<textarea rows="2" data-ch="goal-f" data-f="outcome" data-id="${g.id}" placeholder="What's different when this is done?">${esc(g.outcome||"")}</textarea></label>
        <label>Related values<textarea rows="2" data-ch="goal-f" data-f="values" data-id="${g.id}" placeholder="e.g. independence, craft">${esc(g.values||"")}</textarea></label>
        <label>Time horizon<input value="${esc(g.horizon||"")}" data-ch="goal-f" data-f="horizon" data-id="${g.id}" placeholder="e.g. by summer 2027, ongoing"></label>
        <label>Next meaningful action<input value="${esc(g.nextAction||"")}" data-ch="goal-f" data-f="nextAction" data-id="${g.id}" placeholder="The very next step"></label>
        <label>Obstacles<textarea rows="2" data-ch="goal-f" data-f="obstacles" data-id="${g.id}" placeholder="What usually gets in the way?">${esc(g.obstacles||"")}</textarea></label>
        <label>Minimum sustainable level<input value="${esc(g.minimum||"")}" data-ch="goal-f" data-f="minimum" data-id="${g.id}" placeholder="e.g. 20 minutes twice a week"></label></div>
      <h4>Milestones</h4>
      ${(g.milestones||[]).map(m=>`<div class="sub"><button class="ck sm ${m.done?"on":""}" data-act="gm-toggle" data-id="${g.id}" data-m="${m.id}"></button><input class="ghost" value="${esc(m.text)}" data-ch="gm-f" data-f="text" data-id="${g.id}" data-m="${m.id}"><input type="date" class="sm" value="${m.date||""}" data-ch="gm-f" data-f="date" data-id="${g.id}" data-m="${m.id}"><button class="ib" data-act="gm-del" data-id="${g.id}" data-m="${m.id}" aria-label="Remove">×</button></div>`).join("")}
      <input class="ghost add" placeholder="+ Milestone" data-enter="gm-add" data-id="${g.id}" data-fk="gm-${g.id}">
      <div class="row-btns"><button class="btn sm" data-act="goal-archive" data-id="${g.id}">Archive</button></div></div>`:""}
  </div>`;
}
const goalUpd=(id,fn,label)=>update("goals",s=>{const g=s.items.find(x=>x.id===id);if(g)fn(g);},{label:label||"goal",coalesce:true});
ACT["goal-toggle"]=el=>{ui.openGoal=ui.openGoal===el.dataset.id?null:el.dataset.id;render();};
ACT["goal-done"]=el=>goalUpd(el.dataset.id,g=>{g.done=!g.done;g.doneAt=g.done?today():null;});
CH["goal-f"]=el=>{const v=el.dataset.f==="folder"?resolveCat(el.value):el.value;goalUpd(el.dataset.id,g=>{g[el.dataset.f]=v||null;});};
ACT["gm-toggle"]=el=>goalUpd(el.dataset.id,g=>{const m=(g.milestones||[]).find(x=>x.id===el.dataset.m);if(m)m.done=!m.done;});
CH["gm-f"]=el=>goalUpd(el.dataset.id,g=>{const m=(g.milestones||[]).find(x=>x.id===el.dataset.m);if(m)m[el.dataset.f]=el.value;});
ACT["gm-del"]=el=>goalUpd(el.dataset.id,g=>{g.milestones=(g.milestones||[]).filter(x=>x.id!==el.dataset.m);});
KEY["gm-add"]=el=>{const v=el.value.trim();if(!v)return;const p=parseCapture(v);goalUpd(el.dataset.id,g=>(g.milestones||(g.milestones=[])).push({id:uid(),text:p.text,date:p.due||p.date||"",done:false}));};
ACT["goal-archive"]=el=>{goalUpd(el.dataset.id,g=>g.archived=true,"archive goal");toastUndo("Goal archived.");};
KEY["goal-add"]=el=>{const v=el.value.trim();if(!v)return;const p=parseCapture(v);const id="g"+uid();
  update("goals",s=>s.items.push({id,title:p.text,type:"achievement",target:p.due||p.date||null,folder:p.folder||null,created:today(),milestones:[]}),{label:"new goal"});ui.openGoal=id;render();};

function viewGoals(){
  let tab=ui.goalsTab||"overview"; if(tab==="goals")tab="overview";
  const nG=S.goals.items.filter(g=>!g.archived&&!g.done).length, nx=allDeadlines().find(d=>d.official&&d.date>=today()), risky=allDeadlines().filter(d=>d.official&&d.date>=today()&&daysBetween(today(),d.date)<=30&&["risk","noplan"].includes(deadlineRisk(d).level)).length;
  return `<div class="page goals">${pageHero("Goals & deadlines",`${plural(nG,"active goal")}${nx?` · next deadline ${parseD(nx.date).toLocaleDateString("en-US",{month:"short",day:"numeric"})}`:""}`)}
    ${pageBanner(`<span class="eyebrow">Next 30 days</span><span class="bsub">${risky?`<b>${plural(risky,"deadline")}</b> at risk or without preparation`:"Nothing at risk"}</span>${tabSeg([["overview","Overview"],["deadlines","Deadlines"],["reflection","Reflection"],["review","Weekly review"],["memory","Memory"]],tab,"goals-tab")}`)}
    ${tab==="deadlines"?viewDeadlines():tab==="timeline"?plannerTimeline():tab==="reflection"?viewReflection():tab==="review"?`<div class="rv-emb"><div class="rv-tg">${tabSeg([["w","Weekly"],["m","Monthly"]],ui.rvMonthly?"m":"w","rv-mode")}</div>${ui.rvMonthly?viewMonthly():viewReview()}</div>`:tab==="memory"?viewMemory():viewGoalList()}</div>`;
}
ACT["rv-mode"]=el=>{ui.rvMonthly=el.dataset.v==="m";render();};
ACT["goals-tab"]=el=>{ui.goalsTab=el.dataset.v;if(el.dataset.v==="reflection")ui.refSec=null;saveUi();render();};
function viewGoalList(){
  const gs=S.goals.items.filter(g=>!g.archived), act=gs.filter(g=>!g.done), done=gs.filter(g=>g.done);
  return `<input class="cap-inline" placeholder="New goal… e.g. “Pass Financial Accounting by Jan 4”. Title is enough." data-enter="goal-add" data-fk="goal-add">
    ${prioOverload()}
    ${act.map(goalCard).join("")||`<p class="empty">No goals yet.</p>`}
    ${done.length?`<details class="sec"><summary><h3>Achieved <small>${done.length}</small></h3></summary>${done.map(goalCard).join("")}</details>`:""}`;
}
function viewDeadlines(){
  const all=allDeadlines({done:true}), up=all.filter(d=>!d.done&&d.date>=addDays(today(),-14)), met=all.filter(d=>d.done&&d.date>=addDays(today(),-60)).reverse();
  return `<div class="inline-form dl-add"><input placeholder="Title" id="dl-t" data-fk="dl-t" data-enter="dl-add"><input type="date" id="dl-d"><select id="dl-f">${catOptions(null)}</select><select id="dl-y">${DL_TYPES.map(t=>`<option>${t}</option>`).join("")}</select><button class="btn sm primary" data-act="dl-add">Add deadline</button></div>
    ${ui.prep?prepPanel():""}
    ${up.map(d=>dlRow(d,{explain:d.official,prep:true})).join("")||`<p class="empty">No upcoming deadlines.</p>`}
    ${met.length?`<details class="sec"><summary><h3>Recently met <small>${met.length}</small></h3></summary>${met.map(d=>dlRow(d,{risk:false})).join("")}</details>`:""}
    <p class="muted small">⚑ marks official deadlines (school deadlines and ones you add here). They're never moved by planning. Risk compares open work in the deadline's folder with your realistic capacity for that area before the date.</p>`;
}
function dlAdd(){const t=document.getElementById("dl-t").value.trim(),d=document.getElementById("dl-d").value,f=resolveCat(document.getElementById("dl-f").value),y=document.getElementById("dl-y").value;
  if(!t||!d){toast("Title and date, please.");return;}
  const cid=courseIdForFolder(f);
  if(cid&&laneOf(f)==="school")update("school",s=>s.deadlines.push({id:uid(),course:cid,date:d,name:t,type:y,done:false}),{label:"deadline"});
  else update("deadlines",s=>s.items.push({id:uid(),title:t,date:d,folder:f,lane:laneOf(f)||"other",type:y,done:false}),{label:"deadline"});
  toastUndo("Deadline added.");}
KEY["dl-add"]=dlAdd; ACT["dl-add"]=dlAdd;
ACT["prep-open"]=el=>{const d=allDeadlines().find(x=>x.src===el.dataset.src&&String(x.id)===el.dataset.id);if(!d)return;const key=templateFor(d);ui.prep={d,key,steps:makePrepPlan(d,key)};render();};
function prepPanel(){const p=ui.prep;
  return `<section class="sec notice"><div class="sec-h"><h3>Preparation plan: ${esc(p.d.title)} ${ruleTag}</h3><button class="ib" data-act="prep-cancel" aria-label="Close">×</button></div>
    <p class="muted small">Worked backward from ${fmtLong(p.d.date)}, placed on days with enough capacity. Edit anything, then accept.</p>
    <label>Template<select data-ch="prep-tpl">${Object.entries(PLAN_TEMPLATES).map(([k,t])=>`<option value="${k}" ${p.key===k?"selected":""}>${esc(t.name)}</option>`).join("")}</select></label>
    ${p.steps.map((s,i)=>`<div class="prep-row"><input class="ghost" value="${esc(s.text)}" data-ch="prep-f" data-f="text" data-i="${i}"><input type="date" class="sm" value="${s.date}" max="${p.d.date}" data-ch="prep-f" data-f="date" data-i="${i}"><input type="number" class="num" min="10" step="5" value="${s.dur}" data-ch="prep-f" data-f="dur" data-i="${i}"><span class="muted small">min</span><button class="ib" data-act="prep-del" data-i="${i}" aria-label="Remove">×</button></div>`).join("")}
    <div class="row-btns"><button class="btn sm primary" data-act="prep-accept">Accept and create ${plural(p.steps.length,"task")}</button><button class="btn sm" data-act="prep-regen">Regenerate</button><button class="btn sm" data-act="prep-cancel">Cancel</button></div></section>`;}
ACT["prep-cancel"]=()=>{ui.prep=null;render();};
CH["prep-tpl"]=el=>{ui.prep.key=el.value;ui.prep.steps=makePrepPlan(ui.prep.d,el.value);render();};
CH["prep-f"]=el=>{const s=ui.prep.steps[Number(el.dataset.i)];s[el.dataset.f]=el.dataset.f==="dur"?Number(el.value)||30:el.value;};
ACT["prep-del"]=el=>{ui.prep.steps.splice(Number(el.dataset.i),1);render();};
ACT["prep-regen"]=()=>{ui.prep.steps=makePrepPlan(ui.prep.d,ui.prep.key);render();};
ACT["prep-accept"]=()=>{const p=ui.prep;let prev=null;
  const ts=p.steps.map(s=>{const t={id:"t"+uid(),text:s.text,dur:s.dur,date:s.date,due:p.d.date,folder:p.d.folder||null,lane:p.d.folder?laneOf(p.d.folder):"other",done:false,created:today(),pin:null};return t;});
  update("tasks",s=>s.items.push(...ts),{label:"preparation plan"});ui.prep=null;render();toastUndo(`Created ${plural(ts.length,"task")} for ${p.d.title}.`);};

/* ---------- weekly review ---------- */
function weekStats(wk){
  const p=S.plan.weeks[wk]||getPlan(wk); let planned=0,act=0; const lanes=LANES.map(l=>{const pl=(p.hours||{})[l.id]||0,a=actual(wk,l.id);planned+=pl;act+=a;return {l,pl,a};});
  let sP=0,sD=0;for(let i=0;i<7;i++)dayBlocks(addDays(wk,i)).forEach(b=>{if(b.locked)return;sP++;if(b.done)sD++;});
  const end=addDays(wk,6), tDone=S.tasks.items.filter(t=>t.doneAt&&t.doneAt>=wk&&t.doneAt<=end).length;
  const dls=allDeadlines({done:true}).filter(d=>d.official&&d.date>=wk&&d.date<=end);
  return {p,lanes,planned,act,sP,sD,tDone,dls};
}
function learnedCapacity(beforeWk){
  const wks=[];for(let i=1;i<=6&&wks.length<4;i++){const w=addDays(beforeWk,-7*i);const st=weekStats(w);if(st.planned>0&&(st.act>0||S.reviews.weeks[w]))wks.push(st);}
  if(wks.length<2)return null;
  const pl=wks.reduce((s,x)=>s+x.planned,0)/wks.length, ac=wks.reduce((s,x)=>s+x.act,0)/wks.length;
  return {planned:pl,actual:ac,ratio:pl?ac/pl:1,suggest:Math.max(5,Math.round(ac*1.1)),n:wks.length};
}
function defaultReviewWeek(){const wk=mondayOf(today());return dow(today())>=4?wk:addDays(wk,-7);}
function viewReview(){
  const wk=ui.reviewWeek||defaultReviewWeek(), st=weekStats(wk), r=S.reviews.weeks[wk]||{}, lc=learnedCapacity(addDays(wk,7));
  const next=addDays(wk,7);
  return `<div class="page review">${pageHero("Weekly review",/^S\d+/.test(weekLabel(wk))?"Semester week "+weekLabel(wk).split(" ")[0].slice(1):weekLabel(wk).startsWith("Exams")?"Exam period":"","",`<div class="rangenav"><button class="ib" data-act="rv-nav" data-v="-1" aria-label="Previous week">‹</button><span>${esc(weekRangeUS(wk))}</span><button class="ib" data-act="rv-nav" data-v="1" aria-label="Next week">›</button></div>`)}
    ${pageBanner(`<span class="eyebrow">Planned vs actual</span><span class="focus-num">${h(st.act)} <small>of ${h(st.planned)}</small></span><span class="bsub">${st.sP?`${st.sD} of ${st.sP} sessions done · `:""}${plural(st.tDone,"task")} completed</span>`)}
    <p class="lede">About five minutes. The numbers fill themselves in ${ruleTag}; you only add what they can't know.</p>
    <section class="sec"><div class="sec-h"><h3>Planned vs actual</h3><span class="muted">${h(st.act)} of ${h(st.planned)}${st.planned?` · ${Math.round(st.act/st.planned*100)}%`:""}</span></div>
      ${st.lanes.filter(x=>x.pl||x.a).map(x=>`<div class="kv"><span>${laneDot(x.l.id)}${x.l.name} <small class="muted">${h(x.a)} / ${h(x.pl)} · ${(st.p.modes||{})[x.l.id]||"maintain"}</small></span>${bar(x.a,Math.max(x.pl,x.a),`var(--${x.l.id})`)}</div>`).join("")||`<p class="empty sm">Nothing planned or logged.</p>`}
      <p class="muted small">${st.sP?`${st.sD} of ${st.sP} planned sessions done · `:""}${plural(st.tDone,"task")} completed${st.dls.length?` · deadlines: ${st.dls.map(d=>`${esc(d.title)} ${d.done?"✓":"✗"}`).join(", ")}`:""}</p></section>
    ${reviewReflect(wk)}
    <section class="sec"><h3>What moved forward?</h3><textarea rows="2" data-ch="rv-f" data-f="moved" data-wk="${wk}">${esc(r.moved||"")}</textarea>
      <h3>What slipped?</h3><textarea rows="2" data-ch="rv-f" data-f="slipped" data-wk="${wk}">${esc(r.slipped||"")}</textarea>
      <div class="chips">${REASONS.map(x=>`<button class="fchip" aria-pressed="${(r.reasons||[]).includes(x)}" data-act="rv-reason" data-wk="${wk}" data-v="${esc(x)}">${esc(x)}</button>`).join("")}</div>
      <h3>Next week's one priority</h3><input value="${esc(r.next||"")}" placeholder="One sentence" data-ch="rv-f" data-f="next" data-wk="${wk}"></section>
    ${lc?`<section class="sec"><div class="sec-h"><h3>What your history says</h3>${ruleTag}</div><p>Over the last ${lc.n} weeks you planned ${h(lc.planned)} and did ${h(lc.actual)} on average (${Math.round(lc.ratio*100)}%).${lc.ratio<.8?` Planning ${h(lc.planned)} again sets you up to “fail” on paper. A plan of about <b>${lc.suggest}h</b> is realistic and still a stretch.`:" Your plans are realistic. Keep the budget."}</p></section>`:""}
    <section class="sec"><div class="sec-h"><h3>Next week</h3></div>
      ${ui.nextWeek?nextWeekPanel():`<p class="muted">Sets next week's budget, lane modes and a focus for each day from your deadlines, season and history. You'll see it before anything is saved.</p><button class="btn primary" data-act="gen-week" data-wk="${next}">Preview next week's plan</button>`}</section>
  </div>`;
}
ACT["rv-nav"]=el=>{ui.reviewWeek=addDays(ui.reviewWeek||defaultReviewWeek(),7*Number(el.dataset.v));ui.nextWeek=null;render();};
CH["rv-f"]=el=>update("reviews",s=>{const w=s.weeks[el.dataset.wk]||(s.weeks[el.dataset.wk]={});w[el.dataset.f]=el.value;},{label:"review",coalesce:true});
ACT["rv-reason"]=el=>update("reviews",s=>{const w=s.weeks[el.dataset.wk]||(s.weeks[el.dataset.wk]={});const r=w.reasons||(w.reasons=[]);const i=r.indexOf(el.dataset.v);if(i>=0)r.splice(i,1);else r.push(el.dataset.v);},{label:"slip reason"});
function proposeWeek(wk){
  const season=SEASONS[S.prefs.season]||SEASONS.semester, cur=getPlan(addDays(wk,-7)), lc=learnedCapacity(wk);
  const modes=Object.assign({},season.modes,cur.modes||{});
  const days=[0,1,2,3,4,5,6].map(i=>addDays(wk,i)), capMin=days.reduce((s,d)=>s+capacityMin(d),0);
  let capacity=Math.round(capMin/60); if(lc)capacity=Math.min(capacity,lc.suggest);
  const raw=Object.fromEntries(LANES.map(l=>[l.id,SUGGEST[l.id][modes[l.id]||"maintain"]])); const tot=Object.values(raw).reduce((a,b)=>a+b,0)||1;
  const hours=Object.fromEntries(LANES.map(l=>[l.id,Math.round(raw[l.id]/tot*capacity)]));
  // focus candidates: folders with official deadlines in the next 3 weeks, weighted by urgency, then push lanes
  const wts={}; allDeadlines().filter(d=>d.official&&d.folder&&d.date>=wk&&daysBetween(wk,d.date)<=21&&modes[laneOf(d.folder)||"other"]!=="pause").forEach(d=>{const w=1/Math.max(1,daysBetween(wk,d.date)/7)*(deadlineRisk(d).level==="risk"?2:1);wts[d.folder]=(wts[d.folder]||0)+w;});
  LANES.forEach(l=>{if(modes[l.id]==="push"){const r=rootForLane(l.id);if(r&&!Object.keys(wts).some(k=>laneOf(k)===l.id))wts[r.id]=(wts[r.id]||0)+.4;}});
  const cands=Object.entries(wts).sort((a,b)=>b[1]-a[1]); const workDays=days.filter(d=>capacityMin(d)>=60);
  const totalW=cands.reduce((s,c)=>s+c[1],0)||1; const focus={}; let i=0;
  cands.forEach(([fid,w])=>{let n=Math.max(1,Math.round(w/totalW*workDays.length));while(n-->0&&i<workDays.length){const d=workDays[i++];const dl=allDeadlines().find(x=>x.folder===fid&&x.official&&x.date<d);if(dl){i--;break;}focus[d]=fid;}});
  while(i<workDays.length&&cands.length){focus[workDays[i]]=cands[0][0];i++;}
  return {wk,capacity,modes,hours,focus,priority:(S.reviews.weeks[addDays(wk,-7)]||{}).next||""};
}
ACT["gen-week"]=el=>{ui.nextWeek=proposeWeek(el.dataset.wk);render();};
function nextWeekPanel(){const p=ui.nextWeek;
  return `<p class="muted small">Budget ${p.capacity}h · ${LANES.map(l=>`${l.name} ${p.hours[l.id]}h (${p.modes[l.id]})`).join(" · ")}</p>
    ${[0,1,2,3,4,5,6].map(i=>{const d=addDays(p.wk,i);return `<div class="kv"><span>${fmtLong(d)} <small class="muted">${DAYTYPES[dayType(d)]} · ${hm(capacityMin(d))}</small></span><span>${p.focus[d]?chip(p.focus[d]):`<span class="muted">open</span>`}${p.why&&p.why[d]?` <small class="muted">${esc(p.why[d])}</small>`:""}</span></div>`;}).join("")}
    ${p.pausedSkipped?`<p class="muted small">${plural(p.pausedSkipped,"paused goal")} left out, unless an official deadline is within 3 weeks.</p>`:""}
    ${p.priority?`<p>Priority: <b>${esc(p.priority)}</b></p>`:""}
    <div class="row-btns"><button class="btn sm primary" data-act="week-apply">Apply to ${fmt(p.wk)} week</button><button class="btn sm" data-act="week-cancel">Cancel</button></div>`;}
ACT["week-cancel"]=()=>{ui.nextWeek=null;render();};
ACT["week-apply"]=()=>{const p=ui.nextWeek;
  update("plan",pl=>{const w=pl.weeks[p.wk]||(pl.weeks[p.wk]={});w.capacity=p.capacity;w.modes=p.modes;w.hours=p.hours;if(p.priority)w.priority=p.priority;const days=w.days||(w.days={});Object.entries(p.focus).forEach(([d,fid])=>{const x=days[d]||(days[d]={});if(!x.focusFolder){x.focusFolder=fid;x.focus=laneOf(fid);x.focusSub=courseIdForFolder(fid);}});},{label:"next week"});
  ui.nextWeek=null;render();toastUndo("Next week is set. Generate each day's sessions from Today.");};

/* ---------- analytics ---------- */
function viewAnalytics(){
  const wk=mondayOf(today()), weeks=[];for(let i=7;i>=0;i--)weeks.push(addDays(wk,-7*i));
  const rows=weeks.map(w=>{const st=weekStats(w);return {w,st};}); const mx=Math.max(1,...rows.map(r=>Math.max(r.st.act,r.st.planned)));
  const reasons={};Object.values(S.reviews.weeks).forEach(r=>(r.reasons||[]).forEach(x=>reasons[x]=(reasons[x]||0)+1));
  const e=S.book.entries.slice(-12);
  return `<div class="page analytics">${pageHero("Analytics","Only what helps you plan better")}
    <section class="sec"><div class="sec-h"><h3>Hours per week</h3><span class="legend-in">${LANES.map(l=>`<span>${laneDot(l.id)}${l.name}</span>`).join("")}</span></div>
      <div class="wbars">${rows.map(r=>`<div class="wb"><div class="wb-col" style="height:140px">${r.st.planned?`<i class="plan-mark" style="bottom:${r.st.planned/mx*100}%" title="planned ${h(r.st.planned)}"></i>`:""}${r.st.lanes.map(x=>x.a?`<span style="height:${x.a/mx*100}%;background:var(--${x.l.id})" title="${x.l.name}: ${h(x.a)}"></span>`:"").join("")}</div><b>${h(r.st.act)}</b><small>${fmt(r.w)}</small></div>`).join("")}</div>
      <p class="muted small">Bars: logged hours. Line: planned budget.</p></section>
    <section class="sec"><h3>Follow-through</h3>${rows.filter(r=>r.st.sP).map(r=>`<div class="kv"><span>${fmt(r.w)} <small class="muted">${r.st.sD}/${r.st.sP} sessions · ${r.st.tDone} tasks</small></span>${bar(r.st.sD,r.st.sP,"var(--ink)")}</div>`).join("")||`<p class="empty sm">No planned sessions yet.</p>`}</section>
    ${Object.keys(reasons).length?sec("Why things slip",Object.entries(reasons).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="kv"><span>${esc(k)}</span><b>${v}×</b></div>`).join("")):""}
    ${e.length>1?sec("Novel word count",`<div class="spark">${e.map(x=>`<span style="height:${x.total/Math.max(...e.map(y=>y.total))*100}%" title="${fmt(x.date)}: ${fmtNum(x.total)}"></span>`).join("")}</div><p class="muted small">${fmtNum(e[0].total)} → ${fmtNum(e[e.length-1].total)} words since ${fmt(e[0].date)}</p>`):""}
  </div>`;
}

/* ---------- archive ---------- */
function viewArchive(){
  const fs=FOLD().filter(f=>f.archived), ns=Object.values(N).filter(n=>n.archived), ms=S.materials.items.filter(m=>m.archived), gs=S.goals.items.filter(g=>g.archived);
  const oldDone=S.tasks.items.filter(t=>t.done&&t.doneAt&&daysBetween(t.doneAt,today())>90);
  return `<div class="page">${pageHero("Archive","Out of sight, not gone. Restore anything.")}
    ${sec("Folders",fs.map(f=>`<div class="kv"><span>${esc(f.name)} <small class="muted">${esc(fPathLabel(f.parent)||"top level")}</small></span><span><button class="btn xs" data-act="arc-restore" data-k="folder" data-id="${f.id}">Restore</button></span></div>`).join(""))}
    ${sec("Notes",ns.map(n=>`<div class="kv"><span>${esc(n.title||"Untitled")}</span><span><button class="btn xs" data-act="arc-restore" data-k="note" data-id="${n.id}">Restore</button><button class="btn xs danger" data-act="arc-del" data-k="note" data-id="${n.id}">Delete forever</button></span></div>`).join(""))}
    ${sec("Materials",ms.map(m=>`<div class="kv"><span>${esc(m.title)}</span><span><button class="btn xs" data-act="arc-restore" data-k="mat" data-id="${m.id}">Restore</button><button class="btn xs danger" data-act="arc-del" data-k="mat" data-id="${m.id}">Delete</button></span></div>`).join(""))}
    ${sec("Goals",gs.map(g=>`<div class="kv"><span>${esc(g.title)}</span><button class="btn xs" data-act="arc-restore" data-k="goal" data-id="${g.id}">Restore</button></div>`).join(""))}
    ${!fs.length&&!ns.length&&!ms.length&&!gs.length?`<p class="empty">Nothing archived.</p>`:""}
    ${oldDone.length?sec("Old completed tasks",`<p class="muted">${plural(oldDone.length,"task")} finished more than 90 days ago. They're kept for your statistics.</p><button class="btn sm danger" data-act="arc-purge">Delete them…</button>`):""}
  </div>`;
}
ACT["arc-restore"]=el=>{const k=el.dataset.k,id=el.dataset.id;
  if(k==="folder")update("spaces",s=>{const f=s.folders.find(x=>x.id===id);if(f){f.archived=false;if(f.parent&&!s.folders.find(x=>x.id===f.parent&&!x.archived))f.parent=null;}},{label:"restore"});
  if(k==="note"){saveNote(id,{archived:false});render();}
  if(k==="mat")update("materials",s=>{const m=s.items.find(x=>x.id===id);if(m)m.archived=false;},{label:"restore"});
  if(k==="goal")goalUpd(id,g=>g.archived=false,"restore");
  toastUndo("Restored.");};
ACT["arc-del"]=el=>{const k=el.dataset.k,id=el.dataset.id;confirmBox("Delete forever?","This can't be undone from the Archive.","Delete",()=>{
  if(k==="note"){deleteNoteForever(id);render();}
  if(k==="mat")update("materials",s=>{s.items=s.items.filter(x=>x.id!==id);},{label:"delete material"});});};
ACT["arc-purge"]=()=>confirmBox("Delete old completed tasks?","Tasks finished more than 90 days ago will be removed. Hours already logged stay in your statistics. You can undo right after.","Delete",()=>{update("tasks",s=>{s.items=s.items.filter(t=>!(t.done&&t.doneAt&&daysBetween(t.doneAt,today())>90));},{label:"purge"});toastUndo("Deleted.");});

/* ---------- settings ---------- */
function viewSettings(){
  const c=S.calendar, tp=templates(), wk=mondayOf(today()), p=getPlan(wk);
  return `<div class="page settings">${pageHero("Settings","Storage, calendar, capacity and appearance")}
    <section class="sec"><div class="sec-h"><h3>Storage and sync</h3></div>
      <p>${db?`<b>Saved to your Claude account.</b> Changes sync to every device where you open this page signed in. Last saved ${relTime(lastSyncOk)}.`:`<b>Saved on this device only.</b> Open this page inside Claude (claude.ai or the app) to save to your account and sync across devices.`}</p>
      <p class="muted small">Account-synced: everything in Four Lanes (tasks, notes, plans, goals, settings, calendar cache). Device-only: which folders are expanded, the current view, a running timer.</p>
      <div class="row-btns"><button class="btn sm" data-act="backup-export">Download backup (JSON)</button><label class="btn sm">Restore from backup…<input type="file" accept="application/json,.json" data-ch="backup-import" hidden></label></div>
      ${ui.restore?`<div class="notice"><p>Backup from ${esc(ui.restore.when)}: ${esc(ui.restore.summary)}. Restoring replaces those parts of your current data. Parts the backup doesn't contain are kept.</p><div class="row-btns"><button class="btn sm primary danger" data-act="restore-yes">Restore</button><button class="btn sm" data-act="restore-no">Cancel</button></div></div>`:""}</section>
    <section class="sec"><div class="sec-h"><h3>Google Calendar</h3>${refreshBtn()}</div>
      <p>${calStatus()}</p>
      <p class="muted small">Read-only. Four Lanes never creates, edits or deletes calendar events. Private events show as “Private event” and their details aren't stored. If the calendar can't be reached, the last synced copy stays.</p>
      ${c.calendars.length?`<div class="cals">${c.calendars.map(x=>`<div class="kv"><span>${esc(x.summary)}</span><span><select class="sm" data-ch="cal-mode" data-id="${esc(x.id)}">${[["block","Blocks time"],["info","Info only"],["hidden","Hidden"]].map(([v,l])=>`<option value="${v}" ${x.mode===v?"selected":""}>${l}</option>`).join("")}</select><label class="chk-l"><input type="checkbox" ${x.uni?"checked":""} data-ch="cal-uni" data-id="${esc(x.id)}"> lectures</label></span></div>`).join("")}</div>`:`<p class="muted">Connect to choose which calendars count.</p>`}
      <h4>When the calendar changes</h4>${seg([["manual","Manual"],["assisted","Assisted"],["automatic","Automatic"]],c.mode||"assisted","cal-sync-mode")}
      <p class="muted small">Manual: just show what changed. Assisted: suggest moves, you approve. Automatic: move flexible sessions out of the way (never exams, deadlines, finished or locked items) and tell you.</p>
      <label class="chk-l"><input type="checkbox" ${c.autoRefresh!==false?"checked":""} data-ch="cal-auto"> Refresh when I open Four Lanes</label>
      ${(c.history||[]).length?`<details><summary>Sync history</summary>${c.history.slice(0,10).map(x=>`<div class="kv small"><span>${new Date(x.at).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}</span><span class="muted">+${x.added} · ${x.moved} moved · ${x.cancelled} cancelled${x.affected?` · ${x.affected} affected`:""}</span></div>`).join("")}</details>`:""}
      <details><summary>No connector? Import an .ics file</summary><p class="muted small">Export your calendar as .ics and load it here. Imported events count as fixed appointments.</p><input type="file" accept=".ics,text/calendar" data-ch="ics-import"></details></section>
    <section class="sec"><h3>Capacity</h3><p class="muted small">Realistic focused minutes per day type. Four Lanes detects university days from your lecture calendar.</p>
      <div class="grid3">${Object.entries(DAYTYPES).filter(([k])=>k!=="custom").map(([k,l])=>`<label>${l}<input type="number" min="0" step="15" value="${tp[k]}" data-ch="tpl" data-k="${k}"></label>`).join("")}</div>
      <div class="grid3"><label>Commute each way (min)<input type="number" min="0" step="5" value="${S.prefs.commute}" data-ch="pref" data-f="commute"></label><label>Day starts<input type="number" min="5" max="12" value="${S.prefs.startHour}" data-ch="pref" data-f="startHour"></label><label>Day ends<input type="number" min="16" max="24" value="${S.prefs.endHour}" data-ch="pref" data-f="endHour"></label></div>
      <label class="chk-l"><input type="checkbox" ${S.prefs.commuteOn?"checked":""} data-ch="pref-b" data-f="commuteOn"> Block commute time around lectures</label>
      <label class="chk-l"><input type="checkbox" ${S.prefs.trainWork?"checked":""} data-ch="pref-b" data-f="trainWork"> Use 30 min of train time for light work on university days</label></section>
    <section class="sec"><h3>Season</h3><select data-ch="season">${Object.entries(SEASONS).map(([k,v])=>`<option value="${k}" ${S.prefs.season===k?"selected":""}>${v.name}</option>`).join("")}</select>
      <p class="muted small">${esc(Object.entries((SEASONS[S.prefs.season]||SEASONS.semester).modes).map(([l,m])=>`${LANE[l].name}: ${m}`).join(" · "))}. Paused areas never show anything as overdue.</p></section>
    <section class="sec"><h3>This week</h3><label>Weekly budget (hours)<input type="number" class="num" min="0" value="${p.capacity||0}" data-ch="wk-cap" data-wk="${wk}"></label>
      ${LANES.map(l=>`<div class="kv"><span>${laneDot(l.id)}${l.name}</span><span>${seg(MODES,p.modes[l.id]||"maintain","lane-mode",`data-lane="${l.id}"`)}<input type="number" class="num" min="0" value="${p.hours[l.id]||0}" data-ch="lane-h" data-lane="${l.id}">h</span></div>`).join("")}</section>
    <section class="sec"><h3>Appearance</h3>${seg([["auto","System"],["light","Light"],["dark","Dark"]],uiTheme(),"theme")}</section>
    <section class="sec"><h3>Claude artifacts on this computer</h3>${artSettings()}</section>
    <section class="sec"><h3>AI</h3><p class="muted small">The assistant uses Claude through your own Claude account: no extra API key or bill. Everything else in Four Lanes is rule-based and works without it. It can add tasks, notes and sessions and set focus; bulk changes wait for your OK, and it can't delete anything.</p></section>
  </div>`;
}
CH["cal-mode"]=el=>update("calendar",c=>{const x=c.calendars.find(y=>y.id===el.dataset.id);if(x)x.mode=el.value;},{label:"calendar mode"});
CH["cal-uni"]=el=>update("calendar",c=>{const x=c.calendars.find(y=>y.id===el.dataset.id);if(x)x.uni=el.checked;},{label:"calendar"});
ACT["cal-sync-mode"]=el=>update("calendar",c=>c.mode=el.dataset.v,{label:"sync mode"});
CH["cal-auto"]=el=>update("calendar",c=>c.autoRefresh=el.checked,{label:"auto refresh"});
CH["tpl"]=el=>update("prefs",p=>{(p.templates||(p.templates={}))[el.dataset.k]=Math.max(0,Number(el.value)||0);},{label:"capacity"});
CH["pref"]=el=>update("prefs",p=>{p[el.dataset.f]=Number(el.value)||0;},{label:"settings"});
CH["pref-b"]=el=>update("prefs",p=>{p[el.dataset.f]=el.checked;},{label:"settings"});
CH["season"]=el=>setSeason(el.value);
CH["lane-h"]=el=>editPlan(mondayOf(today()),p=>p.hours[el.dataset.lane]=Math.max(0,Number(el.value)||0),{label:"lane hours"});
const uiTheme=()=>{try{return localStorage.getItem("fourlanes.theme")||"auto";}catch(e){return "auto";}};
function applyTheme(){const t=uiTheme();if(t==="auto")delete document.documentElement.dataset.theme;else document.documentElement.dataset.theme=t;}
ACT["theme"]=el=>{try{localStorage.setItem("fourlanes.theme",el.dataset.v);}catch(e){}applyTheme();render();};
ACT["backup-export"]=async()=>{
  const data=JSON.stringify({app:"four-lanes",version:2,exported:new Date().toISOString(),data:S,notes:N},null,1);
  const name=`four-lanes-backup-${today()}.json`;
  let dl=null;try{dl=window.claude&&window.claude.use?await window.claude.use("downloads"):null;}catch(e){}
  if(dl){try{await dl.save({filename:name,data});toast("Backup saved.");}catch(e){if(e&&e.code!=="cancelled"&&e.code!=="declined")toast("Download didn't go through.");}return;}
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([data],{type:"application/json"}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
};
CH["backup-import"]=el=>{const f=el.files&&el.files[0];if(!f)return;f.text().then(t=>{let j;try{j=JSON.parse(t);}catch(e){toast("That file isn't valid JSON.");return;}
  const data=j&&j.app==="four-lanes"?j.data:j; if(!isObj(data)){toast("Not a Four Lanes backup.");return;}
  const keys=KEYS.filter(k=>isObj(data[k]));
  const empty=keys.filter(k=>JSON.stringify(data[k])===JSON.stringify(DEFAULTS[k]));
  const use=keys.filter(k=>!empty.includes(k));
  if(!use.length){toast("That backup is empty. Nothing to restore.");return;}
  ui.restore={data,notes:isObj(j.notes)?j.notes:null,keys:use,when:j.exported?new Date(j.exported).toLocaleString("en-GB"):"unknown date",summary:`${use.join(", ")}${j.notes?`, ${Object.keys(j.notes).length} notes`:""}${empty.length?` (skipping empty: ${empty.join(", ")})`:""}`};render();});};
ACT["restore-no"]=()=>{ui.restore=null;render();};
ACT["restore-yes"]=()=>{const r=ui.restore;if(!r)return;batchUndo(r.keys,"restore backup");
  r.keys.forEach(k=>{S[k]=deepMerge(DEFAULTS[k],r.data[k]);markDirty(k);});
  if(r.notes)Object.values(r.notes).forEach(n=>{if(n&&n.id){N[n.id]=n;queueNote(n.id);}});
  ui.restore=null;render();toastUndo("Backup restored.");};
CH["ics-import"]=el=>{const f=el.files&&el.files[0];if(!f)return;f.text().then(t=>{const evs=parseIcs(t);if(!evs.length){toast("No events found in that file.");return;}
  update("calendar",c=>{if(!c.calendars.find(x=>x.id==="ics"))c.calendars.push({id:"ics",summary:"Imported .ics",mode:"block",uni:false});Object.keys(c.events).forEach(k=>{if(k.startsWith("ics|"))delete c.events[k];});evs.forEach(e=>{c.events["ics|"+e.id]=e;});},{label:"ics import"});
  toastUndo(`Imported ${plural(evs.length,"event")}.`);});};
function parseIcs(text){
  const lines=text.replace(/\r\n[ \t]/g,"").split(/\r?\n/), out=[]; let cur=null;
  const dt=v=>{const m=v.match(/(\d{4})(\d{2})(\d{2})(T(\d{2})(\d{2})(\d{2})(Z)?)?/);if(!m)return null;if(!m[4])return {date:`${m[1]}-${m[2]}-${m[3]}`};const d=m[8]?new Date(Date.UTC(+m[1],m[2]-1,+m[3],+m[5],+m[6])):new Date(+m[1],m[2]-1,+m[3],+m[5],+m[6]);return {dateTime:d.toISOString()};};
  const lo=addDays(today(),-1), hi=addDays(today(),60);
  for(const l of lines){
    if(l==="BEGIN:VEVENT")cur={};else if(l==="END:VEVENT"&&cur){if(cur.start){const s=cur.start.date||iso(new Date(cur.start.dateTime));if(s>=lo&&s<=hi)out.push({id:(cur.uid||uid())+"|"+s,cal:"ics",title:String(cur.summary||"(busy)").slice(0,140),start:cur.start.date||cur.start.dateTime,end:(cur.end&&(cur.end.date||cur.end.dateTime))||cur.start.dateTime||addDays(cur.start.date,1),allDay:!!cur.start.date,loc:String(cur.loc||"").slice(0,80),status:"confirmed",transparent:cur.transp==="TRANSPARENT",updated:"",priv:cur.cls==="PRIVATE"});}cur=null;}
    else if(cur){const i=l.indexOf(":");if(i<0)continue;const k=l.slice(0,i).split(";")[0],v=l.slice(i+1);
      if(k==="DTSTART")cur.start=dt(v);else if(k==="DTEND")cur.end=dt(v);else if(k==="SUMMARY")cur.summary=v.replace(/\\,/g,",");else if(k==="UID")cur.uid=v;else if(k==="LOCATION")cur.loc=v.replace(/\\,/g,",");else if(k==="TRANSP")cur.transp=v;else if(k==="CLASS")cur.cls=v;}
  }
  return out;
}

/* ---------- command palette ---------- */
let palQ="", palI=0;
function palResults(){
  const q=palQ.trim().toLowerCase(), out=[];
  const cmds=[["Today","go","today"],["Planner","go","planner"],["Goals & Deadlines","go","goals"],["Inbox","go","inbox"],["Open Palimpsest (novel)","go-palimpsest",""],["Weekly review","go","review"],["Analytics","go","analytics"],["Archive","go","archive"],["Settings","go","settings"],["New note in Inbox","note-new",""],["Generate today's plan","gen-plan",""],["Refresh calendar sync","cal-refresh",""],["Rebalance this week","pal-rebalance",""],["Undo last change","undo",""],["Download backup","backup-export",""],["Open AI assistant","ai-toggle",""]];
  cmds.forEach(([l,a,v])=>{if(!q||l.toLowerCase().includes(q))out.push({kind:"Command",label:l,act:a,v});});
  if(q){
    FOLD().filter(f=>!f.archived&&f.name.toLowerCase().includes(q)).slice(0,8).forEach(f=>out.push({kind:"Folder",label:f.name,sub:fPathLabel(f.parent),act:"go-folder",id:f.id}));
    S.tasks.items.filter(t=>!t.done&&t.text.toLowerCase().includes(q)).slice(0,8).forEach(t=>out.push({kind:"Task",label:t.text,sub:fLabel(taskFolder(t)),act:"pal-task",id:t.id}));
    Object.values(N).filter(n=>!n.archived&&((n.title||"").toLowerCase().includes(q)||stripHtml(n.html).toLowerCase().includes(q))).slice(0,8).forEach(n=>out.push({kind:"Note",label:n.title||"Untitled",sub:fLabel(n.folder),act:"open-note",id:n.id}));
    S.materials.items.filter(m=>!m.archived&&(m.title||"").toLowerCase().includes(q)).slice(0,6).forEach(m=>out.push({kind:"Material",label:m.title,sub:fLabel(m.folder),act:"pal-mat",id:m.id}));
    allDeadlines().filter(d=>d.title.toLowerCase().includes(q)).slice(0,4).forEach(d=>out.push({kind:"Deadline",label:d.title,sub:fmt(d.date),act:"go",v:"goals"}));
    out.push({kind:"Capture",label:`Capture “${palQ.trim()}”`,act:"pal-capture"});
  }
  return out.slice(0,30);
}
function renderPal(){
  const el=document.getElementById("pal"); if(!ui.palOpen){el.hidden=true;el.innerHTML="";return;}
  const res=palResults(); palI=Math.min(palI,Math.max(0,res.length-1));
  const had=el.querySelector("input"); const caret=had?had.selectionStart:null;
  el.hidden=false;
  el.innerHTML=`<div class="pal-box" role="dialog" aria-label="Search"><input id="pal-in" value="${esc(palQ)}" placeholder="Search folders, tasks, notes, or type a command" autocomplete="off"><div class="pal-res" role="listbox">${res.map((r,i)=>`<button role="option" class="pr ${i===palI?"sel":""}" data-act="pal-pick" data-i="${i}"><span class="pk">${r.kind}</span><span class="pl">${esc(r.label)}</span>${r.sub?`<small>${esc(r.sub)}</small>`:""}</button>`).join("")||`<p class="empty sm">No matches.</p>`}</div><p class="muted small pal-f">↑↓ to move · Enter to open · Esc to close</p></div>`;
  const inp=document.getElementById("pal-in"); inp.focus(); if(caret!=null)inp.setSelectionRange(caret,caret);
}
ACT["pal-open"]=()=>{ui.palOpen=true;palQ="";palI=0;renderPal();};
function palClose(){ui.palOpen=false;renderPal();}
function palPick(i){const r=palResults()[i];if(!r)return;palClose();
  if(r.act==="go")return go({view:r.v});
  if(r.act==="go-folder")return go({view:"folder",id:r.id,tab:"overview"});
  if(r.act==="open-note")return ACT["open-note"]({dataset:{id:r.id}});
  if(r.act==="pal-task"){const t=tById(r.id);ui.openTask=r.id;const f=taskFolder(t);return f?go({view:"folder",id:f,tab:"tasks"}):go({view:"inbox"});}
  if(r.act==="pal-mat"){const m=S.materials.items.find(x=>x.id===r.id);if(m&&safeUrl(m.url)){touchRecent("material",m.id);if(isArtifactUrl(safeUrl(m.url)))artOpen(safeUrl(m.url),m.title);else window.open(safeUrl(m.url),"_blank","noopener");}return;}
  if(r.act==="pal-capture")return saveCapture(palQ.trim(),ui.route.view==="folder"?ui.route.id:null);
  if(r.act==="pal-rebalance"){ui.plannerView="week";ui.plannerDate=today();go({view:"planner"});return ACT["rebalance"]();}
  if(r.act==="gen-plan")return ACT["gen-plan"]({dataset:{d:today()}});
  if(ACT[r.act])ACT[r.act]({dataset:{v:r.v,folder:""}});
}
ACT["pal-pick"]=el=>palPick(Number(el.dataset.i));

function artSettings(){
  if(inAppWindow)return `<p class="muted small">You're in the Four Lanes app window: artifacts open full screen here. Press ← to get back to Four Lanes.</p>`;
  const opts=[["side","Side panel"]].concat(canAppWindow()?[["app","Four Lanes app window"]]:[]).concat(canBrowserWindow()?[["window","Separate browser window"]]:[]);
  const raw=artPrefRaw(), lost=raw!==artPref()&&raw!=="side";
  return `${opts.length>1?seg(opts,artPref(),"art-pref"):""}
    <p class="muted small">Side panel: the artifact opens next to Four Lanes; drag its edge to resize it.${canAppWindow()?" Four Lanes app window: it opens in your installed Four Lanes app, full screen; press ← there for the rest of Four Lanes, and switch windows with ⌘/Alt+Tab.":""}${canBrowserWindow()?" Separate browser window: each one opens in its own window.":""} On a phone they always open full screen inside Four Lanes.</p>
    ${deskState==="available"?`<div class="notice small"><p><b>Want artifacts in their own window?</b> Install Four Lanes as an app. It gets its own window and Dock/taskbar icon, and artifacts can open full screen inside it.</p><button class="btn sm primary" data-act="desk-install">Install Four Lanes as an app</button></div>`:""}
    ${lost?`<p class="muted small">Your earlier choice isn't available in this app, so the side panel is used.</p>`:""}`;
}