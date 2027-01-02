"use strict";
/* Four Lanes — core: constants, utilities, state, persistence, data model helpers */

/* ---------- constants ---------- */
// Lanes are the five life areas. Ids stay stable so existing logs and plans keep working.
const LANES=[
  {id:"school",name:"University",de:"Uni"},
  {id:"work",name:"Career & Business",de:"Arbeit"},
  {id:"german",name:"Learning",de:"Lernen"},
  {id:"book",name:"Creative",de:"Kreativ"},
  {id:"other",name:"Personal",de:"Privat"}];
const LANE=Object.fromEntries(LANES.map(l=>[l.id,l]));
const MODES=[["push","Push"],["maintain","Maintain"],["pause","Pause"]];
const SUGGEST={school:{push:14,maintain:8,pause:0},work:{push:14,maintain:8,pause:0},german:{push:7,maintain:4,pause:1},book:{push:10,maintain:5,pause:0},other:{push:4,maintain:2,pause:0}};
const SEASONS={
  exam:{name:"Exam preparation",modes:{school:"push",work:"pause",german:"maintain",book:"pause",other:"maintain"},scale:1},
  semester:{name:"Regular semester",modes:{school:"push",work:"maintain",german:"maintain",book:"maintain",other:"maintain"},scale:1},
  break:{name:"Semester break",modes:{school:"maintain",work:"push",german:"push",book:"push",other:"maintain"},scale:1},
  career:{name:"Career focus",modes:{school:"maintain",work:"push",german:"maintain",book:"pause",other:"maintain"},scale:1},
  creative:{name:"Creative production",modes:{school:"maintain",work:"maintain",german:"maintain",book:"push",other:"maintain"},scale:1},
  low:{name:"Low capacity",modes:{school:"maintain",work:"pause",german:"maintain",book:"pause",other:"maintain"},scale:.6},
  vacation:{name:"Vacation",modes:{school:"pause",work:"pause",german:"pause",book:"pause",other:"maintain"},scale:.3}};
const DAYTYPES={free:"Free day",full:"Full university day",short:"Short university day",low:"Low-capacity day",exam:"Exam day",rest:"Rest day",custom:"Custom amount"};
const TEMPLATE_DEFAULT={free:270,full:45,short:90,low:60,exam:30,rest:0};
const REASONS=["Overplanned","Low energy","Avoided it","Urgent stuff came up","Sick / life happened","Unclear next step"];
const CH_STATUS=["planned","drafting","drafted","revised"];
const DL_TYPES=["SPA","Presentation","Test","Exam","Assignment","Application","Milestone","Other"];
const WORK_STATUS=["Not started","In progress","Waiting","Done"];
const GOAL_STATES=[["priority","Priority"],["maintain","Maintain"],["paused","Paused"]];
// Paused goals come back to Maintain on their own once the review date arrives.
function goalState(g){const st=g.state||"maintain";if(st==="paused"&&g.pausedUntil&&g.pausedUntil<=today())return "maintain";return st;}
function pausedFolderSet(){const s=new Set();(S.goals.items||[]).forEach(g=>{if(!g.archived&&!g.done&&goalState(g)==="paused"&&g.folder&&fById(g.folder))subtree(g.folder).forEach(x=>s.add(x));});return s;}
function priorityFolderSet(){const s=new Set();(S.goals.items||[]).forEach(g=>{if(!g.archived&&!g.done&&goalState(g)==="priority"&&g.folder&&fById(g.folder))subtree(g.folder).forEach(x=>s.add(x));});return s;}
const GOAL_TYPES={achievement:"Achievement",learning:"Learning",performance:"Performance",production:"Production",maintenance:"Maintenance",accumulation:"Accumulation"};
const ICONS=["●","◆","■","▲","★","✦","✎","♪","✈","⌂","$","§","∑","☰","◎","✿","⚑","☀"];
const COLORS=["","#4C6FA8","#B8742E","#3F8F80","#8A62B8","#7C7468","#B5564E","#5E8C4A","#A88A2E"];
const SEM_DEFAULT={start:"2026-09-14",weeks:14,examStart:"2027-01-04",examEnd:"2027-01-15"};

const DEFAULTS={
  config:{capacity:40,lanes:{school:{why:"",cost:"",done:""},work:{why:"",cost:"",done:""},german:{why:"",cost:"",done:""},book:{why:"",cost:"",done:""},other:{why:"",cost:"",done:""}},german:{weeklyMin:420},book:{title:"My book",target:100000,targetDate:""}},
  plan:{weeks:{}},
  log:{days:{}},
  tasks:{items:[]},
  school:{courses:[],weeks:{},deadlines:[]},
  work:{projects:[]},
  book:{entries:[],chapters:[]},
  german:{milestones:[]},
  reviews:{weeks:{}},
  deadlines:{items:[]},
  spaces:{folders:[]},
  materials:{items:[]},
  goals:{items:[]},
  prep:{inputs:null,days:{},created:null,source:"",advice:""},
  calendar:{calendars:[],events:{},lastSync:null,lastError:null,history:[],mode:"assisted",autoRefresh:true},
  prefs:{season:"semester",templates:{},dayTypes:{},commute:120,commuteOn:true,startHour:8,endHour:21,recent:[],lastOpen:null,focus:{}}
};
const KEYS=Object.keys(DEFAULTS);

