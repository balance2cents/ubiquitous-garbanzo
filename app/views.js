"use strict";
/* Four Lanes — views part 1: shared bits, sidebar, workspaces, tasks, notes, materials, inbox */

// Handler registries, filled by each view file and wired in main.js
const ACT={}, CH={}, INP={}, KEY={};

/* ---------- small shared components ---------- */
const chip=(fid,extra)=>fid&&fById(fid)?`<button class="chip" style="--c:${fColor(fid)}" data-act="go-folder" data-id="${fid}" title="${esc(fPathLabel(fid))}">${esc(fLabel(fid))}</button>`:`<span class="chip" style="--c:var(--faint)">${extra||"Inbox"}</span>`;
const laneDot=lane=>`<span class="dot" style="background:var(--${lane||"other"})"></span>`;
const sec=(title,body,opts)=>{opts=opts||{};if(!body&&!opts.always)return "";return `<section class="sec ${opts.cls||""}">${title?`<div class="sec-h"><h3>${title}</h3>${opts.right||""}</div>`:""}${body||`<p class="empty">${opts.empty||""}</p>`}</section>`;};
const seg=(items,val,act,extra)=>`<div class="seg" role="group">${items.map(([v,l])=>`<button data-act="${act}" data-v="${v}" aria-pressed="${String(v)===String(val)}" ${extra||""}>${l}</button>`).join("")}</div>`;
const bar=(v,max,c)=>`<div class="bar"><span style="width:${Math.max(0,Math.min(100,max?v/max*100:0))}%;background:${c||"var(--ink)"}"></span></div>`;
const aiTag=`<span class="tag-ai" title="Uses Claude on your account">AI</span>`;
const ruleTag=`<span class="tag-rule" title="Rule-based, works without AI">auto</span>`;
function relTime(ms){if(!ms)return "never";const s=(Date.now()-ms)/1000;if(s<60)return "just now";if(s<3600)return Math.round(s/60)+" min ago";if(s<86400)return Math.round(s/3600)+" h ago";return new Date(ms).toLocaleDateString("en-GB",{day:"numeric",month:"short"});}
function go(route){ui.route=route;ui.menu=null;ui.sideOpen=false;if(route.view==="folder")touchRecent("folder",route.id);saveUi();render();const v=document.getElementById("view");if(v)v.scrollTop=0;window.scrollTo(0,0);}
ACT["go"]=el=>go({view:el.dataset.v});
ACT["go-folder"]=el=>go({view:"folder",id:el.dataset.id,tab:el.dataset.tab||"overview"});
ACT["close-menu"]=()=>{ui.menu=null;render();};

/* ---------- task rows ---------- */
const RECUR=[["","Doesn't repeat"],["daily","Every day"],["weekdays","Weekdays"],["weekly","Weekly"],["monthly","Monthly"]];
function recLabel(r){if(!r)return "";if(r.startsWith("weekly"))return "every "+DOW[Number(r.split(":")[1])||0];return {daily:"daily",weekdays:"weekdays",monthly:"monthly"}[r]||r;}
function taskRow(t,o){
  o=o||{}; const open=ui.openTask===t.id, f=taskFolder(t), late=t.due&&t.due<today()&&!t.done;
  const subs=t.sub||[], subDone=subs.filter(s=>s.done).length;
  const meta=[];
  if(t.date)meta.push(`<span class="m ${t.date<today()&&!t.done?"late":""}">${t.date===today()?"Today":fmtLong(t.date)}</span>`);
  if(t.due)meta.push(`<span class="m ${late?"late":""}">⚑ ${fmt(t.due)}</span>`);
  if(t.dur)meta.push(`<span class="m">${hm(t.dur)}</span>`);
  if(t.rec)meta.push(`<span class="m">↻ ${recLabel(t.rec)}</span>`);
  if(subs.length)meta.push(`<span class="m">${subDone}/${subs.length}</span>`);
  if(t.prio===1)meta.push(`<span class="m hi">High</span>`);
  (t.also||[]).filter(x=>fById(x)&&x!==taskFolder(t)&&!(ui.route.view==="folder"&&ui.route.id===x)).forEach(x=>meta.push(`<button class="chip also" style="--c:${fColor(x)}" data-act="go-folder" data-id="${x}" title="Also in ${esc(fPathLabel(x))}">+ ${esc(fLabel(x))}</button>`));
  if(depBlocked(t))meta.push(`<span class="m">waits on “${esc(tById(t.after).text.slice(0,24))}”</span>`);
  if(t.status==="waiting")meta.push(`<span class="m">Waiting</span>`);
  if(o.age)meta.push(`<span class="m age">added ${ageLabel(itemTime(t))}</span>`);
  return `<div class="task ${t.done?"done":""} ${open?"open":""}" data-tid="${t.id}" draggable="${o.drag?"true":"false"}">
    <button class="ck ${t.done?"on":""}" data-act="task-toggle" data-id="${t.id}" aria-label="${t.done?"Mark not done":"Complete"}"></button>
    <div class="task-main">
      <input class="ghost task-t" value="${esc(t.text)}" data-ch="task-text" data-id="${t.id}" aria-label="Task title">
      <div class="task-meta">${o.folder!==false&&f?chip(f):""}${meta.join("")}</div>
    </div>
    <button class="ib" data-act="task-open" data-id="${t.id}" aria-label="Details" title="Details">${open?"▾":"⋯"}</button>
    ${open?taskDetail(t):""}
  </div>`;
}
function taskDetail(t){
  const subs=t.sub||[];
  const deps=S.tasks.items.filter(x=>!x.done&&x.id!==t.id&&taskFolder(x)===taskFolder(t)).slice(0,40);
  const rec=t.rec&&t.rec.startsWith("weekly")?"weekly":t.rec||"";
  return `<div class="task-detail">
    <div class="grid2">
      <label>Scheduled<input type="date" value="${t.date||""}" data-ch="task-f" data-f="date" data-id="${t.id}"></label>
      <label>Deadline<input type="date" value="${t.due||""}" data-ch="task-f" data-f="due" data-id="${t.id}"></label>
      <label>Duration<input class="tm" value="${t.dur?hm(t.dur):""}" placeholder="e.g. 45 or 1h30" data-ch="task-f" data-f="dur" data-id="${t.id}"></label>
      <label>Priority<select data-ch="task-f" data-f="prio" data-id="${t.id}"><option value="">Normal</option><option value="1" ${t.prio===1?"selected":""}>High</option><option value="3" ${t.prio===3?"selected":""}>Low</option></select></label>
      <label>Repeats<select data-ch="task-f" data-f="rec" data-id="${t.id}">${RECUR.map(([v,l])=>`<option value="${v}" ${rec===v?"selected":""}>${l}</option>`).join("")}</select></label>
      <label>After<select data-ch="task-f" data-f="after" data-id="${t.id}"><option value="">No dependency</option>${deps.map(d=>`<option value="${d.id}" ${t.after===d.id?"selected":""}>${esc(d.text.slice(0,50))}</option>`).join("")}</select></label>
      <label>Type<select data-ch="task-f" data-f="folder" data-id="${t.id}">${catOptions(taskFolder(t),{none:"Inbox (unsorted)"})}</select></label>
      <label>Time<input class="tm" value="${(()=>{const b=t.date&&dayBlocks(t.date).find(x=>x.taskId===t.id);return b?b.start:"";})()}" placeholder="e.g. 9:30 or 2pm" data-ch="task-time" data-id="${t.id}"></label>
      <label>Status<select data-ch="task-f" data-f="status" data-id="${t.id}"><option value="">Open</option><option value="waiting" ${t.status==="waiting"?"selected":""}>Waiting</option></select></label>
    </div>
    <div class="also-ed"><span class="pq-l">Also shows in</span>${(t.also||[]).filter(x=>fById(x)).map(x=>`<span class="chip" style="--c:${fColor(x)}">${esc(fLabel(x))}<button class="ib xs" data-act="also-del" data-id="${t.id}" data-f="${x}" aria-label="Remove from ${esc(fLabel(x))}">×</button></span>`).join("")}<select class="sm" data-ch="also-add" data-id="${t.id}" aria-label="Also show in another folder"><option value="">+ another folder…</option>${folderOptions(null)}</select></div>
    <label>Notes<textarea rows="2" data-ch="task-f" data-f="notes" data-id="${t.id}" placeholder="Anything useful">${esc(t.notes||"")}</textarea></label>
    <label>Linked resource<input type="url" value="${esc(t.link||"")}" placeholder="https://…" data-ch="task-f" data-f="link" data-id="${t.id}"></label>
    ${t.link&&safeUrl(t.link)?`<a class="lnk" href="${esc(safeUrl(t.link))}" target="_blank" rel="noopener">Open resource ↗</a>`:""}
    <div class="subs">${subs.map(s=>`<div class="sub"><button class="ck sm ${s.done?"on":""}" data-act="sub-toggle" data-id="${t.id}" data-s="${s.id}"></button><input class="ghost" value="${esc(s.text)}" data-ch="sub-text" data-id="${t.id}" data-s="${s.id}"><button class="ib" data-act="sub-del" data-id="${t.id}" data-s="${s.id}" aria-label="Remove">×</button></div>`).join("")}
      <input class="ghost add" placeholder="+ Subtask" data-enter="sub-add" data-id="${t.id}" data-fk="sub-${t.id}"></div>
    <div class="row-btns">
      <button class="btn sm" data-act="task-today" data-id="${t.id}">${t.pin===today()?"Remove from today's 3":"Add to today's 3"}</button>
      <button class="btn sm" data-act="task-someday" data-id="${t.id}">${t.someday?"Back to active":"Someday"}</button>
      <button class="btn sm danger" data-act="task-del" data-id="${t.id}">Delete</button>
    </div>
  </div>`;
}
const updTask=(id,fn,label)=>update("tasks",s=>{const t=s.items.find(x=>x.id===id);if(t)fn(t);},{label:label||"task",coalesce:true});
ACT["task-toggle"]=el=>{const t=tById(el.dataset.id);completeTask(el.dataset.id);if(t&&!t.done===false){} };
ACT["task-open"]=el=>{ui.openTask=ui.openTask===el.dataset.id?null:el.dataset.id;render();};
CH["task-text"]=el=>{const v=el.value.trim();if(!v){el.value=(tById(el.dataset.id)||{}).text||"";return;}updTask(el.dataset.id,t=>t.text=v);};
CH["task-f"]=el=>{const f=el.dataset.f;let v=el.value;
  updTask(el.dataset.id,t=>{
    if(f==="dur")v=v?Math.max(5,parseDurStr(v)||45):null; if(f==="prio")v=v?Number(v):null;
    if(f==="rec"&&v==="weekly")v="weekly:"+dow(t.date||today());
    if(f==="folder"){v=resolveCat(v);t.folder=v||null;t.lane=v?laneOf(v):t.lane;if(!v){t.project=null;t.course=null;t.lane=null;}return;}
    t[f]=v||null;
  });};
