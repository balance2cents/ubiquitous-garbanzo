"use strict";
/* Four Lanes — exam prep planner: interview, AI or rule-based plan, Today apply, semester/course widgets */

const KNOW=["Barely started","Some of it","Most of it","Ready, just revising"];
const KNOW_NEED=[20,14,8,4]; // rough hours of prep by starting point (rule-based fallback only)
const lines=s=>String(s||"").split(/\n|;|,(?=\s*[A-ZÄÖÜ0-9])/).map(x=>x.trim()).filter(Boolean);

function upcomingExams(){
  return allDeadlines().filter(d=>d.official&&d.date>=today()&&daysBetween(today(),d.date)<=60&&/exam|test|final|assessment|klausur/i.test(d.type+" "+d.title));
}
const examKey=d=>d.src+":"+d.id;
function prepItems(){const out=[];Object.entries(S.prep.days||{}).forEach(([date,list])=>(list||[]).forEach(x=>out.push(Object.assign({date},x))));return out;}
function prepDoneMin(eid){return prepItems().filter(x=>x.eid===eid&&x.done).reduce((s,x)=>s+(x.min||0),0);}
const examLabel=e=>e.folder&&fById(e.folder)?fLabel(e.folder):e.title;

/* ---------- interview draft ---------- */
// focus time still open on a day: capacity minus what's already done or planned outside this plan
function freeFocus(d){const other=dayBlocks(d).filter(b=>!b.prepId).reduce((s,b)=>s+(b.done?(b.actual||blockMin(b)):blockMin(b)),0);let m=Math.max(0,capacityMin(d)-other);
  if(d===today()){const left=Math.max(0,(S.prefs.endHour||21)*60-nowMin());m=Math.min(m,left);}return Math.round(m/15)*15;}
