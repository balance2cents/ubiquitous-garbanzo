"use strict";
/* Four Lanes — main: render, events, drag and drop, timer, AI assistant, boot */

/* ---------- render ---------- */
function render(){
  pendingRender=false;
  const ae=document.activeElement, fk=ae&&ae.dataset&&ae.dataset.fk, caret=ae&&typeof ae.selectionStart==="number"?ae.selectionStart:null;
  const side=document.getElementById("side");
  const sideScroll=side.scrollTop;
  side.innerHTML=renderSide(); side.classList.toggle("open",ui.sideOpen); side.scrollTop=sideScroll;
  document.getElementById("scrim").hidden=!ui.sideOpen;
  const r=ui.route.view; let html;
  try{
    html=r==="prep"?viewPrep():r==="planner"?viewPlanner():r==="goals"?viewGoals():r==="inbox"?viewInbox():r==="folder"?viewFolder():r==="review"?viewReview():r==="analytics"?viewAnalytics():r==="archive"?viewArchive():r==="settings"?viewSettings():viewToday();
  }catch(e){console.error(e);html=`<div class="page"><p class="warn">Something went wrong drawing this view. Your data is safe. <button class="lnk" data-act="go" data-v="today">Go to Today</button></p><pre class="small muted">${esc(e&&e.message)}</pre></div>`;}
  const v=document.getElementById("view"), sy=window.scrollY;
  v.innerHTML=html;
  novelSync();
  renderStuck();
  window.scrollTo(0,sy);
  if(r==="planner"&&!ui.plScrolled){const pg=v.querySelector(".pgrid");if(pg){const first=Math.max(0,(8-Math.min(S.prefs.startHour||8,7))*HOUR_PX);pg.scrollTop=first;}ui.plScrolled=true;}
  document.body.dataset.view=r;
  renderAi();
  document.getElementById("undo-btn").disabled=!UNDO.length;
  if(ui.renaming){const el=document.querySelector(".ren");if(el&&document.activeElement!==el){el.focus();el.select();}}
  else if(fk){const el=document.querySelector(`[data-fk="${CSS.escape(fk)}"]`);if(el){el.focus({preventScroll:true});try{const n=caret!=null&&el.value&&caret<=el.value.length?caret:(el.value||"").length;el.setSelectionRange(n,n);}catch(e){}}}
}

/* ---------- capture bar ---------- */
function capHint(v){
  if(!v.trim())return "";
  const p=parseCapture(v,ui.route.view==="folder"?ui.route.id:null);
  const bits=[p.kind==="note"?"Note":p.kind==="idea"?"Idea":"Task",(p.folder?"→ "+fLabel(p.folder):"→ Inbox")+(p.also?" + "+fLabel(p.also):"")];
  if(p.date)bits.push(fmtLong(p.date)+(p.time?" "+p.time:""));else if(p.time)bits.push("today "+p.time);
  if(p.dur)bits.push(hm(p.dur)); if(p.due)bits.push("due "+fmt(p.due)); if(p.rec)bits.push("↻ "+recLabel(p.rec));
  return bits.join(" · ");
}
function capSubmit(){const el=document.getElementById("cap");const v=el.value.trim();if(!v)return;saveCapture(v,ui.route.view==="folder"?ui.route.id:null);el.value="";document.getElementById("cap-hint").textContent="";document.body.classList.remove("cap-open");}
ACT["cap-open"]=()=>{document.body.classList.add("cap-open");setTimeout(()=>document.getElementById("cap").focus(),20);};
ACT["undo"]=()=>undo();

/* ---------- event wiring ---------- */
document.addEventListener("click",ev=>{
  const t=ev.target;
  // note links and checklists inside the editor
  const nl=t.closest&&t.closest(".nbody a[data-note]");
  if(nl){ev.preventDefault();ACT["open-note"]({dataset:{id:nl.dataset.note}});return;}
  const li=t.closest&&t.closest(".nbody ul.check > li");
  if(li&&ev.offsetX<22){li.dataset.done=li.dataset.done==="true"?"false":"true";const ed=li.closest(".nbody");saveNote(ed.dataset.note,{html:ed.innerHTML});return;}
  if(ui.menu&&!t.closest(".fmenu,[data-act=menu],[data-act=menu-inline]")){ui.menu=null;render();if(!t.closest("[data-act]"))return;}
  if(ui.slotNew&&!t.closest(".pop")&&!t.closest(".pbody")){ui.slotNew=null;render();}
  const a=t.closest&&t.closest("[data-act]"); if(!a)return;
  if(a.disabled)return;
  const fn=ACT[a.dataset.act]; if(!fn)return;
  if(a.tagName!=="A")ev.preventDefault();
  fn(a,ev);
});
document.addEventListener("mousedown",ev=>{const b=ev.target.closest&&ev.target.closest(".ntb button");if(b)ev.preventDefault();}); // keep editor selection
document.addEventListener("change",ev=>{const el=ev.target;const k=el.dataset&&el.dataset.ch;if(k&&CH[k])CH[k](el,ev);});
document.addEventListener("input",ev=>{
  const el=ev.target;
  if(el.id==="cap"){document.getElementById("cap-hint").textContent=capHint(el.value);return;}
  if(el.id==="pal-in"){palQ=el.value;palI=0;renderPal();return;}
  if(el.id==="ai-in"){aiDraft=el.value;return;}
  if(el.classList&&el.classList.contains("nbody")){noteLinkify(el);INP["note-body"](el);return;}
  const k=el.dataset&&el.dataset.in;if(k&&INP[k])INP[k](el,ev);
});
document.addEventListener("keydown",ev=>{
  const el=ev.target, mod=ev.metaKey||ev.ctrlKey;
  if(mod&&ev.key.toLowerCase()==="k"){ev.preventDefault();ui.palOpen?palClose():ACT["pal-open"]();return;}
  if(mod&&ev.key==="Enter"&&el.id!=="ai-in"){ev.preventDefault();ACT["cap-open"]();return;}
  if(mod&&ev.key.toLowerCase()==="z"&&!ev.shiftKey&&!isEditing()&&el.id!=="cap"){ev.preventDefault();undo();return;}
  if(el.id==="pal-in"){const n=palResults().length;
    if(ev.key==="ArrowDown"){ev.preventDefault();palI=Math.min(n-1,palI+1);renderPal();}
    else if(ev.key==="ArrowUp"){ev.preventDefault();palI=Math.max(0,palI-1);renderPal();}
    else if(ev.key==="Enter"){ev.preventDefault();palPick(palI);}
    else if(ev.key==="Escape"){palClose();}
    return;}
  if(el.id==="cap"){if(ev.key==="Enter"){ev.preventDefault();capSubmit();}else if(ev.key==="Escape"){el.blur();document.body.classList.remove("cap-open");}return;}
  if(el.id==="ai-in"&&ev.key==="Enter"&&!ev.shiftKey){ev.preventDefault();aiSend();return;}
  if(ev.key==="Escape"){
    if(!document.getElementById("confirm").hidden){ACT["confirm-no"]();return;}
    if(ui.slotNew){ui.slotNew=null;render();return;}
    if(ui.menu||ui.renaming){ui.menu=null;ui.renaming=null;render();return;}
    if(ui.stuck&&ui.stuck.open){ui.stuck.open=false;render();return;}
    if(ui.aiOpen&&!isEditing()){ui.aiOpen=false;render();return;}
    if(el.blur&&isEditing())el.blur();
    return;}
  if(ev.key==="Enter"&&el.dataset&&el.dataset.enter&&!ev.shiftKey){ev.preventDefault();const fn=KEY[el.dataset.enter];if(fn){const before=el.value;fn(el,ev);if(el.isConnected&&el.value===before&&el.classList.contains("add"))el.value="";}}
});

