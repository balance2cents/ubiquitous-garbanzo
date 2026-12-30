"use strict";
/* Four Lanes — views part 4: editorial shell (icons, banner art), Today, Planner with week list + swap */

/* ---------- icons ---------- */
const ICON={
  cal:'<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
  inbox:'<path d="M3.5 13.5 6 5.5h12l2.5 8v5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5z"/><path d="M3.5 13.5h5l1 2h5l1-2h5"/>',
  folder:'<path d="M3.5 7a1.5 1.5 0 0 1 1.5-1.5h4l2 2h8a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z"/>',
  refresh:'<path d="M19.5 10.5A7.5 7.5 0 0 0 6 6.3L4.5 8M4.5 4v4h4M4.5 13.5A7.5 7.5 0 0 0 18 17.7l1.5-1.7M19.5 20v-4h-4"/>',
  check:'<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  lock:'<rect x="5.5" y="10.5" width="13" height="9.5" rx="1.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2.8 12h2.4M18.8 12h2.4M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7"/>',
  spark:'<path d="M12 3.5 13.8 10 20.5 12l-6.7 2-1.8 6.5-1.8-6.5L3.5 12l6.7-2z"/>',
  play:'<path d="M8 5.5v13l10-6.5z" fill="currentColor" stroke="none"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  swap:'<path d="M5 8.5h13.5l-3.5-3.5M19 15.5H5.5L9 19"/>',
  review:'<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9M4.5 4.5V9H9"/>',
  chart:'<path d="M4 20V4M4 20h16M8.5 16v-4M12.5 16V8M16.5 16v-6"/>',
  archive:'<rect x="3.5" y="4.5" width="17" height="4" rx="1"/><path d="M5 8.5V19a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8.5M10 12h4"/>',
  doc:'<path d="M6 3.5h8l4 4V20a.5.5 0 0 1-.5.5h-11A.5.5 0 0 1 6 20z"/><path d="M14 3.5V8h4"/>',
  ret:'<path d="M19 6v5a2 2 0 0 1-2 2H6M9 9l-3.5 4L9 17"/>',
  chev:'<path d="m7 10 5 5 5-5"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
  list:'<path d="M9 6.5h11M9 12h11M9 17.5h11M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01"/>',
  grid:'<rect x="3.5" y="4.5" width="17" height="15" rx="1.5"/><path d="M3.5 9.5h17M9.2 9.5v10M14.8 9.5v10"/>'};
const ic=(n,cls)=>`<svg class="ic ${cls||""}" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]||""}</svg>`;

/* ---------- banner art: Alpine line drawing with a red train on a viaduct ---------- */
function alpsArt(){
  const pine=(x,y,s)=>`<path d="M${x} ${y-34*s}L${x+7*s} ${y-22*s}H${x+4*s}L${x+10*s} ${y-11*s}H${x+6*s}L${x+13*s} ${y}H${x-13*s}L${x-6*s} ${y-11*s}H${x-10*s}L${x-4*s} ${y-22*s}H${x-7*s}Z"/>`;
  let arches="";for(let x=596;x<900;x+=38)arches+=`<path d="M${x} 160V134a15 15 0 0 1 30 0V160"/>`;
  let cars="";for(let i=0;i<5;i++){const x=632+i*37;cars+=`<rect x="${x}" y="105" width="34" height="12" rx="${i===0?5:2}"/>`;}
  let wins="";for(let i=0;i<5;i++)for(let j=0;j<4;j++)wins+=`<rect x="${636+i*37+j*7.5}" y="108" width="4.5" height="3.5"/>`;
  const pines=[[838,160,1.5],[866,160,1.9],[892,160,1.6],[812,160,1.1],[880,128,1.1],[852,132,.9],[566,152,.8],[584,156,1],[548,158,.7]].map(p=>pine(...p)).join("");
  return `<svg class="art" viewBox="0 0 900 160" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
    <defs><pattern id="fl-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0v4" stroke="var(--art2)" stroke-width=".7"/></pattern>
      <linearGradient id="fl-fade" x1="0" x2="1"><stop offset="0" stop-color="var(--banner)"/><stop offset=".32" stop-color="var(--banner)" stop-opacity=".92"/><stop offset=".55" stop-color="var(--banner)" stop-opacity="0"/></linearGradient></defs>
    <path d="M0 122L70 98L120 108L180 72L222 88L268 55L306 74L346 62L392 28L436 60L474 46L522 72L566 40L612 20L654 52L702 36L758 64L818 44L900 66V160H0Z" fill="var(--art3)" stroke="var(--art2)" stroke-width=".9"/>
    <path d="M392 28L436 60L420 78L400 58ZM612 20L654 52L636 72L618 46ZM268 55L306 74L292 88L274 70ZM702 36L758 64L738 80L712 56Z" fill="url(#fl-hatch)"/>
    <path d="M380 40L392 28L404 41L397 39L391 46L386 40ZM600 32L612 20L625 31L617 30L611 37ZM690 45L702 36L713 46L706 45L700 50ZM258 63L268 55L278 64L271 63Z" fill="var(--snow)" stroke="var(--art2)" stroke-width=".6"/>
    <path d="M0 142L84 118L156 130L236 100L304 122L376 98L452 120L522 94L602 114L682 96L762 118L900 102V160H0Z" fill="var(--art4)" stroke="var(--art2)" stroke-width=".9"/>
    <path d="M236 100L304 122L290 134L250 116ZM522 94L602 114L584 130L540 110ZM376 98L452 120L436 132L392 114Z" fill="url(#fl-hatch)" opacity=".8"/>
    <rect x="588" y="117" width="312" height="5" fill="var(--art1)"/>
    <g fill="none" stroke="var(--art1)" stroke-width="2.2">${arches}</g>
    <g fill="var(--train)">${cars}</g><g fill="var(--banner)" opacity=".85">${wins}</g>
    <g fill="var(--art1)">${pines}</g>
    <rect width="900" height="160" fill="url(#fl-fade)"/>
  </svg>`;
}