/* ---------- utilities ---------- */
const clone=o=>JSON.parse(JSON.stringify(o));
const isObj=o=>o&&typeof o==="object"&&!Array.isArray(o);
function deepMerge(base,over){const out=clone(base);if(!isObj(over))return out;for(const k of Object.keys(over)){out[k]=isObj(out[k])&&isObj(over[k])?deepMerge(out[k],over[k]):over[k];}return out;}
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid=()=>Math.random().toString(36).slice(2,10);
const pad=n=>String(n).padStart(2,"0");
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parseD=s=>{const [y,m,d]=String(s).slice(0,10).split("-").map(Number);return new Date(y,m-1,d);};
const addDays=(s,n)=>{const d=parseD(s);d.setDate(d.getDate()+n);return iso(d);};
const mondayOf=s=>{const d=parseD(s);d.setDate(d.getDate()-((d.getDay()+6)%7));return iso(d);};
const daysBetween=(a,b)=>Math.round((parseD(b)-parseD(a))/864e5);
const today=()=>iso(new Date());
const dow=s=>(parseD(s).getDay()+6)%7; // Mon=0
const DOW=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const fmt=s=>parseD(s).toLocaleDateString("en-GB",{day:"numeric",month:"short"});
const fmtLong=s=>parseD(s).toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"});
const fmtFull=s=>parseD(s).toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});
const fmtNum=n=>Math.round(n).toLocaleString("en-US");
const h=n=>{const v=Math.round(n*10)/10;return (Number.isInteger(v)?v:v.toFixed(1))+"h";};
const hm=min=>{min=Math.round(min);if(min<60)return min+"m";const H=Math.floor(min/60),M=min%60;return H+"h"+(M?" "+M+"m":"");};
const toMin=s=>{const [a,b]=String(s||"0:0").split(":").map(Number);return (a||0)*60+(b||0);};
const minTo=m=>{m=Math.max(0,Math.min(24*60-1,Math.round(m)));return pad(Math.floor(m/60))+":"+pad(m%60);};
const nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes();};
const safeUrl=u=>{u=String(u||"").trim();return /^https:\/\//i.test(u)?u:"";};
const inLabel=d=>d<0?`${-d}d late`:d===0?"today":d===1?"tomorrow":`${d} days`;
const plural=(n,w)=>`${n} ${w}${n===1?"":"s"}`;

/* ---------- state ---------- */
const LS="fourlanes.v1", LSN="fourlanes.notes.v1", LSUI="fourlanes.ui.v2";
let S=clone(DEFAULTS);
let N={}; // notes by id
try{const c=JSON.parse(localStorage.getItem(LS)||"null");if(c)for(const k of KEYS)if(c[k])S[k]=deepMerge(DEFAULTS[k],c[k]);}catch(e){}
try{N=JSON.parse(localStorage.getItem(LSN)||"{}")||{};}catch(e){N={};}
const ui={route:{view:"today"},expanded:{},sideOpen:false,armed:null,menu:null,renaming:null,openTask:null,noteId:null,plannerView:"week",plannerDate:null,goalsTab:"goals",reviewWeek:null,aiOpen:false,palOpen:false,syncReport:null,proposal:null,replanOpen:false,customizeOpen:false,timer:null,welcomeBack:false,capFolder:null};
try{const u=JSON.parse(localStorage.getItem(LSUI)||"null");if(u){Object.assign(ui,{route:u.route||ui.route,expanded:u.expanded||{},plannerView:u.plannerView||"week",goalsTab:u.goalsTab||"goals",timer:u.timer||null,noteId:u.noteId||null,hubSort:u.hubSort||"new",hubType:u.hubType||"all",wlAll:!!u.wlAll,refSec:u.refSec||null,jId:u.jId||null,coreKey:u.coreKey||null});}}catch(e){}
function saveUi(){try{localStorage.setItem(LSUI,JSON.stringify({route:ui.route,expanded:ui.expanded,plannerView:ui.plannerView,goalsTab:ui.goalsTab,timer:ui.timer,noteId:ui.noteId,hubSort:ui.hubSort,hubType:ui.hubType,wlAll:!!ui.wlAll,refSec:ui.refSec||null,jId:ui.jId||null,coreKey:ui.coreKey||null}));}catch(e){}}
function localSave(){try{localStorage.setItem(LS,JSON.stringify(S));}catch(e){}}
function localSaveNotes(){try{localStorage.setItem(LSN,JSON.stringify(N));}catch(e){}}

let db=null, booting=true;
const loaded={}; // which docs have been confirmed from the account store
const dirty=new Set(), timers={}, chains={}, ver={}, lastJson={};
const noteDirty=new Set(), noteTimers={}, noteChains={};
let lastSyncOk=null;

/* ---------- undo ---------- */
const UNDO=[];
function pushUndo(key,label,coalesce){
  const now=Date.now(), top=UNDO[UNDO.length-1];
  if(coalesce&&top&&top.key===key&&now-top.at<1500){top.at=now;return;}
  UNDO.push({key,before:key==="__note"?null:JSON.stringify(S[key]),label:label||"",at:now});
  if(UNDO.length>60)UNDO.shift();
}
function undo(){
  const e=UNDO.pop(); if(!e){toast("Nothing to undo.");return;}
  if(e.multi){e.multi.forEach(m=>{S[m.key]=JSON.parse(m.before);markDirty(m.key);});}
  else if(e.key==="__note"){if(e.note){N[e.note.id]=e.note;queueNote(e.note.id);}}
  else{S[e.key]=JSON.parse(e.before);markDirty(e.key);}
  render();toast("Undone"+(e.label?": "+e.label:""));
}
// Group several doc changes into one undo step
function batchUndo(keys,label){UNDO.push({multi:keys.map(k=>({key:k,before:JSON.stringify(S[k])})),label,at:Date.now()});}

/* ---------- persistence ---------- */
const allClean=()=>!dirty.size&&!noteDirty.size&&!(typeof mindDirty!=="undefined"&&mindDirty.size);
function setSync(s,txt){const el=document.getElementById("sync");if(el){el.dataset.s=s;el.textContent=txt;el.title=lastSyncOk?"Last saved to your account: "+new Date(lastSyncOk).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}):"";}}
// Returns false (and changes nothing) if the doc hasn't loaded from the account yet,
// so a stale local copy can never overwrite newer saved data.
function update(key,fn,opts){
  opts=opts||{};
  if(booting||(db&&!loaded[key])){toast("Still loading your data. Try again in a second.");return false;}
  if(!opts.noUndo)pushUndo(key,opts.label,opts.coalesce);
  fn(S[key]);
  markDirty(key);
  if(opts.render!==false)render();
  return true;
}
function markDirty(key){
  dirty.add(key); ver[key]=(ver[key]||0)+1;
  clearTimeout(timers[key]); timers[key]=setTimeout(()=>flush(key),400);
  if(db)setSync("saving","Saving");
}
function flush(key){
  localSave();
  const v=ver[key], body=clone(S[key]);
  if(!db){dirty.delete(key);return;}
  chains[key]=(chains[key]||Promise.resolve()).then(()=>db.doc("planner/"+key).set(body)).then(()=>{
    lastJson[key]=JSON.stringify(body);
    if(ver[key]===v)dirty.delete(key);
    lastSyncOk=Date.now();
    if(allClean())setSync("synced","Synced");
  }).catch(err=>{
    setSync("error","Not saved");
    toast(err&&err.code==="quota_exceeded"?"Storage is full. Archive old items in Archive.":"Couldn't save to your account. Your change is kept on this device and will retry.");
    setTimeout(()=>{if(dirty.has(key))flush(key);},8000);
  });
}
function saveNote(id,patch,opts){
  const n=N[id]; if(!n)return;
  if(!(opts&&opts.noUndo)){const top=UNDO[UNDO.length-1];if(!(top&&top.key==="__note"&&top.noteId===id&&Date.now()-top.at<3000))UNDO.push({key:"__note",noteId:id,note:clone(n),at:Date.now(),label:"note edit"});else top.at=Date.now();}
  Object.assign(n,patch,{updated:Date.now()});
  queueNote(id);
}
function queueNote(id){
  noteDirty.add(id); clearTimeout(noteTimers[id]);
  noteTimers[id]=setTimeout(()=>flushNote(id),700);
  if(db)setSync("saving","Saving");
}
function flushNote(id){
  localSaveNotes();
  if(!db){noteDirty.delete(id);return;}
  const body=clone(N[id]);
  noteChains[id]=(noteChains[id]||Promise.resolve()).then(()=>db.doc("notes/"+id).set(body)).then(()=>{
    noteDirty.delete(id); lastSyncOk=Date.now();
    if(allClean())setSync("synced","Synced");
  }).catch(()=>{setSync("error","Not saved");setTimeout(()=>{if(noteDirty.has(id))flushNote(id);},8000);});
}
function createNote(folder,title,html){
  const id="n"+uid();
  N[id]={id,folder:folder||null,title:title||"",html:html||"",pinned:false,archived:false,created:Date.now(),updated:Date.now()};
  UNDO.push({key:"__note",noteId:id,note:null,at:Date.now(),label:"new note"});
  queueNote(id); return id;
}
function deleteNoteForever(id){
  delete N[id]; localSaveNotes();
  if(db)db.doc("notes/"+id).delete().catch(()=>toast("Couldn't delete the note from your account."));
}
let pendingRender=false;
function isEditing(){const a=document.activeElement;return a&&a.closest&&a.closest("#view,#side")&&(/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)||a.isContentEditable);}
function scheduleRender(){if(isEditing()){pendingRender=true;return;}render();}
document.addEventListener("focusout",()=>{if(pendingRender)setTimeout(()=>{if(!isEditing()){pendingRender=false;render();}},0);});