/* ---------- [[note links]] ---------- */
function noteLinkify(ed){
  const sel=window.getSelection(); if(!sel.rangeCount)return;
  const node=sel.anchorNode; if(!node||node.nodeType!==3)return;
  const off=sel.anchorOffset, txt=node.textContent.slice(0,off), m=txt.match(/\[\[([^\[\]]{1,80})\]\]$/); if(!m)return;
  const title=m[1].trim(), cur=N[ed.dataset.note];
  let target=Object.values(N).find(n=>!n.archived&&(n.title||"").toLowerCase()===title.toLowerCase());
  if(!target){const id=createNote(cur?cur.folder:null,title,"");target=N[id];}
  const after=node.splitText(off-m[0].length); after.textContent=after.textContent.slice(m[0].length);
  const a=document.createElement("a"); a.dataset.note=target.id; a.className="nlink"; a.textContent=title; a.href="#";
  node.parentNode.insertBefore(a,after);
  const sp=document.createTextNode("\u00a0"); node.parentNode.insertBefore(sp,after);
  const r=document.createRange(); r.setStart(sp,1); r.collapse(true); sel.removeAllRanges(); sel.addRange(r);
}

/* ---------- HTML5 drag: folders and task filing ---------- */
let dragData=null;
document.addEventListener("dragstart",ev=>{
  const tr=ev.target.closest&&ev.target.closest(".tr[data-fid]"), task=ev.target.closest&&ev.target.closest(".task[data-tid][draggable=true]");
  if(tr){dragData={kind:"folder",id:tr.dataset.fid};ev.dataTransfer.setData("text/plain",tr.dataset.fid);ev.dataTransfer.effectAllowed="move";}
  else if(task){dragData={kind:"task",id:task.dataset.tid};ev.dataTransfer.setData("text/plain",task.dataset.tid);ev.dataTransfer.effectAllowed="move";}
});
function dropPos(ev,el){const r=el.getBoundingClientRect(),y=(ev.clientY-r.top)/r.height;return y<.25?"before":y>.75?"after":"inside";}
document.addEventListener("dragover",ev=>{
  if(!dragData)return;
  const tr=ev.target.closest(".tr[data-fid]"), col=ev.target.closest("[data-kcol]");
  document.querySelectorAll(".drop-before,.drop-after,.drop-inside").forEach(x=>x.classList.remove("drop-before","drop-after","drop-inside"));
  if(tr){ev.preventDefault();tr.classList.add("drop-"+(dragData.kind==="task"?"inside":dropPos(ev,tr)));}
  else if(col&&dragData.kind==="task"){ev.preventDefault();col.classList.add("drop-inside");}
});
document.addEventListener("drop",ev=>{
  if(!dragData)return; const d=dragData; dragData=null;
  document.querySelectorAll(".drop-before,.drop-after,.drop-inside").forEach(x=>x.classList.remove("drop-before","drop-after","drop-inside"));
  const tr=ev.target.closest(".tr[data-fid]"), col=ev.target.closest("[data-kcol]");
  if(tr){ev.preventDefault();const target=fById(tr.dataset.fid);
    if(d.kind==="task"){updTask(d.id,t=>{t.folder=target.id;t.lane=laneOf(target.id);},"file task");toastUndo("Moved to "+target.name+".");return;}
    if(d.id===target.id)return; const pos=dropPos(ev,tr);
    if(pos==="inside")moveFolder(d.id,target.id);
    else{const sib=kids(target.parent);const i=sib.findIndex(x=>x.id===target.id);const before=pos==="before"?target.id:(sib[i+1]&&sib[i+1].id!==d.id?sib[i+1].id:null);moveFolder(d.id,target.parent||null,before);}
    return;}
  if(col&&d.kind==="task"){ev.preventDefault();const k=col.dataset.kcol;
    updTask(d.id,t=>{if(k==="done"){t.done=true;t.doneAt=today();}else{t.done=false;t.doneAt=null;}if(k==="waiting")t.status="waiting";else t.status=null;if(k==="next")t.date=null;if(k==="sched"&&!t.date)t.date=today();},"board");}
});
document.addEventListener("dragend",()=>{dragData=null;document.querySelectorAll(".drop-before,.drop-after,.drop-inside").forEach(x=>x.classList.remove("drop-before","drop-after","drop-inside"));});