/* ---------- sidebar ---------- */
function renderSide(){
  const inboxN=S.tasks.items.filter(t=>(isInbox(t)||(t.inbox&&!t.done&&!t.someday))&&t.kind!=="idea").length+Object.values(N).filter(n=>!n.folder&&!n.archived).length;
  const nav=(v,label,icon,extra)=>`<button class="nv ${ui.route.view===v?"act":""}" data-act="go" data-v="${v}">${ic(icon,"ni")}<span>${label}</span>${extra||""}</button>`;
  const pins=FOLD().filter(f=>f.pinned&&!f.archived), pinNotes=Object.values(N).filter(n=>n.pinned&&!n.archived), pinMats=S.materials.items.filter(m=>m.sidebar&&!m.archived&&safeUrl(m.url)).sort((a,b)=>(a.sideAt||0)-(b.sideAt||0));
  const rec=(S.prefs.recent||[]).filter(r=>r.type==="folder"?fById(r.id)&&!fById(r.id).archived:r.type==="note"?N[r.id]&&!N[r.id].archived:false).slice(0,3);
  return `<div class="side-in">
    <div class="brand"><span class="logo"><i class="slashes">////</i> Four Lanes</span><button class="ib only-m" data-act="side-close" aria-label="Close menu">×</button></div>
    <button class="search-btn" data-act="pal-open">${ic("search")}<span>Search…</span><kbd>⌘ K</kbd></button>
    <nav class="nav">${nav("today","Today","cal")}${nav("planner","Planner","cal")}${nav("goals","Goals & deadlines","target")}${nav("prep","Exam prep","check")}${nav("inbox","Inbox","inbox",inboxN?`<span class="cnt">${inboxN}</span>`:"")}</nav>
    ${pins.length||pinNotes.length||pinMats.length?`<div class="sh">Pinned</div><div class="mini">${pins.map(f=>`<button class="nv sm ${ui.route.id===f.id?"act":""}" data-act="go-folder" data-id="${f.id}"><span class="pdot" style="background:${fColor(f)}"></span><span>${esc(f.name)}</span></button>`).join("")}${pinNotes.map(n=>`<button class="nv sm" data-act="open-note" data-id="${n.id}">${ic("doc","ni sm")}<span>${esc(n.title||"Untitled")}</span></button>`).join("")}${pinMats.map(m=>`<div class="pin-mat"><a class="nv sm" href="${esc(safeUrl(m.url))}" target="_blank" rel="noopener" data-act="mat-open" data-id="${m.id}" title="${esc(m.title)} · ${esc(fLabel(m.folder))}"><span class="fi">◎</span><span>${esc(m.title)}</span><span class="ext">↗</span></a><button class="ib xs unpin" data-act="mat-side" data-id="${m.id}" aria-label="Unpin ${esc(m.title)} from the sidebar" title="Unpin from sidebar">×</button></div>`).join("")}</div>`:""}
    ${rec.length?`<div class="sh">Continue</div><div class="mini">${rec.map(r=>r.type==="folder"?`<button class="nv sm" data-act="go-folder" data-id="${r.id}">${ic("review","ni sm")}<span>${esc(fLabel(r.id))}</span></button>`:`<button class="nv sm" data-act="open-note" data-id="${r.id}">${ic("doc","ni sm")}<span>${esc(N[r.id].title||"Untitled note")}</span></button>`).join("")}</div>`:""}
    <div class="sh">My spaces <button class="ib" data-act="f-new" data-id="" aria-label="New space" title="New space">+</button></div>
    <div class="tree" data-drop-root="1">${kids(null).map(f=>treeRow(f,0)).join("")}</div>
    <div class="sh">More</div>
    <nav class="nav sec2">${nav("review","Weekly review","review")}${nav("analytics","Analytics","chart")}${nav("archive","Archive","archive")}</nav>
    <div class="side-foot"><button class="nv ${ui.route.view==="settings"?"act":""}" data-act="go" data-v="settings">${ic("gear","ni")}<span>Settings</span></button></div>
  </div>`;
}

/* ---------- shared header ---------- */
function syncCorner(){
  const c=S.calendar, err=c.lastError&&(!c.lastSync||c.lastError.at>c.lastSync);
  const st=calState.busy?`<span class="cs">${ic("refresh","spin")} Syncing…</span>`:c.lastSync&&!err?`<span class="cs ok" title="Last synced ${relTime(c.lastSync)}">${ic("check")} Google Calendar synced <small>${relTime(c.lastSync)}</small></span>`:err?`<span class="cs err" title="${esc(calState.msg||"")}">Sync failed · ${c.lastSync?"showing "+relTime(c.lastSync):"not connected"}</span>`:`<span class="cs">Calendar not connected</span>`;
  return `<div class="corner"><button class="lnk-btn" data-act="cal-refresh" ${calState.busy?"disabled":""}>${ic("refresh")} ${c.lastSync?"Refresh sync":"Connect Google Calendar"}</button>${st}</div>`;
}
const fmtUS=d=>parseD(d).toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"});
function holidayOn(d){return eventsOn(d).find(e=>e.allDay&&/holiday|feiertag|christmas|weihnacht|neujahr|new year/i.test(e.calName+" "+e.title));}