async function connect(){
  let d=null;
  try{d=window.claude&&window.claude.use?await window.claude.use("db"):null;}catch(e){d=null;}
  booting=false;
  if(!d){KEYS.forEach(k=>loaded[k]=true);setSync("local","This device only");if(typeof mindConnect==="function")mindConnect(null);afterLoad();return;}
  db=d; setSync("saving","Loading"); if(typeof mindConnect==="function")mindConnect(d);
  let pending=KEYS.length+1;
  const done=()=>{if(--pending===0){setSync("synced","Synced");lastSyncOk=Date.now();afterLoad();}};
  for(const k of KEYS){
    let first=true;
    db.doc("planner/"+k).onSnapshot(snap=>{
      if(snap.exists&&!dirty.has(k)){
        let body=snap.data();
        if(isObj(body)&&isObj(body.data)&&Object.keys(body).length===1)body=body.data;
        const js=JSON.stringify(body);
        if(js!==lastJson[k]){lastJson[k]=js;S[k]=deepMerge(DEFAULTS[k],JSON.parse(js));localSave();if(!first)scheduleRender();}
      }
      loaded[k]=true;
      if(first){first=false;done();}
    },()=>setSync("error","Sync stopped. Reload the page."));
  }
  let firstN=true;
  db.collection("notes").onSnapshot(snap=>{
    snap.docChanges().forEach(ch=>{
      const id=ch.doc.id; if(noteDirty.has(id))return;
      if(ch.type==="removed")delete N[id]; else N[id]=Object.assign({id},ch.doc.data());
    });
    localSaveNotes();
    if(firstN){firstN=false;done();}else scheduleRender();
  },()=>{if(firstN){firstN=false;done();}});
}