CH["also-add"]=el=>{const f=el.value;if(!f)return;const t=tById(el.dataset.id);if(!t)return;if(f===taskFolder(t)){toast("That's already its main folder.");return render();}
  updTask(t.id,x=>{x.also=[...new Set([...(x.also||[]),f])];},"link folder");toastUndo(`Now also in ${fLabel(f)}. Same task, synced in both.`);};
ACT["also-del"]=el=>updTask(el.dataset.id,x=>{x.also=(x.also||[]).filter(f=>f!==el.dataset.f);},"unlink folder");
CH["task-time"]=el=>{const t=tById(el.dataset.id);if(!t)return;const date=t.date||today(),cur=dayBlocks(date).find(x=>x.taskId===t.id);
  if(!el.value.trim()){if(cur){editDay(date,d=>{d.blocks=(d.blocks||[]).filter(x=>x.id!==cur.id);},{label:"task time"});}return;}
  const st=parseTimeStr(el.value);if(st==null){toast("Couldn't read that time. Try 9:30, 930 or 2pm.");return;}
  const dur=cur?blockMin(cur):taskDur(t)||45; batchUndo(["plan","tasks"],"task time");
  editDay(date,d=>{const bl=d.blocks||(d.blocks=[]);const b=bl.find(x=>x.taskId===t.id);if(b){b.start=minTo(st);b.end=minTo(st+dur);b.gen=false;}else bl.push({id:"b"+uid(),lane:taskLane(t),folder:taskFolder(t),sub:taskFolder(t)?courseIdForFolder(taskFolder(t)):null,taskId:t.id,start:minTo(st),end:minTo(st+dur),label:t.text});},{noUndo:true,render:false});
  update("tasks",s=>{const x=s.items.find(y=>y.id===t.id);if(x)x.date=date;},{noUndo:true});
  toastUndo(`Scheduled ${date===today()?"today":fmtLong(date)} at ${minTo(st)}.`);};
CH["sub-text"]=el=>updTask(el.dataset.id,t=>{const s=(t.sub||[]).find(x=>x.id===el.dataset.s);if(s)s.text=el.value;});
ACT["sub-toggle"]=el=>updTask(el.dataset.id,t=>{const s=(t.sub||[]).find(x=>x.id===el.dataset.s);if(s)s.done=!s.done;});
ACT["sub-del"]=el=>updTask(el.dataset.id,t=>{t.sub=(t.sub||[]).filter(x=>x.id!==el.dataset.s);});
KEY["sub-add"]=el=>{const v=el.value.trim();if(!v)return;updTask(el.dataset.id,t=>{(t.sub||(t.sub=[])).push({id:uid(),text:v,done:false});});};
ACT["task-today"]=el=>{const t=tById(el.dataset.id);if(!t)return;const on=t.pin===today();
  if(!on&&S.tasks.items.filter(x=>x.pin===today()&&!x.done).length>=3){toast("Three is the limit. Finish or remove one first.");return;}
  updTask(t.id,x=>x.pin=on?null:today());};
ACT["task-someday"]=el=>updTask(el.dataset.id,t=>{t.someday=!t.someday;t.inbox=false;if(t.someday){t.date=null;t.pin=null;}});
ACT["task-del"]=el=>{update("tasks",s=>{s.items=s.items.filter(x=>x.id!==el.dataset.id);},{label:"delete task"});ui.openTask=null;toastUndo("Task deleted.");};

/* ---------- sidebar ---------- */
function openCount(fid){const ids=new Set(subtree(fid));return S.tasks.items.filter(t=>!t.done&&!t.someday&&t.kind!=="idea"&&inFolders(t,ids)).length;}
function treeRow(f,depth){
  const ch=kids(f.id), exp=!!ui.expanded[f.id], act=ui.route.view==="folder"&&ui.route.id===f.id;
  const n=openCount(f.id), renaming=ui.renaming===f.id;
  let html=`<div class="tr ${act?"act":""}" style="--d:${depth}" draggable="true" data-fid="${f.id}">
    ${ch.length?`<button class="tw" data-act="tree-toggle" data-id="${f.id}" aria-label="${exp?"Collapse":"Expand"}" aria-expanded="${exp}">${exp?"▾":"▸"}</button>`:`<span class="tw"></span>`}
    ${renaming?`<input class="ren" value="${esc(f.name)}" data-enter="rename-save" data-ch="rename-save" data-id="${f.id}" data-fk="ren-${f.id}">`
      :`<button class="tl" data-act="go-folder" data-id="${f.id}">${depth===0&&!f.icon?`<span class="fi top">${ic("folder")}</span>`:`<span class="fi" style="color:${fColor(f)}">${esc(f.icon||"●")}</span>`}<span class="fn">${esc(f.name)}</span>${n?`<span class="cnt">${n}</span>`:""}</button>`}
    ${!renaming?quickLinks(f.id).slice(0,1).map(p=>`<a class="ib plat-ib" href="${esc(safeUrl(p.url))}" target="_blank" rel="noopener" data-act="mat-open" data-id="${p.id}" title="Open ${esc(p.title)}" aria-label="Open ${esc(p.title)}">◎</a>`).join(""):""}
    <button class="ib more" data-act="menu" data-id="${f.id}" aria-label="Folder options">⋯</button>
  </div>`;
  if(ui.menu===f.id)html+=folderMenu(f);
  if(exp)ch.forEach(c=>html+=treeRow(c,depth+1));
  return html;
}
function folderMenu(f){
  return `<div class="fmenu" role="menu">
    <button data-act="f-rename" data-id="${f.id}">Rename</button>
    <button data-act="f-new" data-id="${f.id}">New subfolder</button>
    <button data-act="f-pin" data-id="${f.id}">${f.pinned?"Unpin":"Pin"}</button>
    <button data-act="f-dup" data-id="${f.id}">Duplicate</button>
    <label>Move to<select data-ch="f-move" data-id="${f.id}"><option value="">—</option><option value="__top">Top level</option>${folderOptions(null).replace(new RegExp(`<option value="(${subtree(f.id).join("|")})"[^>]*>[^<]*</option>`,"g"),"")}</select></label>
    <div class="swatches">${ICONS.map(i=>`<button class="sw" data-act="f-icon" data-id="${f.id}" data-v="${esc(i)}" aria-label="Icon ${esc(i)}">${esc(i)}</button>`).join("")}</div>
    <div class="swatches">${COLORS.map(c=>`<button class="sw col" data-act="f-color" data-id="${f.id}" data-v="${c}" style="background:${c||"var(--"+(laneOf(f.id)||"other")+")"}" aria-label="${c?"Color":"Default color"}"></button>`).join("")}</div>
    <button data-act="f-archive" data-id="${f.id}">Archive</button>
    <button class="danger" data-act="f-delete" data-id="${f.id}">Delete…</button>
  </div>`;
}
ACT["side-open"]=()=>{ui.sideOpen=true;render();};
ACT["side-close"]=()=>{ui.sideOpen=false;render();};
ACT["tree-toggle"]=el=>{ui.expanded[el.dataset.id]=!ui.expanded[el.dataset.id];saveUi();render();};
ACT["menu"]=el=>{ui.menu=ui.menu===el.dataset.id?null:el.dataset.id;render();};
ACT["f-rename"]=el=>{ui.renaming=el.dataset.id;ui.menu=null;render();};
function renameSave(el){if(ui.renaming!==el.dataset.id)return;const v=el.value.trim();ui.renaming=null;if(v)update("spaces",s=>{const f=s.folders.find(x=>x.id===el.dataset.id);if(f)f.name=v;},{label:"rename"});else render();}
KEY["rename-save"]=renameSave; CH["rename-save"]=renameSave;
ACT["f-new"]=el=>{const parent=el.dataset.id||null;const id="f"+uid();
  update("spaces",s=>{s.folders.push({id,name:"New folder",parent,order:Date.now()});},{label:"new folder",render:false});
  if(parent)ui.expanded[parent]=true; ui.renaming=id; ui.menu=null; saveUi(); render();};
ACT["f-pin"]=el=>{update("spaces",s=>{const f=s.folders.find(x=>x.id===el.dataset.id);if(f)f.pinned=!f.pinned;},{label:"pin"});ui.menu=null;};
ACT["f-icon"]=el=>update("spaces",s=>{const f=s.folders.find(x=>x.id===el.dataset.id);if(f)f.icon=el.dataset.v;},{label:"icon"});
ACT["f-color"]=el=>update("spaces",s=>{const f=s.folders.find(x=>x.id===el.dataset.id);if(f)f.color=el.dataset.v||null;},{label:"color"});
ACT["f-archive"]=el=>{const id=el.dataset.id;update("spaces",s=>{const f=s.folders.find(x=>x.id===id);if(f)f.archived=true;},{label:"archive folder"});ui.menu=null;if(ui.route.id===id)go({view:"today"});toastUndo("Folder archived. It's in Archive.");};
ACT["f-dup"]=el=>{const src=fById(el.dataset.id);if(!src)return;const map={};
  update("spaces",s=>{subtree(src.id).forEach(oid=>{const o=s.folders.find(x=>x.id===oid);const n=clone(o);n.id="f"+uid();map[oid]=n.id;n.parent=oid===src.id?o.parent:map[o.parent];if(oid===src.id)n.name=o.name+" (copy)";delete n.ref;if(n.kind==="course"||n.kind==="project"||n.kind==="german"||n.kind==="book")delete n.kind;n.pinned=false;n.order=(o.order||0)+.5;s.folders.push(n);});},{label:"duplicate"});
  ui.menu=null;toastUndo("Duplicated the folder structure (without its tasks).");};