function prepDraft(){
  if(ui.prepDraft)return ui.prepDraft;
  const prev=S.prep.inputs||{}, prevEx=Object.fromEntries((prev.exams||[]).map(e=>[e.id,e]));
  const exams=upcomingExams().map(d=>{const p=prevEx[examKey(d)]||{};return {id:examKey(d),title:d.title,date:d.date,folder:d.folder,include:p.include!==false,know:p.know!=null?p.know:1,left:p.left||"",weak:p.weak||""};});
  const last=exams.length?exams[exams.length-1].date:addDays(today(),21), start=nowMin()>17*60?addDays(today(),1):today();
  const avail={};for(let d=start;d<last;d=addDays(d,1))avail[d]=prev.avail&&prev.avail[d]!=null&&!ui.prepFresh?prev.avail[d]:freeFocus(d);
  ui.prepDraft={exams,avail,start,sessionLen:prev.sessionLen||90,notes:prev.notes||""};
  return ui.prepDraft;
}
function viewPrep(){
  const hasPlan=Object.keys(S.prep.days||{}).length>0;
  if(hasPlan&&!ui.prepEdit)return viewPrepPlan();
  const dr=prepDraft();
  const ex=dr.exams;
  return `<div class="page prep">${pageHero("Exam prep plan","A few questions, then a day-by-day plan")}
    ${pageBanner(`<span class="eyebrow">How it works</span><span class="bsub">Tell it where you stand on each exam and how much time you really have. ${aiTag} Claude builds the plan from your answers; if AI isn't available, a rule-based planner does.</span>`)}
    ${ex.length?"":`<p class="warn">No exams in the next 60 days. Add them under Goals & deadlines (type “Exam”) first.</p>`}
    <section class="sec"><div class="sec-h"><h3>1 · Your exams</h3><span class="muted">${ex.length} in the next 60 days</span></div>
      ${ex.map((e,i)=>`<div class="pq ${e.include?"":"off"}">
        <div class="pq-h"><label class="chk-l"><input type="checkbox" ${e.include?"checked":""} data-ch="pq" data-i="${i}" data-f="include"> <b>${esc(examLabel(e))}</b></label><span class="muted">${esc(e.title)} · ${fmtLong(e.date)} · ${inLabel(daysBetween(today(),e.date))}</span></div>
        ${e.include?`<div class="pq-b"><span class="pq-l">How much do you already know?</span><div class="seg">${KNOW.map((k,j)=>`<button data-act="pq-know" data-i="${i}" data-v="${j}" aria-pressed="${e.know===j}">${k}</button>`).join("")}</div>
        <label>What do you still need to go through? <small class="muted">chapters or topics, one per line</small><textarea rows="3" data-ch="pq" data-i="${i}" data-f="left" placeholder="e.g. Ch. 7 Inventory&#10;Ch. 8 Depreciation&#10;Tax part">${esc(e.left)}</textarea></label>
        <label>Where are you weakest? <small class="muted">optional</small><input value="${esc(e.weak)}" data-ch="pq" data-i="${i}" data-f="weak" placeholder="e.g. bad debts, deferred tax"></label></div>`:""}
      </div>`).join("")}</section>
    <section class="sec"><div class="sec-h"><h3>2 · Your time</h3><span class="muted">Prefilled from your calendar and day types. Type 0 for days off.</span></div>
      <div class="pq-time"><label>Start from<input type="date" value="${dr.start}" data-ch="pq-start"></label><label>Preferred session length<input class="tm" value="${hm(dr.sessionLen)}" data-ch="pq-len"></label></div>
      <div class="avail">${Object.keys(dr.avail).sort().map(d=>`<label class="av ${!dr.avail[d]?"zero":""}"><span>${DOW[dow(d)]} ${parseD(d).getDate()}.${parseD(d).getMonth()+1}</span><input value="${dr.avail[d]?hm(dr.avail[d]):"0"}" data-ch="pq-av" data-d="${d}" aria-label="Focus time on ${fmtLong(d)}"></label>`).join("")}</div>
      <p class="muted small">Total: <b>${hm(Object.values(dr.avail).reduce((a,b)=>a+b,0))}</b> of focus time until your last exam.</p></section>
    <section class="sec"><div class="sec-h"><h3>3 · Anything else?</h3></div>
      <textarea rows="2" data-ch="pq-notes" placeholder="e.g. I learn best with practice problems; I'm visiting family on the 24th–26th; mornings are my best time">${esc(dr.notes)}</textarea></section>
    <div class="row-btns"><button class="btn primary" data-act="prep-gen" ${ui.prepBusy||!ex.some(e=>e.include)?"disabled":""}>${ui.prepBusy?"Building your plan…":"Build my plan"}</button>${hasPlan?`<button class="btn" data-act="prep-edit-cancel">Back to current plan</button>`:""}</div>
    ${ui.prepErr?`<p class="warn">${esc(ui.prepErr)}</p>`:""}
  </div>`;
}
CH["pq"]=el=>{const e=prepDraft().exams[Number(el.dataset.i)];const f=el.dataset.f;e[f]=f==="include"?el.checked:el.value;if(f==="include")render();};
ACT["pq-know"]=el=>{prepDraft().exams[Number(el.dataset.i)].know=Number(el.dataset.v);render();};
CH["pq-start"]=el=>{const dr=prepDraft();if(!el.value)return;dr.start=el.value;const last=dr.exams.length?dr.exams[dr.exams.length-1].date:addDays(dr.start,21);const av={};for(let d=dr.start;d<last;d=addDays(d,1))av[d]=dr.avail[d]!=null?dr.avail[d]:freeFocus(d);dr.avail=av;render();};
CH["pq-len"]=el=>{const v=parseDurStr(el.value);if(v)prepDraft().sessionLen=Math.max(30,Math.min(180,v));render();};
CH["pq-av"]=el=>{const v=el.value.trim()==="0"?0:parseDurStr(el.value);if(v==null){toast("Try 3h, 90 or 0.");return render();}prepDraft().avail[el.dataset.d]=Math.min(12*60,v);render();};
CH["pq-notes"]=el=>{prepDraft().notes=el.value;};
ACT["prep-edit"]=()=>{ui.prepEdit=true;ui.prepDraft=null;go({view:"prep"});};
ACT["prep-edit-cancel"]=()=>{ui.prepEdit=false;render();};
ACT["prep-open"]=()=>go({view:"prep"});

/* ---------- plan generation ---------- */
function buildRules(inp){
  const exams=inp.exams.filter(e=>e.include).sort((a,b)=>a.date<b.date?-1:1), len=inp.sessionLen||90;
  const st=exams.map(e=>{
    // one session per chapter; generic lines like "Revise" or "Practice" become method sessions later
    const units=parseUnits(e.left), lab=u=>u.text!=null?u.text:(u.q?`${u.q} Ch ${u.n}`:`${examLabel(e)} Ch ${u.n}`);
    const isGeneric=u=>u.text!=null&&!u.text.toLowerCase().split(/[^a-zäöüß]+/).some(w=>w.length>=4&&!STOP.has(w));
    const items=units.filter(u=>!isGeneric(u)).map(lab), weak=lines(e.weak), partial=(e.partial||[]);
    const done=e.doneMin!=null?e.doneMin:prepDoneMin(e.id);
    let need=Math.max(KNOW_NEED[e.know]*60-done,items.length*75);
    const q=[];partial.forEach(x=>q.push({t:"Finish: "+x,k:"learn",m:45}));items.filter(x=>!partial.includes(x)).forEach(x=>q.push({t:"Work through: "+x,k:"learn"}));weak.forEach(x=>q.push({t:"Fix weak spot: "+x,k:"practice"}));items.forEach(x=>q.push({t:"Practice problems: "+x,k:"practice"}));
    return {e,need:Math.max(0,need),q,mock:false,n:0};
  });
  const days={}, dates=Object.keys(inp.avail).sort();
  for(const d of dates){
    let cap=inp.avail[d]||0; if(cap<30)continue;
    const live=st.filter(s=>s.e.date>d&&s.need>0);
    if(!live.length)continue;
    const eve=st.find(s=>s.e.date===addDays(d,1));
    const order=eve?[eve]:live.slice().sort((a,b)=>b.need/Math.max(1,daysBetween(d,b.e.date))-a.need/Math.max(1,daysBetween(d,a.e.date)));
    const out=[];let first=true;
    for(const s of order){
      let share=eve?Math.min(cap,150):first&&order.length>1?Math.round(cap*.65):cap; first=false;
      while(share>=30&&cap>=30&&(s.need>0||eve)){
        const du=daysBetween(d,s.e.date); let title,kind,m=Math.min(len,share,cap);
        if(eve){title=`Final review & formula sheet: ${examLabel(s.e)}`;kind="review";}
        else if(!s.mock&&du<=4&&du>=2&&cap>=100){title=`Timed mock exam: ${examLabel(s.e)}`;kind="mock";m=Math.min(120,cap);s.mock=true;}
        else if(s.n<s.q.length){const x=s.q[s.n++];title=x.t;kind=x.k;if(x.m)m=Math.min(m,x.m);}
        else{title=(s.n++%2?"Mixed practice set: ":"Active recall: ")+examLabel(s.e);kind="practice";}
        m=Math.max(30,Math.round(m/15)*15);
        out.push({id:"p"+uid(),eid:s.e.id,folder:s.e.folder||null,title,min:m,kind});
        s.need-=m;share-=m;cap-=m; if(eve)break;
      }
    }
    if(out.length)days[d]=out;
  }
  const short=st.filter(s=>s.need>30).map(s=>`${examLabel(s.e)}: about ${hm(s.need)} short`);
  return {days,advice:short.length?`Not everything fits in the time you gave. ${short.join("; ")}. Add time, cut scope, or accept a lighter pass on the least important topics.`:"Everything fits in the time you gave, with the heaviest work front-loaded and a mock exam a few days before each exam."};
}
async function buildAI(inp){
  const sample=await getSample(); if(!sample)throw {code:"unavailable"};
  const exams=inp.exams.filter(e=>e.include).map(e=>({id:e.id,course:examLabel(e),exam:e.title,date:e.date,already_know:KNOW[e.know],still_to_cover:lines(e.left),weak_spots:lines(e.weak),minutes_studied_so_far:e.doneMin!=null?e.doneMin:prepDoneMin(e.id),covered_already:e.covered||[],started_not_finished:e.partial||[],also_did:e.alsoDid||[]}));
  const avail=Object.entries(inp.avail).filter(([d,m])=>m>=30).map(([d,m])=>({date:d,weekday:DOW[dow(d)],minutes:m}));
  const prompt=`You are building an exam preparation plan for a university student (International Business Administration, HSLU). Use evidence-based study methods: active recall, spaced repetition, interleaving once basics are covered, at least one timed mock exam 2-4 days before each exam, light final review the day before. Front-load the exams that are earliest and where the student knows least. The student prefers long blocks on one subject, so on most days give one subject the majority of the time.
If covered_already is not empty this is a rebuild: never plan first-time learning for covered topics (a short spaced-review session is fine), plan a shorter session to finish anything in started_not_finished, and size the remaining work from still_to_cover and minutes_studied_so_far.
Hard rules: only schedule on the dates listed under availability; never exceed a day's minutes; sessions are 30-150 minutes; never schedule an exam's prep on or after its exam date; use the exam ids exactly as given; titles must be concrete (name the chapter or topic from still_to_cover or weak_spots when there is one), under 70 characters, no emojis. Do not invent topics that weren't given; when topics are unknown, use method-based titles like "Active recall: <course>" or "Practice problems: <course>".
Preferred session length: ${inp.sessionLen} minutes. Student's notes: ${JSON.stringify(inp.notes||"")}
Exams: ${JSON.stringify(exams)}
Availability: ${JSON.stringify(avail)}
Reply with JSON only: {"days":[{"date":"YYYY-MM-DD","sessions":[{"exam_id":"...","title":"...","minutes":90,"kind":"learn|practice|mock|review"}]}],"advice":"2-4 sentences, direct and specific: what's realistic, where the plan is tight, what to cut if needed. American English."}`;
  const r=await sample.json(prompt,{modelTier:"default"});
  const ids=new Set(exams.map(e=>e.id)), exD=Object.fromEntries(inp.exams.map(e=>[e.id,e])), days={};
  (r&&Array.isArray(r.days)?r.days:[]).forEach(day=>{
    const d=String(day.date||""); if(inp.avail[d]==null)return; let cap=inp.avail[d]||0;
    (Array.isArray(day.sessions)?day.sessions:[]).forEach(s=>{
      const eid=String(s.exam_id||""); if(!ids.has(eid)||exD[eid].date<=d)return;
      const m=Math.max(30,Math.min(150,Math.round((Number(s.minutes)||60)/15)*15)); if(m>cap)return; cap-=m;
      (days[d]=days[d]||[]).push({id:"p"+uid(),eid,folder:exD[eid].folder||null,title:String(s.title||"Study").slice(0,90),min:m,kind:["learn","practice","mock","review"].includes(s.kind)?s.kind:"practice"});
    });
  });
  if(!Object.keys(days).length)throw {code:"empty"};
  return {days,advice:String((r&&r.advice)||"").slice(0,800)};
}
ACT["prep-gen"]=async()=>{
  const dr=prepDraft(); if(ui.prepBusy)return;
  const inp=JSON.parse(JSON.stringify(dr)); ui.prepBusy=true; ui.prepErr=""; render();
  let res, source="ai";
  try{res=await buildAI(inp);}catch(e){source="rules";res=buildRules(inp);
    if(e&&e.code==="not_granted")ui.prepErr="AI wasn't allowed, so the rule-based planner built this. Allow AI when asked to get Claude's version.";
    else if(e&&e.code==="rate_limited")ui.prepErr="Claude's usage limit is reached for now, so the rule-based planner built this.";}
  ui.prepBusy=false;
  savePrep(inp,res,source);
};
function savePrep(inp,res,source,opts){
  // keep only finished sessions from the old plan: everything unfinished is re-planned from your answers
  const keep={};Object.entries(S.prep.days||{}).forEach(([d,l])=>{const k=(l||[]).filter(x=>x.done);if(k.length)keep[d]=k;});
  // take unfinished plan sessions off the schedule from the start date on (the new plan replaces them)
  batchUndo(["plan","prep"],opts&&opts.rebuild?"rebuild plan":"exam prep plan");
  let removed=0; const running=ui.timer&&ui.timer.blockId;
  Object.keys(S.plan.weeks).forEach(wk=>Object.keys((S.plan.weeks[wk]||{}).days||{}).forEach(d=>{if(d<inp.start)return;
    if(dayBlocks(d).some(b=>b.prepId&&!b.done&&b.id!==running)){editDay(d,x=>{x.blocks=(x.blocks||[]).filter(b=>{const drop=b.prepId&&!b.done&&b.id!==running;if(drop)removed++;return !drop;});},{noUndo:true,render:false});}}));
  Object.entries(res.days).forEach(([d,l])=>{keep[d]=(keep[d]||[]).filter(x=>x.done).concat(l);});
  update("prep",p=>{p.inputs=inp;p.days=keep;p.created=Date.now();p.source=source;p.advice=res.advice||"";},{noUndo:true});
  ui.prepEdit=false;ui.prepDraft=null;go({view:"prep"});
  toastUndo(`${opts&&opts.rebuild?"Plan rebuilt":"Plan ready"}: ${plural(Object.values(res.days).reduce((s,l)=>s+l.length,0),"session")} over ${plural(Object.keys(res.days).length,"day")}${removed?` · ${removed} old unfinished ${removed===1?"session":"sessions"} taken off your schedule`:""}.`);
}

/* ---------- plan view ---------- */
function viewPrepPlan(){
  const P=S.prep, ex=(P.inputs&&P.inputs.exams||[]).filter(e=>e.include), items=prepItems();
  const days=Object.keys(P.days).sort().filter(d=>d>=addDays(today(),-1));
  const slipped=items.filter(x=>x.date<today()&&!x.done);
  return `<div class="page prep">${pageHero("Exam prep plan",`Built ${relTime(P.created)} ${P.source==="ai"?"by Claude":"by the rule-based planner"}`,`<button class="btn" data-act="prep-rebuild">Rebuild from today</button><button class="btn" data-act="prep-edit">Edit answers</button>`)}
    ${ui.prepSync?syncPanel():pageBanner(`<span class="eyebrow">${P.source==="ai"?"Claude's take":"Planner's take"}</span><span class="bsub">${esc(P.advice||"")}</span>`)}
    ${slipped.length?`<p class="warn">${plural(slipped.length,"session")} from earlier days weren't done. That's normal. Press <b>Rebuild from today</b>: it checks what you actually did and re-plans only what's left.</p>`:""}
    <section class="sec"><div class="sec-h"><h3>Per exam</h3></div>${(()=>{const sy=computeSync()||{exams:[]};ui._syc=Object.fromEntries(sy.exams.map(r=>[r.e.id,r]));return "";})()}${ex.map(e=>{const r=(ui._syc||{})[e.id],mine=items.filter(x=>x.eid===e.id),ahead=mine.filter(x=>!x.done&&x.date>=today()).reduce((s,x)=>s+x.min,0),dn=r?r.done:mine.filter(x=>x.done).reduce((s,x)=>s+x.min,0),tot=dn+ahead;
      return `<div class="kv"><span><b>${esc(examLabel(e))}</b> <small class="muted">${fmtLong(e.date)} · ${inLabel(daysBetween(today(),e.date))} · ${KNOW[e.know].toLowerCase()}</small></span><span class="muted small">${hm(dn)} of ${hm(tot)}</span>${bar(dn,tot,"var(--school)")}</div>`;}).join("")}</section>
    <section class="sec"><div class="sec-h"><h3>Day by day</h3></div>
      ${days.map(d=>`<div class="pd ${d===today()?"is-today":""}"><div class="pd-h"><b>${d===today()?"Today":d===addDays(today(),1)?"Tomorrow":fmtLong(d)}</b><span class="muted small">${hm(P.days[d].reduce((s,x)=>s+x.min,0))}</span>${d>=today()&&P.days[d].some(x=>!x.applied&&!x.done)?`<button class="btn xs" data-act="prep-apply" data-d="${d}">Apply to ${d===today()?"my day":"that day"}</button>`:""}</div>
        ${P.days[d].map(x=>`<div class="pi ${x.done?"done":""}"><span class="fdot" style="background:${x.folder?fColor(x.folder):"var(--faint)"}"></span><span class="pi-t">${esc(x.title)}</span><span class="muted small">${hm(x.min)}${x.applied&&!x.done?" · on schedule":""}${x.done?" · done":""}</span>${!x.done?`<button class="ib" data-act="prep-del" data-d="${d}" data-id="${x.id}" aria-label="Remove">×</button>`:""}</div>`).join("")}</div>`).join("")||`<p class="empty">No sessions left. Rebuild if you have more to do.</p>`}</section>
    <p class="muted small"><button class="lnk" data-act="prep-clear">Delete this plan</button></p>
  </div>`;
}
ACT["prep-del"]=el=>update("prep",p=>{p.days[el.dataset.d]=(p.days[el.dataset.d]||[]).filter(x=>x.id!==el.dataset.id);if(!p.days[el.dataset.d].length)delete p.days[el.dataset.d];},{label:"remove prep session"});
ACT["prep-clear"]=()=>confirmBox("Delete the exam prep plan?","Sessions already on your schedule stay there. You can undo right after.","Delete",()=>{update("prep",p=>{p.days={};p.advice="";p.created=null;},{label:"delete prep plan"});toastUndo("Plan deleted.");});

/* ---------- apply a day's plan to the schedule ---------- */
// does a folder belong to the day's focus? ("School (general)" covers every course)
function inFocus(fid,focus){if(!focus)return true;if(!fid)return false;return subtree(focus).includes(fid);}
function applyPrepDay(date,opts){
  const focus=focusFolderOf(date), all=(S.prep.days[date]||[]).filter(x=>!x.applied&&!x.done);
  const list=opts&&opts.all?all:all.filter(x=>inFocus(x.folder,focus)), skipped=all.length-list.length;
  if(!list.length)return {n:0,left:0,skipped,focus};
  const placed=[], left=[];
  list.forEach(x=>{const slot=findSlot(date,x.min,{extra:placed.map(p=>({s:p.s,e:p.e+15}))});
    if(slot){placed.push({x,s:slot.s,e:slot.s+x.min});}else left.push(x);});
  if(!placed.length)return {n:0,left:left.length,skipped,focus};
  batchUndo(["plan","prep"],"apply prep plan");
  editDay(date,d=>{const bl=d.blocks||(d.blocks=[]);placed.forEach(p=>{p.bid="b"+uid();bl.push({id:p.bid,prepId:p.x.id,lane:(p.x.folder&&laneOf(p.x.folder))||"school",folder:p.x.folder,sub:p.x.folder?courseIdForFolder(p.x.folder):null,start:minTo(p.s),end:minTo(p.e),label:p.x.title});});
    const top=placed[0].x.folder; if(top&&!d.focusFolder){d.focusFolder=top;d.focus=laneOf(top);d.focusSub=courseIdForFolder(top);}},{noUndo:true,render:false});
  update("prep",pp=>{placed.forEach(p=>{const it=(pp.days[date]||[]).find(y=>y.id===p.x.id);if(it)it.applied=p.bid;});},{noUndo:true,render:false});
  ui.fresh=new Set(placed.map(p=>p.bid));
  return {n:placed.length,left:left.length,skipped,focus};
}
ACT["prep-apply"]=el=>{const d=el.dataset.d;const r=applyPrepDay(d,{all:el.dataset.all==="1"});render();
  const sk=r.skipped?` · ${r.skipped} for other subjects left out (focus: ${fLabel(r.focus)})`:"";
  if(!r.n)toast(r.skipped&&!r.left?`Today's focus is ${fLabel(r.focus)}, and none of the remaining plan sessions are for it.`:r.left?"No free slot left that day. Free up time or shorten sessions.":"Nothing left to apply.",r.skipped?{act:"prep-apply",label:"Add them anyway",data:`data-d="${d}" data-all="1"`}:null);
  else toast(`Added ${plural(r.n,"session")} to ${d===today()?"today":fmtLong(d)}${r.left?` · ${r.left} didn't fit`:""}${sk}.`,r.skipped?{act:"prep-apply",label:"Add the others too",data:`data-d="${d}" data-all="1"`}:{act:"undo",label:"Undo"});};
// keep the plan in sync when sessions are finished, reopened or removed
function prepMark(prepId,fields){if(!prepId)return;update("prep",p=>{Object.values(p.days||{}).forEach(l=>(l||[]).forEach(x=>{if(x.id===prepId)Object.assign(x,fields);}));},{noUndo:true,render:false});}

/* ---------- cards for Today, semester and course pages ---------- */
function prepTodayCard(t){
  const has=Object.keys(S.prep.days||{}).length>0, exams=upcomingExams();
  if(!has)return exams.length&&daysBetween(today(),exams[0].date)<=45?`<div class="prep-card cta"><div><b>${plural(exams.length,"exam")} coming up</b><span class="muted">First: ${esc(examLabel(exams[0]))}, ${inLabel(daysBetween(today(),exams[0].date))}. Answer a few questions and get a day-by-day plan.</span></div><button class="btn primary" data-act="prep-open">Build exam prep plan</button></div>`:"";
  const list=S.prep.days[t]||[], open=list.filter(x=>!x.applied&&!x.done), slipped=t===today()?prepItems().filter(x=>x.date<today()&&!x.done).length:0;
  if(!list.length&&!slipped)return "";
  return `<div class="prep-card"><div class="pc-h"><span class="eyebrow">Exam prep plan · ${t===today()?"today":fmtLong(t)}</span><button class="lnk" data-act="prep-open">Full plan</button></div>
    ${list.map(x=>{const off=!inFocus(x.folder,focusFolderOf(t));return `<div class="pi ${x.done?"done":""} ${off&&!x.applied&&!x.done?"off-focus":""}"><span class="fdot" style="background:${x.folder?fColor(x.folder):"var(--faint)"}"></span><span class="pi-t">${esc(x.title)}</span><span class="muted small">${hm(x.min)}${x.done?" · done":x.applied?" · on schedule":off?" · not today's focus":""}</span></div>`;}).join("")}
    <div class="row-btns">${open.length?`${(()=>{const f=focusFolderOf(t),mine=open.filter(x=>inFocus(x.folder,f)),other=open.length-mine.length;
      return mine.length?`<button class="btn primary" data-act="prep-apply" data-d="${t}">Apply ${f?esc(fLabel(f))+" sessions":"to my day"}</button>${other?`<button class="btn sm" data-act="prep-apply" data-d="${t}" data-all="1">Apply all ${open.length}</button>`:""}`
        :`<span class="muted small">None of the open sessions match today's focus (${esc(fLabel(f))}).</span><button class="btn sm" data-act="prep-apply" data-d="${t}" data-all="1">Apply them anyway</button>`;})()}`:list.length?`<span class="muted small">All of ${t===today()?"today":"this day"}'s sessions are on the schedule.</span>`:""}${slipped?`<span class="muted small">${plural(slipped,"earlier session")} not done.</span><button class="btn sm" data-act="prep-rebuild">Rebuild from today</button>`:""}</div></div>`;
}
function prepWidget(fids){
  if(!Object.keys(S.prep.days||{}).length){const ex=upcomingExams().filter(e=>e.folder&&fids.has(e.folder));return ex.length?`<section class="sec"><div class="sec-h"><h3>Exam prep plan</h3></div><p class="muted">No plan yet. <button class="lnk" data-act="prep-open">Build one</button>: a few questions per exam, then a day-by-day plan.</p></section>`:"";}
  const items=prepItems().filter(x=>x.folder&&fids.has(x.folder)); if(!items.length)return "";
  const next=items.filter(x=>x.date>=today()&&!x.done).sort((a,b)=>a.date<b.date?-1:1).slice(0,5);
  const tot=items.reduce((s,x)=>s+x.min,0), dn=items.filter(x=>x.done).reduce((s,x)=>s+x.min,0);
  return `<section class="sec"><div class="sec-h"><h3>Exam prep plan</h3><button class="lnk" data-act="prep-open">Full plan</button></div>
    <div class="kv"><span>${hm(dn)} of ${hm(tot)} done</span>${bar(dn,tot,"var(--school)")}</div>
    ${next.map(x=>`<div class="pi"><span class="muted small pi-d">${x.date===today()?"Today":fmtLong(x.date)}</span><span class="fdot" style="background:${fColor(x.folder)}"></span><span class="pi-t">${esc(x.title)}</span><span class="muted small">${hm(x.min)}</span></div>`).join("")}</section>`;
}

/* ---------- smart rebuild: read what was actually done, then re-plan only what's left ---------- */
const STOP=new Set(["revise","revision","review","practice","practise","learn","read","recall","active","problems","exercises","worked","examples","session","finish","chapter","chapters","final","the","and","with"]);
// "Organization: Ch. 3-10" -> units Organization Ch 3..10; other lines stay as free-text units
function parseUnits(text){
  const out=[];
  lines(text).forEach(line=>{
    const m=line.match(/^(.*?)\bch(?:apters?|s)?\.?\s*(\d+)(?:\s*(?:-|–|to)\s*(\d+))?(.*)$/i);
    if(!m){out.push({text:line});return;}
    const q=m[1].replace(/[^A-Za-zÄÖÜäöüß ]/g," ").trim(), a=Number(m[2]), b=m[3]?Number(m[3]):a;
    for(let n=a;n<=Math.min(b,a+30);n++)out.push({q,n});
    const rest=m[4].replace(/^[\s,&+;]+/,"");const more=rest.match(/^(\d+)(?:\s*(?:-|–)\s*(\d+))?/);
    if(more){for(let n=Number(more[1]);n<=Number(more[2]||more[1]);n++)out.push({q,n});}
  });
  return out;
}
const qKey=q=>String(q||"").toLowerCase().split(/\s+/).filter(w=>w.length>3)[0]||"";
const unitLabel=u=>u.text!=null?u.text:`${u.q?u.q+" ":""}Ch ${u.n}`;
function unitsText(units){ // compress consecutive chapters back into ranges, one line per group
  const out=[], groups={};
  units.forEach(u=>{if(u.text!=null){out.push({k:"t"+out.length,s:u.text});return;}const k=u.q||"";if(!groups[k]){groups[k]=[];out.push({k:"q"+k,q:k});}groups[k].push(u.n);});
  return out.map(o=>{if(o.s!=null)return o.s;const ns=[...new Set(groups[o.q])].sort((a,b)=>a-b),parts=[];let s=ns[0],p=ns[0];
    for(let i=1;i<=ns.length;i++){if(ns[i]===p+1){p=ns[i];continue;}parts.push(s===p?`${s}`:`${s}-${p}`);s=p=ns[i];}
    return `${o.q?o.q+" ":""}Ch ${parts.join(", ")}`;}).join("\n");
}
function titleChapters(title){const t=String(title).toLowerCase().replace(/chapter/g,"ch"), out=new Set();let m;const re=/\bchs?\.?\s*(\d+)(?:\s*(?:-|–|to|&|and|,)\s*(\d+))?/g;
  while((m=re.exec(t))){const a=Number(m[1]),b=m[2]?Number(m[2]):a;for(let n=a;n<=Math.min(b,a+15);n++)out.add(n);}return out;}
function computeSync(){
  const P=S.prep, inp=P.inputs; if(!inp)return null;
  const exams=inp.exams.filter(e=>e.include);
  const itemById={};prepItems().forEach(x=>itemById[x.id]=x);
  const keys=Object.keys(P.days||{}).sort(), createdD=P.created?iso(new Date(P.created)):today();
  const since=[createdD,keys[0]||createdD].sort()[0];
  const R=Object.fromEntries(exams.map(e=>[e.id,{e,done:0,plan:0,other:0,sessions:[],covered:new Set(),partial:new Set(),extra:new Set()}]));
  const folderExam=fid=>exams.find(e=>e.folder&&fid&&subtree(e.folder).includes(fid));
  const seenPrep=new Set(); let unattributed=0;
  for(let d=since;d<=today();d=addDays(d,1)){
    let laneDone={};
    dayBlocks(d).forEach(b=>{
      if(!b.done)return; const mins=b.actual!=null?b.actual:blockMin(b); laneDone[b.lane||"other"]=(laneDone[b.lane||"other"]||0)+mins;
      const it=b.prepId&&itemById[b.prepId]; if(it)seenPrep.add(it.id);
      const ex=it?R[it.eid]&&R[it.eid].e:folderExam(b.folder); if(!ex||!R[ex.id])return;
      const r=R[ex.id]; r.done+=mins; if(it)r.plan+=mins; else r.other+=mins;
      r.sessions.push({date:d,title:blockTitle(b),mins,planned:it?it.min:blockMin(b)});
    });
    const school=((S.log.days[d]||{}).school||0)*60-(laneDone.school||0); if(school>=15)unattributed+=school;
  }
  prepItems().forEach(x=>{if(x.done&&!seenPrep.has(x.id)&&R[x.eid]){R[x.eid].done+=x.min;R[x.eid].plan+=x.min;R[x.eid].sessions.push({date:x.date,title:x.title,mins:x.min,planned:x.min});}});
  Object.values(R).forEach(r=>{
    const units=parseUnits(r.e.left), qs=[...new Set(units.filter(u=>u.q).map(u=>qKey(u.q)))];
    r.sessions.forEach(s=>{
      const t=s.title.toLowerCase(), nums=titleChapters(s.title), full=s.mins>=0.6*(s.planned||s.mins);
      const hit=qs.filter(q=>q&&t.includes(q.slice(0,6)));
      units.forEach(u=>{
        if(u.text!=null){const words=u.text.toLowerCase().split(/[^a-zäöüß]+/).filter(w=>w.length>=5&&!STOP.has(w));if(words.length&&words.every(w=>t.includes(w.slice(0,6))))(full?r.covered:r.partial).add(unitLabel(u));return;}
        if(!nums.has(u.n))return;
        if(u.q){const k=qKey(u.q);if(!(hit.length===1&&hit[0]===k))return;}
        else if(hit.length)return;
        (full?r.covered:r.partial).add(unitLabel(u));
      });
      // chapters done that weren't on the to-do list (e.g. Strategy Ch 5-7)
      nums.forEach(n=>{const q=hit.length===1?units.find(u=>u.q&&qKey(u.q)===hit[0]):null;const lab=q?`${q.q} Ch ${n}`:`Ch ${n}`;if(!units.some(u=>u.text==null&&unitLabel(u)===lab)&&full)r.extra.add(lab);});
    });
    [...r.covered].forEach(l=>r.partial.delete(l));
    const left=units.filter(u=>!r.covered.has(unitLabel(u)));
    r.remaining=unitsText(left); r.know=r.e.know;
    r.missed=prepItems().filter(x=>x.eid===r.e.id&&x.date<today()&&!x.done).length;
    r.passed=r.e.date<today();
  });
  return {since,exams:Object.values(R),unattributed};
}
ACT["prep-rebuild"]=()=>{if(!S.prep.inputs){ACT["prep-edit"]();return;}ui.prepSync=computeSync();ui.prepEdit=false;go({view:"prep"});};
ACT["sync-cancel"]=()=>{ui.prepSync=null;render();};
CH["sync-left"]=el=>{const r=ui.prepSync.exams[Number(el.dataset.i)];r.remaining=el.value;};
ACT["sync-know"]=el=>{ui.prepSync.exams[Number(el.dataset.i)].know=Number(el.dataset.v);render();};
function syncPanel(){
  const sy=ui.prepSync; if(!sy)return "";
  return `<section class="sec notice sync"><div class="sec-h"><h3>What you've done since ${fmtLong(sy.since)} ${ruleTag}</h3><button class="ib" data-act="sync-cancel" aria-label="Close">×</button></div>
    <p class="muted small">Read from your finished sessions (planned and your own) and the time you logged on them. Check the “still to cover” lists, fix anything it got wrong, then rebuild.</p>
    ${sy.exams.map((r,i)=>`<div class="sx ${r.passed?"off":""}">
      <div class="pq-h"><b>${esc(examLabel(r.e))}</b><span class="muted">${fmtLong(r.e.date)} · ${r.passed?"exam date passed, left out":inLabel(daysBetween(today(),r.e.date))}</span></div>
      <div class="sx-stats"><span><b>${hm(r.done)}</b> studied</span>${r.plan&&r.other?`<span class="muted">${hm(r.plan)} from the plan · ${hm(r.other)} from your own sessions</span>`:r.other?`<span class="muted">all from your own sessions</span>`:""}${r.missed?`<span class="muted">${plural(r.missed,"planned session")} skipped (re-planned)</span>`:""}</div>
      ${r.covered.size?`<p class="sx-l"><span class="ok">✓ Covered:</span> ${esc([...r.covered].join(", "))}</p>`:""}
      ${r.partial.size?`<p class="sx-l"><span class="warnish">◐ Started, not finished:</span> ${esc([...r.partial].join(", "))}</p>`:""}
      ${r.extra.size?`<p class="sx-l muted">Also did (not on your list): ${esc([...r.extra].join(", "))}</p>`:""}
      ${r.sessions.length?`<details><summary class="small">${plural(r.sessions.length,"session")} counted</summary><ul class="plain">${r.sessions.map(s=>`<li>${fmt(s.date)} · ${esc(s.title)} · ${hm(s.mins)}</li>`).join("")}</ul></details>`:""}
      ${r.passed?"":`<label>Still to cover <small class="muted">edit if it's wrong</small><textarea rows="${Math.max(2,r.remaining.split("\n").length)}" data-ch="sync-left" data-i="${i}">${esc(r.remaining)}</textarea></label>
      <div><span class="pq-l">Where are you now?</span><div class="seg">${KNOW.map((k,j)=>`<button data-act="sync-know" data-i="${i}" data-v="${j}" aria-pressed="${r.know===j}">${k}</button>`).join("")}</div></div>`}
    </div>`).join("")}
    ${sy.unattributed>=30?`<p class="muted small">About ${hm(sy.unattributed)} of university time was logged without a session, so it couldn't be matched to a specific exam and isn't counted above.</p>`:""}
    <div class="row-btns"><button class="btn primary" data-act="sync-build" ${ui.prepBusy?"disabled":""}>${ui.prepBusy?"Rebuilding…":"Rebuild the rest of the plan"}</button><button class="btn" data-act="sync-cancel">Cancel</button><span class="muted small">Future days use your free time from today, around what's already on your calendar.</span></div>
    ${ui.prepErr?`<p class="warn">${esc(ui.prepErr)}</p>`:""}
  </section>`;
}
ACT["sync-build"]=async()=>{
  const sy=ui.prepSync; if(!sy||ui.prepBusy)return;
  const prev=S.prep.inputs, inp=JSON.parse(JSON.stringify(prev));
  inp.start=nowMin()>17*60?addDays(today(),1):today();
  const byId=Object.fromEntries(sy.exams.map(r=>[r.e.id,r]));
  inp.exams.forEach(e=>{const r=byId[e.id];if(!r)return;if(r.passed){e.include=false;return;}
    e.left=r.remaining;e.know=r.know;e.doneMin=Math.round(r.done);e.covered=[...r.covered];e.partial=[...r.partial];e.alsoDid=[...r.extra];});
  const act=inp.exams.filter(e=>e.include); const last=act.length?act.map(e=>e.date).sort().pop():addDays(inp.start,14);
  const av={};for(let d=inp.start;d<last;d=addDays(d,1))av[d]=prev.avail&&prev.avail[d]===0?0:freeFocus(d);inp.avail=av;
  ui.prepBusy=true;ui.prepErr="";render();
  let res,source="ai";
  try{res=await buildAI(inp);}catch(e){source="rules";res=buildRules(inp);
    if(e&&e.code==="not_granted")ui.prepErr="AI wasn't allowed, so the rule-based planner rebuilt this.";else if(e&&e.code==="rate_limited")ui.prepErr="Claude's usage limit is reached, so the rule-based planner rebuilt this.";}
  ui.prepBusy=false;ui.prepSync=null;savePrep(inp,res,source,{rebuild:true});
};