let toastT;
function toast(msg,action){
  const t=document.getElementById("toast"); if(!t)return;
  t.innerHTML=esc(msg)+(action?` <button class="toast-btn" data-act="${action.act}" ${action.data||""}>${esc(action.label)}</button>`:"");
  t.classList.add("show");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("show"),action&&action.ms||(action?6000:2800));
}
const toastUndo=msg=>toast(msg,{act:"undo",label:"Undo"});

/* ---------- plans, logs ---------- */
function getPlan(wk){
  const w=S.plan.weeks;
  if(w[wk])return w[wk];
  const prev=Object.keys(w).filter(k=>k<wk).sort().pop();
  const base=prev?w[prev]:null;
  const modes=base?clone(base.modes||{}):clone((SEASONS[S.prefs.season]||SEASONS.semester).modes);
  const hours=base?clone(base.hours||{}):Object.fromEntries(LANES.map(l=>[l.id,SUGGEST[l.id][modes[l.id]||"maintain"]]));
  return {capacity:base?base.capacity:S.config.capacity,modes,hours};
}
function editPlan(wk,fn,opts){return update("plan",p=>{if(!p.weeks[wk]){const g=clone(getPlan(wk));delete g.days;p.weeks[wk]=g;}fn(p.weeks[wk]);},opts);}
const dayPlan=date=>(((S.plan.weeks[mondayOf(date)]||{}).days||{})[date])||{};
function editDay(date,fn,opts){return editPlan(mondayOf(date),p=>{const days=p.days||(p.days={});const d=days[date]||(days[date]={});fn(d);},opts);}
const blockMin=b=>Math.max(0,toMin(b.end)-toMin(b.start));
function dayBlocks(date){return [...(dayPlan(date).blocks||[])].sort((a,b)=>toMin(a.start)-toMin(b.start));}
function actual(wk,lane){let s=0;for(let i=0;i<7;i++){const d=S.log.days[addDays(wk,i)];if(d&&d[lane])s+=d[lane];}return s;}
function logHours(date,lane,hours){update("log",s=>{const day=s.days[date]||(s.days[date]={});day[lane]=Math.max(0,Math.round(((day[lane]||0)+hours)*10000)/10000);},{render:false,label:"time log"});}
function modeOf(lane,date){return (getPlan(mondayOf(date||today())).modes||{})[lane]||"maintain";}