CH["f-move"]=el=>{const id=el.dataset.id,v=el.value;if(!v)return;moveFolder(id,v==="__top"?null:v);};
function moveFolder(id,parent,beforeId){
  if(parent&&subtree(id).includes(parent)){toast("Can't move a folder inside itself.");return;}
  update("spaces",s=>{const f=s.folders.find(x=>x.id===id);if(!f)return;f.parent=parent||null;
    const sib=s.folders.filter(x=>(x.parent||null)===(parent||null)&&x.id!==id&&!x.archived).sort((a,b)=>(a.order||0)-(b.order||0));
    let i=beforeId?sib.findIndex(x=>x.id===beforeId):sib.length; if(i<0)i=sib.length; sib.splice(i,0,f); sib.forEach((x,k)=>x.order=k);
    if(!parent&&!f.lane){/* new top-level spaces have no lane: tasks count as Personal */}
  },{label:"move folder"});
  if(parent)ui.expanded[parent]=true; ui.menu=null; saveUi(); render();
}
ACT["f-delete"]=el=>{const id=el.dataset.id, f=fById(id); if(!f)return;
  const ids=new Set(subtree(id)), nT=S.tasks.items.filter(t=>ids.has(taskFolder(t))&&!t.done).length, nN=Object.values(N).filter(n=>ids.has(n.folder)).length, nM=S.materials.items.filter(m=>ids.has(m.folder)).length;
  if(f.kind==="course"||f.kind==="german"||f.kind==="book"||f.kind==="project"){toast("This folder holds built-in data (course, German, novel or project). Archive it instead.");return;}
  const what=[nT&&plural(nT,"open task"),nN&&plural(nN,"note"),nM&&plural(nM,"material"),ids.size>1&&plural(ids.size-1,"subfolder")].filter(Boolean).join(", ");
  confirmBox(`Delete “${f.name}”?`,what?`It contains ${what}. Tasks and notes move to the Inbox; subfolders are deleted. You can undo right after.`:"It's empty.","Delete",()=>{
    batchUndo(["spaces","tasks","materials"],"delete folder");
    update("tasks",s=>s.items.forEach(t=>{if(t.also)t.also=t.also.filter(f=>!ids.has(f));if(ids.has(taskFolder(t))){t.folder=null;t.project=null;t.course=null;t.lane=null;}}),{noUndo:true,render:false});
    update("materials",s=>{s.items=s.items.filter(m=>!ids.has(m.folder));},{noUndo:true,render:false});
    Object.values(N).forEach(n=>{if(ids.has(n.folder))saveNote(n.id,{folder:null},{noUndo:true});});
    update("spaces",s=>{s.folders=s.folders.filter(x=>!ids.has(x.id));},{noUndo:true});
    if(ui.route.id&&ids.has(ui.route.id))go({view:"today"});
    toastUndo("Folder deleted.");
  });};

/* ---------- confirm dialog ---------- */
let confirmCb=null;
function confirmBox(title,body,okLabel,cb){confirmCb=cb;const d=document.getElementById("confirm");d.innerHTML=`<div class="cbox" role="alertdialog" aria-modal="true"><h3>${esc(title)}</h3><p>${esc(body)}</p><div class="row-btns end"><button class="btn" data-act="confirm-no">Cancel</button><button class="btn primary danger" data-act="confirm-yes">${esc(okLabel)}</button></div></div>`;d.hidden=false;d.querySelector("[data-act=confirm-yes]").focus();}
ACT["confirm-no"]=()=>{confirmCb=null;document.getElementById("confirm").hidden=true;};
ACT["confirm-yes"]=()=>{const cb=confirmCb;confirmCb=null;document.getElementById("confirm").hidden=true;if(cb)cb();};

/* ---------- workspace ---------- */
function crumbs(id){return fPath(id).map((f,i,a)=>i===a.length-1?`<span>${esc(f.name)}</span>`:`<button data-act="go-folder" data-id="${f.id}">${esc(f.name)}</button>`).join(`<span class="sep">/</span>`);}
function viewFolder(){
  const f=fById(ui.route.id); if(!f||f.archived)return `<div class="page"><p class="empty">This folder doesn't exist anymore. <button class="lnk" data-act="go" data-v="today">Go to Today</button></p></div>`;
  const tab=ui.route.tab||"overview", ids=new Set(subtree(f.id));
  const nTask=S.tasks.items.filter(t=>!t.done&&!t.someday&&inFolders(t,ids)).length;
  const nNote=Object.values(N).filter(n=>!n.archived&&ids.has(n.folder)).length, nMat=materialsIn(f.id,true).length;
  const plats=platformsFor(f.id);
  const tabs=[["overview","Overview"],["tasks","Tasks"+(nTask?` <small>${nTask}</small>`:"")],["notes","Notes"+(nNote?` <small>${nNote}</small>`:"")],["materials","Materials"+(nMat?` <small>${nMat}</small>`:"")]];
  if(f.kind==="book"){tabs.splice(1,0,["palimpsest","Palimpsest"]);if(tab==="palimpsest")return viewNovelDesk(f,tabs);}
  const nOpen=S.tasks.items.filter(t=>!t.done&&!t.someday&&t.kind!=="idea"&&inFolders(t,ids)).length, nextDl=allDeadlines().find(d=>d.folder&&ids.has(d.folder)&&d.date>=today());
  return `<div class="page ws">
    <div class="crumbs">${crumbs(f.id)}</div>
    <header class="hero ws-hero"><div class="ws-h">
      <button class="ws-icon" style="color:${fColor(f)}" data-act="menu-inline" data-id="${f.id}" title="Icon and color">${f.icon?esc(f.icon):ic("folder")}</button>
      <input class="ws-title" value="${esc(f.name)}" data-ch="ws-rename" data-id="${f.id}" aria-label="Folder name"></div>
      <div class="hero-r"><button class="lnk-btn" data-act="core-open" data-key="f-${f.id}" title="Why this matters to you">${typeof M!=="undefined"&&M.C["f-"+f.id]?"♡ Emotional core":"♡ Why it matters"}</button><button class="lnk-btn" data-act="stuck-open" data-folder="${f.id}">I'm stuck</button><button class="lnk-btn" data-act="f-pin" data-id="${f.id}">${f.pinned?"★ Pinned":"☆ Pin"}</button></div></header>
    ${ui.menu==="inline-"+f.id?`<div class="inline-menu">${folderMenu(f)}</div>`:""}
    ${pageBanner(`<span class="eyebrow">${esc(fPath(f.id).length>1?fRoot(f.id).name:"Space")}</span>
      <span class="bsub">${nOpen?plural(nOpen,"open task"):"No open tasks"}${nextDl?` · next: <b>${esc(nextDl.title.length>40?nextDl.title.slice(0,40)+"…":nextDl.title)}</b> ${fmt(nextDl.date)}`:""}</span>
      <div class="ws-tabs">${tabSeg(tabs,tab,"ws-tab")}${plats.map(p=>`<a class="btn sm plat" href="${esc(safeUrl(p.url))}" target="_blank" rel="noopener" data-act="mat-open" data-id="${p.id}">◎ ${esc(p.title)} ↗</a>`).join("")}</div>`,"ws-banner")}
    <div class="tab-body">${tab==="tasks"?wsTasks(f):tab==="notes"?wsNotes(f):tab==="materials"?wsMaterials(f):wsOverview(f)}</div>
  </div>`;
}
ACT["menu-inline"]=el=>{ui.menu=ui.menu==="inline-"+el.dataset.id?null:"inline-"+el.dataset.id;render();};
ACT["ws-tab"]=el=>{ui.route=Object.assign({},ui.route,{tab:el.dataset.v});saveUi();render();};
CH["ws-rename"]=el=>{const v=el.value.trim();if(!v)return render();update("spaces",s=>{const f=s.folders.find(x=>x.id===el.dataset.id);if(f)f.name=v;},{label:"rename"});};

function wsOverview(f){
  const ids=new Set(subtree(f.id)), parts=[];
  const lane=laneOf(f.id);
  if(!f.parent&&lane)parts.push(widgetLane(f,lane));
  if(f.kind==="semester")parts.push(widgetSemester(f));
  if(f.kind==="semester"||f.kind==="course")parts.push(prepWidget(new Set(subtree(f.id))));
  if(f.kind==="course")parts.push(widgetCourse(f));
  if(f.kind==="project")parts.push(widgetProject(f));
  if(f.kind==="german")parts.push(widgetGerman(f));
  if(f.kind==="book")parts.push(widgetBook(f));
  if(f.id==="f-ects")parts.push(widgetEcts(f));
  // next up
  const open=S.tasks.items.filter(t=>!t.done&&!t.someday&&t.kind!=="idea"&&inFolders(t,ids)).sort((a,b)=>taskRank(a)-taskRank(b));
  const projLike=f.kind==="project"||(f.meta&&f.meta.project);
  if(open.length)parts.push(sec("Next up",open.slice(0,5).map(t=>taskRow(t,{folder:taskFolder(t)!==f.id})).join("")+`<input class="ghost add" placeholder="+ Add a task to ${esc(f.name)}" data-enter="ws-add" data-folder="${f.id}" data-fk="ovadd-${f.id}">`,{right:open.length>5?`<button class="lnk" data-act="ws-tab" data-v="tasks">All ${open.length}</button>`:""}));
  else if(!projLike)parts.push(sec("Tasks",`<input class="ghost add" placeholder="+ Add a task to ${esc(f.name)}" data-enter="ws-add" data-folder="${f.id}" data-fk="ovadd-${f.id}">`));
  else if(projLike)parts.push(sec("Next up",`<p class="warn">No next action. A project without one stalls. <input class="ghost add" placeholder="+ What's the very next physical step?" data-enter="ws-add" data-folder="${f.id}" data-fk="na-${f.id}"></p>`));
  const dls=allDeadlines().filter(d=>d.folder&&ids.has(d.folder)&&d.date>=addDays(today(),-3)).slice(0,6);
  if(dls.length)parts.push(sec("Deadlines",dls.map(d=>dlRow(d)).join("")));
  const goals=S.goals.items.filter(g=>!g.archived&&g.folder&&ids.has(g.folder));
  if(goals.length)parts.push(sec("Goals",goals.map(g=>goalMini(g)).join("")));
  const notes=Object.values(N).filter(n=>!n.archived&&ids.has(n.folder)).sort((a,b)=>(b.pinned-a.pinned)||(b.updated-a.updated)).slice(0,5);
  if(notes.length)parts.push(sec("Notes",notes.map(n=>`<button class="li" data-act="open-note" data-id="${n.id}"><span>${n.pinned?"★ ":""}${esc(n.title||"Untitled")}</span><small>${relTime(n.updated)}</small></button>`).join("")));
  const mats=materialsIn(f.id,true).filter(m=>m.pinned||m.folder===f.id).slice(0,6);
  if(mats.length)parts.push(sec("Materials",mats.map(matRow).join("")));
  const ch=kids(f.id);
  const insideKids=f.kind==="semester"?ch.filter(c=>c.kind!=="course"):ch;
  if(insideKids.length||f.kind!=="semester")parts.push(sec("Inside",`<div class="hwgrid">${insideKids.map(quickCard).join("")}<button class="qcard add" data-act="f-new" data-id="${f.id}">+ Folder</button></div>`));
  const body=parts.filter(Boolean).join("");
  return body||`<div class="empty-ws"><p>Nothing here yet.</p><input class="cap-inline" placeholder="Add a task to ${esc(f.name)} and press Enter" data-enter="ws-add" data-folder="${f.id}" data-fk="wsadd-${f.id}"><div class="row-btns"><button class="btn sm" data-act="note-new" data-folder="${f.id}">New note</button><button class="btn sm" data-act="ws-tab" data-v="materials">Add a link</button><button class="btn sm" data-act="f-new" data-id="${f.id}">Add subfolder</button></div></div>`;
}
KEY["ws-add"]=el=>{const v=el.value.trim();if(!v)return;const fid=el.dataset.folder,p=parseCapture(v,fid);
  if(p.kind==="note"){const id=createNote(fid,p.text.slice(0,80),"");render();toast(`Note added to ${fLabel(fid)}`,{act:"open-note",label:"Open",data:`data-id="${id}"`});return;}
  const t=addTask({text:p.text,folder:fid,date:p.date,due:p.due,dur:p.dur,rec:p.rec,kind:p.kind==="idea"?"idea":undefined,also:p.also?[p.also]:undefined});
  if(t)toastUndo(`${p.kind==="idea"?"Idea":"Task"} added to ${fLabel(fid)}${p.also?` · also in ${fLabel(p.also)}`:""}${p.date?" · "+fmtLong(p.date):""}${p.due?" · due "+fmt(p.due):""}.`);
  else toast("Couldn't add that. Your data may still be loading; try again in a second.");};

