"use strict";
/* Four Lanes — logic: capture parsing, capacity, calendar sync, planning, risk, templates */

/* ---------- natural-language capture (rule-based, instant) ---------- */
const MONTHS=["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];
const DOWN=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"];
const ALIASES=[
  [/\baccounting|\bfim\b|depreciation|journal entr|balance sheet|ledger/i,"course:fim01"],
  [/\blaw\b|legal|contract law|statute/i,"course:law01"],
  [/business math|\bmath\b|mathematics|calculus|derivative/i,"course:mat11"],
  [/data analysis|statistic|regression|\bstats?\b/i,"course:mat12"],
  [/strateg|organi[sz]ation(?!al research)|\borg\b/i,"course:mgt01"],
  [/communication|academic writing|apa\b/i,"course:pcm01"],
  [/\bgerman\b|deutsch|\bkapitel\b|vocab/i,"german"],
  [/\bnovel\b|\bchapter\b|character|plot|manuscript|smoke dissolves/i,"book"],
  [/value paradox|\btvp\b|youtube|video script/i,"name:The Value Paradox"],
  [/seenas|seen as|client/i,"name:SeenAs"],
  [/exchange semester|\bexchange\b/i,"name:Exchange semester"],
  [/summer school/i,"name:Summer schools"],
  [/\bects\b/i,"name:ECTS tracker"],
  [/internship/i,"name:Internships"],
  [/job application|cover letter|\bcv\b|resume|apply for/i,"name:Job applications"],
  [/networking|meetup|conference/i,"name:Networking and events"],
  [/songwrit|lyrics|\bsong\b/i,"name:Songwriting"],
  [/\bmusic\b|\bguitar\b|\bpiano\b|\bdemo\b/i,"name:Music"],
  [/commonplace|great courses/i,"name:The Commonplace"],
  [/\bpaper\b|\bstudy on\b|literature/i,"name:Research library"],
  [/\bread\b.*\bbook\b|reading list/i,"name:Reading list"],
  [/\bbuy\b|order |purchase|charger|replacement/i,"name:Purchases"],
  [/doctor|dentist|appointment|therapist/i,"name:Appointments"],
  [/\bpay\b|invoice|\btax|bill\b|bank|insurance|budget/i,"name:Finances"],
  [/flight|train ticket|\btrip\b|travel|hotel/i,"name:Travel"],
  [/permit|passport|visa|form\b|document/i,"name:Documents"],
  [/errand|post office|pick up|groceries/i,"name:Errands"]];
function resolveAlias(code){
  if(code.startsWith("course:")){const f=folderByRef("course",code.slice(7));return f&&f.id;}
  if(code==="german"){const f=folderByRef("german","german");return f&&f.id;}
  if(code==="book"){const f=folderByRef("book","book");return f&&f.id;}
  if(code.startsWith("name:")){const n=code.slice(5).toLowerCase();const f=FOLD().find(x=>!x.archived&&x.name.toLowerCase()===n);return f&&f.id;}
  return null;
}
function inferFolder(text){
  const low=text.toLowerCase();
  // 1. exact folder names (longest first)
  const named=FOLD().filter(f=>!f.archived&&f.name.length>3).sort((a,b)=>b.name.length-a.name.length);
  for(const f of named){if(low.includes(f.name.toLowerCase()))return {id:f.id,match:f.name};}
  // 2. aliases
  for(const [re,code] of ALIASES){const m=low.match(re);if(m){const id=resolveAlias(code);if(id)return {id,match:m[0]};}}
  return null;
}
function parseDateWord(str,base){
  base=base||today(); const s=str.toLowerCase().trim();
  if(/^(today|tonight)$/.test(s))return base;
  if(s==="tomorrow")return addDays(base,1);
  if(s==="day after tomorrow")return addDays(base,2);
  if(s==="next week")return addDays(mondayOf(base),7);
  if(s==="this weekend"||s==="weekend")return addDays(mondayOf(base),5);
  let m=s.match(/^in (\d+) days?$/); if(m)return addDays(base,Number(m[1]));
  m=s.match(/^(next )?(mon|tue|wed|thu|fri|sat|sun)[a-z]*$/);
  if(m){const w=["mon","tue","wed","thu","fri","sat","sun"].indexOf(m[2]);let d=addDays(base,1);while(dow(d)!==w)d=addDays(d,1);if(m[1]&&daysBetween(base,d)<7&&dow(base)<w)d=addDays(d,7);return d;}
  m=s.match(/^(\d{4})-(\d{2})-(\d{2})$/); if(m)return s;
  const yr=parseD(base).getFullYear();
  const mk=(y,mo,d)=>{let r=iso(new Date(y,mo,d));if(r<base)r=iso(new Date(y+1,mo,d));return r;};
  m=s.match(/^([a-z]{3})[a-z]*\.? (\d{1,2})(st|nd|rd|th)?$/); if(m&&MONTHS.indexOf(m[1])>=0)return mk(yr,MONTHS.indexOf(m[1]),Number(m[2]));
  m=s.match(/^(\d{1,2})(st|nd|rd|th)? ([a-z]{3})[a-z]*\.?$/); if(m&&MONTHS.indexOf(m[3])>=0)return mk(yr,MONTHS.indexOf(m[3]),Number(m[1]));
  m=s.match(/^(\d{1,2})[./](\d{1,2})\.?$/); if(m)return mk(yr,Number(m[2])-1,Number(m[1]));
  return null;
}
const DATE_RE="(today|tonight|tomorrow|day after tomorrow|next week|this weekend|in \\d+ days?|(?:next )?(?:mon|tue|wed|thu|fri|sat|sun)[a-z]*|\\d{4}-\\d{2}-\\d{2}|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.? \\d{1,2}(?:st|nd|rd|th)?|\\d{1,2}(?:st|nd|rd|th)? (?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\\.?|\\d{1,2}[./]\\d{1,2}\\.?)";
function parseCapture(raw,ctxFolder){
  let s=" "+raw.trim()+" "; const out={kind:"task",text:"",folder:null,date:null,due:null,dur:null,rec:null,time:null,inferred:[]};
  const cut=re=>{const m=s.match(re);if(m){s=s.replace(m[0]," ");}return m;};
  // kind
  if(cut(/^\s*(note|n)\s*:\s*/i)||/\b(save|add|write)\b.*\bnotes?\b/i.test(s)&&!/\btask\b/i.test(s))out.kind="note";
  if(cut(/^\s*idea\s*:\s*/i)||/\b(an idea|idea about|idea for|idea:)\b/i.test(s))out.kind="idea";
  // recurrence
  let m=cut(new RegExp("\\bevery (day|weekday|week|month|monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?\\b","i"))||cut(/\b(daily|weekly|monthly)\b/i);
  if(m){const w=m[1].toLowerCase();
    if(w==="day"||w==="daily")out.rec="daily"; else if(w==="weekday")out.rec="weekdays"; else if(w==="month"||w==="monthly")out.rec="monthly";
    else if(w==="week"||w==="weekly")out.rec="weekly:"+dow(today()); else {const i=DOWN.indexOf(w);out.rec="weekly:"+i;let d=today();while(dow(d)!==i)d=addDays(d,1);out.date=d;}}
  // duration
  m=cut(/\b(?:for\s+)?(\d+(?:[.,]\d+)?)\s*(h|hr|hrs|hours?|m|min|mins|minutes?)\b/i);
  if(m){const v=parseFloat(m[1].replace(",","."));out.dur=Math.round(/^h/i.test(m[2])?v*60:v);}
  // deadline
  m=cut(new RegExp("\\b(?:before|by|due|until)\\s+(?:the\\s+)?"+DATE_RE+"\\b","i"));
  if(m){out.due=parseDateWord(m[1]);if(out.due&&/before/i.test(m[0]))out.due=addDays(out.due,-1);}
  // time
  m=cut(/\bat\s+(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\b/i)||cut(/\b(\d{1,2}):(\d{2})\b/);
  if(m){let H=Number(m[1]);const M=Number(m[2]||0);if(m[3]){if(/pm/i.test(m[3])&&H<12)H+=12;if(/am/i.test(m[3])&&H===12)H=0;}if(H<24)out.time=pad(H)+":"+pad(M);}
  // scheduled date
  m=cut(new RegExp("\\b(?:on\\s+)?"+DATE_RE+"\\b","i"));
  if(m&&!out.date){out.date=parseDateWord(m[1]);}
  // folder
  // the folder you're in always wins; keyword guessing only happens without one
  const inf=inferFolder(s);
  if(ctxFolder&&fById(ctxFolder)){out.folder=ctxFolder;
    // e.g. "buy a mic stand" in Music: home is Music, also linked to Purchases (unless it's the same branch)
    if(inf&&inf.id!==ctxFolder&&!subtree(ctxFolder).includes(inf.id)&&!subtree(inf.id).includes(ctxFolder))out.also=inf.id;}
  else if(inf){out.folder=inf.id;out.inferred.push("folder");}
  // tidy title
  let t=s.replace(/\s+/g," ").trim();
  t=t.replace(/^(please\s+)?(add|create|save|remind me to|remind me|todo:?|task:?)\s+/i,"");
  t=t.replace(/^(an?\s+)?idea\s+(about|for|on)\s+/i,"").replace(/^(an?\s+)/i,"");
  if(inf&&!ctxFolder&&out.kind!=="task"){t=t.replace(new RegExp("\\s+(for|to|in|into)\\s+(my\\s+)?(the\\s+)?"+inf.match.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"('s)?(\\s+[a-z ]*notes?)?\\s*$","i"),"");}
  t=t.replace(/\s+(to|in|into)\s+my\s+[a-z' ]*notes?$/i,"").replace(/\s+idea$/i," idea").replace(/[.\s]+$/,"");
  out.text=t?t.charAt(0).toUpperCase()+t.slice(1):raw.trim();
  return out;
}
function saveCapture(raw,ctxFolder){
  const p=parseCapture(raw,ctxFolder);
  if(p.kind==="note"){
    const id=createNote(null,p.text.slice(0,80),"");
    render();
    toast(`Note saved to Inbox`,{act:"open-note",label:"Open",data:`data-id="${id}"`});
    return {p,id};
  }
  const fields={text:p.text,folder:p.folder,lane:p.folder?laneOf(p.folder):null,date:p.date,due:p.due,dur:p.dur,rec:p.rec,inbox:true,also:p.also?[p.also]:undefined};
  if(p.kind==="idea"){fields.kind="idea";if(!p.folder)fields.someday=true;}
  const t=addTask(fields,{render:false});
  if(t&&p.time&&(p.date||today())){
    const date=p.date||today(), st=toMin(p.time), d=p.dur||60;
    editDay(date,x=>{(x.blocks||(x.blocks=[])).push({id:"b"+uid(),lane:t.lane||"other",folder:t.folder,taskId:t.id,start:minTo(st),end:minTo(st+d),label:t.text});},{noUndo:true,render:false});
    update("tasks",s=>{const x=s.items.find(i=>i.id===t.id);if(x)x.date=date;},{noUndo:true,render:false});
  }
  render();
  const bits=[p.kind==="idea"?"Idea":"Task","→ Inbox"+(p.folder?" + "+fLabel(p.folder):"")+(p.also?" + "+fLabel(p.also):"")];
  if(p.date)bits.push(fmtLong(p.date)+(p.time?" "+p.time:"")); if(p.dur)bits.push(hm(p.dur)); if(p.due)bits.push("due "+fmt(p.due)); if(p.rec)bits.push("repeats");
  toast(bits.join(" · "),{act:"undo",label:"Undo"});
  return {p,t};
}

/* ---------- calendar events ---------- */
function calById(id){return S.calendar.calendars.find(c=>c.id===id);}
function eventsOn(date){
  const out=[];
  for(const k in S.calendar.events){
    const e=S.calendar.events[k], cal=calById(e.cal);
    if(!cal||cal.mode==="hidden"||e.status==="cancelled")continue;
    if(e.priv&&e.transparent)continue; // private reminders that don't take time: never shown, never block
    if(e.allDay){if(e.start<=date&&date<(e.end||addDays(e.start,1)))out.push(Object.assign({key:k,s:0,e:0,blocking:false,uni:!!cal.uni,calName:cal.summary},e));continue;}
    const sd=new Date(e.start), ed=new Date(e.end);
    if(iso(sd)!==date)continue;
    const s=sd.getHours()*60+sd.getMinutes(); let en=iso(ed)===date?ed.getHours()*60+ed.getMinutes():24*60-1;
    out.push(Object.assign({key:k,s,e:Math.max(s+5,en),blocking:cal.mode==="block"&&!e.transparent,uni:!!cal.uni,calName:cal.summary},e));
  }
  return out.sort((a,b)=>a.s-b.s);
}
function commuteIntervals(date,evs){
  if(!S.prefs.commuteOn)return [];
  const u=(evs||eventsOn(date)).filter(e=>e.uni&&e.blocking&&!e.allDay); if(!u.length)return [];
  const c=S.prefs.commute||120, s=Math.min(...u.map(e=>e.s)), e=Math.max(...u.map(e=>e.e));
  return [{s:Math.max(0,s-c),e:s,label:"Commute"},{s:e,e:Math.min(24*60-1,e+c),label:"Commute"}];
}
function busyIntervals(date,opts){
  opts=opts||{}; const evs=eventsOn(date);
  const b=evs.filter(e=>e.blocking&&!e.allDay).map(e=>({s:e.s,e:e.e}));
  commuteIntervals(date,evs).forEach(c=>b.push({s:c.s,e:c.e}));
  if(opts.blocks!==false)dayBlocks(date).forEach(x=>{if(opts.exclude&&opts.exclude(x))return;b.push({s:toMin(x.start),e:toMin(x.end)});});
  (opts.extra||[]).forEach(x=>b.push(x));
  return b.sort((x,y)=>x.s-y.s);
}
function freeSlots(date,from,to,busy){
  const out=[]; let cur=from;
  for(const b of busy){if(b.e<=cur)continue;if(b.s>cur)out.push({s:cur,e:Math.min(b.s,to)});cur=Math.max(cur,b.e);if(cur>=to)break;}
  if(cur<to)out.push({s:cur,e:to});
  return out.filter(x=>x.e-x.s>=10);
}

/* ---------- capacity ---------- */
const templates=()=>Object.assign({},TEMPLATE_DEFAULT,S.prefs.templates||{});
function dayTypeAuto(date){
  const evs=eventsOn(date);
  const uniMin=evs.filter(e=>e.uni&&e.blocking&&!e.allDay).reduce((s,e)=>s+(e.e-e.s),0);
  const examToday=S.school.deadlines.some(d=>d.date===date&&!d.done&&/exam|test/i.test((d.type||"")+" "+d.name));
  if(examToday)return "exam";
  if(uniMin>=300)return "full";
  if(uniMin>0)return "short";
  return "free";
}
const dayType=date=>(S.prefs.dayTypes||{})[date]||dayTypeAuto(date);
function capacityMin(date){
  const dt=dayType(date), sc=(SEASONS[S.prefs.season]||{}).scale||1;
  if(dt==="custom")return (S.prefs.customCap||{})[date]||0;
  let m=(templates()[dt]||0)*sc;
  if(S.prefs.trainWork&&(dt==="full"||dt==="short")&&commuteIntervals(date).length)m+=30; // light work on the train
  return Math.round(m);
}
function calFreeMin(date){const s=(S.prefs.startHour||8)*60,e=(S.prefs.endHour||21)*60;return freeSlots(date,s,e,busyIntervals(date,{blocks:false})).reduce((a,x)=>a+x.e-x.s,0);}
function plannedMin(date,opts){return dayBlocks(date).filter(b=>!(opts&&opts.undoneOnly&&b.done)&&!b.locked).reduce((s,b)=>s+blockMin(b),0);}
function doneMin(date){return dayBlocks(date).filter(b=>b.done).reduce((s,b)=>s+(b.actual||blockMin(b)),0);}

/* ---------- calendar sync (Google Calendar via the viewer's connector) ---------- */
const CAL_SERVER="Google Calendar";
let MCP=undefined; // undefined = not checked, null = unavailable
async function getMcp(){if(MCP!==undefined)return MCP;try{MCP=window.claude&&window.claude.use?await window.claude.use("mcp"):null;}catch(e){MCP=null;}return MCP;}
const calState={busy:false,msg:""};
function calErrorText(e){
  const c=e&&e.code;
  if(c==="needs_reauth")return "Google Calendar needs reconnecting: claude.ai Settings → Connectors.";
  if(c==="server_not_connected"||c==="selection_required")return "Add or choose Google Calendar in claude.ai Settings → Connectors.";
  if(c==="not_in_manifest"||c==="consent_required")return "Google Calendar isn't allowed for this page yet. Press Refresh Sync and allow it.";
  if(c==="blocked_by_policy"||c==="approval_required")return "Your organization blocks this calendar tool here.";
  if(c==="server_unavailable"||c==="rate_limited")return "Google Calendar didn't answer. Your last synced calendar is still shown.";
  if(c==="tool_error")return "Google Calendar reported an error: "+(e.message||"");
  return "Calendar sync failed. Your last synced calendar is still shown.";
}
function defaultCalMode(c){
  const n=(c.summary||"").toLowerCase();
  if(n.includes("stundenplan"))return {mode:"block",uni:true};
  if(n.includes("feiertag")||n.includes("holiday"))return {mode:"info",uni:false};
  if(n.includes("termine"))return {mode:"info",uni:false};
  if(c.id&&c.id.includes("@group.calendar.google.com")&&/work|school/.test(n))return {mode:"info",uni:false};
  if(/^[^@]+@[^@]+\.[a-z]+$/.test(c.id||""))return {mode:"block",uni:false};
  return {mode:"info",uni:false};
}
async function calLoadList(){
  const mcp=await getMcp(); if(!mcp)throw {code:"not_granted"};
  const r=await mcp.callTool(CAL_SERVER,"list_calendars",{pageSize:250},{cache:false});
  const list=((r.payload||{}).calendars)||[];
  update("calendar",c=>{
    const prev=Object.fromEntries(c.calendars.map(x=>[x.id,x]));
    c.calendars=list.map(x=>Object.assign({id:x.id,summary:x.summary||x.id},prev[x.id]?{mode:prev[x.id].mode,uni:!!prev[x.id].uni}:defaultCalMode(x)));
  },{label:"calendar list",render:false});
  return list;
}
function normEvent(ev,calId){
  const allDay=!!(ev.start&&ev.start.date&&!ev.start.dateTime);
  const priv=ev.visibility==="private"||ev.visibility==="confidential";
  return {id:ev.id,cal:calId,title:priv?"Private event":String(ev.summary||"(busy)").slice(0,140),start:allDay?ev.start.date:(ev.start||{}).dateTime,end:allDay?(ev.end||{}).date:(ev.end||{}).dateTime,allDay,
    loc:priv?"":String(ev.location||"").slice(0,80),status:ev.status||"confirmed",transparent:ev.transparency==="transparent"||ev.availability==="AVAILABILITY_FREE",updated:ev.updated||"",priv};
}
async function calRefresh(manual){
  if(calState.busy)return;
  const mcp=await getMcp();
  if(!mcp){calState.msg="Calendar sync needs the Claude app or claude.ai. This view can't reach connectors.";if(manual)toast(calState.msg);render();return;}
  calState.busy=true; calState.msg="Syncing calendar…"; render();
  try{
    if(!S.calendar.calendars.length)await calLoadList();
    const from=addDays(today(),-1), to=addDays(today(),42);
    const next={}; const cals=S.calendar.calendars.filter(c=>c.mode!=="hidden");
    for(const c of cals){
      let token=null,pages=0;
      do{
        const input={calendarId:c.id,startTime:from+"T00:00:00",endTime:to+"T00:00:00",orderBy:"startTime",pageSize:250};
        if(token)input.pageToken=token;
        const r=await mcp.callTool(CAL_SERVER,"list_events",input,{cache:false});
        const p=r.payload||{};
        (p.events||[]).forEach(ev=>{if(ev&&ev.id){const n=normEvent(ev,c.id);next[c.id+"|"+ev.id]=n;}});
        token=p.nextPageToken; pages++;
      }while(token&&pages<5);
    }
    // diff against the previous successful sync, inside the same window
    const prev=S.calendar.events||{}; const inWin=e=>String(e.start).slice(0,10)>=from&&String(e.start).slice(0,10)<to;
    const added=[],moved=[],cancelled=[],changed=[];
    for(const k in next){const n=next[k],o=prev[k];
      if(!o){if(n.status!=="cancelled")added.push(n);continue;}
      if(n.status==="cancelled"&&o.status!=="cancelled"){cancelled.push(n);continue;}
      if(o.start!==n.start||o.end!==n.end)moved.push(n); else if(o.title!==n.title||o.loc!==n.loc)changed.push(n);}
    for(const k in prev){const o=prev[k];if(!next[k]&&inWin(o)&&o.status!=="cancelled"&&calById(o.cal)&&calById(o.cal).mode!=="hidden")cancelled.push(o);}
    const freeBefore=sumFree(from,to);
    // keep older events briefly for history, drop beyond 14 days old
    const keep={}; for(const k in prev){const d=String(prev[k].start).slice(0,10);if(d<from&&d>=addDays(today(),-14))keep[k]=prev[k];}
    update("calendar",c=>{c.events=Object.assign(keep,next);c.lastSync=Date.now();c.lastError=null;},{label:"calendar sync",render:false});
    const freeAfter=sumFree(from,to);
    const conflicts=findConflicts(today(),addDays(today(),14));
    const first=!Object.keys(prev).length;
    const report={at:Date.now(),first,added:added.length,moved:moved.length,cancelled:cancelled.length,changed:changed.length,affected:conflicts.length,freed:freeAfter-freeBefore,
      details:{added:added.slice(0,8).map(evLine),moved:moved.slice(0,8).map(evLine),cancelled:cancelled.slice(0,8).map(evLine)},proposals:proposeConflictMoves(conflicts)};
    update("calendar",c=>{c.history=[{at:report.at,added:report.added,moved:report.moved,cancelled:report.cancelled,affected:report.affected,freed:report.freed}].concat(c.history||[]).slice(0,20);},{noUndo:true,render:false});
    const mode=S.calendar.mode||"assisted";
    if(mode==="automatic"&&report.proposals.length){applyMoves(report.proposals,"calendar adjustments");report.applied=true;}
    ui.syncReport=(first&&!report.affected)?null:report;
    calState.msg=first?`Calendar connected · ${Object.keys(next).length} events in the next 6 weeks`:"";
    if(manual||report.added||report.moved||report.cancelled)toast(first?"Calendar connected.":"Calendar updated.");
  }catch(e){
    calState.msg=calErrorText(e);
    update("calendar",c=>{c.lastError={at:Date.now(),code:(e&&e.code)||"error"};},{noUndo:true,render:false});
    if(manual)toast(calState.msg);
  }finally{calState.busy=false;render();}
}
function evTitle(e){if(e.priv)return "Private event";const c=S.school.courses.find(c=>c.code&&e.title.startsWith(c.code.split(".").slice(0,2).join(".")));return c?c.name+" (lecture)":e.title;}
const evLine=e=>`${e.allDay?fmt(e.start):fmtLong(String(e.start).slice(0,10))+" "+new Date(e.start).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"})} · ${evTitle(e)}`;
function sumFree(from,to){let s=0;for(let d=from;d<to;d=addDays(d,1))s+=calFreeMin(d);return s;}
// Undone, unlocked work blocks that now overlap a blocking calendar event or commute
function findConflicts(from,to){
  const out=[];
  for(let d=from;d<=to;d=addDays(d,1)){
    const busy=busyIntervals(d,{blocks:false});
    dayBlocks(d).forEach(b=>{if(b.done||b.locked)return;const s=toMin(b.start),e=toMin(b.end);
      if(d===today()&&e<=nowMin())return;
      if(busy.some(x=>x.s<e&&x.e>s))out.push({date:d,block:b});});
  }
  return out;
}
function findSlot(date,dur,opts){
  opts=opts||{};
  const st=Math.max((S.prefs.startHour||8)*60,date===today()?Math.ceil((nowMin()+5)/15)*15:0,opts.after||0), en=(S.prefs.endHour||21)*60;
  const busy=busyIntervals(date,{exclude:opts.exclude,extra:opts.extra});
  return freeSlots(date,st,en,busy).find(x=>x.e-x.s>=dur)||null;
}
function proposeConflictMoves(conflicts){
  const out=[], taken={};
  conflicts.forEach(c=>{
    const dur=blockMin(c.block); let placed=null;
    for(let i=0;i<4&&!placed;i++){const d=addDays(c.date,i);if(d<today())continue;
      const extra=(taken[d]||[]); const slot=findSlot(d,dur,{exclude:b=>b.id===c.block.id,extra});
      if(slot){placed={date:d,start:slot.s};(taken[d]=taken[d]||[]).push({s:slot.s,e:slot.s+dur});}}
    out.push({from:c.date,blockId:c.block.id,label:blockTitle(c.block),to:placed?placed.date:null,start:placed?minTo(placed.start):null,end:placed?minTo(placed.start+dur):null,reason:"overlaps a calendar event"});
  });
  return out;
}
function applyMoves(moves,label){
  batchUndo(["plan","tasks"],label||"moves");
  moves.forEach(m=>{
    const b=dayBlocks(m.from).find(x=>x.id===m.blockId); if(!b)return;
    editDay(m.from,d=>{d.blocks=(d.blocks||[]).filter(x=>x.id!==m.blockId);},{noUndo:true,render:false});
    if(m.to){editDay(m.to,d=>{(d.blocks||(d.blocks=[])).push(Object.assign({},b,{start:m.start,end:m.end}));},{noUndo:true,render:false});}
    if(b.taskId)update("tasks",s=>{const t=s.items.find(x=>x.id===b.taskId);if(t){t.date=m.to||null;if(!m.to)t.week=mondayOf(today());}},{noUndo:true,render:false});
  });
  render();
}

/* ---------- planning ---------- */
function blockTitle(b){
  if(b.label)return b.label;
  if(b.taskId){const t=tById(b.taskId);if(t)return t.text;}
  if(b.sub){const c=courseById(b.sub);if(c)return c.name;}
  if(b.folder)return fLabel(b.folder);
  return (LANE[b.lane]||LANE.other).name;
}
function blockFolder(b){
  if(b.folder&&fById(b.folder))return b.folder;
  if(b.taskId){const t=tById(b.taskId);if(t)return taskFolder(t);}
  if(b.sub){const f=folderByRef("course",b.sub);if(f)return f.id;}
  const r=rootForLane(b.lane);return r&&r.id;
}
function focusFolderOf(date){const dp=dayPlan(date);if(dp.focusFolder&&fById(dp.focusFolder))return dp.focusFolder;if(dp.focusSub){const f=folderByRef("course",dp.focusSub);if(f)return f.id;}if(dp.focus){const r=rootForLane(dp.focus);if(r)return r.id;}return null;}
function setFocus(date,folderId,opts){
  const lane=folderId?laneOf(folderId):null, cid=folderId?courseIdForFolder(folderId):null;
  return editDay(date,d=>{d.focusFolder=folderId||null;d.focus=lane||null;d.focusSub=cid||null;},Object.assign({label:"focus"},opts||{}));
}
// Suggest a focus: nearest at-risk official deadline, else most urgent task area
function suggestFocus(date){
  const dls=allDeadlines().filter(d=>d.official&&d.date>=date&&daysBetween(date,d.date)<=21&&d.folder&&modeOf(laneOf(d.folder)||"other",date)!=="pause");
  if(dls.length){const d=dls[0];return {folder:d.folder,why:`${d.title} in ${inLabel(daysBetween(date,d.date))}`};}
  const paused=pausedFolderSet();
  const t=S.tasks.items.filter(t=>!t.done&&!t.someday&&t.kind!=="idea"&&taskFolder(t)&&!paused.has(taskFolder(t))&&modeOf(taskLane(t),date)!=="pause").sort((a,b)=>taskRank(a,date)-taskRank(b,date))[0];
  if(t)return {folder:taskFolder(t),why:"most urgent open task: "+t.text};
  return null;
}
function candidatesFor(date,folderId,preset){
  const scheduled=new Set(); for(let i=-1;i<7;i++)dayBlocks(addDays(date,i)).forEach(b=>{if(b.taskId&&!b.done)scheduled.add(b.taskId);if(b.hw)scheduled.add(b.hw.iid);});
  // Paused goals stay out of automatic suggestions. An explicitly chosen focus folder is still honored.
  const paused=pausedFolderSet(), prio=priorityFolderSet(), auto=preset==="mixed"||preset==="catchup"||preset==="admin"||!folderId;
  const ok=t=>!t.done&&!t.someday&&t.kind!=="idea"&&!depBlocked(t)&&!scheduled.has(t.id)&&(!t.date||t.date<=date)&&!(auto&&paused.has(taskFolder(t)));
  let tasks;
  if(preset==="mixed"||preset==="catchup"||!folderId){
    tasks=S.tasks.items.filter(t=>ok(t)&&modeOf(taskLane(t),date)!=="pause");
    if(preset==="catchup")tasks=tasks.filter(t=>(t.date&&t.date<=date)||(t.due&&daysBetween(date,t.due)<=7)||t.postponed);
  }else if(preset==="admin"){
    tasks=S.tasks.items.filter(t=>ok(t)&&(taskLane(t)==="other"||taskDur(t)<=30));
  }else{
    const ids=new Set(subtree(folderId)); tasks=S.tasks.items.filter(t=>ok(t)&&inFolders(t,ids));
  }
  const pr=t=>taskRank(t,date)-(prio.has(taskFolder(t))?4:0);
  tasks.sort((a,b)=>pr(a)-pr(b));
  const out=tasks.map(t=>({taskId:t.id,label:t.text,dur:taskDur(t),lane:taskLane(t),folder:taskFolder(t)}));
  const cid=folderId&&courseIdForFolder(folderId), sem=folderId&&fById(folderId)&&fById(folderId).kind==="semester";
  if(cid||sem||preset==="catchup")openHomework(cid).filter(x=>!scheduled.has(x.i.id)).forEach(x=>{const f=folderByRef("course",x.c.id);out.push({hw:{key:x.key,cid:x.c.id,iid:x.i.id},label:x.i.text,dur:45,lane:"school",folder:f&&f.id,sub:x.c.id});});
  if(preset==="mixed"){const per={};return out.filter(c=>{per[c.folder]=(per[c.folder]||0)+1;return per[c.folder]<=2;});}
  return out;
}
// When a focus has no open tasks, plan concrete study work instead of vague "deep work"
function studyFillers(fid){
  const f=fById(fid); if(!f)return ["Focused work"];
  const name=f.name, m=f.meta||{}, cid=courseIdForFolder(fid);
  if(cid||f.kind==="course"){
    const weak=(m.topics||[]).filter(t=>(t.level||0)<2).map(t=>"Practice problems: "+t.name);
    const exam=allDeadlines().find(d=>d.official&&d.folder===fid&&d.date>=today()&&/exam|test/i.test(d.type+" "+d.title));
    const base=[`Active recall: ${name}`,`Practice problems: ${name}`,`Review mistakes and weak spots: ${name}`];
    if(exam&&daysBetween(today(),exam.date)<=21)base.splice(2,0,`Timed practice set: ${name}`);
    return weak.concat(base);
  }
  if(f.kind==="german")return ["German: vocabulary review","German: grammar unit","German: listening + shadowing"];
  if(f.kind==="book")return ["Novel: draft the next scene","Novel: revise yesterday's pages"];
  return [`Focused work: ${name}`];
}
function generateDayPlan(date,o){
  o=o||{}; const preset=o.preset||"focus";
  let folder=o.folder!==undefined?o.folder:focusFolderOf(date);
  if(preset==="creative"&&!folder)folder=(rootForLane("book")||{}).id;
  if(preset==="rest"){editDay(date,d=>{d.blocks=(d.blocks||[]).filter(b=>!(b.gen&&!b.done));d.preset="rest";},{label:"rest day"});return {count:0,min:0,msg:"Rest day: generated sessions cleared."};}
  let avail=o.avail!=null?o.avail:Math.max(0,capacityMin(date)-doneMin(date)-dayBlocks(date).filter(b=>!b.gen&&!b.done&&!b.locked).reduce((s,b)=>s+blockMin(b),0));
  if(o.energy==="low")avail*=.7; if(o.energy==="high")avail*=1.15;
  const maxS=o.energy==="low"?45:preset==="catchup"?50:90;
  const cands=candidatesFor(date,folder,preset);
  const exclude=b=>b.gen&&!b.done;
  const placed=[]; let remaining=Math.round(avail), cursor=o.start!=null?o.start:0, n=0;
  const tryPlace=(c,dur)=>{const slot=findSlot(date,dur,{exclude,extra:placed.map(p=>({s:toMin(p.start),e:toMin(p.end)+(p.brk||0)})),after:cursor});
    if(!slot)return false; const s=slot.s; n++; const brk=n%2===0?30:15;
    placed.push({filler:!!c.filler,id:"b"+uid(),lane:c.lane||laneOf(folder)||"other",folder:c.folder||folder,sub:c.sub||(c.folder&&courseIdForFolder(c.folder))||null,taskId:c.taskId||null,hw:c.hw||null,start:minTo(s),end:minTo(s+dur),label:c.label,gen:true,brk});
    remaining-=dur; cursor=s+dur+brk; return true;};
  for(const c of cands){if(remaining<25)break;let dur=Math.min(Math.max(c.dur||45,25),maxS);if(dur>remaining)dur=remaining;if(dur<25)continue;tryPlace(c,dur);}
  // no more concrete tasks: keep the focus as open deep-work time rather than inventing tasks
  const fillers=studyFillers(folder); let k=0;
  while(folder&&preset!=="admin"&&remaining>=45&&k<4){const dur=Math.min(maxS,remaining);if(!tryPlace({label:fillers[k%fillers.length],folder,lane:laneOf(folder),filler:true},dur))break;k++;}
  // one short maintenance item from another active lane
  if(false){ // removed: a day with a focus gets only that focus
    const other=S.tasks.items.filter(t=>!t.done&&!t.someday&&t.kind!=="idea"&&taskLane(t)!==laneOf(folder)&&modeOf(taskLane(t),date)!=="pause"&&taskDur(t)<=30&&!placed.some(p=>p.taskId===t.id)).sort((a,b)=>taskRank(a,date)-taskRank(b,date))[0];
    if(other)tryPlace({taskId:other.id,label:other.text,lane:taskLane(other),folder:taskFolder(other)},Math.min(30,taskDur(other)));
  }
  batchUndo(["plan","tasks"],"generated plan");
  editDay(date,d=>{d.blocks=(d.blocks||[]).filter(b=>!(b.gen&&!b.done)).concat(placed.map(p=>{const x=Object.assign({},p);delete x.brk;delete x.filler;return x;}));if(folder){d.focusFolder=folder;d.focus=laneOf(folder);d.focusSub=courseIdForFolder(folder);}d.preset=preset;},{noUndo:true,render:false});
  update("tasks",s=>placed.forEach(p=>{if(p.taskId){const t=s.items.find(x=>x.id===p.taskId);if(t)t.date=date;}}),{noUndo:true,render:false});
  const min=placed.reduce((s,p)=>s+toMin(p.end)-toMin(p.start),0);
  ui.fresh=new Set(placed.map(p=>p.id));
  const nTask=placed.filter(p=>p.taskId||p.hw).length, nFill=placed.filter(p=>p.filler).length;
  const why=!placed.length?(avail<25?`Nothing added: ${hm(Math.max(0,avail))} of focus time left after what's already planned. Raise "Time available" or remove a session.`:"Nothing added: no free slot left in the day's window (check your calendar and the day's end hour in Settings)."):
    `Added ${plural(placed.length,"session")} (${hm(min)})`+(nTask?`: ${nTask} from your tasks`:"")+(nFill?`${nTask?",":":"} ${nFill} study ${nFill===1?"block":"blocks"} because ${folder?fLabel(folder):"this focus"} has no open tasks`:"")+".";
  ui.genNote={date,text:why,ok:placed.length>0,noTasks:nFill>0&&!nTask,folder};
  render();
  return {count:placed.length,min,msg:why};
}
function replanDay(date,o){
  o=o||{}; const now=date===today()?nowMin():0;
  const blocks=dayBlocks(date);
  const past=blocks.filter(b=>toMin(b.end)<=now&&!b.done&&!b.locked);
  const future=blocks.filter(b=>toMin(b.end)>now&&!b.done&&!b.locked);
  batchUndo(["plan","tasks"],"replan");
  // missed sessions: count as postponed, task stays open
  update("tasks",s=>past.forEach(b=>{if(b.taskId){const t=s.items.find(x=>x.id===b.taskId);if(t&&!t.done){t.postponed=(t.postponed||0)+1;t.date=null;}}}),{noUndo:true,render:false});
  if(o.appt&&o.appt.start&&o.appt.end){editDay(date,d=>{(d.blocks||(d.blocks=[])).push({id:"b"+uid(),lane:"other",start:o.appt.start,end:o.appt.end,label:o.appt.title||"Appointment",locked:true});},{noUndo:true,render:false});}
  if(o.toTomorrow){
    const tm=addDays(date,1); let room=Math.max(0,capacityMin(tm)-plannedMin(tm)); const movedT=[],unsched=[];
    const tasksToMove=future.filter(b=>b.taskId||b.hw);
    editDay(date,d=>{d.blocks=(d.blocks||[]).filter(b=>!future.includes(b)||b.locked);},{noUndo:true,render:false});
    update("tasks",s=>tasksToMove.forEach(b=>{const t=b.taskId&&s.items.find(x=>x.id===b.taskId);if(!t)return;const dur=blockMin(b);if(dur<=room){t.date=tm;room-=dur;movedT.push(t.text);}else{t.date=null;t.week=mondayOf(tm);unsched.push(t.text);}}),{noUndo:true,render:false});
    render();
    return {msg:`Moved ${movedT.length} to tomorrow`+(unsched.length?` · ${unsched.length} left unscheduled for this week (tomorrow is full)`:"")};
  }
  if(o.focus!==undefined)setFocus(date,o.focus,{noUndo:true,render:false});
  // future generated blocks are rebuilt; manual future blocks are kept unless the day got lighter
  editDay(date,d=>{d.blocks=(d.blocks||[]).filter(b=>!(future.includes(b)&&(b.gen||o.lighter||o.lessMin)));},{noUndo:true,render:false});
  const used=dayBlocks(date).filter(b=>b.done).reduce((s,b)=>s+(b.actual||blockMin(b)),0);
  let avail=Math.max(0,capacityMin(date)-used-dayBlocks(date).filter(b=>!b.done&&!b.locked&&toMin(b.end)>now).reduce((s,b)=>s+blockMin(b),0));
  if(o.lessMin!=null)avail=Math.min(avail,o.lessMin);
  if(o.lighter)avail=Math.round(avail*.5);
  UNDO.pop(); // keep one undo step: re-push combined below
  batchUndo(["plan","tasks"],"replan");
  const r=generateDayPlan(date,{avail,start:now,preset:dayPlan(date).preset||"focus",maintenance:!o.lighter});
  UNDO.splice(UNDO.length-1,1); // generateDayPlan pushed its own step; the replan step above already covers it
  return r;
}
// Suggest moves to bring each remaining day of the week under its realistic capacity
function proposeRebalance(wk){
  const start=wk<today()?today():wk, days=[]; for(let d=start;d<=addDays(wk,6);d=addDays(d,1))days.push(d);
  const load={}, cap={}; days.forEach(d=>{cap[d]=capacityMin(d);load[d]=plannedMin(d,{undoneOnly:true});});
  const moves=[], problems=[], taken={};
  // missed blocks from earlier this week
  for(let d=wk;d<today()&&d<=addDays(wk,6);d=addDays(d,1))dayBlocks(d).forEach(b=>{if(!b.done&&!b.locked&&(b.taskId||b.hw))moves.push({from:d,blockId:b.id,label:blockTitle(b),dur:blockMin(b),due:b.taskId&&tById(b.taskId)?tById(b.taskId).due:null,reason:"missed earlier this week"});});
  days.forEach(d=>{
    if(load[d]<=cap[d]*1.1)return;
    const movable=dayBlocks(d).filter(b=>!b.done&&!b.locked&&!(d===today()&&toMin(b.start)<nowMin())).reverse();
    for(const b of movable){if(load[d]<=cap[d])break;load[d]-=blockMin(b);moves.push({from:d,blockId:b.id,label:blockTitle(b),dur:blockMin(b),due:b.taskId&&tById(b.taskId)?tById(b.taskId).due:null,reason:`${fmtLong(d)} is over capacity`});}
  });
  moves.forEach(m=>{
    for(const d of days){if(d<=m.from&&m.reason!=="missed earlier this week")continue;if(m.due&&d>m.due)break;if(cap[d]-load[d]<m.dur)continue;
      const slot=findSlot(d,m.dur,{extra:taken[d]||[],exclude:b=>b.id===m.blockId});if(!slot)continue;
      m.to=d;m.start=minTo(slot.s);m.end=minTo(slot.s+m.dur);load[d]+=m.dur;(taken[d]=taken[d]||[]).push({s:slot.s,e:slot.s+m.dur});break;}
  });
  const tCap=days.reduce((s,d)=>s+cap[d],0), tLoad=days.reduce((s,d)=>s+plannedMin(d,{undoneOnly:true}),0);
  if(tLoad>tCap*1.05){
    const low=[];days.forEach(d=>dayBlocks(d).forEach(b=>{if(!b.done&&!b.locked){const t=b.taskId&&tById(b.taskId);low.push({label:blockTitle(b),r:t?taskRank(t,d):40,lane:b.lane});}}));
    low.sort((a,b)=>b.r-a.r);
    problems.push(`The rest of this week has ${hm(tLoad)} planned against about ${hm(tCap)} of realistic focus time. Something has to give. Least urgent: ${low.slice(0,3).map(x=>x.label).join("; ")||"nothing obvious"}.`);
  }
  const unplaced=moves.filter(m=>!m.to);
  if(unplaced.length)problems.push(`${plural(unplaced.length,"session")} won't fit before their deadlines this week. They'll go back to the week's unscheduled list.`);
  return {moves,problems,tCap,tLoad};
}

/* ---------- deadline risk ---------- */
function laneShare(lane){const p=getPlan(mondayOf(today()));const tot=LANES.reduce((s,l)=>s+(p.hours[l.id]||0),0)||1;return Math.max(.15,(p.hours[lane]||0)/tot);}
function deadlineRisk(d){
  const t=today(); const days=daysBetween(t,d.date);
  if(days<0)return {level:"late",text:"Date has passed. Mark it met or move it."};
  const ids=d.folder?new Set(subtree(d.folder)):new Set();
  const open=S.tasks.items.filter(x=>!x.done&&!x.someday&&x.kind!=="idea"&&inFolders(x,ids)&&(!x.due||x.due<=d.date)&&x.id!==d.id);
  const cid=d.folder&&courseIdForFolder(d.folder);
  const hw=cid?openHomework(cid).length:0;
  const eid=d.src+":"+d.id, prepOpen=(typeof prepItems==="function"?prepItems():[]).filter(x=>!x.done&&x.date<d.date&&(x.eid===eid||(x.folder&&ids.has(x.folder)))), prepMin=prepOpen.reduce((s,x)=>s+(x.min||0),0);
  const work=open.reduce((s,x)=>s+taskDur(x),0)+hw*45+prepMin;
  const lane=(d.folder&&laneOf(d.folder))||"other";
  let cap=0; for(let x=t;x<d.date;x=addDays(x,1))cap+=capacityMin(x);
  cap=Math.round(cap*laneShare(lane));
  const cluster=allDeadlines().filter(o=>o.official&&o.id!==d.id&&Math.abs(daysBetween(o.date,d.date))<=2&&o.date>=t);
  const clusterTxt=cluster.length?` Clusters with ${cluster.slice(0,2).map(o=>o.title).join(", ")}.`:"";
  const isExam=/exam|test|final/i.test(d.type+" "+d.title);
  if(isExam&&!open.length&&!prepOpen.length&&days<=28)return {level:days<=7?"risk":"noplan",text:`No preparation tasks yet and ${inLabel(days)} left${hw?` (only ${plural(hw,"open homework item")})`:""}. Create a preparation plan.${clusterTxt}`,work,cap};
  if(!work)return {level:"ok",text:`Nothing open for it.${clusterTxt}`,work,cap};
  const ratio=work/Math.max(1,cap);
  const base=`${hm(work)} of open work vs about ${hm(cap)} of realistic ${LANE[lane].name} time before ${fmt(d.date)}.`;
  if(ratio>=.9)return {level:"risk",text:base+` Not enough time at this pace: schedule sessions now or cut scope.${clusterTxt}`,work,cap};
  if(ratio>=.5)return {level:"tight",text:base+` Tight: keep sessions on the calendar.${clusterTxt}`,work,cap};
  return {level:"ok",text:base+clusterTxt,work,cap};
}

/* ---------- templates (preparation plans & projects) ---------- */
const PLAN_TEMPLATES={
  exam:{name:"Exam preparation",steps:[["Collect materials and list exam topics",30],["Diagnostic: timed practice set",60],["Identify weak topics from the diagnostic",30],["Review weakest chapters (active recall)",90],["Practice exercises, mixed problems",120],["Timed mock exam",120],["Correct mistakes, update mistake log",60],["Final revision: formula sheet and flashcards",60]]},
  assignment:{name:"University assignment",steps:[["Read the brief and grading criteria",20],["Collect sources",60],["Outline",45],["First draft",120],["Revise",60],["Final check and submit",30]]},
  application:{name:"Job / internship application",steps:[["Read the requirements, note keywords",20],["Tailor CV",45],["Draft cover letter",60],["Collect documents",20],["Get feedback",15],["Submit",15]]},
  summer:{name:"Summer school application",steps:[["Check eligibility, ECTS and dates",20],["Gather transcript and documents",30],["Write motivation letter",60],["Ask for recommendation if needed",15],["Submit application",20]]},
  video:{name:"Research video (The Value Paradox)",steps:[["Idea and angle",30],["Research",90],["Evidence review",60],["Outline",45],["Script",120],["Recording",90],["Editing",180],["Publication",30],["Analysis after a week",20]]},
  research:{name:"Research project",steps:[["Define the question",30],["Literature search",90],["Read and annotate key sources",120],["Synthesize findings",60],["Write up",120]]},
  novel:{name:"Novel chapter",steps:[["Outline the chapter beats",30],["Draft part 1",60],["Draft part 2",60],["Revise",60]]},
  music:{name:"Music release",steps:[["Write",60],["Demo",60],["Arrange",60],["Record",120],["Mix",90],["Release",30]]},
  language:{name:"Language unit",steps:[["Vocabulary set",20],["Grammar unit",30],["Listening practice",20],["Speaking practice",15],["Self-test",15]]}};
function templateFor(d){const s=((d.type||"")+" "+d.title).toLowerCase();if(/exam|test|final|mock/.test(s))return "exam";if(/summer/.test(s))return "summer";if(/application|apply|internship|job/.test(s))return "application";if(/video|paradox/.test(s))return "video";return "assignment";}
function makePrepPlan(deadline,key){
  const tpl=PLAN_TEMPLATES[key||templateFor(deadline)]; const steps=tpl.steps;
  const start=addDays(today(),1), end=addDays(deadline.date,-1);
  let days=[]; for(let d=start;d<=end;d=addDays(d,1))days.push(d);
  if(!days.length)days=[today()];
  const good=days.filter(d=>capacityMin(d)>=60); const pool=good.length>=Math.min(steps.length,3)?good:days;
  return steps.map((s,i)=>{const idx=pool.length===1?0:Math.round(i*(pool.length-1)/Math.max(1,steps.length-1));return {text:s[0],dur:s[1],date:pool[Math.min(pool.length-1,idx)]};});
}

/* ---------- seasons ---------- */
function setSeason(key){
  const ps=SEASONS[key]; if(!ps)return;
  batchUndo(["prefs","plan"],"season");
  update("prefs",p=>{p.season=key;},{noUndo:true,render:false});
  editPlan(mondayOf(today()),p=>{LANES.forEach(l=>{const m=ps.modes[l.id];p.modes[l.id]=m;p.hours[l.id]=Math.round(SUGGEST[l.id][m]*ps.scale);});},{noUndo:true});
  toastUndo(`Season: ${ps.name}. Lane modes and this week's budget updated.`);
}

/* ---------- learning platform progress import ---------- */
function importProgress(folderId,text){
  let j; try{j=JSON.parse(text);}catch(e){throw new Error("That isn't valid JSON.");}
  if(!isObj(j))throw new Error("Expected a JSON object.");
  let added=0;
  update("spaces",s=>{const f=s.folders.find(x=>x.id===folderId);if(!f)return;const m=f.meta||(f.meta={});
    const mocks=j.mocks||j.scores||j.mockExams||[]; m.mocks=m.mocks||[];
    mocks.forEach(x=>{if(x&&x.score!=null){const key=(x.date||"")+"|"+x.score+"|"+(x.label||"");if(!m.mocks.some(y=>((y.date||"")+"|"+y.score+"|"+(y.label||""))===key)){m.mocks.push({date:x.date||today(),score:Number(x.score),max:Number(x.max||x.outOf||100),label:String(x.label||x.name||"")});added++;}}});
    (j.weakTopics||[]).forEach(w=>{m.weak=m.weak||[];if(!m.weak.includes(String(w))){m.weak.push(String(w));added++;}});
    (j.mistakes||[]).forEach(x=>{m.mistakes=m.mistakes||[];const tx=String(x.text||x);if(!m.mistakes.some(y=>y.text===tx)){m.mistakes.push({id:uid(),text:tx,date:today(),fixed:false});added++;}});
    (j.chapters||[]).forEach(c=>{m.chapters=m.chapters||[];const nm=String(c.name||c.title||c);const ex=m.chapters.find(y=>y.name===nm);if(ex)ex.done=!!(c.done||c.completed);else{m.chapters.push({name:nm,done:!!(c.done||c.completed)});added++;}});
  },{label:"progress import"});
  return added;
}
function exportProgress(folderId){const f=fById(folderId);const m=(f&&f.meta)||{};return JSON.stringify({course:f?f.name:"",mocks:m.mocks||[],weakTopics:m.weak||[],mistakes:(m.mistakes||[]).map(x=>({text:x.text,fixed:x.fixed})),chapters:m.chapters||[]},null,2);}
