"use strict";
/* Four Lanes — views part 2: Today, Planner, calendar status, sync review, replan */

const PRESETS=[["focus","Focus"],["mixed","Mixed"],["catchup","Catch-up"],["creative","Creative"],["admin","Admin"],["rest","Rest"]];

/* ---------- calendar status pill ---------- */
function calStatus(){
  const c=S.calendar;
  if(calState.busy)return `<span class="cal-st busy">Syncing calendar…</span>`;
  if(calState.msg&&!c.lastSync)return `<span class="cal-st err">${esc(calState.msg)}</span>`;
  if(!c.lastSync)return `<span class="cal-st">Calendar not connected</span>`;
  const err=c.lastError&&c.lastError.at>c.lastSync;
  return `<span class="cal-st ${err?"err":"ok"}" title="${err?esc(calState.msg||"Last sync failed"):""}">${err?"Sync failed · showing data from ":"Calendar synced "}${relTime(c.lastSync)}</span>`;
}
const refreshBtn=()=>`<button class="btn sm" data-act="cal-refresh" ${calState.busy?"disabled":""}>${S.calendar.lastSync?"Refresh sync":"Connect Google Calendar"}</button>`;
ACT["cal-refresh"]=()=>calRefresh(true);

function syncReportPanel(){
  const r=ui.syncReport; if(!r)return "";
  const parts=[r.added&&`${r.added} new`,r.moved&&`${r.moved} moved`,r.changed&&`${r.changed} changed`,r.cancelled&&`${r.cancelled} cancelled`].filter(Boolean);
  const det=[...r.details.added.map(x=>"New: "+x),...r.details.moved.map(x=>"Moved: "+x),...r.details.cancelled.map(x=>"Cancelled: "+x)];
  return `<section class="sec notice"><div class="sec-h"><h3>Calendar changes</h3><button class="ib" data-act="sync-dismiss" aria-label="Dismiss">×</button></div>
    <p>${parts.length?parts.join(" · "):"No event changes."}${r.freed?` · ${r.freed>0?"freed":"used"} ${hm(Math.abs(r.freed))} over the next 6 weeks`:""}${r.affected?` · ${plural(r.affected,"planned session")} now ${r.affected===1?"overlaps":"overlap"} an event`:""}</p>
    ${det.length?`<details><summary>Details</summary><ul class="plain">${det.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></details>`:""}
    ${r.proposals.length&&!r.applied?`<h4>Suggested adjustments ${ruleTag}</h4>${r.proposals.map(p=>`<div class="kv"><span>${esc(p.label)}</span><span class="muted">${fmtLong(p.from)} → ${p.to?fmtLong(p.to)+" "+p.start:"unscheduled (no free slot in 4 days)"}</span></div>`).join("")}
      <div class="row-btns"><button class="btn sm primary" data-act="sync-apply">Apply</button><button class="btn sm" data-act="sync-dismiss">Keep my plan</button></div>`:""}
    ${r.applied?`<p class="muted small">Adjustments applied automatically. <button class="lnk" data-act="undo">Undo</button></p>`:""}
  </section>`;
}
ACT["sync-dismiss"]=()=>{ui.syncReport=null;render();};
ACT["sync-apply"]=()=>{const r=ui.syncReport;if(!r)return;applyMoves(r.proposals,"calendar adjustments");ui.syncReport=null;render();toastUndo("Plan adjusted around the calendar.");};

/* ---------- welcome back ---------- */
function welcomePanel(){
  if(!ui.welcomeBack)return "";
  const stale=S.tasks.items.filter(t=>!t.done&&!t.someday&&t.date&&t.date<today());
  const missedDl=allDeadlines().filter(d=>d.date<today()&&d.official);
  return `<section class="sec notice"><div class="sec-h"><h3>Welcome back</h3><button class="ib" data-act="wb-dismiss" aria-label="Dismiss">×</button></div>
    <p>You were away ${ui.welcomeBack} days. ${stale.length?`${plural(stale.length,"task")} had dates that passed. That's normal; dates were guesses.`:"Nothing slipped badly."}${missedDl.length?` ${plural(missedDl.length,"official deadline")} passed without being marked: check them in Goals & Deadlines.`:""}</p>
    ${stale.length?`<div class="row-btns"><button class="btn sm primary" data-act="wb-spread">Spread them over the next two weeks</button><button class="btn sm" data-act="wb-clear">Clear their dates (back to the list)</button></div>`:""}
  </section>`;
}
ACT["wb-dismiss"]=()=>{ui.welcomeBack=false;render();};
ACT["wb-clear"]=()=>{update("tasks",s=>s.items.forEach(t=>{if(!t.done&&!t.someday&&t.date&&t.date<today()){t.date=null;t.week=mondayOf(today());}}),{label:"clear stale dates"});ui.welcomeBack=false;toastUndo("Dates cleared. They're on this week's list.");};
ACT["wb-spread"]=()=>{
  const stale=S.tasks.items.filter(t=>!t.done&&!t.someday&&t.date&&t.date<today()).sort((a,b)=>taskRank(a)-taskRank(b));
  const room={}; for(let i=0;i<14;i++){const d=addDays(today(),i);room[d]=Math.max(0,capacityMin(d)*.6-plannedMin(d));}
  update("tasks",s=>stale.forEach(x=>{const t=s.items.find(y=>y.id===x.id);const dur=taskDur(t);const d=Object.keys(room).find(k=>room[k]>=dur&&(!t.due||k<=t.due));if(d){t.date=d;room[d]-=dur;}else{t.date=null;t.week=mondayOf(today());}}),{label:"spread tasks"});
  ui.welcomeBack=false; toastUndo("Spread across the next two weeks, using about 60% of each day's capacity.");
};

function blkUpd(date,id,fn,label,opts){return editDay(date,d=>{const b=(d.blocks||[]).find(x=>x.id===id);if(b)fn(b,d);},Object.assign({label:label||"session",coalesce:true},opts||{}));}
ACT["blk-edit"]=el=>{ui.openTask=ui.openTask==="b-"+el.dataset.id?null:"b-"+el.dataset.id;render();};
CH["blk-f"]=el=>{const f=el.dataset.f;
  if(f==="start"&&parseTimeStr(el.value)==null){toast("Couldn't read that time. Try 9:30, 930 or 2pm.");return render();}
  if(f==="dur"&&!parseDurStr(el.value)){toast("Couldn't read that length. Try 90, 45m or 1h30.");return render();}
  const fid=f==="folder"?resolveCat(el.value):null;
  blkUpd(el.dataset.d,el.dataset.id,b=>{
  if(f==="start"){const dur=blockMin(b),st=parseTimeStr(el.value);b.start=minTo(st);b.end=minTo(st+dur);}
  else if(f==="dur"){b.end=minTo(toMin(b.start)+Math.max(5,parseDurStr(el.value)));}
  else if(f==="folder"){b.folder=fid;b.lane=laneOf(fid)||b.lane;b.sub=courseIdForFolder(fid);}
  else b[f]=el.value;b.gen=false;});};
CH["blk-lock"]=el=>blkUpd(el.dataset.d,el.dataset.id,b=>{b.locked=el.checked;b.gen=false;},"lock");
CH["blk-move"]=el=>{const to=el.value;if(!to||to===el.dataset.d)return;moveBlock(el.dataset.d,el.dataset.id,to,null);};
function moveBlock(from,id,to,start){
  const b=dayBlocks(from).find(x=>x.id===id); if(!b)return;
  const dur=blockMin(b), st=start!=null?start:toMin(b.start);
  batchUndo(["plan","tasks"],"move session");
  editDay(from,d=>{d.blocks=(d.blocks||[]).filter(x=>x.id!==id);},{noUndo:true,render:false});
  editDay(to,d=>{(d.blocks||(d.blocks=[])).push(Object.assign({},b,{start:minTo(st),end:minTo(st+dur),gen:false}));},{noUndo:true,render:false});
  if(b.taskId)update("tasks",s=>{const t=s.items.find(x=>x.id===b.taskId);if(t)t.date=to;},{noUndo:true,render:false});
  render();
}
ACT["blk-del"]=el=>{const b=dayBlocks(el.dataset.d).find(x=>x.id===el.dataset.id);
  batchUndo(["plan","tasks","prep"],"remove session");
  if(b)prepMark(b.prepId,{applied:null});
  editDay(el.dataset.d,d=>{d.blocks=(d.blocks||[]).filter(x=>x.id!==el.dataset.id);},{noUndo:true,render:false});
  if(b&&b.taskId)update("tasks",s=>{const t=s.items.find(x=>x.id===b.taskId);if(t&&t.date===el.dataset.d)t.date=null;},{noUndo:true,render:false});
  ui.openTask=null;render();toastUndo("Session removed. The task stays open.");};
// exact durations: "3:36", "1:02:05"
function fmtSec(sec){sec=Math.round(sec);const H=Math.floor(sec/3600),M=Math.floor(sec/60)%60,S=sec%60;return H?`${H}:${pad(M)}:${pad(S)}`:`${M}:${pad(S)}`;}
function blkComplete(date,id,minutes,opts){
  const b=dayBlocks(date).find(x=>x.id===id); if(!b)return;
  const prev=b.logged||0, m=minutes!=null?minutes:Math.max(0,blockMin(b)-prev), total=prev+m;
  batchUndo(["plan","log","tasks","school","prep"],"complete session");
  prepMark(b.prepId,{done:true});
  editDay(date,d=>{const x=(d.blocks||[]).find(y=>y.id===id);if(x){x.done=true;x.actual=total;if(opts&&opts.exact)x.actualSec=Math.round(total*60);else delete x.actualSec;}},{noUndo:true,render:false});
  update("log",s=>{const day=s.days[date]||(s.days[date]={});day[b.lane||"other"]=Math.round(((day[b.lane||"other"]||0)+m/60)*10000)/10000;},{noUndo:true,render:false});
  if(b.taskId)update("tasks",s=>{const t=s.items.find(x=>x.id===b.taskId);if(t&&!t.done){t.done=true;t.doneAt=today();if(t.rec){const nd=nextRecurDate(t.rec,t.date||today());if(nd)s.items.push(Object.assign(clone(t),{id:"t"+uid(),done:false,doneAt:null,date:nd,pin:null}));t.rec=null;}}},{noUndo:true,render:false});
  if(b.hw)update("school",s=>{const d=((s.weeks[b.hw.key]||{})[b.hw.cid])||{};const i=(d.items||[]).find(x=>x.id===b.hw.iid);if(i)i.done=true;},{noUndo:true,render:false});
  render(); toastUndo(opts&&opts.exact?`Done ✓ Logged exactly ${fmtSec(total*60)} (planned ${hm(blockMin(b))}).`:`Done · ${hm(total)} logged to ${LANE[b.lane||"other"].name}.`);
}
ACT["blk-done"]=el=>blkComplete(el.dataset.d,el.dataset.id);
ACT["blk-undone"]=el=>{const b=dayBlocks(el.dataset.d).find(x=>x.id===el.dataset.id);if(!b)return;
  batchUndo(["plan","log","tasks","prep"],"reopen session");
  prepMark(b.prepId,{done:false});
  editDay(el.dataset.d,d=>{const x=(d.blocks||[]).find(y=>y.id===b.id);if(x){x.done=false;x.logged=0;}},{noUndo:true,render:false});
  update("log",s=>{const day=s.days[el.dataset.d];if(day)day[b.lane||"other"]=Math.max(0,Math.round(((day[b.lane||"other"]||0)-(b.actual||blockMin(b))/60)*10000)/10000);},{noUndo:true,render:false});
  if(b.taskId)update("tasks",s=>{const t=s.items.find(x=>x.id===b.taskId);if(t){t.done=false;t.doneAt=null;}},{noUndo:true});};
ACT["blk-postpone"]=el=>{
  const date=el.dataset.d,b=dayBlocks(date).find(x=>x.id===el.dataset.id); if(!b)return;
  const dur=blockMin(b); let to=null,st=null;
  for(let i=1;i<7&&!to;i++){const d=addDays(date,i);if(plannedMin(d)+dur>capacityMin(d)*1.1)continue;const s=findSlot(d,dur,{exclude:x=>x.id===b.id});if(s){to=d;st=s.s;}}
  if(!to){toast("No room in the next 6 days. Open the planner to make space.");return;}
  moveBlock(date,b.id,to,st);
  if(b.taskId)update("tasks",s=>{const t=s.items.find(x=>x.id===b.taskId);if(t)t.postponed=(t.postponed||0)+1;},{noUndo:true,render:false});
  toastUndo(`Moved to ${fmtLong(to)} ${minTo(st)}.`);
};
ACT["blk-start"]=el=>{const b=dayBlocks(el.dataset.d).find(x=>x.id===el.dataset.id);if(!b)return;if(ui.timer&&ui.timer.blockId!==b.id){toast("Another session is running. Stop it first.");return;}ui.timer={start:Date.now(),label:blockTitle(b),date:el.dataset.d,blockId:b.id,lane:b.lane||"other"};saveUi();render();toast("Timer started. Stop it when you're done and the time is logged.");};
function timerMs(tm){return Math.max(0,(tm.pausedAt||Date.now())-tm.start-(tm.pausedTotal||0));}
ACT["timer-pause"]=()=>{const tm=ui.timer;if(!tm||tm.pausedAt)return;tm.pausedAt=Date.now();saveUi();render();};
ACT["timer-resume"]=()=>{const tm=ui.timer;if(!tm||!tm.pausedAt)return;tm.pausedTotal=(tm.pausedTotal||0)+Date.now()-tm.pausedAt;tm.pausedAt=null;saveUi();render();};
function timerClock(){const tm=ui.timer;if(!tm)return "";const s=Math.floor(timerMs(tm)/1000);return `${Math.floor(s/3600)?Math.floor(s/3600)+":":""}${pad(Math.floor(s/60)%60)}:${pad(s%60)}`;}
function timerText(){const tm=ui.timer;if(!tm)return "";const s=Math.floor(timerMs(tm)/1000);return `${Math.floor(s/3600)?Math.floor(s/3600)+":":""}${pad(Math.floor(s/60)%60)}:${pad(s%60)} ${tm.pausedAt?"paused":"running"}`;}
ACT["timer-stop"]=()=>{const tm=ui.timer;if(!tm)return;const sec=Math.max(1,Math.round(timerMs(tm)/1000)), m=sec/60;ui.timer=null;saveUi();
  const b=tm.blockId&&dayBlocks(tm.date).find(x=>x.id===tm.blockId);
  if(b)blkComplete(tm.date,tm.blockId,m,{exact:true});
  else{logHours(today(),tm.lane,m/60);render();toastUndo(`Logged exactly ${fmtSec(sec)}.`);}};
ACT["timer-cancel"]=()=>{ui.timer=null;saveUi();render();};
KEY["pri-add"]=el=>{const v=el.value.trim();if(!v)return;if(S.tasks.items.filter(x=>x.pin===today()&&!x.done).length>=3){toast("Three is the limit.");return;}const p=parseCapture(v);addTask({text:p.text,folder:p.folder,date:today(),pin:today(),dur:p.dur,due:p.due});};
ACT["hw-pri"]=el=>{const x=allHomework().find(y=>y.key===el.dataset.k&&y.c.id===el.dataset.c&&y.i.id===el.dataset.id);if(!x)return;
  if(S.tasks.items.filter(t=>t.pin===today()&&!t.done).length>=3){toast("Three is the limit.");return;}
  // homework stays in the course list; today's priority links to it
  const f=folderByRef("course",x.c.id);addTask({text:x.i.text,folder:f&&f.id,date:today(),pin:today(),hw:{key:x.key,cid:x.c.id,iid:x.i.id}});};
CH["daytype"]=el=>update("prefs",p=>{p.dayTypes=p.dayTypes||{};if(el.value===dayTypeAuto(el.dataset.d))delete p.dayTypes[el.dataset.d];else p.dayTypes[el.dataset.d]=el.value;},{label:"day type"});
CH["day-focus"]=el=>{const d=el.dataset.d,f=resolveCat(el.value)||null;if(f){ui.ideasOpen=Object.assign({},ui.ideasOpen||{},{[d]:true});if(ui.ideas)delete ui.ideas[d];}setFocus(d,f);if(!f)return;
  const off=dayBlocks(d).filter(b=>!b.done&&!b.locked&&(b.gen||b.prepId)&&!(ui.timer&&ui.timer.blockId===b.id)&&!(d===today()&&toMin(b.end)<=nowMin())&&!inFocus(blockFolder(b),f));
  if(off.length)toast(`${plural(off.length,"auto-planned session")} on ${d===today()?"today":fmtLong(d)} ${off.length===1?"isn't":"aren't"} ${fLabel(f)}.`,{act:"focus-swap",label:`Replace with ${fLabel(f)}`,data:`data-d="${d}"`});};
ACT["focus-swap"]=el=>{const d=el.dataset.d,f=focusFolderOf(d);if(!f)return;
  const off=dayBlocks(d).filter(b=>!b.done&&!b.locked&&(b.gen||b.prepId)&&!(ui.timer&&ui.timer.blockId===b.id)&&!(d===today()&&toMin(b.end)<=nowMin())&&!inFocus(blockFolder(b),f));
  batchUndo(["plan","prep","tasks"],"swap to focus");
  editDay(d,x=>{x.blocks=(x.blocks||[]).filter(b=>!off.some(o=>o.id===b.id));},{noUndo:true,render:false});
  off.forEach(b=>{if(b.prepId)prepMark(b.prepId,{applied:null});});
  const UN=UNDO.length; const pr=applyPrepDay(d); if(UNDO.length>UN)UNDO.length=UN; // exam-plan sessions for the focus first
  const r=generateDayPlan(d,{preset:dayPlan(d).preset||"focus"}); if(UNDO.length>UN)UNDO.length=UN; render(); // then fill the rest; one undo step overall
  toastUndo(`Removed ${plural(off.length,"off-focus session")} and planned ${fLabel(f)} instead${r.count||pr.n?` (${plural((r.count||0)+(pr.n||0),"session")})`:""}.`);};
CH["day-preset"]=el=>editDay(el.dataset.d,d=>d.preset=el.value,{label:"day style"});
function dayCapSet(el){const v=parseDurStr(el.value), d=el.dataset.d; if(v==null){toast("Couldn't read that. Try 3h, 90 or 1h30.");el.value=hm(capacityMin(d));return;}
  update("prefs",p=>{p.dayTypes=p.dayTypes||{};p.dayTypes[d]="custom";p.customCap=p.customCap||{};p.customCap[d]=Math.min(16*60,v);},{label:"time available"});}
CH["day-cap"]=dayCapSet; KEY["day-cap"]=el=>el.blur();
ACT["use-sug"]=el=>setFocus(el.dataset.d||today(),el.dataset.id);
ACT["day-nav"]=el=>{const v=el.dataset.v,cur=ui.dayView||today();ui.dayView=v==="0"?null:v==="1"?addDays(today(),1):v==="next"?addDays(cur,1):addDays(cur,-1);if(ui.dayView===today())ui.dayView=null;ui.replanOpen=false;render();};
CH["day-pick"]=el=>{if(!el.value)return;ui.dayView=el.value===today()?null:el.value;render();};
KEY["day-add"]=el=>{const v=el.value.trim();if(!v)return;const p=parseCapture(v);addTask({text:p.text,folder:p.folder,date:el.dataset.d,dur:p.dur,due:p.due,rec:p.rec});};
ACT["gen-plan"]=el=>{const d=el.dataset.d||today();
  // use the exam prep plan's sessions for this day's focus first, then fill the rest
  const UN=UNDO.length, pr=(typeof applyPrepDay==="function"&&Object.keys(S.prep.days||{}).length)?applyPrepDay(d):{n:0};
  const r=generateDayPlan(d,{preset:dayPlan(d).preset||"focus"}); if(pr.n&&UNDO.length>UN+1)UNDO.splice(UN+1);
  if(pr.n&&ui.genNote&&ui.genNote.date===d){ui.genNote.text=`Added ${plural(pr.n,"session")} from your exam prep plan. `+(r.count?ui.genNote.text:"");ui.genNote.ok=true;ui.genNote.noTasks=r.count?ui.genNote.noTasks:false;render();}
  toast(pr.n?`Added ${plural(pr.n+r.count,"session")}${pr.skipped?` · ${pr.skipped} plan sessions for other subjects left out`:""}.`:r.msg,(r.count||pr.n)?{act:"undo",label:"Undo"}:null);};

/* ---------- replan ---------- */
function replanPanel(date){
  return `<div class="replan"><h4>What happened? ${ruleTag}</h4><div class="chips">
    <button class="fchip" data-act="rp" data-v="late">Started late</button>
    <button class="fchip" data-act="rp" data-v="less">I have less time</button>
    <button class="fchip" data-act="rp" data-v="missed">Didn't finish the last session</button>
    <button class="fchip" data-act="rp" data-v="lighter">I need a lighter day</button>
    <button class="fchip" data-act="rp" data-v="tomorrow">Move the rest to tomorrow</button></div>
    <div class="inline-form"><label>Less time: only<select id="rp-less">${[30,45,60,90,120,180].map(m=>`<option value="${m}">${hm(m)}</option>`).join("")}</select> left</label></div>
    <div class="inline-form"><label>Change focus<select id="rp-focus">${catOptions(null,{none:"Keep"})}</select></label><button class="btn sm" data-act="rp" data-v="focus">Apply</button></div>
    <div class="inline-form"><label>Appointment came up<input class="tm" id="rp-as" placeholder="e.g. 3pm" value="${minTo(Math.ceil(nowMin()/30)*30)}"> to <input class="tm" id="rp-ae" placeholder="e.g. 4pm" value="${minTo(Math.ceil(nowMin()/30)*30+60)}"></label><input id="rp-at" placeholder="What" class="sm"><button class="btn sm" data-act="rp" data-v="appt">Add and replan</button></div>
    <p class="muted small">Replanning keeps finished and locked sessions, never touches calendar events, and never piles everything onto tomorrow: what doesn't fit goes back to this week's list.</p></div>`;
}
ACT["replan-open"]=()=>{ui.replanOpen=!ui.replanOpen;render();};
ACT["rp"]=el=>{const v=el.dataset.v,d=today();let r;
  if(v==="late"||v==="missed")r=replanDay(d,{});
  else if(v==="less")r=replanDay(d,{lessMin:Number(document.getElementById("rp-less").value)});
  else if(v==="lighter")r=replanDay(d,{lighter:true});
  else if(v==="tomorrow")r=replanDay(d,{toTomorrow:true});
  else if(v==="focus"){const f=resolveCat(document.getElementById("rp-focus").value);if(!f){toast("Pick a focus.");return;}r=replanDay(d,{focus:f});}
  else if(v==="appt"){const sM=parseTimeStr(document.getElementById("rp-as").value),eM=parseTimeStr(document.getElementById("rp-ae").value);if(sM==null||eM==null||eM<=sM){toast("Check the times, e.g. 3pm to 4:30pm.");return;}const s=minTo(sM),e=minTo(eM);r=replanDay(d,{appt:{start:s,end:e,title:document.getElementById("rp-at").value.trim()}});}
  ui.replanOpen=false; render(); toast(r&&r.msg?r.msg:"Replanned.",{act:"undo",label:"Undo"});
};

/* ---------- Planner ---------- */
const HOUR_PX=44;
function plannerRange(){const v=ui.plannerView,base=ui.plannerDate||today();if(v==="day")return [base];const wk=mondayOf(base);return [0,1,2,3,4,5,6].map(i=>addDays(wk,i));}
const legend=()=>`<div class="legend"><span><i class="lg dl"></i>Official deadline</span><span><i class="lg ev"></i>Fixed appointment</span><span><i class="lg info"></i>Info only</span><span><i class="lg fl"></i>Flexible session</span><span><i class="lg lk"></i>Locked</span><span class="muted">Drag sessions to move, drag the bottom edge to resize, click an empty slot to add.</span></div>`;
ACT["pl-view"]=el=>{ui.plannerView=el.dataset.v;saveUi();render();};
ACT["pl-nav"]=el=>{const n=Number(el.dataset.v),v=ui.plannerView,b=ui.plannerDate||today();
  if(!n)ui.plannerDate=today(); else if(v==="day")ui.plannerDate=addDays(b,n); else if(v==="month"){const d=parseD(b);d.setDate(1);d.setMonth(d.getMonth()+n);ui.plannerDate=iso(d);} else if(v==="timeline")ui.plannerDate=addDays(b,n*28); else ui.plannerDate=addDays(b,7*n);
  render();};
CH["wk-cap"]=el=>editPlan(el.dataset.wk,p=>p.capacity=Number(el.value)||0,{label:"weekly budget"});
CH["wk-pri"]=el=>editPlan(el.dataset.wk,p=>p.priority=el.value,{label:"weekly priority"});

function plannerGrid(days){
  const sh=Math.min(S.prefs.startHour||8,7), eh=Math.max(S.prefs.endHour||21,22), H=(eh-sh)*HOUR_PX;
  const y=m=>(m-sh*60)/60*HOUR_PX;
  const dls=allDeadlines();
  const hours=[];for(let i=sh;i<=eh;i++)hours.push(`<div class="hr" style="top:${(i-sh)*HOUR_PX}px">${pad(i)}:00</div>`);
  let maxTop=0;
  const cols=days.map(d=>{
    const evs=eventsOn(d), cap=capacityMin(d), pl=plannedMin(d), dt=dayType(d), ff=focusFolderOf(d);
    const top=[...dls.filter(x=>x.date===d).map(x=>`<div class="ad ${x.official?"dl":"soft"}" title="${esc(x.title)}">${x.official?"⚑ ":"◇ "}${esc(x.title)}</div>`),...evs.filter(e=>e.allDay).map(e=>`<div class="ad ev">${esc(evTitle(e))}</div>`),...S.tasks.items.filter(x=>!x.done&&!x.someday&&x.date===d&&!dayBlocks(d).some(b=>b.taskId===x.id)).map(x=>`<div class="ad tk titem" data-drag-task="${x.id}" title="${esc(x.text)} · drag into the day to give it a time">☐ ${esc(x.text)}</div>`)].join("");
    maxTop=Math.max(maxTop,(top.match(/class="ad /g)||[]).length);
    const blocks=dayBlocks(d); const busy=busyIntervals(d,{blocks:false});
    const items=[];
    evs.filter(e=>!e.allDay).forEach(e=>items.push(`<div class="g ev ${e.blocking?"":"info"}" style="top:${y(e.s)}px;height:${Math.max(14,y(e.e)-y(e.s))}px" title="${esc((evTitle(e))+" · "+minTo(e.s)+"–"+minTo(e.e)+" · "+e.calName)}"><b>${esc(evTitle(e))}</b><span>${minTo(e.s)}–${minTo(e.e)}</span></div>`));
    commuteIntervals(d,evs).forEach(c=>items.push(`<div class="g comm" style="top:${y(c.s)}px;height:${y(c.e)-y(c.s)}px"><span>Commute</span></div>`));
    blocks.forEach(b=>{const s=toMin(b.start),e=toMin(b.end),f=blockFolder(b);
      const over=!b.done&&busy.some(x=>x.s<e&&x.e>s)||blocks.some(o=>o!==b&&toMin(o.start)<e&&toMin(o.end)>s);
      items.push(`<div class="g blk ${b.done?"done":""} ${b.locked?"locked":""} ${over?"over":""}" data-blk="${b.id}" data-d="${d}" style="top:${y(s)}px;height:${Math.max(16,y(e)-y(s))}px;--c:${f?fColor(f):`var(--${b.lane||"other"})`}" title="${esc(blockTitle(b))}${over?" · overlaps something":""}"><b>${b.locked?"🔒 ":""}${b.done?"✓ ":""}${esc(blockTitle(b))}</b><span>${b.start}–${b.end}</span>${b.locked||b.done?"":`<i class="rs" data-rs="1"></i>`}</div>`);});
    const nowL=d===today()?`<div class="now" style="top:${y(nowMin())}px"></div>`:"";
    return `<div class="pcol ${d===today()?"is-today":""}">
      <div class="ph"><button class="phd" data-act="pl-day" data-d="${d}"><b>${DOW[dow(d)]}</b> ${parseD(d).getDate()}</button>
        <select class="ftag" data-ch="day-focus" data-d="${d}" aria-label="Focus for ${fmtLong(d)}" style="--c:${ff?fColor(ff):"var(--faint)"}">${catOptions(ff,{none:"+ focus"})}</select>
        <span class="cap ${pl>cap*1.1&&cap?"over":""}" title="${DAYTYPES[dt]||"Custom"}">${hm(pl)} / ${hm(cap)}</span></div>
      <div class="pad" style="height:var(--padh)">${top}</div>
      <div class="pbody" data-day="${d}" style="height:${H}px">${items.join("")}${nowL}</div></div>`;
  }).join("");
  const padH=Math.max(28,Math.min(4,maxTop)*21+8);
  return `<div class="pgrid ${days.length===1?"one":""}" style="--sh:${sh};--padh:${padH}px"><div class="hours"><div class="ph"></div><div class="pad" style="height:var(--padh)"></div><div class="hbody" style="height:${H}px">${hours.join("")}</div></div>${cols}</div>
    ${ui.slotNew?slotPopover():""}`;
}
ACT["pl-day"]=el=>{ui.plannerView="day";ui.plannerDate=el.dataset.d;saveUi();render();};
function slotPopover(){const s=ui.slotNew;return `<div class="pop" style="left:${s.x}px;top:${s.y}px"><b>${fmtLong(s.date)} ${minTo(s.start)}</b>
  <input placeholder="What? (e.g. Accounting practice 90m)" data-enter="slot-save" data-fk="slot-new" id="slot-t">
  <input class="tm" id="slot-time" value="${minTo(s.start)}" aria-label="Start time"><select id="slot-f">${catOptions(s.folder||focusFolderOf(s.date),{none:"Type: guess from text"})}</select>
  <div class="row-btns"><button class="btn sm primary" data-act="slot-save">Add</button><button class="btn sm" data-act="slot-cancel">Cancel</button></div></div>`;}
function slotSave(){const s=ui.slotNew;if(!s)return;const raw=(document.getElementById("slot-t")||{}).value||"";const fid=resolveCat((document.getElementById("slot-f")||{}).value||null); const stT=parseTimeStr((document.getElementById("slot-time")||{}).value); if(stT!=null)s.start=stT;
  const p=parseCapture(raw.trim()||(fid?fLabel(fid):"Session")); const dur=p.dur||60; const fid2=fid||p.folder||null;
  editDay(s.date,d=>{(d.blocks||(d.blocks=[])).push({id:"b"+uid(),lane:(fid2&&laneOf(fid2))||"other",folder:fid2,sub:fid2?courseIdForFolder(fid2):null,start:minTo(s.start),end:minTo(s.start+dur),label:raw.trim()?p.text:""});},{label:"new session"});
  ui.slotNew=null; render();}
KEY["slot-save"]=slotSave; ACT["slot-save"]=slotSave; ACT["slot-cancel"]=()=>{ui.slotNew=null;render();};

function trayHtml(days){
  const wk=mondayOf(days[0]); const end=addDays(wk,6);
  const scheduled=new Set(); days.forEach(d=>dayBlocks(d).forEach(b=>{if(b.taskId)scheduled.add(b.taskId);}));
  const list=S.tasks.items.filter(t=>!t.done&&!t.someday&&t.kind!=="idea"&&!scheduled.has(t.id)&&modeOf(taskLane(t),wk)!=="pause"&&(!t.date||t.date<=end)).sort((a,b)=>taskRank(a,wk)-taskRank(b,wk)).slice(0,24);
  const hw=openHomework().slice(0,10);
  if(!list.length&&!hw.length)return "";
  return `<section class="sec tray"><div class="sec-h"><h3>Unscheduled this week</h3><span class="muted small">Drag onto a day</span></div><div class="tray-in">
    ${list.map(t=>`<div class="titem" data-drag-task="${t.id}" style="--c:${taskFolder(t)?fColor(taskFolder(t)):"var(--faint)"}"><b>${esc(t.text)}</b><span>${taskFolder(t)?esc(fLabel(taskFolder(t))):"Inbox"} · ${hm(taskDur(t))}${t.due?" · ⚑ "+fmt(t.due):""}</span></div>`).join("")}
    ${hw.map(x=>`<div class="titem" data-drag-hw="${x.key}|${x.c.id}|${x.i.id}" style="--c:var(--school)"><b>${esc(x.i.text)}</b><span>${esc(x.c.name)} · homework</span></div>`).join("")}</div></section>`;
}

function plannerMonth(base){
  const first=parseD(base);first.setDate(1);const start=mondayOf(iso(first));const m=first.getMonth();
  const dls=allDeadlines(); let cells="";
  for(let i=0;i<42;i++){const d=addDays(start,i);const inM=parseD(d).getMonth()===m;if(i>=35&&!inM&&parseD(d).getDate()<8&&i%7===0)break;
    const ff=focusFolderOf(d), pl=plannedMin(d), dd=dls.filter(x=>x.date===d), ev=eventsOn(d).filter(e=>e.blocking||e.allDay).length;
    cells+=`<button class="mcell ${inM?"":"out"} ${d===today()?"is-today":""}" data-act="pl-day" data-d="${d}"><span class="md">${parseD(d).getDate()}</span>${ff?`<span class="mf" style="--c:${fColor(ff)}">${esc(fLabel(ff))}</span>`:""}${dd.slice(0,2).map(x=>`<span class="mdl ${x.official?"":"soft"}">${x.official?"⚑":"◇"} ${esc(x.title)}</span>`).join("")}${dd.length>2?`<span class="muted small">+${dd.length-2}</span>`:""}<span class="mm">${pl?hm(pl):""}${ev?` · ${ev} ev`:""}</span></button>`;}
  return `<div class="month"><div class="mhead">${DOW.map(d=>`<span>${d}</span>`).join("")}</div><div class="mgrid">${cells}</div></div>`;
}
function plannerTimeline(){
  const start=mondayOf(ui.plannerDate||today()), weeks=16, dls=allDeadlines(), end=addDays(start,weeks*7);
  const rows=LANES.map(l=>{const items=dls.filter(d=>d.date>=start&&d.date<end&&(laneOf(d.folder)||"other")===l.id);
    const goals=S.goals.items.filter(g=>g.target&&g.target>=start&&g.target<end&&(laneOf(g.folder)||"other")===l.id);
    return `<div class="tl-row"><div class="tl-l">${laneDot(l.id)}${l.name}</div><div class="tl-track">${items.map(d=>`<span class="tl-m ${d.official?"off":""}" style="left:${daysBetween(start,d.date)/(weeks*7)*100}%" title="${esc(d.title)} · ${fmt(d.date)}">${d.official?"⚑":"◇"}<em>${esc(d.title.slice(0,28))}</em></span>`).join("")}${goals.map(g=>`<span class="tl-m goal" style="left:${daysBetween(start,g.target)/(weeks*7)*100}%" title="Goal: ${esc(g.title)}">★</span>`).join("")}</div></div>`;}).join("");
  const si=semInfo(currentSem());
  const exam=si.examStart&&si.examStart<end&&si.examEnd>=start?`<div class="tl-band" style="left:${Math.max(0,daysBetween(start,si.examStart))/(weeks*7)*100}%;width:${(daysBetween(si.examStart<start?start:si.examStart,si.examEnd)+1)/(weeks*7)*100}%">Exams</div>`:"";
  return `<div class="timeline"><div class="tl-row head"><div class="tl-l"></div><div class="tl-track">${exam}${[...Array(weeks)].map((_,i)=>`<span class="tl-w" style="left:${i/weeks*100}%">${fmt(addDays(start,i*7))}</span>`).join("")}<span class="tl-now" style="left:${Math.max(0,daysBetween(start,today()))/(weeks*7)*100}%"></span></div></div>${rows}</div>`;
}

/* ---------- rebalance proposal ---------- */
ACT["rebalance"]=()=>{const base=ui.plannerDate||today();
  if(ui.plannerView==="day"){const r=replanDay(base===today()?base:base,{});toast(r.msg||"Day rebalanced.",{act:"undo",label:"Undo"});return;}
  ui.proposal=proposeRebalance(mondayOf(base));ui.proposal.week=mondayOf(base);render();};
function proposalPanel(){
  const p=ui.proposal;
  return `<section class="sec notice"><div class="sec-h"><h3>Rebalance proposal ${ruleTag}</h3><button class="ib" data-act="prop-cancel" aria-label="Close">×</button></div>
    <p class="muted">Rest of the week: ${hm(p.tLoad)} planned · about ${hm(p.tCap)} realistic. Nothing changes until you apply.</p>
    ${p.problems.map(x=>`<p class="warn">${esc(x)}</p>`).join("")}
    ${p.moves.length?p.moves.map(m=>`<div class="kv"><span>${esc(m.label)} <small class="muted">(${esc(m.reason)})</small></span><span>${fmtLong(m.from)} → ${m.to?fmtLong(m.to)+" "+m.start:"back to the list"}</span></div>`).join(""):`<p>Your week already fits. No moves needed.</p>`}
    ${p.moves.length?`<div class="row-btns"><button class="btn sm primary" data-act="prop-apply">Apply ${plural(p.moves.length,"move")}</button><button class="btn sm" data-act="prop-cancel">Keep as is</button></div>`:""}</section>`;
}
ACT["prop-cancel"]=()=>{ui.proposal=null;render();};
ACT["prop-apply"]=()=>{const p=ui.proposal;if(!p)return;applyMoves(p.moves.map(m=>({from:m.from,blockId:m.blockId,to:m.to||null,start:m.start,end:m.end})),"rebalance");ui.proposal=null;render();toastUndo("Week rebalanced.");};