function widgetLane(f,lane){
  const wk=mondayOf(today()), p=getPlan(wk), cfg=S.config.lanes[lane]||{}, m=p.modes[lane]||"maintain";
  const planned=p.hours[lane]||0, done=actual(wk,lane);
  return `<section class="sec lane-w">
    <div class="sec-h"><h3>This week</h3>${seg(MODES,m,"lane-mode",`data-lane="${lane}"`)}</div>
    <div class="kv"><span>${h(done)} of ${h(planned)} planned</span>${bar(done,planned,`var(--${lane})`)}</div>
    <details class="why" ${cfg.why?"":"open"}><summary>Why this matters</summary>
      <label>Why I'm doing this<textarea rows="2" data-ch="lane-why" data-lane="${lane}" data-f="why">${esc(cfg.why||"")}</textarea></label>
      <label>What it costs me if I don't<textarea rows="2" data-ch="lane-why" data-lane="${lane}" data-f="cost">${esc(cfg.cost||"")}</textarea></label>
      <label>What “done” looks like<textarea rows="2" data-ch="lane-why" data-lane="${lane}" data-f="done">${esc(cfg.done||"")}</textarea></label>
    </details>
  </section>`;
}
ACT["lane-mode"]=el=>{const lane=el.dataset.lane,m=el.dataset.v;editPlan(mondayOf(today()),p=>{p.modes[lane]=m;p.hours[lane]=SUGGEST[lane][m];},{label:"lane mode"});};
CH["lane-why"]=el=>update("config",c=>{(c.lanes[el.dataset.lane]||(c.lanes[el.dataset.lane]={}))[el.dataset.f]=el.value;},{label:"why"});

function widgetSemester(f){
  const si=semInfo(f), m=f.meta||{}, n=semWeekOf(today(),si), inSem=n>=1&&n<=si.weeks;
  const courses=kids(f.id).filter(c=>c.kind==="course");
  const exams=allDeadlines().filter(d=>d.folder&&subtree(f.id).includes(d.folder)&&d.official&&/exam|test|spa|present/i.test(d.type+" "+d.title)&&d.date>=today());
  const cur=semWeekNow();
  const grid=courses.length?`<div class="hwgrid">${courses.map(c=>{const co=courseById(c.ref);if(!co)return "";const d=((S.school.weeks["S"+cur]||{})[co.id])||{};const pl=platformsFor(c.id);const nHw=openHomework(co.id).length;
    return `<div class="hwc"><div class="hwc-h"><button class="lnk b" data-act="go-folder" data-id="${c.id}">${esc(co.name)}</button>${nHw?`<span class="m">${nHw} hw</span>`:""}</div>
      ${quickBar(c.id)}
      ${inSem?`<div class="checks">${[["c","Class"],["r","Review"],["h","Homework"]].map(([k,l])=>`<button data-act="school-check" data-c="${co.id}" data-f="${k}" aria-pressed="${!!d[k]}"><span class="ck sm ${d[k]?"on":""}"></span>${l}</button>`).join("")}</div>`:""}</div>`;}).join("")}</div>`:"";
  return `<section class="sec"><div class="sec-h"><h3>${inSem?`Week ${n} of ${si.weeks}`:n<1?`Starts ${fmt(si.start)||"—"}`:"Lecture weeks are over"}</h3><span class="muted">${si.examStart?`Exams ${fmt(si.examStart)} – ${fmt(si.examEnd)}`:""}</span></div>
    ${grid}
    ${exams.length?`<h4>Exam prep</h4>${exams.map(d=>dlRow(d,{risk:true})).join("")}`:""}
    <details><summary>Semester dates</summary><div class="grid2">
      <label>First lecture week (Monday)<input type="date" value="${m.start||""}" data-ch="sem-f" data-f="start" data-id="${f.id}"></label>
      <label>Lecture weeks<input type="number" min="1" max="20" value="${m.weeks||14}" data-ch="sem-f" data-f="weeks" data-id="${f.id}"></label>
      <label>Exams start<input type="date" value="${m.examStart||""}" data-ch="sem-f" data-f="examStart" data-id="${f.id}"></label>
      <label>Exams end<input type="date" value="${m.examEnd||""}" data-ch="sem-f" data-f="examEnd" data-id="${f.id}"></label></div>
      <div class="row-btns"><button class="btn sm" data-act="sem-template" data-id="${f.id}">New semester from this one</button><button class="btn sm" data-act="f-archive" data-id="${f.id}">Archive semester</button></div></details>
  </section>`;
}
CH["sem-f"]=el=>update("spaces",s=>{const f=s.folders.find(x=>x.id===el.dataset.id);if(!f)return;const m=f.meta||(f.meta={});m[el.dataset.f]=el.dataset.f==="weeks"?Number(el.value)||14:el.value;},{label:"semester dates"});
ACT["school-check"]=el=>{const cur="S"+semWeekNow();update("school",s=>{const w=s.weeks[cur]||(s.weeks[cur]={});const d=w[el.dataset.c]||(w[el.dataset.c]={});d[el.dataset.f]=!d[el.dataset.f];},{label:"school check"});};
ACT["sem-template"]=el=>{const src=fById(el.dataset.id);const id="sem"+uid();
  update("spaces",s=>{s.folders.push({id,name:"New semester",parent:src.parent,kind:"semester",order:(src.order||0)+.5,meta:{start:"",weeks:(src.meta||{}).weeks||14,examStart:"",examEnd:""}});
    ["Courses","Exam preparation"].forEach((n,i)=>s.folders.push({id:"f"+uid(),name:n,parent:id,order:i}));},{label:"new semester"});
  go({view:"folder",id});toastUndo("Semester created. Set its dates in Overview.");};