/* ---------- Today ---------- */
function viewToday(){
  const t=ui.dayView||today(), isT=t===today(), rel=daysBetween(today(),t);
  const dayName=isT?"Today":rel===1?"Tomorrow":rel===-1?"Yesterday":DOW[dow(t)];
  const dp=dayPlan(t), dt=dayType(t), cap=capacityMin(t), planned=plannedMin(t);
  const focusF=focusFolderOf(t), sug=!focusF?suggestFocus(t):null;
  const evs=eventsOn(t), comm=commuteIntervals(t,evs), blocks=dayBlocks(t);
  const nowM=isT?nowMin():-1, nextB=isT?blocks.find(b=>!b.done&&toMin(b.end)>nowM):blocks.find(b=>!b.done);
  const rows=[];
  evs.filter(e=>e.allDay).forEach(e=>rows.push({s:-1,html:`<div class="srow ev"><span class="stime">All day</span><span class="sic">${ic("lock")}</span><div class="sbody"><b>${esc(evTitle(e))}</b><small>${esc(e.calName)}</small></div></div>`}));
  evs.filter(e=>!e.allDay).forEach(e=>rows.push({s:e.s,html:`<div class="srow ev ${e.blocking?"":"info"}"><span class="stime">${minTo(e.s)}</span><span class="sic" title="From Google Calendar. Never changed by Four Lanes.">${ic("lock")}</span><div class="sbody"><b>${esc(evTitle(e))}</b><small>${minTo(e.s)}–${minTo(e.e)} · ${esc(e.calName)}${e.blocking?"":" · info only"}</small></div></div>`}));
  comm.forEach(c=>rows.push({s:c.s,html:`<div class="srow comm"><span class="stime">${minTo(c.s)}</span><span class="sic"></span><div class="sbody"><b>Commute</b><small>${hm(c.e-c.s)}${S.prefs.trainWork?" · flashcards or reading":""}</small></div></div>`}));
  blocks.forEach(b=>rows.push({s:toMin(b.start),html:schedBlock(b,t,nextB&&nextB.id===b.id)}));
  rows.sort((a,b)=>a.s-b.s);
  let nowDone=!isT; const sched=rows.map(r=>{let pre="";if(!nowDone&&r.s>nowM){nowDone=true;pre=`<div class="nowline"><span>${minTo(nowM)}</span></div>`;}return pre+r.html;}).join("");
  const nDone=blocks.filter(b=>b.done).length;
  const inBlock=new Set(blocks.filter(b=>b.taskId).map(b=>b.taskId));
  const onDay=S.tasks.items.filter(x=>!x.done&&!x.someday&&x.kind!=="idea"&&x.date===t&&!inBlock.has(x.id)&&x.pin!==t);
  const upcoming=S.tasks.items.filter(x=>!x.done&&!x.someday&&x.kind!=="idea"&&((x.date&&x.date>t&&x.date<=addDays(t,7))||(!x.date&&x.inbox))).sort((a,b)=>(a.date||"9")<(b.date||"9")?-1:1).slice(0,8);
  const pri=S.tasks.items.filter(x=>x.pin===t&&!x.done), priDone=S.tasks.items.filter(x=>x.pin===t&&x.done);
  const cands=S.tasks.items.filter(x=>!x.done&&!x.someday&&x.kind!=="idea"&&x.pin!==t&&modeOf(taskLane(x))!=="pause").sort((a,b)=>taskRank(a)-taskRank(b)).slice(0,4);
  const dls=allDeadlines().filter(d=>d.date>=addDays(t,-2)&&daysBetween(t,d.date)<=45).slice(0,6);
  const tm=ui.timer;
  const caps=[0,30,45,60,90,120,150,180,240,270,300,360];
  return `<div class="page today">
    <header class="hero"><div><h1 class="big">${dayName}</h1><p class="sub">${fmtUS(t)}</p>
        <div class="daynav"><button class="ib" data-act="day-nav" data-v="-1" aria-label="Previous day">‹</button><button class="dn ${isT?"on":""}" data-act="day-nav" data-v="0">Today</button><button class="dn ${rel===1?"on":""}" data-act="day-nav" data-v="1">Tomorrow</button><button class="ib" data-act="day-nav" data-v="next" aria-label="Next day">›</button><input type="date" class="sm" value="${t}" data-ch="day-pick" aria-label="Pick a day to plan"></div></div>
      <div class="hero-r">${syncCorner()}${isT?`<button class="btn" data-act="replan-open">Replan day</button>`:""}</div></header>
    ${isT?welcomePanel()+syncReportPanel():""}
    ${tm&&isT?`<section class="timer"><span class="pulse ${tm.pausedAt?"paused":""}"></span><div class="task-main"><b>${esc(tm.label)}</b><span class="muted js-timer">${timerText()}</span></div>${tm.pausedAt?`<button class="btn sm" data-act="timer-resume">Resume</button>`:`<button class="btn sm" data-act="timer-pause">Pause</button>`}<button class="btn sm primary" data-act="timer-stop">Stop and log</button><button class="ib" data-act="timer-cancel" aria-label="Discard timer">×</button></section>`:""}
    <section class="banner">${alpsArt()}<div class="banner-in">
      <span class="eyebrow">Day focus</span>
      <label class="focus-big"><select data-ch="day-focus" data-d="${t}" aria-label="Day focus">${catOptions(focusF,{none:"Choose a focus"})}</select>${ic("chev")}</label>
      <span class="bsub">${hm(planned)} planned · ${hm(cap)} available · <select class="inline" data-ch="daytype" data-d="${t}" aria-label="Day type">${Object.entries(DAYTYPES).map(([k,l])=>`<option value="${k}" ${dt===k?"selected":""}>${l}${!(S.prefs.dayTypes||{})[t]&&dt===k?" (detected)":""}</option>`).join("")}</select></span>
    </div></section>
    <div class="ctl-row">
      <label>Style<select class="sm" data-ch="day-preset" data-d="${t}">${PRESETS.map(([k,l])=>`<option value="${k}" ${(dp.preset||"focus")===k?"selected":""}>${l}</option>`).join("")}</select></label>
      <label>Time available<input class="tm" value="${hm(cap)}" placeholder="e.g. 3h or 90" data-ch="day-cap" data-enter="day-cap" data-d="${t}" aria-label="Focus time available"></label>
      <button class="btn sm primary" data-act="gen-plan" data-d="${t}">${isT?"Generate plan":rel===1?"Plan tomorrow":"Plan "+fmtLong(t)}</button>
      <button class="btn sm" data-act="j-new" title="Open a blank journal entry">Reflect</button><button class="btn sm" data-act="stuck-open">I'm stuck</button>
      ${sug?`<span class="sug">Suggested: <b>${esc(fLabel(sug.folder))}</b> <span class="muted">· ${esc(sug.why)}</span> <button class="btn xs" data-act="use-sug" data-id="${sug.folder}" data-d="${t}">Use</button></span>`:""}
    </div>
    ${focusF&&platformsFor(focusF).length?`<div class="qk-today"><span class="eyebrow">Quick access</span>${platformsFor(focusF).map(m=>`<a class="btn sm plat" href="${esc(safeUrl(m.url))}" target="_blank" rel="noopener" data-act="mat-open" data-id="${m.id}">◎ ${esc(m.title)} ↗</a>`).join("")}</div>`:""}
    ${isT?stuckNudge()+missedNotice()+letterNudge():""}
    ${adjPanel()}
    ${ui.replanOpen&&isT?`<section class="sec notice">${replanPanel(t)}</section>`:""}
    ${planned>cap*1.15&&cap>0?`<p class="warn">Planned ${hm(planned)} against ${hm(cap)} of realistic focus time. ${ui.adj&&ui.adj.kind==="trim"?"":`<button class="btn xs" data-act="adj-trim" data-d="${t}">Show what to cut</button>`}</p>`:""}
    ${focusIdeas(t)}
    <div class="addbar">${ic("plus")}<input placeholder="Add a task, note or idea…${isT?"":" (goes on "+esc(rel===1?"tomorrow":fmtLong(t))+")"}" data-enter="day-cap-add" data-d="${t}" data-fk="day-cap-add">${ic("ret","muted")}</div>
    <div class="cols">
      <div class="col-main">
        ${prepTodayCard(t)}
        <div class="h2row"><h2>Your schedule</h2><span class="muted">${blocks.length?`${nDone} of ${blocks.length}`:""}</span></div>
        ${ui.genNote&&ui.genNote.date===t?`<div class="gen-note ${ui.genNote.ok?"":"warnish"}"><span>${esc(ui.genNote.text)}</span>${ui.genNote.noTasks&&ui.genNote.folder?`<button class="lnk" data-act="go-folder" data-id="${ui.genNote.folder}" data-tab="tasks">Add real tasks</button>`:""}<button class="ib" data-act="gen-note-x" aria-label="Dismiss">×</button></div>`:""}
        <div class="sched">${sched||`<p class="empty">${focusF?"Nothing scheduled yet. Press "+(isT?"Generate plan":"Plan")+" to fill the day.":"Pick a day focus above, then generate a plan."}</p>`}</div>
        ${ui.addSess===t?`<div class="task-detail addsess-form"><div class="grid2">
          <label>Title<input id="as-x" placeholder="e.g. Journal entries" data-enter="as-save" data-d="${t}" data-fk="as-x"></label>
          <label>Type<select id="as-c">${catOptions(focusF||null,{none:"Choose a type"})}</select></label>
          <label>Start<input id="as-t" placeholder="e.g. 9:30 or 2pm" value="${(()=>{const s=findSlot(t,60);return s?minTo(s.s):"";})()}" data-enter="as-save" data-d="${t}"></label>
          <label>Length<input id="as-l" placeholder="e.g. 90 or 1h30" value="1h" data-enter="as-save" data-d="${t}"></label>
          <label>Day<input type="date" id="as-d" value="${t}"></label>
          <label class="chk-l"><input type="checkbox" id="as-lock"> Locked (never moved by replanning)</label></div>
          <div class="row-btns"><button class="btn sm primary" data-act="as-save" data-d="${t}">Add session</button><button class="btn sm" data-act="as-cancel">Cancel</button></div></div>`
          :`<div class="add-row"><button class="add-sess" data-act="as-open" data-d="${t}">${ic("plus")} Add session</button><button class="add-sess" data-act="lx-open" data-d="${t}">${ic("check")} Log time already spent</button></div>`}
        ${ui.lxOpen===t?`<div class="task-detail log-form"><div class="grid2">
          <label>What did you work on?<input id="lx-x" placeholder="e.g. Accounting Ch 12 exercises" data-enter="lx-save" data-d="${t}" data-fk="lx-x"></label>
          <label>Type<select id="lx-c">${catOptions(focusF||null,{none:"Choose a type"})}</select></label>
          <label>Time you worked<input id="lx-t" placeholder="e.g. 45, 1h20 or 1:20:30" data-enter="lx-save" data-d="${t}"></label>
          <label>Finished at<input id="lx-e" value="${t===today()?minTo(Math.floor(nowMin()/5)*5):"18:00"}" placeholder="e.g. 14:30"></label></div>
          <div class="row-btns"><button class="btn sm primary" data-act="lx-save" data-d="${t}">Log it</button><button class="btn sm" data-act="lx-cancel">Cancel</button></div></div>`:""}
      </div>
      <div class="col-side">
        <div class="h2row"><h2>Coming up</h2><button class="lnk" data-act="go" data-v="goals">All</button></div>
        <div class="coming">${dls.map(d=>`<div class="cu ${d.done?"done":""}"><span class="cu-d">${parseD(d.date).toLocaleDateString("en-US",{month:"short",day:"numeric"})}</span><span class="cu-t">${esc(d.official&&d.folder?fLabel(d.folder):d.title)}${d.official&&d.folder?`<small>${esc(d.title)}</small>`:""}</span>${(()=>{const r=d.official&&!d.done?deadlineRisk(d):null;return r&&r.level!=="ok"?`<span class="risk r-${r.level}" title="${esc(r.text)}">${{risk:"At risk",tight:"Tight",noplan:"No prep",late:"Passed"}[r.level]}</span>`:"";})()}</div>`).join("")||`<p class="empty sm">Nothing due in the next weeks.</p>`}</div>
        ${isT?`<div class="h2row sm"><h3>Three priorities</h3></div>${pri.map(x=>taskRow(x)).join("")}${priDone.map(x=>taskRow(x)).join("")}
          ${pri.length<3?`<input class="ghost add" placeholder="+ Add a priority" data-enter="pri-add" data-fk="pri-add">`:""}
          ${pri.length<3&&cands.length?`<div class="cands">${cands.map(c=>`<button class="cand" data-act="task-today" data-id="${c.id}">${esc(c.text)}</button>`).join("")}</div>`:""}`:""}
        ${onDay.length?`<div class="h2row sm"><h3>${isT?"Also today":"On "+(rel===1?"tomorrow":fmtLong(t))}</h3></div>${onDay.map(x=>taskRow(x)).join("")}`:""}
        ${upcoming.length?`<div class="h2row sm"><h3>Upcoming tasks</h3></div>${upcoming.map(x=>taskRow(x)).join("")}`:""}
        ${pickUp()}
      </div>
    </div>
    ${hubSection()}
  </div>`;
}
function pickUp(){
  const r=(S.prefs.recent||[]).filter(x=>(x.type==="folder"&&fById(x.id)&&!fById(x.id).archived)||(x.type==="note"&&N[x.id]&&!N[x.id].archived)||(x.type==="material"&&S.materials.items.find(m=>m.id===x.id))).slice(0,4);
  if(!r.length)return "";
  return `<div class="h2row sm"><h3>Pick up where you left off</h3></div><div class="pick">${r.map(x=>{
    if(x.type==="folder")return `<button class="pk-i" data-act="go-folder" data-id="${x.id}">${ic("folder")}<span>${esc(fLabel(x.id))}</span></button>`;
    if(x.type==="note")return `<button class="pk-i" data-act="open-note" data-id="${x.id}">${ic("doc")}<span>${esc(N[x.id].title||"Untitled note")}</span></button>`;
    const m=S.materials.items.find(y=>y.id===x.id);return `<a class="pk-i" href="${esc(safeUrl(m.url))}" target="_blank" rel="noopener" data-act="mat-open" data-id="${m.id}">${ic("doc")}<span>${esc(m.title)} ↗</span></a>`;}).join("")}</div>`;
}
KEY["day-cap-add"]=el=>{const v=el.value.trim();if(!v)return;const d=el.dataset.d;
  if(d===today())return saveCapture(v,null);
  const p=parseCapture(v);if(p.kind==="note")return saveCapture(v,null);
  addTask({text:p.text,folder:p.folder,date:p.date||d,due:p.due,dur:p.dur,rec:p.rec,inbox:true,kind:p.kind==="idea"?"idea":undefined});};