/* ---------- folders ---------- */
const FOLD=()=>S.spaces.folders;
const fById=id=>id?FOLD().find(f=>f.id===id):null;
const kids=(id,inclArchived)=>FOLD().filter(f=>(f.parent||null)===(id||null)&&(inclArchived||!f.archived)).sort((a,b)=>(a.order||0)-(b.order||0));
function fPath(id){const out=[];let f=fById(id),g=0;while(f&&g++<20){out.unshift(f);f=fById(f.parent);}return out;}
const fRoot=id=>fPath(id)[0]||null;
function laneOf(folderId){const r=fRoot(folderId);return r&&r.lane?r.lane:null;}
function subtree(id){const out=[id];FOLD().forEach(()=>{});const walk=x=>kids(x,true).forEach(k=>{out.push(k.id);walk(k.id);});walk(id);return out;}
const rootForLane=lane=>FOLD().find(f=>!f.parent&&f.lane===lane);
const folderByRef=(kind,ref)=>FOLD().find(f=>f.kind===kind&&f.ref===ref);
function fColor(f){f=typeof f==="string"?fById(f):f;if(!f)return "var(--faint)";if(f.color)return f.color;const l=laneOf(f.id);return l?`var(--${l})`:"var(--faint)";}
function fIcon(f){if(f.icon)return f.icon;if(!f.parent)return "◆";const k=kids(f.id).length;return k?"▸":"●";}
function fLabel(id){const f=fById(id);return f?f.name:"Inbox";}
function fPathLabel(id){return fPath(id).map(f=>f.name).join(" / ");}
/* ---------- activity categories: a short list instead of every folder ---------- */
function findNamed(name,parentId){return FOLD().find(f=>!f.archived&&f.name.toLowerCase()===name.toLowerCase()&&(!parentId||fRoot(f.id)&&fRoot(f.id).id===parentId));}
function catList(){
  const sem=currentSem(), subs=sem?kids(sem.id).filter(f=>f.kind==="course"):[];
  const uni=rootForLane("school"), work=rootForLane("work"), learn=rootForLane("german"), cre=rootForLane("book"), pers=rootForLane("other");
  const germ=folderByRef("german","german"), well=findNamed("Wellness"), res=findNamed("Research library")||findNamed("Research");
  const out=[];
  if(sem||uni)out.push({id:(sem||uni).id,label:"School (general)",group:"School"});
  subs.forEach(f=>out.push({id:f.id,label:f.name,group:"School"}));
  if(germ)out.push({id:germ.id,label:"German",group:"Life"});
  if(cre)out.push({id:cre.id,label:"Creative",group:"Life"});
  out.push({id:well?well.id:"__wellness",label:"Wellness",group:"Life"});
  if(work)out.push({id:work.id,label:"Work",group:"Life"});
  out.push({id:res?res.id:"__research",label:"Research",group:"Life"});
  if(pers)out.push({id:pers.id,label:"Other",group:"Life"});
  return out;
}
function catOf(fid){if(!fid)return null;const cats=catList();const direct=cats.find(c=>c.id===fid);if(direct)return direct;
  const path=fPath(fid).map(f=>f.id).reverse();for(const id of path){const c=cats.find(x=>x.id===id);if(c)return c;}return null;}