function widgetCourse(f){
  const co=courseById(f.ref); if(!co)return "";
  const cur=semWeekNow(), m=f.meta||{};
  const open=openHomework(co.id);
  const wk=(S.school.weeks["S"+cur]||{})[co.id]||{};
  const doneNow=(wk.items||[]).filter(i=>i.done);
  const hw=`${open.map(x=>`<div class="task ${x.i.done?"done":""}"><button class="ck ${x.i.done?"on":""}" data-act="hw-toggle" data-k="${x.key}" data-c="${co.id}" data-id="${x.i.id}"></button><div class="task-main"><input class="ghost task-t" value="${esc(x.i.text)}" data-ch="hw-text" data-k="${x.key}" data-c="${co.id}" data-id="${x.i.id}"><div class="task-meta">${x.n<cur?`<span class="m late">from week ${x.n}</span>`:""}</div></div><button class="ib" data-act="hw-del" data-k="${x.key}" data-c="${co.id}" data-id="${x.i.id}" aria-label="Remove">×</button></div>`).join("")}
    ${doneNow.map(i=>`<div class="task done"><button class="ck on" data-act="hw-toggle" data-k="S${cur}" data-c="${co.id}" data-id="${i.id}"></button><div class="task-main"><span class="task-t">${esc(i.text)}</span></div></div>`).join("")}
    <input class="ghost add" placeholder="+ Homework for week ${cur}" data-enter="hw-add" data-c="${co.id}" data-fk="hw-${co.id}">`;
  const mocks=m.mocks||[], topics=m.topics||[], mistakes=m.mistakes||[];
  return `<section class="sec"><div class="sec-h"><h3>Homework</h3><span class="muted">${co.code?esc(co.code):""}</span></div>${hw}</section>
  <details class="sec cd" ${ui.capFolder===f.id?"open":""}><summary><h3>Course details</h3><span class="muted">ECTS, weighting, topics, mocks, mistakes</span></summary>
    <div class="grid2">
      <label>ECTS<input type="number" min="0" step="0.5" value="${m.ects||""}" data-ch="course-f" data-f="ects" data-id="${f.id}"></label>
      <label>Exam weighting<input value="${esc(m.weight||"")}" placeholder="e.g. 70% final, 30% SPAs" data-ch="course-f" data-f="weight" data-id="${f.id}"></label>
      <label>Permitted materials<input value="${esc(m.allowed||"")}" placeholder="e.g. calculator, 1 A4 sheet" data-ch="course-f" data-f="allowed" data-id="${f.id}"></label>
      <label>Exam format<input value="${esc(m.format||"")}" placeholder="e.g. 90 min, written" data-ch="course-f" data-f="format" data-id="${f.id}"></label>
    </div>
    <label>Learning objectives<textarea rows="2" data-ch="course-f" data-f="objectives" data-id="${f.id}">${esc(m.objectives||"")}</textarea></label>
    <h4>Topics and mastery</h4>
    ${topics.map(t=>`<div class="topic"><input class="ghost" value="${esc(t.name)}" data-ch="topic-name" data-id="${f.id}" data-t="${t.id}"><div class="seg xs">${["New","Shaky","OK","Solid"].map((l,i)=>`<button data-act="topic-level" data-id="${f.id}" data-t="${t.id}" data-v="${i}" aria-pressed="${(t.level||0)===i}">${l}</button>`).join("")}</div><button class="ib" data-act="topic-del" data-id="${f.id}" data-t="${t.id}" aria-label="Remove">×</button></div>`).join("")}
    <input class="ghost add" placeholder="+ Topic" data-enter="topic-add" data-id="${f.id}" data-fk="topic-${f.id}">
    <h4>Mock and practice results</h4>
    ${mocks.map((x,i)=>`<div class="kv"><span>${fmt(x.date)} · ${esc(x.label||"Mock")}</span><b>${x.score}/${x.max}</b><button class="ib" data-act="mock-del" data-id="${f.id}" data-i="${i}" aria-label="Remove">×</button></div>`).join("")}
    <div class="inline-form"><input placeholder="Label" data-fk="mock-l-${f.id}" id="mock-l-${f.id}"><input type="number" placeholder="Score" id="mock-s-${f.id}"><input type="number" placeholder="Max" value="100" id="mock-m-${f.id}"><button class="btn sm" data-act="mock-add" data-id="${f.id}">Add</button></div>
    <h4>Mistake log</h4>
    ${mistakes.map(x=>`<div class="sub"><button class="ck sm ${x.fixed?"on":""}" data-act="mistake-toggle" data-id="${f.id}" data-m="${x.id}" title="Understood now"></button><span class="${x.fixed?"strike":""}">${esc(x.text)}</span><button class="ib" data-act="mistake-del" data-id="${f.id}" data-m="${x.id}" aria-label="Remove">×</button></div>`).join("")}
    <input class="ghost add" placeholder="+ What went wrong and why" data-enter="mistake-add" data-id="${f.id}" data-fk="mis-${f.id}">
    <h4>Study approach</h4>
    <p class="muted small">What reliably works: test yourself instead of rereading (retrieval practice), spread sessions over days (spacing), mix problem types once basics are in (interleaving), and do at least one timed mock under exam conditions. Use the mistake log to choose what to revisit.</p>
    <h4>Learning platform progress</h4>
    <p class="muted small">Artifacts can't read each other's data, so platform progress doesn't sync automatically. Log it here, or paste a JSON export (mocks, weakTopics, mistakes, chapters).</p>
    <textarea rows="2" id="imp-${f.id}" placeholder='{"mocks":[{"date":"2026-12-10","score":42,"max":60,"label":"SPA mock"}]}'></textarea>
    <div class="row-btns"><button class="btn sm" data-act="prog-import" data-id="${f.id}">Import JSON</button><button class="btn sm" data-act="prog-export" data-id="${f.id}">Copy as JSON</button></div>
  </details>`;
}
function hwUpd(k,c,fn,label){update("school",s=>{const w=s.weeks[k]||(s.weeks[k]={});const d=w[c]||(w[c]={});d.items=d.items||[];fn(d);},{label:label||"homework"});}
ACT["hw-toggle"]=el=>hwUpd(el.dataset.k,el.dataset.c,d=>{const i=d.items.find(x=>x.id===el.dataset.id);if(i)i.done=!i.done;});
ACT["hw-del"]=el=>hwUpd(el.dataset.k,el.dataset.c,d=>{d.items=d.items.filter(x=>x.id!==el.dataset.id);},"remove homework");
CH["hw-text"]=el=>hwUpd(el.dataset.k,el.dataset.c,d=>{const i=d.items.find(x=>x.id===el.dataset.id);if(i&&el.value.trim())i.text=el.value.trim();});
KEY["hw-add"]=el=>{const v=el.value.trim();if(!v)return;hwUpd("S"+semWeekNow(),el.dataset.c,d=>d.items.push({id:uid(),text:v,done:false}));};
function metaUpd(fid,fn,label){update("spaces",s=>{const f=s.folders.find(x=>x.id===fid);if(!f)return;fn(f.meta||(f.meta={}));},{label:label||"course details",coalesce:true});ui.capFolder=fid;}
CH["course-f"]=el=>metaUpd(el.dataset.id,m=>{m[el.dataset.f]=el.dataset.f==="ects"?Number(el.value)||0:el.value;});
KEY["topic-add"]=el=>{const v=el.value.trim();if(v)metaUpd(el.dataset.id,m=>(m.topics||(m.topics=[])).push({id:uid(),name:v,level:0}));};
CH["topic-name"]=el=>metaUpd(el.dataset.id,m=>{const t=(m.topics||[]).find(x=>x.id===el.dataset.t);if(t)t.name=el.value;});
ACT["topic-level"]=el=>metaUpd(el.dataset.id,m=>{const t=(m.topics||[]).find(x=>x.id===el.dataset.t);if(t)t.level=Number(el.dataset.v);});
ACT["topic-del"]=el=>metaUpd(el.dataset.id,m=>{m.topics=(m.topics||[]).filter(x=>x.id!==el.dataset.t);});
ACT["mock-add"]=el=>{const id=el.dataset.id,s=Number(document.getElementById("mock-s-"+id).value),mx=Number(document.getElementById("mock-m-"+id).value)||100,l=document.getElementById("mock-l-"+id).value.trim();if(!document.getElementById("mock-s-"+id).value){toast("Enter a score.");return;}metaUpd(id,m=>(m.mocks||(m.mocks=[])).push({date:today(),score:s,max:mx,label:l}));};
ACT["mock-del"]=el=>metaUpd(el.dataset.id,m=>{(m.mocks||[]).splice(Number(el.dataset.i),1);});
KEY["mistake-add"]=el=>{const v=el.value.trim();if(v)metaUpd(el.dataset.id,m=>(m.mistakes||(m.mistakes=[])).push({id:uid(),text:v,date:today(),fixed:false}));};
ACT["mistake-toggle"]=el=>metaUpd(el.dataset.id,m=>{const x=(m.mistakes||[]).find(y=>y.id===el.dataset.m);if(x)x.fixed=!x.fixed;});
ACT["mistake-del"]=el=>metaUpd(el.dataset.id,m=>{m.mistakes=(m.mistakes||[]).filter(y=>y.id!==el.dataset.m);});
ACT["prog-import"]=el=>{const t=document.getElementById("imp-"+el.dataset.id).value;try{const n=importProgress(el.dataset.id,t);ui.capFolder=el.dataset.id;toastUndo(n?`Imported ${plural(n,"item")}.`:"Nothing new in that JSON.");}catch(e){toast(e.message);}};
ACT["prog-export"]=el=>{const j=exportProgress(el.dataset.id);navigator.clipboard&&navigator.clipboard.writeText(j).then(()=>toast("Copied."),()=>toast("Couldn't copy. Your browser blocked the clipboard."));};

function widgetProject(f){
  const p=S.work.projects.find(x=>x.id===f.ref); if(!p)return "";
  return `<section class="sec"><div class="grid2">
    <label>Status<select data-ch="proj-f" data-f="status" data-id="${p.id}">${WORK_STATUS.map(s=>`<option ${p.status===s?"selected":""}>${s}</option>`).join("")}</select></label>
    <label>Due<input type="date" value="${p.due||""}" data-ch="proj-f" data-f="due" data-id="${p.id}"></label>
    <label>Service<input value="${esc(p.service||"")}" data-ch="proj-f" data-f="service" data-id="${p.id}"></label>
    <label>Next action<input value="${esc(p.next||"")}" placeholder="The very next step" data-ch="proj-f" data-f="next" data-id="${p.id}"></label></div>
    ${p.next&&p.status!=="Done"?`<button class="btn sm" data-act="proj-next-task" data-id="${p.id}" data-folder="${f.id}">Turn next action into a task</button>`:""}
  </section>`;
}
CH["proj-f"]=el=>update("work",s=>{const p=s.projects.find(x=>x.id===el.dataset.id);if(p)p[el.dataset.f]=el.value;},{label:"project",coalesce:true});
ACT["proj-next-task"]=el=>{const p=S.work.projects.find(x=>x.id===el.dataset.id);if(!p||!p.next)return;batchUndo(["tasks","work"],"next action");addTask({text:p.next,folder:el.dataset.folder},{noUndo:true,render:false});update("work",s=>{const x=s.projects.find(y=>y.id===p.id);if(x)x.next="";},{noUndo:true});};

function germanMinWeek(wk){return Math.round(actual(wk,"german")*60);}
function widgetGerman(f){
  const wk=mondayOf(today()), min=germanMinWeek(wk), goal=S.config.german.weeklyMin||420;
  let cells="";const start=addDays(wk,-77);for(let i=0;i<84;i++){const d=addDays(start,i),v=((S.log.days[d]||{}).german||0)*60;cells+=`<i title="${fmt(d)}: ${Math.round(v)} min" style="opacity:${d>today()?0:v?Math.min(1,.25+v/60):.08}"></i>`;}
  const ms=S.german.milestones;
  return `<section class="sec"><div class="sec-h"><h3>German this week</h3><span class="muted">goal <input class="num" type="number" min="0" step="15" value="${goal}" data-ch="german-goal"> min</span></div>
    <div class="kv"><span><b>${min}</b> of ${goal} min</span>${bar(min,goal,"var(--german)")}</div>
    <div class="row-btns">${[10,15,30,45].map(m=>`<button class="btn sm" data-act="german-log" data-v="${m}">+${m} min</button>`).join("")}</div>
    <div class="heat" role="img" aria-label="German minutes per day, last 12 weeks">${cells}</div>
  </section>
  <section class="sec"><div class="sec-h"><h3>Milestones</h3></div>
    ${ms.map(m=>`<div class="task ${m.done?"done":""}"><button class="ck ${m.done?"on":""}" data-act="gms-toggle" data-id="${m.id}"></button><div class="task-main"><input class="ghost task-t" value="${esc(m.label)}" data-ch="gms-f" data-f="label" data-id="${m.id}"><div class="task-meta"><input type="date" class="m" value="${m.target||""}" data-ch="gms-f" data-f="target" data-id="${m.id}"><input class="ghost m" value="${esc(m.note||"")}" placeholder="note" data-ch="gms-f" data-f="note" data-id="${m.id}"></div></div><button class="ib" data-act="gms-del" data-id="${m.id}" aria-label="Remove">×</button></div>`).join("")}
    <input class="ghost add" placeholder="+ Milestone (e.g. B2)" data-enter="gms-add" data-fk="gms-add"></section>`;
}
CH["german-goal"]=el=>update("config",c=>{c.german.weeklyMin=Math.max(0,Number(el.value)||0);},{label:"German goal"});
ACT["german-log"]=el=>{logHours(today(),"german",Number(el.dataset.v)/60);render();toastUndo(`Logged ${el.dataset.v} min of German.`);};
ACT["gms-toggle"]=el=>update("german",s=>{const m=s.milestones.find(x=>x.id===el.dataset.id);if(m)m.done=!m.done;},{label:"milestone"});
CH["gms-f"]=el=>update("german",s=>{const m=s.milestones.find(x=>x.id===el.dataset.id);if(m)m[el.dataset.f]=el.value;},{label:"milestone",coalesce:true});
ACT["gms-del"]=el=>{update("german",s=>{s.milestones=s.milestones.filter(x=>x.id!==el.dataset.id);},{label:"remove milestone"});toastUndo("Milestone removed.");};
KEY["gms-add"]=el=>{const v=el.value.trim();if(v)update("german",s=>s.milestones.push({id:uid(),label:v,target:"",note:"",done:false}),{label:"milestone"});};