ACT["as-open"]=el=>{ui.addSess=el.dataset.d;render();setTimeout(()=>{const x=document.getElementById("as-x");if(x)x.focus();},20);};
ACT["as-cancel"]=()=>{ui.addSess=null;render();};
ACT["gen-note-x"]=()=>{ui.genNote=null;render();};
function asSave(el){
  const g=id=>(document.getElementById(id)||{}), title=(g("as-x").value||"").trim(), day=g("as-d").value||el.dataset.d;
  const st=parseTimeStr(g("as-t").value), len=parseDurStr(g("as-l").value), cv=g("as-c").value;
  if(!title&&!cv){toast("Give it a title or pick a type.");return;}
  if(st==null){toast("Couldn't read the start time. Try 9:30, 930 or 2pm.");return;}
  if(!len){toast("Couldn't read the length. Try 90, 45m or 1h30.");return;}
  const f=cv?resolveCat(cv):(parseCapture(title).folder||null);
  const clash=busyIntervals(day,{}).find(x=>x.s<st+len&&x.e>st);
  editDay(day,x=>{(x.blocks||(x.blocks=[])).push({id:"b"+uid(),lane:(f&&laneOf(f))||"other",folder:f,sub:f?courseIdForFolder(f):null,start:minTo(st),end:minTo(st+len),label:title,locked:!!g("as-lock").checked});},{label:"new session"});
  ui.addSess=null;render();toastUndo(`Added ${title||fLabel(f)} · ${day===today()?"today":fmtLong(day)} ${minTo(st)}–${minTo(st+len)}${clash?" (overlaps something, check the schedule)":""}.`);}
KEY["as-save"]=asSave; ACT["as-save"]=asSave;