/* ---------- planner pointer drag, resize, tray drop, slot click ---------- */
let pd=null;
const snap=m=>Math.round(m/15)*15;
function colAt(x,y){const els=document.elementsFromPoint(x,y);return els.map(e=>e.closest&&e.closest(".pbody")).find(Boolean)||null;}
function wlGroupAt(x,y){const els=document.elementsFromPoint(x,y);return els.map(e=>e.closest&&e.closest(".wl-g[data-wlday]")).find(Boolean)||null;}
function minAtY(body,clientY){const r=body.getBoundingClientRect();const sh=Math.min(S.prefs.startHour||8,7);return snap(sh*60+(clientY-r.top)/HOUR_PX*60);}
document.addEventListener("pointerdown",ev=>{
  if(ev.button!==0)return;
  const grip=ev.target.closest(".grip");
  if(grip){const row=grip.closest(".srow");const rows=[...document.querySelectorAll(".srow[data-mv]")];
    pd={mode:"reorder",row,id:row.dataset.mv,date:row.dataset.d,y0:ev.clientY,sy0:window.scrollY,rows,moved:false};ev.preventDefault();row.setPointerCapture&&row.setPointerCapture(ev.pointerId);return;}
  const wli=ev.target.closest(".wl-item.mv");
  if(wli&&!ev.target.closest("button,select,a,input")){if(ev.pointerType!=="mouse"&&!ev.target.closest(".wl-grip"))return;
    pd={mode:"wlmove",el:wli,kind:wli.dataset.wlb?"blk":"task",id:wli.dataset.wlb||wli.dataset.wlt,date:wli.dataset.d,x0:ev.clientX,y0:ev.clientY,moved:false};ev.preventDefault();return;}
  const rs=ev.target.closest(".g.blk .rs"), blk=ev.target.closest(".g.blk"), tray=ev.target.closest(".titem"), body=ev.target.closest(".pbody");
  if(rs&&blk){pd={mode:"resize",el:blk,id:blk.dataset.blk,date:blk.dataset.d,y0:ev.clientY,h0:blk.offsetHeight};ev.preventDefault();blk.setPointerCapture(ev.pointerId);return;}
  if(blk&&!blk.classList.contains("locked")&&!blk.classList.contains("done")){const r=blk.getBoundingClientRect();pd={mode:"move",el:blk,id:blk.dataset.blk,date:blk.dataset.d,x0:ev.clientX,y0:ev.clientY,offY:ev.clientY-r.top,moved:false};return;}
  if(blk){pd={mode:"click-blk",id:blk.dataset.blk,date:blk.dataset.d,x0:ev.clientX,y0:ev.clientY};return;}
  if(tray){pd={mode:"tray",el:tray,task:tray.dataset.dragTask||null,hw:tray.dataset.dragHw||null,x0:ev.clientX,y0:ev.clientY,moved:false};return;}
  if(body&&ev.target===body){pd={mode:"slot",body,x0:ev.clientX,y0:ev.clientY};}
});
document.addEventListener("pointermove",ev=>{
  if(!pd)return;
  if(pd.mode==="reorder"){if(ev.clientY<70)window.scrollBy(0,-14);else if(ev.clientY>window.innerHeight-70)window.scrollBy(0,14);const dy=ev.clientY-pd.y0+(window.scrollY-pd.sy0);if(!pd.moved&&Math.abs(dy)<4)return;ev.preventDefault();
    if(!pd.moved){pd.moved=true;pd.row.classList.add("dragging");document.body.classList.add("reordering");}
    pd.row.style.transform=`translateY(${dy}px)`;
    const others=pd.rows.filter(r=>r!==pd.row);let idx=others.length;
    for(let i=0;i<others.length;i++){const r=others[i].getBoundingClientRect();if(ev.clientY<r.top+r.height/2){idx=i;break;}}
    pd.idx=idx;others.forEach((r,i)=>{r.classList.toggle("ins-before",i===idx);r.classList.toggle("ins-after",idx===others.length&&i===others.length-1);});
    return;}
  if(pd.mode==="wlmove"){if(!pd.moved&&Math.hypot(ev.clientX-pd.x0,ev.clientY-pd.y0)<5)return;ev.preventDefault();
    if(!pd.moved){pd.moved=true;pd.el.classList.add("dragging");document.body.classList.add("wl-dragging");
      const g=document.createElement("div");g.className="ghost-drag";g.textContent=(pd.el.querySelector(".wl-x")||pd.el).textContent;document.body.appendChild(g);pd.ghost=g;}
    pd.ghost.style.left=ev.clientX+10+"px";pd.ghost.style.top=ev.clientY+10+"px";
    if(ev.clientY<70)window.scrollBy(0,-12);else if(ev.clientY>window.innerHeight-70)window.scrollBy(0,12);
    const g=wlGroupAt(ev.clientX,ev.clientY);document.querySelectorAll(".wl-g.hover").forEach(x=>{if(x!==g)x.classList.remove("hover");});
    if(g&&g.dataset.wlday!==pd.date)g.classList.add("hover");return;}
  if(pd.mode==="resize"){const h=Math.max(16,pd.h0+ev.clientY-pd.y0);pd.el.style.height=h+"px";return;}
  if(pd.mode==="move"||pd.mode==="tray"){
    if(!pd.moved&&Math.hypot(ev.clientX-pd.x0,ev.clientY-pd.y0)<5)return;
    if(!pd.moved){pd.moved=true;
      if(pd.mode==="move"){pd.el.classList.add("dragging");pd.el.style.pointerEvents="none";}
      else{const g=document.createElement("div");g.className="ghost-drag";g.textContent=(pd.el.querySelector("b")||pd.el).textContent;document.body.appendChild(g);pd.ghost=g;}}
    ev.preventDefault();
    if(pd.mode==="move")pd.el.style.transform=`translate(${ev.clientX-pd.x0}px,${ev.clientY-pd.y0}px)`;
    else{pd.ghost.style.left=ev.clientX+8+"px";pd.ghost.style.top=ev.clientY+8+"px";}
    document.querySelectorAll(".pbody.hover").forEach(x=>x.classList.remove("hover"));const c=colAt(ev.clientX,ev.clientY);if(c)c.classList.add("hover");
  }
});
document.addEventListener("pointerup",ev=>{
  if(!pd)return; const p=pd; pd=null;
  document.querySelectorAll(".pbody.hover").forEach(x=>x.classList.remove("hover"));
  if(p.mode==="wlmove"){if(p.ghost)p.ghost.remove();document.body.classList.remove("wl-dragging");document.querySelectorAll(".wl-g.hover").forEach(x=>x.classList.remove("hover"));p.el.classList.remove("dragging");
    if(!p.moved)return;const g=wlGroupAt(ev.clientX,ev.clientY);
    if(!g||g.dataset.wlday===p.date){render();return;}
    wlMoveTo(p.kind,p.id,p.date,g.dataset.wlday);return;}
  if(p.mode==="reorder"){document.body.classList.remove("reordering");document.querySelectorAll(".ins-before,.ins-after").forEach(x=>x.classList.remove("ins-before","ins-after"));
    if(!p.moved||p.idx==null){p.row.style.transform="";p.row.classList.remove("dragging");return;}
    const ids=p.rows.map(r=>r.dataset.mv).filter(x=>x!==p.id);ids.splice(p.idx,0,p.id);
    const before=p.rows.map(r=>r.dataset.mv).join();
    if(ids.join()===before){render();return;}
    reorderSessions(p.date,ids);ui.fresh=new Set([p.id]);render();toastUndo("Order changed, times updated.");return;}
  if(p.mode==="resize"){const b=dayBlocks(p.date).find(x=>x.id===p.id);if(!b)return render();const dur=Math.max(15,snap(p.el.offsetHeight/HOUR_PX*60));blkUpd(p.date,p.id,x=>{x.end=minTo(toMin(x.start)+dur);x.gen=false;},"resize");return;}
  if(p.mode==="click-blk"||(p.mode==="move"&&!p.moved)){ui.plEdit={date:p.date,id:p.id};ui.openTask="b-"+p.id;render();const e=document.querySelector(".pl-edit");if(e)e.scrollIntoView({block:"nearest",behavior:"smooth"});return;}
  if(p.mode==="move"){const c=colAt(ev.clientX,ev.clientY);if(!c){render();return;}
    const start=Math.max(0,minAtY(c,ev.clientY-p.offY));moveBlock(p.date,p.id,c.dataset.day,start);toastUndo(`Moved to ${fmtLong(c.dataset.day)} ${minTo(start)}.`);return;}
  if(p.mode==="tray"){if(p.ghost)p.ghost.remove();if(!p.moved)return;const c=colAt(ev.clientX,ev.clientY);if(!c)return;
    const date=c.dataset.day,start=minAtY(c,ev.clientY);
    if(p.task){const t=tById(p.task);if(!t)return;const dur=taskDur(t)||45;
      batchUndo(["plan","tasks"],"schedule task");
      editDay(date,d=>{(d.blocks||(d.blocks=[])).push({id:"b"+uid(),lane:taskLane(t),folder:taskFolder(t),sub:taskFolder(t)?courseIdForFolder(taskFolder(t)):null,taskId:t.id,start:minTo(start),end:minTo(start+dur),label:t.text});},{noUndo:true,render:false});
      update("tasks",s=>{const x=s.items.find(y=>y.id===t.id);if(x)x.date=date;},{noUndo:true});}
    else if(p.hw){const [key,cid,iid]=p.hw.split("|");const x=allHomework().find(h=>h.key===key&&h.c.id===cid&&h.i.id===iid);if(!x)return;const f=folderByRef("course",cid);
      editDay(date,d=>{(d.blocks||(d.blocks=[])).push({id:"b"+uid(),lane:"school",folder:f&&f.id,sub:cid,hw:{key,cid,iid},start:minTo(start),end:minTo(start+45),label:x.i.text});},{label:"schedule homework"});}
    toastUndo(`Scheduled ${fmtLong(date)} ${minTo(start)}.`);return;}
  if(p.mode==="slot"){if(Math.hypot(ev.clientX-p.x0,ev.clientY-p.y0)>6)return;const page=document.querySelector(".page.planner").getBoundingClientRect();
    ui.slotNew={date:p.body.dataset.day,start:Math.floor(minAtY(p.body,ev.clientY)/30)*30,x:Math.min(ev.clientX-page.left,page.width-280),y:ev.clientY-page.top+8};render();}
});
document.addEventListener("pointercancel",()=>{if(pd){if(pd.ghost)pd.ghost.remove();pd=null;render();}});
ACT["pl-edit-close"]=()=>{ui.plEdit=null;ui.openTask=null;render();};