function bookWords(){const e=S.book.entries;return e.length?e[e.length-1].total:0;}
function widgetBook(f){
  const c=S.config.book, w=bookWords(), tgt=c.target||100000, ch=S.book.chapters;
  let pace="";
  if(c.targetDate&&w<tgt){const weeks=Math.max(1,daysBetween(today(),c.targetDate)/7);pace=`${fmtNum((tgt-w)/weeks)} words/week to reach ${fmtNum(tgt)} by ${fmt(c.targetDate)}`;}
  const e=S.book.entries, last=e[e.length-1];
  return `<section class="sec nd-cta"><button class="btn primary" data-act="go-palimpsest">Open Palimpsest</button><span class="muted">Write, get feedback, and keep your characters, world and timeline.</span></section>
  <section class="sec"><div class="sec-h"><h3>${esc(c.title||"Novel")}</h3><span class="muted">${last?"last update "+fmt(last.date):"no word count yet"}</span></div>
    <div class="kv"><span><b>${fmtNum(w)}</b> / ${fmtNum(tgt)} words</span>${bar(w,tgt,"var(--book)")}</div>
    ${pace?`<p class="muted small">${pace}</p>`:""}
    <div class="inline-form"><input type="number" min="0" placeholder="New total word count" id="book-total" data-enter="book-log" data-fk="book-total"><button class="btn sm" data-act="book-log">Log total</button></div>
    <details><summary>Title, target and date</summary><div class="grid2">
      <label>Title<input value="${esc(c.title||"")}" data-ch="book-cfg" data-f="title"></label>
      <label>Target words<input type="number" value="${tgt}" data-ch="book-cfg" data-f="target"></label>
      <label>Target date<input type="date" value="${c.targetDate||""}" data-ch="book-cfg" data-f="targetDate"></label></div></details>
  </section>
  <section class="sec"><div class="sec-h"><h3>Chapters</h3><span class="muted">${ch.filter(x=>x.status==="drafted"||x.status==="revised").length} of ${ch.length} drafted</span></div>
    <div class="chapters">${ch.map((x,i)=>`<button class="chap s-${x.status}" data-act="chap-cycle" data-i="${i}" title="Chapter ${i+1}: ${x.status}. Click to change.">${i+1}</button>`).join("")}<button class="chap add" data-act="chap-add" aria-label="Add chapter">+</button></div>
    <p class="muted small">Click a chapter to cycle: planned → drafting → drafted → revised.</p>
  </section>`;
}
function bookLog(){const el=document.getElementById("book-total");const v=Number(el&&el.value);if(!v){toast("Enter the new total.");return;}update("book",s=>{const t=today();const ex=s.entries.find(e=>e.date===t);if(ex)ex.total=v;else s.entries.push({date:t,total:v});s.entries.sort((a,b)=>a.date<b.date?-1:1);},{label:"word count"});toastUndo(`Logged ${fmtNum(v)} words.`);}
KEY["book-log"]=bookLog; ACT["book-log"]=bookLog;
CH["book-cfg"]=el=>update("config",c=>{c.book[el.dataset.f]=el.dataset.f==="target"?Number(el.value)||100000:el.value;},{label:"novel settings"});
ACT["chap-cycle"]=el=>update("book",s=>{const c=s.chapters[Number(el.dataset.i)];if(c)c.status=CH_STATUS[(CH_STATUS.indexOf(c.status)+1)%CH_STATUS.length];},{label:"chapter",coalesce:true});
ACT["chap-add"]=()=>update("book",s=>s.chapters.push({status:"planned"}),{label:"chapter"});

function widgetEcts(f){
  const m=f.meta||{}, items=m.ects||[], need=m.need||0, got=items.filter(x=>x.done).reduce((s,x)=>s+(Number(x.ects)||0),0), planned=items.reduce((s,x)=>s+(Number(x.ects)||0),0);
  return `<section class="sec"><div class="sec-h"><h3>International experience credits</h3><span class="muted">required <input class="num" type="number" min="0" value="${need||""}" placeholder="?" data-ch="ects-need" data-id="${f.id}"> ECTS</span></div>
    ${need?`<div class="kv"><span><b>${got}</b> earned · ${planned} planned · ${need} required</span>${bar(got,need,"var(--school)")}</div>`:`<p class="muted small">Enter how many ECTS you need, then add each activity.</p>`}
    ${items.map(x=>`<div class="sub"><button class="ck sm ${x.done?"on":""}" data-act="ects-toggle" data-id="${f.id}" data-e="${x.id}" title="Credits earned"></button><input class="ghost" value="${esc(x.name)}" data-ch="ects-f" data-f="name" data-id="${f.id}" data-e="${x.id}"><input class="num" type="number" step=".5" value="${x.ects||""}" data-ch="ects-f" data-f="ects" data-id="${f.id}" data-e="${x.id}"><button class="ib" data-act="ects-del" data-id="${f.id}" data-e="${x.id}" aria-label="Remove">×</button></div>`).join("")}
    <input class="ghost add" placeholder="+ Activity (summer school, exchange, course…)" data-enter="ects-add" data-id="${f.id}" data-fk="ects-${f.id}"></section>`;
}
CH["ects-need"]=el=>metaUpd(el.dataset.id,m=>m.need=Number(el.value)||0);
KEY["ects-add"]=el=>{const v=el.value.trim();if(v)metaUpd(el.dataset.id,m=>(Array.isArray(m.ects)?m.ects:(m.ects=[])).push({id:uid(),name:v,ects:0,done:false}));};
CH["ects-f"]=el=>metaUpd(el.dataset.id,m=>{const x=(m.ects||[]).find(y=>y.id===el.dataset.e);if(x)x[el.dataset.f]=el.dataset.f==="ects"?Number(el.value)||0:el.value;});
ACT["ects-toggle"]=el=>metaUpd(el.dataset.id,m=>{const x=(m.ects||[]).find(y=>y.id===el.dataset.e);if(x)x.done=!x.done;});
ACT["ects-del"]=el=>metaUpd(el.dataset.id,m=>{m.ects=(m.ects||[]).filter(y=>y.id!==el.dataset.e);});

/* ---------- workspace: tasks ---------- */
function wsTasks(f){
  const ids=new Set(subtree(f.id)), view=(f.meta||{}).view||"list";
  const all=S.tasks.items.filter(t=>inFolders(t,ids)&&t.kind!=="idea");
  const open=all.filter(t=>!t.done&&!t.someday).sort((a,b)=>taskRank(a)-taskRank(b));
  const done=all.filter(t=>t.done).sort((a,b)=>(b.doneAt||"")<(a.doneAt||"")?-1:1).slice(0,8);
  const some=all.filter(t=>t.someday&&!t.done);
  const ideas=S.tasks.items.filter(t=>t.kind==="idea"&&!t.done&&inFolders(t,ids));
  const head=`<div class="toolbar"><input class="cap-inline" placeholder="Add a task… try “outline chapter 3 tomorrow 90m”" data-enter="ws-add" data-folder="${f.id}" data-fk="wst-${f.id}">
    ${seg([["list","List"],["kanban","Board"]],view,"ws-view",`data-id="${f.id}"`)}
    <select data-ch="tpl-apply" data-id="${f.id}" aria-label="Add from template"><option value="">Template…</option>${Object.entries(PLAN_TEMPLATES).map(([k,t])=>`<option value="${k}">${esc(t.name)}</option>`).join("")}</select></div>`;
  if(view==="kanban"){
    const cols=[["next","Next",open.filter(t=>!t.date&&t.status!=="waiting")],["sched","Scheduled",open.filter(t=>t.date&&t.status!=="waiting")],["waiting","Waiting",open.filter(t=>t.status==="waiting")],["done","Done",done]];
    return head+`<div class="kanban">${cols.map(([k,l,list])=>`<div class="kcol" data-kcol="${k}"><h4>${l} <small>${list.length}</small></h4>${list.map(t=>taskRow(t,{drag:true,folder:taskFolder(t)!==f.id})).join("")||`<p class="empty sm">Drop here</p>`}</div>`).join("")}</div>`;
  }
  const groups={}; open.forEach(t=>{const k=ids.has(taskFolder(t))?taskFolder(t):(t.also||[]).find(x=>ids.has(x));(groups[k]=groups[k]||[]).push(t);});
  const order=subtree(f.id).filter(id=>groups[id]);
  let body=order.map(id=>`${order.length>1||id!==f.id?`<h4 class="grp">${esc(fLabel(id))}</h4>`:""}${groups[id].map(t=>taskRow(t,{folder:!ids.has(taskFolder(t)),drag:true})).join("")}`).join("");
  if(!open.length)body=`<p class="empty">No open tasks. Type above and press Enter.</p>`;
  return head+body
    +(ideas.length?`<details class="sec"><summary><h3>Ideas <small>${ideas.length}</small></h3></summary>${ideas.map(ideaRow).join("")}</details>`:"")
    +(some.length?`<details class="sec"><summary><h3>Someday <small>${some.length}</small></h3></summary>${some.map(t=>taskRow(t,{folder:false})).join("")}</details>`:"")
    +(done.length?`<details class="sec"><summary><h3>Recently done</h3></summary>${done.map(t=>taskRow(t,{folder:false})).join("")}</details>`:"");
}
ACT["ws-view"]=el=>update("spaces",s=>{const f=s.folders.find(x=>x.id===el.dataset.id);if(f)(f.meta||(f.meta={})).view=el.dataset.v;},{noUndo:true});
CH["tpl-apply"]=el=>{const k=el.value;if(!k)return;const tpl=PLAN_TEMPLATES[k];let prev=null;
  batchUndo(["tasks","spaces"],"template");
  const ts=tpl.steps.map(([text,dur])=>{const t={id:"t"+uid(),text,dur,folder:el.dataset.id,lane:laneOf(el.dataset.id),done:false,created:today(),pin:null,after:prev};prev=t.id;return t;});
  update("tasks",s=>s.items.push(...ts),{noUndo:true,render:false});
  update("spaces",s=>{const f=s.folders.find(x=>x.id===el.dataset.id);if(f)(f.meta||(f.meta={})).project=true;},{noUndo:true});
  toastUndo(`Added ${ts.length} steps from “${tpl.name}”. Each waits on the one before.`);};
function ideaRow(t){return `<div class="task idea"><span class="bulb">✦</span><div class="task-main"><input class="ghost task-t" value="${esc(t.text)}" data-ch="task-text" data-id="${t.id}"><div class="task-meta">${taskFolder(t)?chip(taskFolder(t)):""}<span class="m">${fmt(t.created)}</span></div></div><button class="btn sm" data-act="idea-promote" data-id="${t.id}">Make it a task</button><button class="ib" data-act="task-del" data-id="${t.id}" aria-label="Delete">×</button></div>`;}
ACT["idea-promote"]=el=>updTask(el.dataset.id,t=>{t.kind=null;t.someday=false;},"idea → task");