function catOptions(sel,opts){
  opts=opts||{}; const cats=catList(), hit=sel&&cats.some(c=>c.id===sel);
  let out=opts.none!=null?`<option value="">${esc(opts.none)}</option>`:"";
  if(sel&&!hit&&fById(sel))out+=`<option value="${sel}" selected>${esc(fLabel(sel))}</option>`;
  ["School","Life"].forEach(g=>{out+=`<optgroup label="${g==="School"?"School":"Everything else"}">${cats.filter(c=>c.group===g).map(c=>`<option value="${c.id}" ${sel===c.id?"selected":""}>${esc(c.label)}</option>`).join("")}</optgroup>`;});
  return out;
}
// Turns a category value into a folder id, creating Wellness / Research the first time they're used
function resolveCat(v){
  if(v==="__wellness"||v==="__research"){
    const name=v==="__wellness"?"Wellness":"Research", parent=v==="__wellness"?rootForLane("other"):rootForLane("german");
    const ex=findNamed(name); if(ex)return ex.id;
    const id="f"+uid(); update("spaces",s=>s.folders.push({id,name,parent:parent?parent.id:null,order:Date.now()}),{noUndo:true,render:false}); return id;
  }
  return v||null;
}
/* free-typed times and durations: "9", "930", "9:30", "9.30", "14h", "2pm", "2:15 pm" */
function parseTimeStr(s){
  s=String(s||"").trim().toLowerCase().replace(/\s+/g,""); if(!s)return null;
  let m=s.match(/^(\d{1,2})(?:[:.h](\d{2})?)?(am|pm)?$/)||s.match(/^(\d{1,2})(\d{2})(am|pm)?$/);
  if(!m)return null; let H=Number(m[1]), M=Number(m[2]||0);
  if(m[3]==="pm"&&H<12)H+=12; if(m[3]==="am"&&H===12)H=0;
  if(H>23||M>59)return null; return H*60+M;
}
// "90", "45m", "1h", "1.5h", "1h30", "4h 30m", "2:15"
function parseDurStr(s){
  s=String(s||"").trim().toLowerCase().replace(/,/g,"."); if(!s)return null;
  let m=s.match(/^(\d+(?:\.\d+)?)$/); if(m)return Math.round(Number(m[1])<=12&&s.includes(".")?Number(m[1])*60:Number(m[1]));
  m=s.match(/^(\d+):(\d{2}):(\d{2})$/); if(m)return Number(m[1])*60+Number(m[2])+Number(m[3])/60;
  m=s.match(/^(\d+):(\d{2})$/); if(m)return Number(m[1])*60+Number(m[2]);
  m=s.match(/^(?:(\d+(?:\.\d+)?)\s*h(?:ours?|rs?)?)?\s*(?:(\d+)\s*(?:m|min|mins|minutes?)?)?$/); if(m&&(m[1]||m[2]))return Math.round((Number(m[1]||0))*60+Number(m[2]||0));
  return null;
}
// Folders grouped by space, no indentation in the visible label (for big focus selects)
function folderOptionsGrouped(sel){
  return kids(null).map(r=>`<optgroup label="${esc(r.name)}"><option value="${r.id}" ${sel===r.id?"selected":""}>${esc(r.name)} (any)</option>${subtree(r.id).slice(1).map(fById).filter(f=>f&&!f.archived&&!fPath(f.id).some(x=>x.archived)).map(f=>`<option value="${f.id}" ${sel===f.id?"selected":""}>${esc(f.name)}</option>`).join("")}</optgroup>`).join("");
}
// All folders flattened depth-first, for selects
function folderOptions(sel,opts){
  opts=opts||{};let out=opts.inbox?`<option value="" ${!sel?"selected":""}>Inbox (unsorted)</option>`:"";
  const walk=(p,d)=>kids(p).forEach(f=>{out+=`<option value="${f.id}" ${sel===f.id?"selected":""}>${"\u00a0\u00a0\u00a0".repeat(d)}${esc(f.name)}</option>`;walk(f.id,d+1);});
  walk(null,0);return out;
}

/* ---------- tasks ---------- */
function taskFolder(t){
  if(t.folder&&fById(t.folder))return t.folder;
  if(t.project){const f=folderByRef("project",t.project);if(f)return f.id;}
  if(t.course){const f=folderByRef("course",t.course);if(f)return f.id;}
  if(t.lane){const r=rootForLane(t.lane);if(r)return r.id;}
  return null;
}
function taskLane(t){const f=taskFolder(t);return (f&&laneOf(f))||t.lane||"other";}
const isInbox=t=>!t.done&&!t.someday&&!taskFolder(t);
const tById=id=>S.tasks.items.find(t=>t.id===id);
// a task lives in its home folder plus any linked folders (t.also), as one shared task
const inFolders=(t,ids)=>ids.has(taskFolder(t))||(t.also||[]).some(f=>ids.has(f)&&fById(f));
function tasksIn(folderId,deep){
  const ids=new Set(deep?subtree(folderId):[folderId]);
  return S.tasks.items.filter(t=>inFolders(t,ids));
}
const taskDur=t=>t.dur||(t.kind==="idea"?0:45);
const depBlocked=t=>t.after&&tById(t.after)&&!tById(t.after).done;
// Lower = more urgent
function taskRank(t,date){
  date=date||today(); let r=50;
  if(t.due){const d=daysBetween(date,t.due);r=Math.min(r,d<0?-5:d);}
  if(t.date&&t.date<=date)r-=6;
  if(t.pin===date)r-=20;
  if(t.prio===1)r-=8; if(t.prio===3)r+=10;
  if(t.postponed)r-=Math.min(6,t.postponed*2);
  return r;
}
function addTask(fields,opts){
  const t=Object.assign({id:"t"+uid(),text:"",done:false,created:today(),createdAt:Date.now(),pin:null},fields);
  if(!t.text)return null;
  if(!t.lane&&t.folder)t.lane=laneOf(t.folder);
  update("tasks",s=>s.items.push(t),Object.assign({label:"new task"},opts||{}));
  return t;
}
function nextRecurDate(rec,from){
  if(!rec)return null;
  if(rec==="daily")return addDays(from,1);
  if(rec==="weekdays"){let d=addDays(from,1);while(dow(d)>4)d=addDays(d,1);return d;}
  if(rec.startsWith("weekly")){const w=Number(rec.split(":")[1]);let d=addDays(from,1);for(let i=0;i<7&&dow(d)!==w;i++)d=addDays(d,1);return d;}
  if(rec==="monthly"){const x=parseD(from);x.setMonth(x.getMonth()+1);return iso(x);}
  return null;
}
function completeTask(id,val){
  update("tasks",s=>{
    const t=s.items.find(x=>x.id===id); if(!t)return;
    t.done=val===undefined?!t.done:val; t.doneAt=t.done?today():null;
    if(t.done&&t.rec){const nd=nextRecurDate(t.rec,t.date||today());if(nd)s.items.push(Object.assign(clone(t),{id:"t"+uid(),done:false,doneAt:null,date:nd,pin:null,created:today(),sub:(t.sub||[]).map(x=>Object.assign({},x,{done:false}))}));t.rec=null;}
  },{label:"task"});
}