/* ---------- AI assistant (Claude via the viewer's account) ---------- */
let aiMsgs=[], aiBusy=false, aiCtl=null, aiStream="", aiPending=null, aiDraft="", aiSample=undefined, aiErr="";
async function getSample(){if(aiSample!==undefined)return aiSample;try{aiSample=window.claude&&window.claude.use?await window.claude.use("sample"):null;}catch(e){aiSample=null;}return aiSample;}
ACT["ai-toggle"]=()=>{ui.aiOpen=!ui.aiOpen;ui.sideOpen=false;render();if(ui.aiOpen){getSample().then(()=>renderAi());setTimeout(()=>{const i=document.getElementById("ai-in");if(i)i.focus();},30);}};
const AI_STARTERS=["Build my exam prep plan","Plan my day around what's due","What should I prioritize this week?","Am I committing to too much?","What have I learned about myself recently?","Give me an exercise that helps me get started","I lost a week. Help me reorganize."];
function renderAi(){
  const el=document.getElementById("ai"); el.hidden=!ui.aiOpen; document.body.classList.toggle("ai-on",!!ui.aiOpen); if(!ui.aiOpen)return;
  const msgs=aiMsgs.map(m=>`<div class="msg ${m.role}">${m.role==="assistant"?`<span class="tag-ai">AI</span>`:""}<div class="mt">${fmtAi(m.content)}${m.used&&m.used.length?`<details class="ai-used"><summary class="small muted">Could draw on ${m.used.length===1?"1 memory":m.used.length+" memories"}</summary>${m.used.map(id=>{const x=memById(id);return x?`<div class="small">• ${esc(x.text)}</div>`:`<div class="small muted">• (deleted since)</div>`;}).join("")}</details>`:""}</div></div>`).join("");
  const unavailable=aiSample===null;
  const box=el.querySelector(".ai-msgs"), stick=!box||box.scrollHeight-box.scrollTop-box.clientHeight<40;
  el.innerHTML=`<div class="ai-h"><b>Assistant</b> <span class="tag-ai">AI</span><span class="muted small">Claude on your account · can add and schedule, can't delete</span><button class="btn xs" data-act="stuck-open">I'm stuck</button><button class="ib" data-act="ai-toggle" aria-label="Close assistant">×</button></div>
    <div class="ai-msgs">${msgs}${aiBusy?`<div class="msg assistant"><span class="tag-ai">AI</span><div class="mt">${aiStream?fmtAi(aiStream):`<span class="muted">Thinking…</span>`}</div></div>`:""}
      ${!aiMsgs.length&&!aiBusy?`<div class="ai-empty"><p class="muted">Ask about your plan, or tell it to change something. It sees your tasks, deadlines, capacity and today's calendar (private events stay hidden).</p>${AI_STARTERS.map(s=>`<button class="fchip" data-act="ai-starter" data-v="${esc(s)}">${esc(s)}</button>`).join("")}</div>`:""}
      ${aiPending?`<div class="notice"><p><b>Confirm:</b> ${esc(aiPending.description)}</p><ul class="plain">${aiPending.lines.map(l=>`<li>${esc(l)}</li>`).join("")}</ul><div class="row-btns"><button class="btn sm primary" data-act="ai-apply">Apply</button><button class="btn sm" data-act="ai-reject">Cancel</button></div></div>`:""}
      ${aiErr?`<p class="warn">${esc(aiErr)}</p>`:""}</div>
    ${unavailable?`<p class="muted small ai-na">The assistant needs Claude's in-page AI, which isn't available in this view. Everything else works without it.</p>`:
    `<div class="ai-f"><textarea id="ai-in" rows="2" placeholder="Ask or instruct… (Enter to send)" ${aiBusy?"disabled":""}>${esc(aiDraft)}</textarea>${aiBusy?`<button class="btn sm" data-act="ai-stop">Stop</button>`:`<button class="btn sm primary" data-act="ai-send">Send</button>`}</div>`}`;
  const nb=el.querySelector(".ai-msgs"); if(nb&&stick)nb.scrollTop=nb.scrollHeight;
}
function fmtAi(s){return esc(s).replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>").replace(/^[-•] (.*)$/gm,"<span class=\"bl\">• $1</span>").replace(/\n/g,"<br>");}
ACT["ai-starter"]=el=>{if(/exam prep plan/i.test(el.dataset.v)){ui.aiOpen=false;return go({view:"prep"});}aiDraft=el.dataset.v;aiSend();};
ACT["ai-send"]=()=>aiSend();
ACT["ai-stop"]=()=>{if(aiCtl)aiCtl.abort();};
ACT["ai-apply"]=()=>{const p=aiPending;aiPending=null;if(p)p.run();aiMsgs.push({role:"assistant",content:"Applied. You can undo it with ⌘/Ctrl+Z."});render();};
ACT["ai-reject"]=()=>{aiPending=null;aiMsgs.push({role:"assistant",content:"Cancelled. Nothing changed."});renderAi();};
function resolveFolder(name){if(!name)return null;const n=String(name).toLowerCase().trim();const fs=FOLD().filter(f=>!f.archived);return (fs.find(f=>f.name.toLowerCase()===n)||fs.find(f=>f.name.toLowerCase().includes(n))||fs.find(f=>n.includes(f.name.toLowerCase())&&f.name.length>3)||{}).id||null;}
const validDate=d=>/^\d{4}-\d{2}-\d{2}$/.test(String(d||""));
function aiContext(){
  const t=today(), wk=mondayOf(t), p=getPlan(wk), L=[];
  L.push(`Today: ${fmtFull(t)} (${t}), timezone Europe/Zurich, now ${minTo(nowMin())}. Season: ${(SEASONS[S.prefs.season]||{}).name}. Day type: ${DAYTYPES[dayType(t)]}. Focus capacity today: ${hm(capacityMin(t))}, done ${hm(doneMin(t))}. Main focus: ${focusFolderOf(t)?fLabel(focusFolderOf(t)):"none"}.`);
  L.push("Lanes this week (mode, planned h, logged h): "+LANES.map(l=>`${l.name}: ${p.modes[l.id]||"maintain"}, ${p.hours[l.id]||0}h, ${h(actual(wk,l.id))}`).join("; "));
  L.push("Today's schedule:");
  eventsOn(t).forEach(e=>L.push(`- ${e.allDay?"all day":minTo(e.s)+"-"+minTo(e.e)} ${evTitle(e)} [calendar: ${e.calName}${e.blocking?"":" , info only"}] (fixed, never move)`));
  dayBlocks(t).forEach(b=>L.push(`- ${b.start}-${b.end} ${blockTitle(b)} [session ${b.id}${b.done?", done":""}${b.locked?", locked":""}]`));
  L.push("Next 7 days (capacity / planned): "+[1,2,3,4,5,6,7].map(i=>{const d=addDays(t,i);return `${fmtLong(d)} ${DAYTYPES[dayType(d)]} ${hm(capacityMin(d))}/${hm(plannedMin(d))}${eventsOn(d).some(e=>e.uni&&e.blocking)?" (lectures)":""}`;}).join("; "));
  L.push("Open tasks (most urgent first): ");
  S.tasks.items.filter(x=>!x.done&&!x.someday&&x.kind!=="idea").sort((a,b)=>taskRank(a)-taskRank(b)).slice(0,30).forEach(x=>L.push(`- [${x.id}] ${x.text} | ${fLabel(taskFolder(x))}${x.date?" | scheduled "+x.date:""}${x.due?" | due "+x.due:""} | ${hm(taskDur(x))}${x.pin===t?" | today's priority":""}`));
  const hw=openHomework(); if(hw.length){L.push("Open homework:");hw.slice(0,15).forEach(x=>L.push(`- ${x.c.name}: ${x.i.text} (week ${x.n})`));}
  const pt=(S.prep.days||{})[t]||[]; if(pt.length){L.push("Exam prep plan for today:");pt.forEach(x=>L.push(`- ${x.title} (${hm(x.min)})${x.done?" done":x.applied?" on schedule":""}`));}
  L.push("Deadlines next 60 days:");
  allDeadlines().filter(d=>daysBetween(t,d.date)<=60&&d.date>=addDays(t,-7)).slice(0,25).forEach(d=>{const r=d.official?deadlineRisk(d):null;L.push(`- ${d.date} ${d.title} | ${fLabel(d.folder)}${d.official?" | OFFICIAL (never move)":""}${r?" | risk: "+r.level:""}`);});
  const gs=S.goals.items.filter(g=>!g.archived&&!g.done); if(gs.length){L.push("Goals:");gs.forEach(g=>{const pr=goalProgress(g);L.push(`- ${g.title}${g.target?" by "+g.target:""} | ${pr.text}`);});}
  const lc=learnedCapacity(wk); if(lc)L.push(`History: plans ${h(lc.planned)}/week on average, actually logs ${h(lc.actual)} (${Math.round(lc.ratio*100)}%).`);
  L.push("Folders: "+FOLD().filter(f=>!f.archived).map(f=>f.name).join(", "));
  return L.join("\n");
}
const AI_RULES=`You are the planning assistant inside Four Lanes, a personal planner for one person: an International Business Administration student at HSLU in Switzerland. They commute about 2 hours each way on university days, realistically manage 4-5 focused hours on a free day and far less on university days, and prefer long blocks on one subject.
Voice: direct, analytical, concise. Challenge unrealistic plans with numbers. No fluff, no cheerleading, no therapy-speak. American English. Short paragraphs or tight bullet lists.
Approved memories (if any are given) are things this person confirmed about themselves. Use one only where it's relevant, and say so plainly when it shaped your advice ("you've noted that…"). Never claim to remember anything that isn't in the data. Goals marked paused are out of scope for suggestions unless they ask about them. Doing less is a valid recommendation.
Rules: use only the planner data below; never invent tasks, deadlines, grades, hours or progress, and label estimates as estimates. Never move or change calendar events, exams, official deadlines, completed or locked sessions. When asked to change something, use the tools. Changes to more than 3 items must go through stage_bulk_change so the person confirms. You cannot delete anything. After using tools, say briefly what you changed.`;
function aiTools(){return [
  {name:"add_task",description:"Create one task. Returns the new task id. folder is a folder name from the list (omit for Inbox).",inputSchema:{type:"object",properties:{text:{type:"string"},folder:{type:"string"},date:{type:"string",description:"scheduled date YYYY-MM-DD"},due:{type:"string",description:"deadline YYYY-MM-DD"},duration_min:{type:"number"}},required:["text"]},
    execute:i=>{const fid=resolveFolder(i.folder);const t=addTask({text:String(i.text).slice(0,200),folder:fid,date:validDate(i.date)?i.date:null,due:validDate(i.due)?i.due:null,dur:Number(i.duration_min)||null});return {id:t&&t.id,folder:fLabel(fid)};}},
  {name:"schedule_session",description:"Add one flexible work session to a day. Fails if it overlaps a fixed calendar event or commute. Returns the session id.",inputSchema:{type:"object",properties:{date:{type:"string"},start:{type:"string",description:"HH:MM"},duration_min:{type:"number"},title:{type:"string"},folder:{type:"string"},task_id:{type:"string"}},required:["date","start","duration_min"]},
    execute:i=>{if(!validDate(i.date)||i.date<today())throw new Error("date must be today or later, YYYY-MM-DD");const s=toMin(i.start),d=Math.max(15,Math.min(240,Number(i.duration_min)||60));
      const clash=busyIntervals(i.date,{blocks:false}).find(x=>x.s<s+d&&x.e>s);if(clash)throw new Error(`overlaps a fixed event ${minTo(clash.s)}-${minTo(clash.e)}; pick another time`);
      const t=i.task_id?tById(String(i.task_id)):null;const fid=resolveFolder(i.folder)||(t&&taskFolder(t));const id="b"+uid();
      editDay(i.date,x=>{(x.blocks||(x.blocks=[])).push({id,lane:(fid&&laneOf(fid))||"other",folder:fid,sub:fid?courseIdForFolder(fid):null,taskId:t?t.id:null,start:minTo(s),end:minTo(s+d),label:String(i.title||(t&&t.text)||"").slice(0,120)});},{label:"AI session"});return {id};}},
  {name:"set_day_focus",description:"Set the main focus folder for a day.",inputSchema:{type:"object",properties:{date:{type:"string"},folder:{type:"string"}},required:["date","folder"]},
    execute:i=>{const fid=resolveFolder(i.folder);if(!fid)throw new Error("unknown folder");if(!validDate(i.date))throw new Error("bad date");setFocus(i.date,fid);return {ok:true,folder:fLabel(fid)};}},
  {name:"complete_task",description:"Mark one task done by id.",inputSchema:{type:"object",properties:{task_id:{type:"string"}},required:["task_id"]},
    execute:i=>{const t=tById(String(i.task_id));if(!t)throw new Error("no such task");if(!t.done)completeTask(t.id,true);return {ok:true};}},
  {name:"add_note",description:"Create a note with plain text content (paragraphs separated by blank lines).",inputSchema:{type:"object",properties:{title:{type:"string"},text:{type:"string"},folder:{type:"string"}},required:["title","text"]},
    execute:i=>{const fid=resolveFolder(i.folder);const html=String(i.text).split(/\n\s*\n/).map(p=>`<p>${esc(p).replace(/\n/g,"<br>")}</p>`).join("");const id=createNote(fid,String(i.title).slice(0,120),html);render();return {id};}},
  {name:"generate_day_plan",description:"Run Four Lanes' rule-based planner for a day (uses its focus, capacity and calendar). Returns a summary.",inputSchema:{type:"object",properties:{date:{type:"string"},preset:{type:"string",enum:PRESETS.map(p=>p[0])}}},
    execute:i=>{const d=validDate(i.date)?i.date:today();if(d<today())throw new Error("past date");return generateDayPlan(d,{preset:i.preset||dayPlan(d).preset||"focus"}).msg;}},
  {name:"propose_week_rebalance",description:"Compute a rebalance proposal for this week and show it in the Planner for the person to apply. Returns the proposal summary.",
    execute:()=>{ui.proposal=proposeRebalance(mondayOf(today()));ui.proposal.week=mondayOf(today());return {moves:ui.proposal.moves.map(m=>`${m.label}: ${m.from} -> ${m.to||"unscheduled"} ${m.start||""}`),problems:ui.proposal.problems,note:"Shown in the Planner; the person applies it there."};}},
  {name:"stage_bulk_change",description:"Stage changing the scheduled date of several tasks (use null to unschedule). The person must confirm in the panel before anything changes.",inputSchema:{type:"object",properties:{description:{type:"string"},changes:{type:"array",items:{type:"object",properties:{task_id:{type:"string"},date:{type:["string","null"]}},required:["task_id"]}}},required:["description","changes"]},
    execute:i=>{const ch=(Array.isArray(i.changes)?i.changes:[]).map(c=>({t:tById(String(c.task_id)),date:validDate(c.date)?c.date:null})).filter(c=>c.t);if(!ch.length)throw new Error("no valid task ids");
      aiPending={description:String(i.description||"Reschedule tasks").slice(0,200),lines:ch.map(c=>`${c.t.text}: ${c.date?fmtLong(c.date):"unscheduled"}`),run:()=>update("tasks",s=>ch.forEach(c=>{const t=s.items.find(x=>x.id===c.t.id);if(t)t.date=c.date;}),{label:"AI bulk change"})};
      renderAi();return "Staged. Waiting for the person to confirm in the panel.";}},
  {name:"search_journal",description:"Search the person's own reflection journal (entries they marked private are never returned). Use only when their question is about their own patterns, feelings or past reflections. Returns short excerpts.",inputSchema:{type:"object",properties:{query:{type:"string"}},required:["query"]},
    execute:i=>{if(!mindOk())return "Journal not available.";const q=String(i.query||"");return Object.values(M.J).filter(e=>!e.private&&(e.text||"").trim()).map(e=>({e,s:jacc(q,(e.title||"")+" "+e.text)})).filter(o=>o.s>0).sort((a,b)=>b.s-a.s).slice(0,3).map(o=>({date:o.e.date,title:o.e.title||"",excerpt:clip(dataSafe(o.e.text),500)}));}},
  {name:"propose_memory",description:"Propose saving one thing to the person's memory (a preference, pattern, obstacle, strategy, value, lesson or temporary circumstance). The person must confirm in the panel. Only propose things they said clearly; never infer sensitive things.",inputSchema:{type:"object",properties:{text:{type:"string"},category:{type:"string",enum:MEM_CATS.map(c=>c[0])},temporary_until:{type:"string",description:"YYYY-MM-DD if temporary"}},required:["text","category"]},
    execute:i=>{if(!mindOk())throw new Error("private storage unavailable");const t=clip(String(i.text||""),280);if(!t)throw new Error("empty");if(memBlocked(t))return "The person asked not to remember this.";
      const tmp=validDate(i.temporary_until)?i.temporary_until:null;
      aiPending={description:"Remember this?",lines:[t+" ("+(MEM_CAT[i.category]||"Lessons learned")+(tmp?", until "+tmp:"")+")"],run:()=>memAdd({text:t,cat:i.category,origin:"stated",confidence:"medium",term:tmp?"temp":"long",review:tmp,src:{type:"manual",label:"Assistant"}})};renderAi();return "Staged. Waiting for the person to confirm.";}},
  {name:"open_letter",description:"Open one of the letters the person wrote to themselves (by id from the list), so they can read it in the app. You never see or repeat its text.",inputSchema:{type:"object",properties:{letter_id:{type:"string"}},required:["letter_id"]},
    execute:i=>{const l=mindOk()&&letById(String(i.letter_id));if(!l||sealed(l))throw new Error("no such letter, or it's sealed");ui.letId=l.id;ui.letEdit=false;letterRead(l.id);ui.goalsTab="reflection";ui.refSec="letters";ui.route={view:"goals"};saveUi();render();return "Opened for them.";}},
  {name:"search",description:"Search tasks, notes and folders by text. Returns ids and titles.",inputSchema:{type:"object",properties:{query:{type:"string"}},required:["query"]},
    execute:i=>{const q=String(i.query||"").toLowerCase();return {tasks:S.tasks.items.filter(t=>t.text.toLowerCase().includes(q)).slice(0,15).map(t=>({id:t.id,text:t.text,done:!!t.done,folder:fLabel(taskFolder(t))})),notes:Object.values(N).filter(n=>!n.archived&&((n.title||"")+" "+stripHtml(n.html)).toLowerCase().includes(q)).slice(0,8).map(n=>({id:n.id,title:n.title,excerpt:stripHtml(n.html).slice(0,300)})),folders:FOLD().filter(f=>f.name.toLowerCase().includes(q)).map(f=>f.name)};}}
];}
// Only what's relevant to this question: matching approved memories, goal reasons, and strategies that helped.
function aiMindContext(mems){
  const L=[]; if(mems.length){L.push("<approved_memories>");mems.forEach(m=>L.push(memLine(m)));L.push("</approved_memories>");}
  const gs=activeGoals().filter(g=>g.why||g.nextAction||g.minimum||g.state);if(gs.length){L.push("<goal_reasons>");gs.slice(0,10).forEach(g=>L.push(goalCtxLine(g)));L.push("</goal_reasons>");}
  if(typeof M!=="undefined"&&mindOk()&&M.settings.memoryOn){const ok=(M.stuck.log||[]).filter(x=>x.outcome==="yes"||x.outcome==="partly").slice(0,4);if(ok.length){L.push("<what_helped_when_stuck>");ok.forEach(x=>L.push(`- "${dataSafe(x.approach||x.title)}" for "${OBST[x.obstacle]||x.obstacle}"${x.folder?" in "+fLabel(x.folder):""} (${x.outcome==="yes"?"helped":"partly helped"})`));L.push("</what_helped_when_stuck>");}}
  if(typeof M!=="undefined"&&mindOk()){const ls=M.letters.list.filter(l=>!sealed(l)&&(l.text||"").trim());if(ls.length){L.push("<letters_they_wrote_to_themselves> (titles only; you can't see the text. You may suggest opening one with open_letter when it clearly fits. Never quote, paraphrase or invent their content.)");ls.slice(0,12).forEach(l=>L.push(`- [${l.id}] ${dataSafe(l.occasion==="custom"&&l.title?l.title:LETTER_OCC_MAP[l.occasion]||"Letter")}${l.folder?" (about "+fLabel(l.folder)+")":""}`));L.push("</letters_they_wrote_to_themselves>");}}
  return L.length?"\n\n"+L.join("\n"):"";
}
async function aiSend(){
  const text=(aiDraft||"").trim(); if(!text||aiBusy)return;
  const sample=await getSample(); if(!sample){renderAi();return;}
  aiMsgs.push({role:"user",content:text}); aiDraft=""; aiBusy=true; aiStream=""; aiErr="";
  renderAi();
  const mems=mindOk()?memRelevant(text+" "+aiMsgs.slice(-3).map(m=>m.content).join(" "),{k:8}):[], mctx=aiMindContext(mems);
  const turns=aiMsgs.slice(-12).map((m,i,a)=>({role:m.role,content:i===a.length-1?`${AI_RULES}\n\n<planner_state>\n${aiContext()}\n</planner_state>${mctx}\n\nThe person says: ${m.content}`:m.content}));
  if(turns[0].role!=="user")turns.shift();
  aiCtl=new AbortController();
  try{
    const r=await sample(turns,{tools:aiTools(),signal:aiCtl.signal,onText:({text})=>{aiStream=text;renderAi();}});
    aiMsgs.push({role:"assistant",content:(r.text||"").trim()||"(no answer)",used:mems.map(m=>m.id)});memMarkUsed(mems.map(m=>m.id),"Assistant: "+text);
  }catch(e){
    if(e&&e.text)aiMsgs.push({role:"assistant",content:e.text+" …"});
    const c=e&&e.code;
    aiErr=c==="cancelled"?"":c==="not_granted"?"AI wasn't allowed for this page. Allow it when asked to use the assistant.":c==="rate_limited"?"You've hit Claude's usage limit for now. Try again later.":c==="tools_unavailable"?"The assistant can't make changes in this view.":c==="prompt_too_large"?"Too much data to send. Archive old items and try again.":c==="sampling_disabled"||c==="capability_disabled"?"In-page AI is turned off for your account.":"The assistant didn't answer. Try again.";
  }finally{aiBusy=false;aiStream="";aiCtl=null;render();}
}

/* ---------- boot ---------- */
function afterLoad(){
  if(!S.spaces.folders.length){update("spaces",s=>{s.folders=buildDefaultSpaces().folders;},{noUndo:true,render:false});ui.expanded["sp-uni"]=true;ui.expanded["sem-f26"]=true;saveUi();}
  // scrub private event details that older versions cached
  if(Object.values(S.calendar.events||{}).some(e=>e.priv&&(e.title!=="Private event"||e.loc)))update("calendar",c=>{Object.values(c.events).forEach(e=>{if(e.priv){e.title="Private event";e.loc="";}});},{noUndo:true,render:false});
  const last=S.prefs.lastOpen;
  if(last&&daysBetween(last,today())>=7)ui.welcomeBack=daysBetween(last,today());
  if(last!==today())update("prefs",p=>{p.lastOpen=today();},{noUndo:true,render:false});
  novelFromHash();
  render();
  if(S.calendar.lastSync&&S.calendar.autoRefresh!==false&&Date.now()-S.calendar.lastSync>10*60*1000)calRefresh(false);
}
setInterval(()=>{document.querySelectorAll(".js-timer").forEach(e=>{e.textContent=e.closest(".srow")?timerClock():timerText();});},1000);
setInterval(()=>{if(ui.route.view==="today"&&!isEditing()&&!pd)render();},5*60*1000);
window.addEventListener("beforeunload",ev=>{if(dirty.size||noteDirty.size||mindDirty.size){[...dirty].forEach(flush);[...noteDirty].forEach(flushNote);mFlushAll();ev.preventDefault();}});
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"){[...dirty].forEach(k=>{clearTimeout(timers[k]);flush(k);});[...noteDirty].forEach(id=>{clearTimeout(noteTimers[id]);flushNote(id);});mFlushAll();}});
applyTheme();
render();
connect();
window.__FL={S:()=>S,N:()=>N,buildDefaultSpaces,parseCapture};