/* ---------- workspace: notes ---------- */
function notesIn(fid){const ids=new Set(subtree(fid));return Object.values(N).filter(n=>!n.archived&&ids.has(n.folder));}
let noteQuery="";
function wsNotes(f){
  let list=notesIn(f.id).sort((a,b)=>(b.pinned-a.pinned)||(b.updated-a.updated));
  if(noteQuery)list=list.filter(n=>(n.title+" "+stripHtml(n.html)).toLowerCase().includes(noteQuery.toLowerCase()));
  let cur=ui.noteId&&N[ui.noteId]&&!N[ui.noteId].archived&&subtree(f.id).includes(N[ui.noteId].folder)?N[ui.noteId]:null;
  return `<div class="notes ${cur?"has-cur":""}">
    <div class="nlist"><div class="row-btns"><input class="search" placeholder="Search notes" value="${esc(noteQuery)}" data-in="note-q" data-fk="noteq"><button class="btn sm primary" data-act="note-new" data-folder="${f.id}">New</button></div>
      ${list.map(n=>`<button class="li ${cur&&cur.id===n.id?"act":""}" data-act="open-note" data-id="${n.id}"><span>${n.pinned?"★ ":""}${esc(n.title||"Untitled")}</span><small>${n.folder!==f.id?esc(fLabel(n.folder))+" · ":""}${relTime(n.updated)}</small></button>`).join("")||`<p class="empty sm">${noteQuery?"No match.":"No notes yet."}</p>`}</div>
    <div class="neditor">${cur?noteEditor(cur):`<div class="empty-ws"><p>Pick a note or start a new one. Notes save as you type.</p></div>`}</div>
  </div>`;
}
const stripHtml=s=>String(s||"").replace(/<[^>]+>/g," ").replace(/&nbsp;/g," ").replace(/\s+/g," ");
INP["note-q"]=el=>{noteQuery=el.value;render();};
function noteEditor(n){
  const tb=[["h2","H"],["h3","h"],["ul","• List"],["ol","1. List"],["check","☐ Checklist"],["bold","<b>B</b>"],["italic","<i>I</i>"],["hilite","<mark>Mark</mark>"],["link","Link"],["toggle","▸ Section"],["totask","→ Task"]];
  return `<div class="ntop"><button class="ib only-m" data-act="note-back" aria-label="Back to list">←</button><input class="ntitle" value="${esc(n.title)}" placeholder="Untitled" data-in="note-title" data-id="${n.id}" data-fk="ntitle-${n.id}">
      <button class="ib" data-act="note-pin" data-id="${n.id}" title="${n.pinned?"Unpin":"Pin"}">${n.pinned?"★":"☆"}</button>
      <select class="sm" data-ch="note-move" data-id="${n.id}" aria-label="Folder">${folderOptions(n.folder,{inbox:true})}</select>
      <button class="ib" data-act="note-archive" data-id="${n.id}" title="Archive">▤</button></div>
    <div class="ntb" role="toolbar">${tb.map(([c,l])=>`<button data-act="fmt" data-v="${c}" tabindex="-1">${l}</button>`).join("")}</div>
    <div class="nbody" contenteditable="true" data-note="${n.id}" spellcheck="true">${sanitizeNote(n.html)||"<p><br></p>"}</div>
    <p class="muted small">Saved automatically · ${relTime(n.updated)}. Type [[ and a note title to link notes.</p>`;
}
function sanitizeNote(html){
  if(!html)return "";
  if(window.DOMPurify)return DOMPurify.sanitize(html,{ALLOWED_TAGS:["p","br","h2","h3","h4","ul","ol","li","b","strong","i","em","u","mark","a","details","summary","blockquote","code","pre","span","div","hr"],ALLOWED_ATTR:["href","data-note","data-done","class","target","rel","open"],FORBID_TAGS:["style","form","input","button","textarea","select"]});
  const d=new DOMParser().parseFromString(html,"text/html");return esc(d.body.textContent||"");
}
ACT["note-new"]=el=>{const fid=el.dataset.folder||null;const id=createNote(fid,"","");ui.noteId=id;saveUi();
  if(fid)go({view:"folder",id:fid,tab:"notes"});else go({view:"inbox"});
  setTimeout(()=>{const t=document.querySelector(".ntitle");if(t)t.focus();},30);};
ACT["open-note"]=el=>{const n=N[el.dataset.id];if(!n)return;ui.noteId=n.id;touchRecent("note",n.id);saveUi();if(n.folder&&fById(n.folder))go({view:"folder",id:n.folder,tab:"notes"});else go({view:"inbox"});};
ACT["note-back"]=()=>{ui.noteId=null;saveUi();render();};
INP["note-title"]=el=>{saveNote(el.dataset.id,{title:el.value});};
ACT["note-pin"]=el=>{const n=N[el.dataset.id];saveNote(n.id,{pinned:!n.pinned});render();};
CH["note-move"]=el=>{saveNote(el.dataset.id,{folder:el.value||null});toastUndo("Note moved to "+fLabel(el.value)+".");if(el.value)go({view:"folder",id:el.value,tab:"notes"});else go({view:"inbox"});};
ACT["note-archive"]=el=>{saveNote(el.dataset.id,{archived:true,pinned:false});ui.noteId=null;render();toastUndo("Note archived.");};
INP["note-body"]=el=>{saveNote(el.dataset.note,{html:el.innerHTML});};
ACT["fmt"]=(el,ev)=>{
  ev.preventDefault(); const ed=document.querySelector(".nbody"); if(!ed)return; ed.focus();
  const c=el.dataset.v, ex=(a,b)=>document.execCommand(a,false,b);
  if(c==="h2"||c==="h3")ex("formatBlock",c); else if(c==="ul")ex("insertUnorderedList"); else if(c==="ol")ex("insertOrderedList");
  else if(c==="bold")ex("bold"); else if(c==="italic")ex("italic");
  else if(c==="hilite"){const sel=window.getSelection();if(sel.rangeCount&&!sel.isCollapsed){const m=document.createElement("mark");try{sel.getRangeAt(0).surroundContents(m);}catch(e){ex("hiliteColor","#fff2a8");}}}
  else if(c==="link"){const u=prompt("Link (https://…)");if(u&&safeUrl(u))ex("createLink",safeUrl(u));else if(u)toast("Only https links are allowed.");}
  else if(c==="check"){ex("insertUnorderedList");const li=window.getSelection().anchorNode;const ul=li&&(li.nodeType===1?li:li.parentElement).closest("ul");if(ul)ul.className="check";}
  else if(c==="toggle"){ex("insertHTML","<details open><summary>Section</summary><p><br></p></details><p><br></p>");}
  else if(c==="totask"){const s=String(window.getSelection()).trim();if(!s){toast("Select some text first.");return;}const n=N[ed.dataset.note];addTask({text:s.slice(0,200),folder:n.folder},{render:false});toastUndo("Task created from selection.");}
  saveNote(ed.dataset.note,{html:ed.innerHTML});
};

/* ---------- workspace: materials ---------- */
const MAT_TYPES=[["platform","Learning platform"],["artifact","Claude artifact"],["notion","Notion"],["doc","Google Drive / Doc"],["pdf","PDF"],["video","Video"],["paper","Paper"],["link","Link"]];
const MAT_ICON={platform:"◎",artifact:"✦",notion:"N",doc:"▤",pdf:"⎙",video:"▶",paper:"§",link:"↗"};
function matRow(m){
  const u=safeUrl(m.url);
  return `<div class="mat"><span class="mi">${MAT_ICON[m.type]||"↗"}</span><div class="task-main">${u?`<a href="${esc(u)}" target="_blank" rel="noopener" data-act="mat-open" data-id="${m.id}">${esc(m.title||u)}</a>`:esc(m.title)}<div class="task-meta"><span class="m">${esc((MAT_TYPES.find(x=>x[0]===m.type)||[0,"Link"])[1])}</span>${m.note?`<span class="m">${esc(m.note)}</span>`:""}</div></div>
    <button class="qk-tg ${m.sidebar?"on":""}" data-act="mat-side" data-id="${m.id}" aria-pressed="${!!m.sidebar}" title="${m.sidebar?"Pinned to the sidebar. Click to unpin.":"Pin to the sidebar for one-click access"}">📌 Sidebar</button><button class="qk-tg ${isQuick(m)?"on":""}" data-act="mat-quick" data-id="${m.id}" aria-pressed="${isQuick(m)}" title="${isQuick(m)?"Shown in quick access. Click to hide.":"Add to quick access"}">◎ Quick access</button><button class="ib" data-act="mat-pin" data-id="${m.id}" title="${m.pinned?"Unpin":"Pin"}">${m.pinned?"★":"☆"}</button><button class="ib" data-act="mat-edit" data-id="${m.id}" aria-label="Edit">⋯</button></div>
    ${ui.openTask==="m-"+m.id?`<div class="task-detail"><div class="grid2"><label>Title<input value="${esc(m.title)}" data-ch="mat-f" data-f="title" data-id="${m.id}"></label><label>Type<select data-ch="mat-f" data-f="type" data-id="${m.id}">${MAT_TYPES.map(([v,l])=>`<option value="${v}" ${m.type===v?"selected":""}>${l}</option>`).join("")}</select></label><label>Link<input value="${esc(m.url)}" data-ch="mat-f" data-f="url" data-id="${m.id}"></label><label>Note<input value="${esc(m.note||"")}" data-ch="mat-f" data-f="note" data-id="${m.id}"></label><label>Folder<select data-ch="mat-f" data-f="folder" data-id="${m.id}">${folderOptions(m.folder)}</select></label></div><div class="row-btns"><button class="btn sm" data-act="mat-archive" data-id="${m.id}">Archive</button></div></div>`:""}`;
}
function wsMaterials(f){
  const list=materialsIn(f.id,true).sort((a,b)=>(b.pinned?1:0)-(a.pinned?1:0));
  return `<div class="toolbar"><input class="cap-inline" placeholder="Paste a link (https://…), optionally followed by a title" data-enter="mat-add" data-folder="${f.id}" data-fk="mat-${f.id}"></div>
    ${list.map(matRow).join("")||`<p class="empty">No materials yet. Paste a Claude artifact, Notion page, Drive file, PDF or any https link.</p>`}
    <p class="muted small">Mark a link as “Learning platform” to get an Open button on this workspace and on its study sessions. Artifacts can't share progress with each other, so this is a launcher, not a sync.</p>`;
}
KEY["mat-add"]=el=>{const v=el.value.trim();const m=v.match(/https:\/\/\S+/);if(!m){toast("Paste an https:// link.");return;}const url=m[0],title=v.replace(url,"").trim()||url.replace(/^https:\/\/(www\.)?/,"").slice(0,60);
  update("materials",s=>s.items.push({id:"m"+uid(),folder:el.dataset.folder,url,title,type:inferType(url),pinned:false,added:today()}),{label:"material"});};