/* ---------- courses & semesters ---------- */
const courseById=id=>S.school.courses.find(c=>c.id===id);
function semesterOf(folderId){const p=fPath(folderId);return p.reverse().find(f=>f.kind==="semester")||null;}
function semInfo(semFolder){const m=(semFolder&&semFolder.meta)||{};return {start:m.start||SEM_DEFAULT.start,weeks:m.weeks||SEM_DEFAULT.weeks,examStart:m.examStart||SEM_DEFAULT.examStart,examEnd:m.examEnd||SEM_DEFAULT.examEnd};}
const currentSem=()=>FOLD().find(f=>f.kind==="semester"&&!f.archived&&(f.meta||{}).start&&semWeekOf(today(),semInfo(f))>=1&&semWeekOf(today(),semInfo(f))<=semInfo(f).weeks+6)||FOLD().find(f=>f.kind==="semester"&&!f.archived);
const semWeekOf=(date,si)=>Math.floor(daysBetween(si.start,mondayOf(date))/7)+1;
function semWeekNow(){const si=semInfo(currentSem());return Math.min(si.weeks,Math.max(1,semWeekOf(today(),si)));}
function weekLabel(wk){
  const si=semInfo(currentSem()), n=semWeekOf(wk,si), end=addDays(wk,6), range=`${fmt(wk)} – ${fmt(end)}`;
  if(n>=1&&n<=si.weeks)return `S${n} · ${range}`;
  if(end>=si.examStart&&wk<=si.examEnd)return `Exams · ${range}`;
  return range;
}
function homework(n){
  const w=S.school.weeks["S"+n]||{}, out=[];
  S.school.courses.forEach(c=>((w[c.id]||{}).items||[]).forEach(i=>out.push({key:"S"+n,n,c,i})));
  return out;
}
function allHomework(){let out=[];for(let k=1;k<=20;k++)out=out.concat(homework(k));return out;}
function openHomework(courseId){const cur=semWeekNow();return allHomework().filter(x=>!x.i.done&&x.n<=cur&&(!courseId||x.c.id===courseId));}
function courseOfFolder(fid){const f=fById(fid);return f&&f.kind==="course"?courseById(f.ref):null;}
function courseIdForFolder(fid){const p=fPath(fid).reverse().find(f=>f.kind==="course");return p?p.ref:null;}

/* ---------- deadlines (all sources) ---------- */
function allDeadlines(opts){
  opts=opts||{}; const out=[];
  S.school.deadlines.forEach(d=>{const f=folderByRef("course",d.course);out.push({src:"dl",id:d.id,date:d.date,title:d.name,type:d.type||"",folder:f?f.id:(currentSem()||{}).id,done:!!d.done,official:true});});
  S.deadlines.items.forEach(d=>out.push({src:"gdl",id:d.id,date:d.date,title:d.title,type:d.type||"",folder:d.folder||((rootForLane(d.lane)||{}).id),done:!!d.done,official:true}));
  S.work.projects.forEach(p=>{if(p.due&&p.status!=="Done"){const f=folderByRef("project",p.id);out.push({src:"proj",id:p.id,date:p.due,title:p.name+" due",type:"Milestone",folder:f&&f.id,done:!!p.dueMet,official:true});}});
  S.tasks.items.forEach(t=>{if(t.due&&!t.someday)out.push({src:"task",id:t.id,date:t.due,title:t.text,type:"Task",folder:taskFolder(t),done:!!t.done,official:false});});
  S.goals.items.forEach(g=>{if(g.target)out.push({src:"goal",id:g.id,date:g.target,title:g.title,type:"Goal",folder:g.folder,done:!!g.done,official:false});
    (g.milestones||[]).forEach(m=>{if(m.date)out.push({src:"gms",id:g.id+"|"+m.id,date:m.date,title:m.text,type:"Milestone",folder:g.folder,done:!!m.done,official:false});});});
  S.german.milestones.forEach(m=>{if(m.target)out.push({src:"ms",id:m.id,date:m.target,title:"German "+m.label,type:"Milestone",folder:(folderByRef("german","german")||{}).id,done:!!m.done,official:false});});
  return out.filter(d=>opts.done||!d.done).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0);
}
function markDeadline(src,id,val){
  const v=val===undefined?true:val;
  if(src==="dl")update("school",s=>{const x=s.deadlines.find(i=>i.id===id);if(x)x.done=v;},{label:"deadline"});
  else if(src==="gdl")update("deadlines",s=>{const x=s.items.find(i=>i.id===id);if(x)x.done=v;},{label:"deadline"});
  else if(src==="proj")update("work",s=>{const x=s.projects.find(i=>i.id===id);if(x)x.dueMet=v;},{label:"deadline"});
  else if(src==="task")completeTask(id,v);
  else if(src==="ms")update("german",s=>{const m=s.milestones.find(x=>x.id===id);if(m)m.done=v;});
  else if(src==="goal")update("goals",s=>{const g=s.items.find(x=>x.id===id);if(g)g.done=v;});
  else if(src==="gms"){const [gid,mid]=id.split("|");update("goals",s=>{const g=s.items.find(x=>x.id===gid);const m=g&&(g.milestones||[]).find(x=>x.id===mid);if(m)m.done=v;});}
}