function schedBlock(b,date,isNext){
  const f=blockFolder(b), plats=f?platformsFor(f):[];
  const past=date===today()&&toMin(b.end)<nowMin()&&!b.done, editing=ui.openTask==="b-"+b.id, running=ui.timer&&ui.timer.blockId===b.id;
  const movable=isMovable(b,date);
  return `<div ${movable?`data-mv="${b.id}" data-d="${date}"`:""} class="srow blk ${movable?"movable":""} ${ui.fresh&&ui.fresh.has(b.id)?"fresh":""} ${b.done?"done":""} ${past&&!running?"missed":""} ${isNext?"next":""} ${running?"is-running"+(ui.timer.pausedAt?" is-paused":""):""}" style="--c:${f?fColor(f):`var(--${b.lane||"other"})`}">
    <span class="stime">${movable?`<span class="grip" data-grip="${b.id}" title="Drag to reorder" aria-hidden="true">⋮⋮</span>`:""}${b.start}</span>
    <button class="ck ${b.done?"on":""}" data-act="${b.done?"blk-undone":"blk-done"}" data-d="${date}" data-id="${b.id}" aria-label="${b.done?"Mark not done":"Mark done"}"></button>
    <div class="sbody"><b>${b.locked?"🔒 ":""}${esc(blockTitle(b))}</b><small>${b.done&&b.actual?`<span class="logged ${b.actualSec?(b.actualSec/60>blockMin(b)?"over":"under"):""}">✓ logged ${b.actualSec?fmtSec(b.actualSec):hm(b.actual)} of ${hm(blockMin(b))} planned</span>`:hm(blockMin(b))}${f?` · <span class="fdot" style="background:${f?fColor(f):"var(--faint)"}"></span>${esc(fLabel(f))}`:""}${b.gen?" · auto-planned":""}${past?` · <span class="late">missed</span>`:""}${false?"":!b.done&&b.logged?` · ${hm(b.logged)} logged so far`:""}</small>${whyBlock(b,date)}</div>
    <div class="sacts">${running?`<button class="btn start running" data-act="timer-stop">■ Stop, done &amp; log <span class="js-timer">${timerClock()}</span></button>${ui.timer.pausedAt?`<button class="btn sm" data-act="timer-resume">${ic("play")} Resume</button>`:`<button class="btn sm" data-act="timer-pause">❚❚ Pause</button>`}<button class="btn xs" data-act="timer-cancel">Discard</button>`
        :!b.done&&date===today()?`<button class="btn ${isNext?"start":"sm"}" data-act="blk-start" data-d="${date}" data-id="${b.id}">${ic("play")} Start</button>`:""}
      ${plats.map(p=>`<a class="btn sm" href="${esc(safeUrl(p.url))}" target="_blank" rel="noopener" data-act="mat-open" data-id="${p.id}">${esc(p.title)} ↗</a>`).join("")}
      ${!b.done&&!running?`<button class="btn sm" data-act="log-open" data-id="${b.id}">Log time</button>`:""}
      ${!b.done?`<button class="btn sm" data-act="stuck-open" data-block="${b.id}" data-d="${date}">I'm stuck</button>`:""}
      ${!b.done&&!b.locked&&!running?`<button class="btn sm" data-act="blk-postpone" data-d="${date}" data-id="${b.id}">Postpone</button>`:""}
      <button class="ib" data-act="blk-edit" data-id="${b.id}" aria-label="Edit session">⋯</button></div>
    ${ui.logOpen===b.id&&!b.done?`<div class="task-detail log-form"><div class="grid2">
      <label>Time you worked<input id="lg-t" value="${b.logged?"":hm(blockMin(b))}" placeholder="e.g. 1h20, 85 or 1:20:30" data-enter="log-save" data-d="${date}" data-id="${b.id}" data-fk="lg-${b.id}"></label>
      <label class="chk-l"><input type="checkbox" id="lg-done" checked> Finished (tick the session off)</label></div>
      ${b.logged?`<p class="muted small">Already logged on this session: ${hm(b.logged)}. This adds to it.</p>`:""}
      <div class="row-btns"><button class="btn sm primary" data-act="log-save" data-d="${date}" data-id="${b.id}">Log it</button><button class="btn sm" data-act="log-cancel">Cancel</button></div></div>`:""}
    ${editing?`<div class="task-detail"><div class="grid2">
      ${b.done?`<label>Logged time<input value="${b.actualSec?fmtSec(b.actualSec):hm(b.actual||blockMin(b))}" placeholder="e.g. 1h20 or 1:20:30" data-ch="log-edit" data-d="${date}" data-id="${b.id}"></label>`:""}
      <label>Title<input value="${esc(b.label||"")}" placeholder="${esc(blockTitle(b))}" data-ch="blk-f" data-f="label" data-d="${date}" data-id="${b.id}"></label>
      <label>Type<select data-ch="blk-f" data-f="folder" data-d="${date}" data-id="${b.id}">${catOptions(f)}</select></label>
      <label>Start<input inputmode="numeric" value="${b.start}" placeholder="e.g. 9:30 or 2pm" data-ch="blk-f" data-f="start" data-d="${date}" data-id="${b.id}"></label>
      <label>Length<input value="${hm(blockMin(b))}" placeholder="e.g. 90 or 1h30" data-ch="blk-f" data-f="dur" data-d="${date}" data-id="${b.id}"></label>
      <label>Move to day<input type="date" value="${date}" data-ch="blk-move" data-d="${date}" data-id="${b.id}"></label>
      <label class="chk-l"><input type="checkbox" ${b.locked?"checked":""} data-ch="blk-lock" data-d="${date}" data-id="${b.id}"> Locked (never moved by replanning)</label></div>
      <div class="row-btns">${movable?`<button class="btn sm" data-act="blk-shift" data-v="-1" data-d="${date}" data-id="${b.id}">↑ Earlier</button><button class="btn sm" data-act="blk-shift" data-v="1" data-d="${date}" data-id="${b.id}">↓ Later</button>`:""}<button class="btn sm danger" data-act="blk-del" data-d="${date}" data-id="${b.id}">Remove session</button></div></div>`:""}
  </div>`;
}

/* ---------- Planner ---------- */
function viewPlanner(){
  const v=ui.plannerView||"week", base=ui.plannerDate||today(), wk=mondayOf(base), p=getPlan(wk);
  const mode=ui.weekMode||"list";
  const range=v==="day"?fmtUS(base):v==="month"?parseD(base).toLocaleDateString("en-US",{month:"long",year:"numeric"}):v==="timeline"?`From ${parseD(mondayOf(base)).toLocaleDateString("en-US",{month:"long",day:"numeric"})} · 16 weeks`:weekRangeUS(wk);
  let body=v==="month"?plannerMonth(base):v==="timeline"?plannerTimeline():v==="week"&&mode==="list"?weekList(wk):plannerGrid(plannerRange());
  return `<div class="page planner">
    <header class="hero"><div><h1 class="big">Planner</h1>
        <div class="rangenav"><button class="ib" data-act="pl-nav" data-v="-1" aria-label="Previous">‹</button><span>${esc(range)}</span><button class="ib" data-act="pl-nav" data-v="1" aria-label="Next">›</button>${base!==today()&&mondayOf(base)!==mondayOf(today())?`<button class="lnk" data-act="pl-nav" data-v="0">Back to today</button>`:""}</div></div>
      <div class="hero-r">${syncCorner()}</div></header>
    <section class="banner slim">${alpsArt()}<div class="banner-in row">
      <div class="seg big">${[["day","Day"],["week","Week"],["month","Month"],["timeline","Timeline"]].map(([k,l])=>`<button data-act="pl-view" data-v="${k}" aria-pressed="${v===k}">${l}</button>`).join("")}</div>
      ${v==="week"?`<div class="seg big ic-seg"><button data-act="wk-mode" data-v="list" aria-pressed="${mode==="list"}" title="List">${ic("list")}<span>List</span></button><button data-act="wk-mode" data-v="grid" aria-pressed="${mode==="grid"}" title="Calendar">${ic("grid")}<span>Calendar</span></button></div>`:""}
    </div></section>
    ${ui.proposal?proposalPanel():""}${syncReportPanel()}
    ${v==="week"?`<div class="wk-meta"><span>Budget <input class="num" type="number" min="0" value="${p.capacity||0}" data-ch="wk-cap" data-wk="${wk}">h</span><span class="grow">Priority <input class="ghost inl" value="${esc(p.priority||"")}" placeholder="One sentence for the week" data-ch="wk-pri" data-wk="${wk}"></span><button class="btn sm" data-act="rebalance">Rebalance week</button></div>`:""}
    ${v==="day"?`<div class="wk-meta"><button class="btn sm" data-act="rebalance">Rebalance day</button></div>`:""}
    ${(v==="week"&&mode==="grid")||v==="day"?legend():""}
    ${body}
    ${ui.plEdit&&dayBlocks(ui.plEdit.date).find(b=>b.id===ui.plEdit.id)?`<section class="sec pl-edit"><div class="sec-h"><h3>Session · ${fmtLong(ui.plEdit.date)}</h3><button class="ib" data-act="pl-edit-close" aria-label="Close">×</button></div>${schedBlock(dayBlocks(ui.plEdit.date).find(b=>b.id===ui.plEdit.id),ui.plEdit.date)}</section>`:""}
    ${v==="day"||(v==="week"&&mode==="grid")?trayHtml(plannerRange()):""}
  </div>`;
}
function weekRangeUS(wk){const a=parseD(wk),b=parseD(addDays(wk,6));const m=x=>x.toLocaleDateString("en-US",{month:"long"});return a.getMonth()===b.getMonth()?`${m(a)} ${a.getDate()}–${b.getDate()}, ${b.getFullYear()}`:`${m(a)} ${a.getDate()} – ${m(b)} ${b.getDate()}, ${b.getFullYear()}`;}
ACT["wk-mode"]=el=>{ui.weekMode=el.dataset.v;ui.swapSel=[];render();};

function weekList(wk){
  const sel=ui.swapSel||[];
  const rows=[0,1,2,3,4,5,6].map(i=>{
    const d=addDays(wk,i), ff=focusFolderOf(d), cap=capacityMin(d), pl=plannedMin(d), hol=holidayOn(d), dt=dayType(d);
    const off=(cap===0||dt==="rest")&&!pl, isSel=sel.includes(d), dls=allDeadlines().filter(x=>x.date===d&&x.official);
    const label=hol&&!ff?`<span class="wl-fixed">${ic("lock")} ${esc(hol.title)}</span>`:dt==="rest"&&!ff?`<span class="wl-fixed"><span class="pdot" style="background:var(--faint)"></span> Rest day</span>`:"";
    const items=wlItems(d), open=wlIsOpen(d), n=items.filter(x=>x.kind!=="ev").length;
    return `<div class="wl-g ${open?"open":""} ${d<today()?"past":""}" data-wlday="${d}"><div class="wl-row ${isSel?"sel":""} ${d===today()?"is-today":""}">
      <button class="wl-day" data-act="swap-sel" data-d="${d}" aria-pressed="${isSel}" ${d<today()?"disabled title=\"Past days can't be swapped\"":"title=\"Select to swap focus with another day\""}><b>${DOW[i]} ${parseD(d).getDate()}</b>${d===today()?`<small>today</small>`:""}</button>
      <div class="wl-focus">${label}<span class="wl-sel ${label?"under":""}"><span class="pdot" style="background:${ff?fColor(ff):"var(--line2)"}"></span><select data-ch="day-focus" data-d="${d}" aria-label="Focus for ${fmtLong(d)}">${catOptions(ff,{none:label?"Add a focus":"No focus"})}</select>${ic("chev")}</span>
        ${dls.length?`<small class="wl-dl">⚑ ${dls.map(x=>esc(x.title)).join(" · ")}</small>`:""}</div>
      <button class="wl-pl ${pl>cap*1.1&&cap?"over":""}" data-act="wl-open" data-d="${d}" title="Open this day">${off?"Off":pl?hm(pl):`<span class="muted">${hm(cap)} free</span>`}</button>
      <button class="wl-tg" data-act="wl-tg" data-d="${d}" aria-expanded="${open}" aria-label="${open?"Collapse":"Expand"} ${fmtLong(d)}">${n?`<span class="wl-n">${n}</span>`:""}${ic("chev")}</button>
    </div>${open?wlList(d,items):""}</div>`;}).join("");
  return `<div class="wl-wrap ${sel.length?"has-panel":""}">
    <div class="wl"><div class="h2row"><h2>${mondayOf(today())===wk?"This week":"Week of "+fmt(wk)}</h2><span class="muted small">Tap a day to swap focus · open a day and drag its items onto another day</span><button class="btn xs wl-all" data-act="wl-all">${ui.wlAll?"Collapse all":"Expand all"}</button></div>
      <div class="wl-head"><span>Day</span><span>Focus</span><span>Planned</span><span></span></div>${rows}</div>
    ${sel.length?swapPanel(sel):""}
  </div>`;
}
function wlIsOpen(d){const o=ui.wlOpen||{};return o[d]!=null?o[d]:!!ui.wlAll;}
function wlMovable(b){return !b.done&&!b.locked&&!(ui.timer&&ui.timer.blockId===b.id);}
function wlItems(d){
  const out=[], blocks=dayBlocks(d), linked=new Set(blocks.map(b=>b.taskId).filter(Boolean));
  eventsOn(d).filter(e=>!e.allDay).forEach(e=>out.push({kind:"ev",s:e.s,e}));
  blocks.forEach(b=>out.push({kind:"blk",s:toMin(b.start),b}));
  S.tasks.items.filter(t=>t.date===d&&!t.done&&!t.archived&&!linked.has(t.id)).forEach(t=>out.push({kind:"task",s:t.time?toMin(t.time):24*60,t}));
  return out.sort((a,b)=>a.s-b.s);
}
function wlList(d,items){
  if(!items.length)return `<div class="wl-items"><p class="wl-empty muted small">Nothing planned. Drop a session or task here.</p></div>`;
  return `<div class="wl-items">${items.map(x=>{
    if(x.kind==="ev"){const e=x.e;return `<div class="wl-item ev" title="Calendar event: read-only here"><span class="wl-grip off" aria-hidden="true">${ic("lock")}</span><span class="wl-t">${minTo(e.s)}</span><span class="wl-x">${esc(e.title||"Event")}</span><small>${hm(e.e-e.s)}</small></div>`;}
    if(x.kind==="blk"){const b=x.b,f=blockFolder(b),mv=wlMovable(b);
      return `<div class="wl-item ${mv?"mv":""} ${b.done?"done":""}" ${mv?`data-wlb="${b.id}" data-d="${d}"`:""} style="--c:${f?fColor(f):`var(--${b.lane||"other"})`}" title="${mv?"Drag onto another day":b.done?"Done sessions stay where they happened":"Locked"}">${mv?`<span class="wl-grip" aria-hidden="true">⋮⋮</span>`:`<span class="wl-grip off" aria-hidden="true">${b.done?"✓":ic("lock")}</span>`}<span class="wl-t">${b.start}</span><span class="wl-x">${esc(blockTitle(b))}</span><small>${hm(blockMin(b))}</small></div>`;}
    const t=x.t,f=taskFolder(t);
    return `<div class="wl-item mv task" data-wlt="${t.id}" data-d="${d}" style="--c:${f?fColor(f):"var(--faint)"}" title="Drag onto another day"><span class="wl-grip" aria-hidden="true">⋮⋮</span><span class="wl-t">${t.time?esc(t.time):"task"}</span><span class="wl-x">${esc(t.text)}</span><small>${t.dur?hm(t.dur):""}</small></div>`;
  }).join("")}</div>`;
}
ACT["wl-tg"]=el=>{const d=el.dataset.d;ui.wlOpen=Object.assign({},ui.wlOpen||{});ui.wlOpen[d]=!wlIsOpen(d);render();};
ACT["wl-all"]=()=>{ui.wlAll=!ui.wlAll;ui.wlOpen={};saveUi();render();};
// drop a week-list item onto another day: a session keeps its time if that's free there, else takes the first free slot
function wlMoveTo(kind,id,from,to){
  if(!to||from===to)return;
  if(to<today()){toast("Can't plan into the past. Pick today or later.");return;}
  ui.wlOpen=Object.assign({},ui.wlOpen||{},{[to]:true});
  if(kind==="blk"){const b=dayBlocks(from).find(x=>x.id===id);if(!b||!wlMovable(b))return;
    const dur=blockMin(b);let st=toMin(b.start),note;
    const clash=busyIntervals(to,{exclude:x=>x.id===id}).some(x=>x.s<st+dur&&x.e>st)||(to===today()&&st<nowMin());
    if(!clash)note=` at ${minTo(st)}`;
    else{const ex=x=>x.id===id,sl=findSlot(to,dur,{after:st,exclude:ex})||findSlot(to,dur,{exclude:ex});if(sl){st=sl.s;note=` at ${minTo(st)}, the nearest free slot`;}else note=` at ${minTo(st)}. Heads up: it overlaps something there`;}
    ui.fresh=new Set([id]);moveBlock(from,id,to,st);toastUndo(`Moved “${blockTitle(b)}” to ${fmtLong(to)}${note}.`);return;}
  const t=tById(id);if(!t)return;
  update("tasks",s=>{const x=s.items.find(y=>y.id===id);if(x)x.date=to;},{label:"move task"});
  toastUndo(`Moved “${t.text}” to ${fmtLong(to)}.`);
}
ACT["swap-sel"]=el=>{const d=el.dataset.d;let s=(ui.swapSel||[]).slice();if(s.includes(d))s=s.filter(x=>x!==d);else{s.push(d);if(s.length>2)s=s.slice(-2);}ui.swapSel=s;render();};
ACT["wl-open"]=el=>{ui.dayView=el.dataset.d===today()?null:el.dataset.d;go({view:"today"});};
function swapPanel(sel){
  const fl=d=>{const f=focusFolderOf(d);return f?fLabel(f):"No focus";};
  if(sel.length<2)return `<aside class="swap"><div class="sw-h"><h2>Swap focus days</h2><button class="ib" data-act="swap-cancel" aria-label="Close">×</button></div><p class="muted">Pick a second day to swap with ${fmtLong(sel[0])}.</p></aside>`;
  const [a,b]=sel.slice().sort(), mv=d=>dayBlocks(d).filter(x=>!x.done&&!x.locked).length;
  const nA=mv(a), nB=mv(b);
  return `<aside class="swap"><div class="sw-h"><h2>Swap focus days</h2><button class="ib" data-act="swap-cancel" aria-label="Close">×</button></div>
    <div class="sw-d"><b>${parseD(a).toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})}</b><p>${esc(fl(a))} <span class="arr">→</span> ${esc(fl(b))}</p></div>
    <div class="sw-mid">${ic("swap")}</div>
    <div class="sw-d"><b>${parseD(b).toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})}</b><p>${esc(fl(b))} <span class="arr">→</span> ${esc(fl(a))}</p></div>
    ${nA||nB?`<p class="muted small">Flexible sessions move with their focus (${nA} ↔ ${nB}) and are re-timed around each day's calendar.</p>`:""}
    <p class="sw-lock">${ic("lock")} Calendar events, deadlines, finished and locked sessions stay put.</p>
    <button class="btn apply" data-act="swap-apply">Apply swap</button><button class="lnk-btn center" data-act="swap-cancel">Cancel</button></aside>`;
}
ACT["swap-cancel"]=()=>{ui.swapSel=[];render();};
ACT["swap-apply"]=()=>{
  const [a,b]=(ui.swapSel||[]).slice().sort(); if(!a||!b)return;
  const pa=dayPlan(a), pb=dayPlan(b), take=d=>dayBlocks(d).filter(x=>!x.done&&!x.locked);
  const ma=take(a), mb=take(b);
  batchUndo(["plan","tasks"],"swap focus days");
  const place=(to,list)=>{const placed=[];return list.map(x=>{const dur=blockMin(x);const want=toMin(x.start);
    const slot=findSlot(to,dur,{exclude:y=>ma.concat(mb).some(z=>z.id===y.id),extra:placed,after:want})||findSlot(to,dur,{exclude:y=>ma.concat(mb).some(z=>z.id===y.id),extra:placed});
    const s=slot?slot.s:want; placed.push({s,e:s+dur}); return Object.assign({},x,{start:minTo(s),end:minTo(s+dur)});});};
  const toB=place(b,ma), toA=place(a,mb);
  const swapF=(d,src)=>editDay(d,x=>{x.focusFolder=src.focusFolder||null;x.focus=src.focus||null;x.focusSub=src.focusSub||null;if(src.preset)x.preset=src.preset;},{noUndo:true,render:false});
  const fa={focusFolder:pa.focusFolder,focus:pa.focus,focusSub:pa.focusSub,preset:pa.preset}, fb={focusFolder:pb.focusFolder,focus:pb.focus,focusSub:pb.focusSub,preset:pb.preset};
  swapF(a,fb); swapF(b,fa);
  editDay(a,x=>{x.blocks=(x.blocks||[]).filter(y=>!ma.some(z=>z.id===y.id)).concat(toA);},{noUndo:true,render:false});
  editDay(b,x=>{x.blocks=(x.blocks||[]).filter(y=>!mb.some(z=>z.id===y.id)).concat(toB);},{noUndo:true,render:false});
  update("tasks",s=>{toB.forEach(x=>{const t=x.taskId&&s.items.find(y=>y.id===x.taskId);if(t)t.date=b;});toA.forEach(x=>{const t=x.taskId&&s.items.find(y=>y.id===x.taskId);if(t)t.date=a;});},{noUndo:true,render:false});
  ui.swapSel=[];render();toastUndo(`Swapped ${fmtLong(a)} and ${fmtLong(b)}.`);
};

/* ---------- shared page chrome for every page ---------- */
const pageHero=(title,sub,right,extra)=>`<header class="hero"><div><h1 class="big">${title}</h1>${sub?`<p class="sub">${sub}</p>`:""}${extra||""}</div>${right?`<div class="hero-r">${right}</div>`:""}</header>`;
const pageBanner=(inner,cls)=>`<section class="banner slim ${cls||""}">${alpsArt()}<div class="banner-in">${inner}</div></section>`;
const tabSeg=(items,val,act)=>`<div class="seg big">${items.map(([k,l])=>`<button data-act="${act}" data-v="${k}" aria-pressed="${val===k}">${l}</button>`).join("")}</div>`;

/* ---------- reorder sessions within a day ---------- */
function isMovable(b,date){return !b.done&&!b.locked&&!(ui.timer&&ui.timer.blockId===b.id)&&!(date===today()&&toMin(b.end)<=nowMin());}
function movableOrder(date){return dayBlocks(date).filter(b=>isMovable(b,date)).map(b=>b.id);}
// Re-time the movable sessions in the given order, starting at the earliest of their current starts
function reorderSessions(date,ids){
  const bl=dayBlocks(date), mv=ids.map(id=>bl.find(b=>b.id===id)).filter(Boolean); if(mv.length<2)return;
  const set=new Set(mv.map(b=>b.id)); let cursor=Math.min(...mv.map(b=>toMin(b.start)));
  const placed=[], res={}; let failed=0;
  mv.forEach(b=>{const dur=blockMin(b);const slot=findSlot(date,dur,{after:cursor,exclude:x=>set.has(x.id),extra:placed});
    if(slot){res[b.id]=slot.s;placed.push({s:slot.s,e:slot.s+dur+15});cursor=slot.s+dur+15;}else failed++;});
  if(failed){toast("Not enough free time later in the day to fit that order. Nothing changed.");return render();}
  editDay(date,d=>{(d.blocks||[]).forEach(x=>{if(res[x.id]!=null){const dur=blockMin(x);x.start=minTo(res[x.id]);x.end=minTo(res[x.id]+dur);x.gen=false;}});},{label:"reorder sessions"});
  ui.fresh=new Set([ids[0]]);
}
ACT["blk-shift"]=el=>{const d=el.dataset.d,id=el.dataset.id,o=movableOrder(d),i=o.indexOf(id),j=i+Number(el.dataset.v);
  if(i<0||j<0||j>=o.length){toast(Number(el.dataset.v)<0?"Already the first movable session.":"Already the last movable session.");return;}
  [o[i],o[j]]=[o[j],o[i]];reorderSessions(d,o);ui.fresh=new Set([id]);render();toastUndo("Order changed, times updated.");};

/* ---------- home: one list of everything open, from every folder ---------- */
const itemTime=x=>x.createdAt||(x.created&&typeof x.created==="number"?x.created:x.created?parseD(x.created).getTime()+12*3600e3:0);
function ageLabel(ms){if(!ms)return "a while ago";const d=daysBetween(iso(new Date(ms)),today());return d<=0?"today":d===1?"yesterday":d<7?`${d} days ago`:d<60?`${Math.round(d/7)} wk ago`:new Date(ms).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});}
function hubItems(){
  const out=[];
  S.tasks.items.forEach(t=>{if(t.done||t.someday)return;
    const type=t.kind==="idea"?"idea":t.rec?"reminder":"task";out.push({type,t,time:itemTime(t)});});
  Object.values(N).forEach(n=>{if(n.archived)return;out.push({type:"note",n,time:n.created||n.updated||0});});
  return out;
}
function hubSection(){
  const sort=ui.hubSort||"new", type=ui.hubType||"all", all=hubItems();
  const count=k=>all.filter(x=>k==="all"||(k==="notes"?x.type==="note"||x.type==="idea":k==="tasks"?x.type==="task":x.type==="reminder")).length;
  let list=all.filter(x=>type==="all"||(type==="notes"?x.type==="note"||x.type==="idea":type==="tasks"?x.type==="task":x.type==="reminder"));
  list.sort((a,b)=>sort==="old"?a.time-b.time:b.time-a.time);
  const lim=ui.hubAll?list.length:12, shown=list.slice(0,lim);
  const row=x=>x.n?`<div class="task note-row"><span class="nic" aria-hidden="true">${ic("doc","sm")}</span><div class="task-main"><button class="lnk-t" data-act="open-note" data-id="${x.n.id}">${esc(x.n.title||"Untitled note")}</button><div class="task-meta">${x.n.folder?chip(x.n.folder):`<span class="chip" style="--c:var(--faint)">Inbox</span>`}<span class="m">note · added ${ageLabel(x.time)}</span>${stripHtml(x.n.html).trim()?`<span class="m excerpt">${esc(stripHtml(x.n.html).trim().slice(0,70))}</span>`:""}</div></div></div>`
    :x.type==="idea"?ideaRow(x.t):taskRow(x.t,{age:true});
  return `<section class="hub"><div class="h2row"><h2>Inbox <span class="muted hub-sub">· everything open, from every folder</span></h2></div>
    <div class="hub-ctl"><div class="chips">${[["all","All"],["tasks","Tasks"],["reminders","Reminders"],["notes","Notes & ideas"]].map(([k,l])=>`<button class="fchip" data-act="hub-type" data-v="${k}" aria-pressed="${type===k}">${l} <small>${count(k)}</small></button>`).join("")}</div>
      ${seg([["new","Newest first"],["old","Oldest first"]],sort,"hub-sort")}</div>
    <div class="hub-list">${shown.map(row).join("")||`<p class="empty">Nothing open here. Nice.</p>`}</div>
    ${list.length>12?`<button class="lnk" data-act="hub-all">${ui.hubAll?"Show fewer":`Show all ${list.length}`}</button>`:""}
  </section>`;
}
ACT["hub-sort"]=el=>{ui.hubSort=el.dataset.v;saveUi();render();};
ACT["hub-type"]=el=>{ui.hubType=el.dataset.v;ui.hubAll=false;saveUi();render();};
ACT["hub-all"]=()=>{ui.hubAll=!ui.hubAll;render();};

/* ---------- manual time logging ---------- */
const durLabel=min=>Math.abs(min-Math.round(min))<1/120?hm(Math.round(min)):fmtSec(min*60);
ACT["log-open"]=el=>{ui.logOpen=el.dataset.id;ui.openTask=null;render();setTimeout(()=>{const i=document.getElementById("lg-t");if(i){i.focus();i.select();}},20);};
ACT["log-cancel"]=()=>{ui.logOpen=null;render();};
function logSave(el){
  const d=el.dataset.d,id=el.dataset.id,b=dayBlocks(d).find(x=>x.id===id); if(!b)return;
  const m=parseDurStr((document.getElementById("lg-t")||{}).value); if(!m||m<=0){toast("Couldn't read that. Try 45, 1h20 or 1:20:30.");return;}
  if(m>16*60){toast("That's more than 16 hours. Check the number.");return;}
  const done=(document.getElementById("lg-done")||{}).checked; ui.logOpen=null;
  if(done){blkComplete(d,id,m,{exact:true});return;}
  batchUndo(["plan","log"],"log time");
  editDay(d,x=>{const y=(x.blocks||[]).find(z=>z.id===id);if(y)y.logged=(y.logged||0)+m;},{noUndo:true,render:false});
  update("log",s=>{const day=s.days[d]||(s.days[d]={});day[b.lane||"other"]=Math.round(((day[b.lane||"other"]||0)+m/60)*10000)/10000;},{noUndo:true});
  toastUndo(`Logged ${durLabel(m)} on “${blockTitle(b)}”. It stays open.`);
}
KEY["log-save"]=logSave; ACT["log-save"]=logSave;
// correct the time on a finished session (e.g. the timer kept running)
CH["log-edit"]=el=>{const d=el.dataset.d,id=el.dataset.id,b=dayBlocks(d).find(x=>x.id===id); if(!b||!b.done)return;
  const m=parseDurStr(el.value); if(m==null||m<0){toast("Couldn't read that. Try 45, 1h20 or 1:20:30.");return render();}
  const prev=b.actual!=null?b.actual:blockMin(b), diff=m-prev; if(Math.abs(diff)<1/120)return;
  batchUndo(["plan","log"],"correct logged time");
  editDay(d,x=>{const y=(x.blocks||[]).find(z=>z.id===id);if(y){y.actual=m;y.actualSec=Math.round(m*60);}},{noUndo:true,render:false});
  update("log",s=>{const day=s.days[d]||(s.days[d]={});const l=b.lane||"other";day[l]=Math.max(0,Math.round(((day[l]||0)+diff/60)*10000)/10000);},{noUndo:true});
  toastUndo(`Logged time changed to ${durLabel(m)} (was ${durLabel(prev)}).`);};
// time spent with no session: becomes a finished session, so it counts in logs, reviews and the exam plan
ACT["lx-open"]=el=>{ui.lxOpen=el.dataset.d;ui.addSess=null;render();setTimeout(()=>{const i=document.getElementById("lx-x");if(i)i.focus();},20);};
ACT["lx-cancel"]=()=>{ui.lxOpen=null;render();};
function lxSave(el){
  const d=el.dataset.d, g=id=>(document.getElementById(id)||{}), title=(g("lx-x").value||"").trim(), cv=g("lx-c").value;
  const m=parseDurStr(g("lx-t").value), end=parseTimeStr(g("lx-e").value);
  if(!title&&!cv){toast("Say what you worked on or pick a type.");return;}
  if(!m||m<=0){toast("Couldn't read the time. Try 45, 1h20 or 1:20:30.");return;}
  if(end==null){toast("Couldn't read the finish time. Try 14:30 or 2:30pm.");return;}
  const f=cv?resolveCat(cv):(parseCapture(title).folder||null), dur=Math.ceil(m), st=Math.max(0,end-dur), lane=(f&&laneOf(f))||"other";
  batchUndo(["plan","log"],"log time");
  editDay(d,x=>{(x.blocks||(x.blocks=[])).push({id:"b"+uid(),lane,folder:f,sub:f?courseIdForFolder(f):null,start:minTo(st),end:minTo(st+dur),label:title,done:true,actual:m,actualSec:Math.round(m*60),manual:true});},{noUndo:true,render:false});
  update("log",s=>{const day=s.days[d]||(s.days[d]={});day[lane]=Math.round(((day[lane]||0)+m/60)*10000)/10000;},{noUndo:true});
  ui.lxOpen=null;render();toastUndo(`Logged ${durLabel(m)}${f?" of "+fLabel(f):""} (${minTo(st)}–${minTo(end)}).`);}
KEY["lx-save"]=lxSave; ACT["lx-save"]=lxSave;