ACT["mat-open"]=el=>{touchRecent("material",el.dataset.id);};
ACT["mat-pin"]=el=>update("materials",s=>{const m=s.items.find(x=>x.id===el.dataset.id);if(m)m.pinned=!m.pinned;},{label:"pin"});
ACT["mat-edit"]=el=>{ui.openTask=ui.openTask==="m-"+el.dataset.id?null:"m-"+el.dataset.id;render();};
CH["mat-f"]=el=>update("materials",s=>{const m=s.items.find(x=>x.id===el.dataset.id);if(!m)return;if(el.dataset.f==="url"){const u=safeUrl(el.value);if(!u){toast("Only https links.");return;}m.url=u;}else m[el.dataset.f]=el.value;},{label:"material",coalesce:true});
ACT["mat-archive"]=el=>{update("materials",s=>{const m=s.items.find(x=>x.id===el.dataset.id);if(m)m.archived=true;},{label:"archive material"});toastUndo("Material archived.");};

/* ---------- inbox ---------- */
function viewInbox(){
  const items=S.tasks.items.filter(t=>(isInbox(t)||(t.inbox&&!t.done&&!t.someday))&&t.kind!=="idea");
  const ideas=S.tasks.items.filter(t=>t.kind==="idea"&&!t.done);
  const some=S.tasks.items.filter(t=>t.someday&&!t.done&&t.kind!=="idea");
  const notes=Object.values(N).filter(n=>!n.folder&&!n.archived).sort((a,b)=>b.updated-a.updated);
  const cur=ui.noteId&&N[ui.noteId]&&!N[ui.noteId].folder&&!N[ui.noteId].archived?N[ui.noteId]:null;
  const fileSel=(kind,id)=>`<select class="sm" data-ch="${kind}" data-id="${id}" aria-label="File into">${kind==="inbox-file"?catOptions(null,{none:"File into…"}):`<option value="">File into…</option>${folderOptions(null)}`}</select>`;
  return `<div class="page inbox">${pageHero("Inbox",items.length?plural(items.length,"thing")+" to sort":"All sorted")}
    ${pageBanner(`<span class="eyebrow">Capture</span><span class="bsub">File it, schedule it, park it in Someday, or delete it. Nothing here counts as overdue.</span>`)}
    <div class="addbar">${ic("plus")}<input placeholder="Add a task, note or idea…" data-enter="inbox-add" data-fk="inbox-add">${ic("ret","muted")}</div>
    ${sec("Unsorted",items.map(t=>`<div class="inbox-row">${taskRow(t,{folder:false})}<div class="ir-acts">${taskFolder(t)?`<button class="btn sm" data-act="inbox-keep" data-id="${t.id}" title="Keep it in ${esc(fLabel(taskFolder(t)))} and clear it from the Inbox">✓ Sorted</button>`:""}${fileSel("inbox-file",t.id)}<button class="btn sm" data-act="task-someday" data-id="${t.id}">Someday</button></div></div>`).join(""),{always:true,empty:"Inbox zero. Capture anything with ⌘/Ctrl+Enter."})}
    ${notes.length?sec("Loose notes",notes.map(n=>`<div class="inbox-row"><button class="li" data-act="open-note" data-id="${n.id}"><span>${esc(n.title||"Untitled")}</span><small>${relTime(n.updated)}</small></button>${fileSel("note-move",n.id)}</div>`).join("")):""}
    ${cur?`<section class="sec neditor solo">${noteEditor(cur)}</section>`:""}
    ${sec("Ideas",ideas.map(ideaRow).join(""),{right:`<span class="muted small">Ideas don't become obligations until you say so.</span>`})}
    ${some.length?`<details class="sec"><summary><h3>Someday <small>${some.length}</small></h3></summary>${some.map(t=>taskRow(t)).join("")}</details>`:""}
  </div>`;
}
ACT["inbox-keep"]=el=>updTask(el.dataset.id,t=>{t.inbox=false;},"sorted");
KEY["inbox-add"]=el=>{const v=el.value.trim();if(v)saveCapture(v,null);};
CH["inbox-file"]=el=>{if(!el.value)return;const fid=resolveCat(el.value);updTask(el.dataset.id,t=>{t.folder=fid;t.lane=laneOf(fid);t.inbox=false;},"file task");toastUndo("Filed in "+fLabel(fid)+".");};

/* ---------- shared deadline row ---------- */
function dlRow(d,o){
  o=o||{}; const days=daysBetween(today(),d.date);
  const r=o.risk!==false&&d.official&&!d.done?deadlineRisk(d):null;
  return `<div class="dl ${d.official?"off":""} ${days<0?"past":""}">
    <button class="ck ${d.done?"on":""}" data-act="dl-done" data-src="${d.src}" data-id="${esc(d.id)}" title="Mark met"></button>
    <div class="task-main"><span class="dl-t">${d.official?"⚑ ":""}${esc(d.title)}</span>
      <div class="task-meta">${chip(d.folder)}<span class="m">${fmtLong(d.date)} · ${inLabel(days)}</span>${r&&r.level!=="ok"?`<span class="risk r-${r.level}" title="${esc(r.text)}">${{risk:"At risk",tight:"Tight",noplan:"No prep yet",late:"Passed"}[r.level]}</span>`:""}</div>
      ${o.explain&&r?`<p class="muted small">${esc(r.text)}</p>`:""}</div>
    ${o.prep&&d.official&&!d.done&&days>0?`<button class="btn sm" data-act="prep-open" data-src="${d.src}" data-id="${esc(d.id)}">Preparation plan</button>`:""}
  </div>`;
}
ACT["dl-done"]=el=>{const d=allDeadlines({done:true}).find(x=>x.src===el.dataset.src&&String(x.id)===el.dataset.id);markDeadline(el.dataset.src,el.dataset.id,d?!d.done:true);toastUndo(d&&!d.done?"Marked as met.":"Marked as open.");};

/* ---------- quick access cards (all folders) ---------- */
function quickBar(fid){
  const q=quickLinks(fid), all=S.materials.items.filter(m=>m.folder===fid&&!m.archived&&safeUrl(m.url));
  return `<div class="qk">${q.map(m=>`<a class="btn xs plat" href="${esc(safeUrl(m.url))}" target="_blank" rel="noopener" data-act="mat-open" data-id="${m.id}" title="${esc(m.note||m.url)}">◎ ${esc(m.title)} ↗</a>`).join("")}
    <button class="qk-btn" data-act="qk-add" data-id="${fid}" title="Add a quick link">+ link</button>${all.length?`<button class="qk-btn" data-act="qk-edit" data-id="${fid}" title="Choose which links show here" aria-expanded="${ui.qkEdit===fid}">${q.length?"Edit":"Choose"}</button>`:""}</div>
    ${ui.qkAdd===fid?`<div class="qk-form"><input placeholder="Paste a link, then a name (optional)" data-enter="qk-save" data-id="${fid}" data-fk="qk-${fid}"><button class="btn xs" data-act="qk-cancel">Cancel</button></div>`:""}
    ${ui.qkEdit===fid?`<div class="qk-ed"><span class="pq-l">Show in quick access</span>${all.map(m=>`<div class="qk-row"><label class="chk-l"><input type="checkbox" ${isQuick(m)?"checked":""} data-ch="qk-tg" data-id="${m.id}"> ${esc(m.title)} <small class="muted">${esc((MAT_TYPES.find(x=>x[0]===m.type)||[0,"Link"])[1])}</small></label><button class="qk-pin ${m.sidebar?"on":""}" data-act="mat-side" data-id="${m.id}" title="${m.sidebar?"Unpin from sidebar":"Pin to sidebar"}" aria-pressed="${!!m.sidebar}">📌</button></div>`).join("")}<button class="lnk" data-act="go-folder" data-id="${fid}" data-tab="materials">All materials →</button></div>`:""}`;
}
function quickCard(c){const n=openCount(c.id);
  return `<div class="hwc qcard"><div class="hwc-h"><button class="lnk b" data-act="go-folder" data-id="${c.id}"><span style="color:${fColor(c)}">${esc(c.icon||"●")}</span> ${esc(c.name)}</button>${n?`<span class="m">${n} open</span>`:""}</div>${quickBar(c.id)}</div>`;}
ACT["qk-add"]=el=>{ui.qkAdd=ui.qkAdd===el.dataset.id?null:el.dataset.id;ui.qkEdit=null;render();setTimeout(()=>{const i=document.querySelector(`[data-fk="qk-${el.dataset.id}"]`);if(i)i.focus();},20);};
ACT["qk-cancel"]=()=>{ui.qkAdd=null;render();};
ACT["qk-edit"]=el=>{ui.qkEdit=ui.qkEdit===el.dataset.id?null:el.dataset.id;ui.qkAdd=null;render();};
KEY["qk-save"]=el=>{const v=el.value.trim();const m=v.match(/https:\/\/\S+/);if(!m){toast("Paste a link that starts with https://");return;}
  const url=m[0],title=v.replace(url,"").trim()||url.replace(/^https:\/\/(www\.)?/,"").split(/[/?#]/)[0];
  update("materials",s=>s.items.push({id:"m"+uid(),folder:el.dataset.id,url,title,type:inferType(url),quick:true,pinned:false,added:today()}),{label:"quick link"});
  ui.qkAdd=null;render();toastUndo(`Added “${title}” to quick access in ${fLabel(el.dataset.id)}. Rename it in the Materials tab.`);};
function setQuick(id,on){update("materials",s=>{const m=s.items.find(x=>x.id===id);if(m)m.quick=on;},{label:"quick access"});}
CH["qk-tg"]=el=>setQuick(el.dataset.id,el.checked);
ACT["mat-quick"]=el=>{const m=S.materials.items.find(x=>x.id===el.dataset.id);if(m){setQuick(m.id,!isQuick(m));toast(isQuick(m)?`“${m.title}” is in quick access.`:`“${m.title}” removed from quick access.`);}};

ACT["mat-side"]=el=>{const m=S.materials.items.find(x=>x.id===el.dataset.id);if(!m)return;const on=!m.sidebar;
  update("materials",s=>{const x=s.items.find(y=>y.id===m.id);if(x){x.sidebar=on;x.sideAt=on?Date.now():null;}},{label:"sidebar pin"});
  toastUndo(on?`“${m.title}” pinned to the sidebar.`:`“${m.title}” unpinned from the sidebar.`);};