/* ---------- materials, recents ---------- */
function materialsIn(folderId,deep){const ids=new Set(deep?subtree(folderId):[folderId]);return S.materials.items.filter(m=>ids.has(m.folder)&&!m.archived);}
// Quick access: any material can be pinned for fast access; learning platforms are on by default
const isQuick=m=>m.quick!==undefined?!!m.quick:m.type==="platform";
function quickLinks(fid){return S.materials.items.filter(m=>m.folder===fid&&!m.archived&&isQuick(m)&&safeUrl(m.url)).sort((a,b)=>(a.qorder||0)-(b.qorder||0));}
// nearest folder up the path that has quick links (used for sessions, headers, focus)
function platformsFor(folderId){for(const f of fPath(folderId).reverse()){const q=quickLinks(f.id);if(q.length)return q;}return [];}
function inferType(url){
  if(/claude\.ai\/(code\/)?artifact/.test(url))return "artifact";
  if(/notion\.(so|site)|app\.notion\.com/.test(url))return "notion";
  if(/docs\.google|drive\.google/.test(url))return "doc";
  if(/youtube\.com|youtu\.be|vimeo/.test(url))return "video";
  if(/\.pdf(\?|$)/i.test(url))return "pdf";
  if(/doi\.org|arxiv|scholar|pubmed|ssrn|jstor/.test(url))return "paper";
  return "link";
}
function touchRecent(type,id){
  const r=S.prefs.recent||[];
  if(r[0]&&r[0].type===type&&r[0].id===id)return;
  const next=[{type,id,at:Date.now()}].concat(r.filter(x=>!(x.type===type&&x.id===id))).slice(0,12);
  if(booting||(db&&!loaded.prefs))return;
  S.prefs.recent=next; markDirty("prefs");
}

/* ---------- default structure (used only when no saved structure exists) ---------- */
function buildDefaultSpaces(){
  const F=[]; let o=0;
  const add=(id,name,parent,extra)=>{F.push(Object.assign({id,name,parent:parent||null,order:o++},extra||{}));return id;};
  add("sp-uni","University",null,{lane:"school",kind:"space"});
  add("sem-f26","Fall Semester 2026","sp-uni",{kind:"semester",meta:clone(SEM_DEFAULT)});
  S.school.courses.forEach(c=>add("c-"+c.id,c.name,"sem-f26",{kind:"course",ref:c.id,meta:{code:c.code||""}}));
  add("f-uni-other","Other modules","sem-f26");
  add("sem-s27","Spring Semester 2027","sp-uni",{kind:"semester",meta:{start:"",weeks:14,examStart:"",examEnd:""}});
  add("f-intl","International Experience","sp-uni");
  add("f-ects","ECTS tracker","f-intl"); add("f-summer","Summer schools","f-intl"); add("f-exchange","Exchange semester","f-intl");
  add("f-acres","Academic resources","sp-uni");
  add("sp-car","Career & Business",null,{lane:"work",kind:"space"});
  add("f-tvp","The Value Paradox","sp-car");
  add("f-seenas","SeenAs","sp-car");
  S.work.projects.forEach(p=>add("p-"+p.id,p.name,"f-seenas",{kind:"project",ref:p.id}));
  ["Portfolio","Job applications","Internships","Professional development","Networking and events","Business ideas"].forEach((n,i)=>add("f-car"+i,n,"sp-car"));
  add("sp-learn","Learning",null,{lane:"german",kind:"space"});
  add("f-german","German","sp-learn",{kind:"german",ref:"german"});
  ["The Commonplace","Independent courses","Reading list","Research library","Other languages"].forEach((n,i)=>add("f-lrn"+i,n,"sp-learn"));
  add("sp-create","Creative",null,{lane:"book",kind:"space"});
  add("f-novel","Novel","sp-create",{kind:"book",ref:"book"});
  ["Music","Songwriting","Creative ideas"].forEach((n,i)=>add("f-cr"+i,n,"sp-create"));
  add("sp-pers","Personal",null,{lane:"other",kind:"space"});
  ["Appointments","Documents","Finances","Applications","Travel","Purchases","Errands","Personal projects"].forEach((n,i)=>add("f-per"+i,n,"sp-pers"));
  return {folders:F};
}
