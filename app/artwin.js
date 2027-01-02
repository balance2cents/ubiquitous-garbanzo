"use strict";
/* Four Lanes — open Claude artifacts in a window inside Four Lanes.
   Inside the Claude app, claude.ai links are kept by Claude itself and open there, so a link can't send them to a browser.
   Instead, artifact links open here as a live embed in a full-screen window. The window lives outside #view, so render()
   never reloads it, and the last few artifacts stay loaded while hidden: reopening one keeps your place. */
const ART_RE=/^https:\/\/claude\.ai\/(code\/)?artifact\/[A-Za-z0-9_-]+/;
const artWin={cur:null,frames:[]}; // frames: [{url,el,handle,title}], most recent last
const ART_KEEP=3;
function isArtifactUrl(u){return typeof u==="string"&&ART_RE.test(u);}
function artTheme(){const t=uiTheme();return t==="light"||t==="dark"?t:null;}
function artCall(url){const c={server:"Artifacts",tool:"render_artifact",input:{slug:url}},t=artTheme();if(t)c.theme=t;return c;}
function artFallback(fr,why,reason){
  const m=fr.el.querySelector(".aw-msg"); if(!m)return;
  const r=reason&&String(reason).trim();
  m.innerHTML=esc(why||"Claude wouldn't show this artifact inside Four Lanes.")+(r?`<br><span class="muted small">Claude's reason: ${esc(r.slice(0,200))}</span>`:"")+
    `<br><span class="muted small">Artifacts that use the microphone, dictation or read-aloud can't run inside another artifact. ${inAppWindow?"Use “Open in browser” above, or install that artifact as its own app from Claude.":inDeskApp()?"Install that artifact as its own app from Claude (its menu → Install as app), or use “Copy link”.":"Use “Open in Claude” above."}</span>`;
  fr.el.classList.add("aw-failed");
}
const awReason=s=>!s?"":typeof s==="string"?s:(s.reason&&(typeof s.reason==="string"?s.reason:(s.reason.message||s.reason.code||JSON.stringify(s.reason))))||s.status||"";
async function artLoad(fr){
  try{
    const embed=window.claude&&window.claude.use?await window.claude.use("embed"):null;
    if(!embed||!embed.render){artFallback(fr,"Opening artifacts inside Four Lanes isn't available in this window.","embedding unavailable here");return;}
    fr.handle=await embed.render(fr.el,artCall(fr.url));
    if(!fr.handle){artFallback(fr,null,"no embed returned");return;}
    fr.theme=artTheme();
    if(fr.handle.status==="blocked"||fr.handle.status==="fallback")artFallback(fr,null,fr.handle.status);
    if(fr.handle.onStatus)fr.handle.onStatus(s=>{if(s&&(s.status==="blocked"||s.status==="fallback"))artFallback(fr,null,awReason(s));});
  }catch(e){console.error(e);artFallback(fr,null,(e&&(e.message||e.code))||"error");}
}
// Where an artifact opens:
//  phone: full screen inside Four Lanes.
//  computer: a side panel next to Four Lanes (default); or, once Four Lanes is installed as a desktop app, the
//  Four Lanes app window with the artifact full screen inside it (the click hands the address over through your
//  private storage, then asks Claude to open the app); or, in a normal browser only, a separate browser window.
//  The Claude desktop app blocks claude.ai pop-up windows, so that last option is hidden there.
const awPhone=()=>window.matchMedia("(max-width: 899px)").matches;
let DESK=null, deskState="pending", inAppWindow=false, handoffSeen=0;
(async()=>{
  try{DESK=window.claude&&window.claude.use?await window.claude.use("desktop"):null;}catch(e){DESK=null;}
  inAppWindow=!!(DESK&&DESK.window);
  try{deskState=DESK&&DESK.install?await DESK.install.state():"unavailable";}catch(e){deskState="unavailable";}
  if(inAppWindow){ui.awMax=true;deskIcon();handoffCheck();}
  if(typeof render==="function"&&(inAppWindow||ui.route.view==="settings"||artWin.frames.length)){render();artLayout();}
})();
// inside the Claude desktop app (main window or the installed app window), pop-up windows to claude.ai are blocked
const inDeskApp=()=>inAppWindow||deskState==="available"||deskState==="installed";
function copyLink(url,msg){const done=()=>toast(msg||"Link copied. Paste it into your browser to open it.");
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).then(done,()=>toast("Couldn't copy. The link is "+url));else toast("The link is "+url);}

const canAppWindow=()=>!inAppWindow&&deskState==="installed"&&!!(DESK&&DESK.install&&DESK.install.open);
const canBrowserWindow=()=>!awPhone()&&!inAppWindow; // separate window: available on every computer again
function artPref(){let v="side";try{v=localStorage.getItem("fourlanes.artmode")||"side";}catch(e){}
  if(v==="app"&&canAppWindow())return "app"; if(v==="window"&&canBrowserWindow())return "window"; return "side";}
function artPrefRaw(){try{return localStorage.getItem("fourlanes.artmode")||"side";}catch(e){return "side";}}
function artTitleFor(url){const m=S.materials.items.find(x=>x.url&&x.url.match(ART_RE)&&x.url.match(ART_RE)[0]===url);return m?m.title:null;}
function artSetPref(v){try{localStorage.setItem("fourlanes.artmode",v);}catch(e){}}
function awWidth(){let w=0;try{w=Number(localStorage.getItem("fourlanes.aww"))||0;}catch(e){}if(!w)w=Math.round(window.innerWidth*.46);return Math.max(360,Math.min(window.innerWidth-440,w));}
// opens the artifact the way a normal link does: a real <a target="_blank" rel="noopener noreferrer"> click.
// There's no reliable way to know whether the host then blocks the new tab, so the caller offers "Copy link".
function artPopout(url){const a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.dataset.ext="";a.style.display="none";document.body.appendChild(a);a.click();a.remove();return true;}
const artWindowMode=()=>!awPhone()&&!inAppWindow&&artPref()==="window";
function artCopyToast(url,title){toast(`Opening ${title||"the artifact"} in a new tab. If it says “refused to connect”, copy the link and paste it into your browser.`,{act:"art-copy",label:"Copy link",data:`data-url="${esc(url)}"`,ms:14000});}
ACT["art-copy"]=el=>{const u=el.dataset.url;if(!u)return;const done=()=>toast("Link copied. Paste it into your browser's address bar.");
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(done,()=>toast("Couldn't copy automatically. The link: "+u,{act:"noop",label:"OK",ms:20000}));else toast("The link: "+u,{act:"noop",label:"OK",ms:20000});};
ACT["noop"]=()=>{};
// hand the artifact to the Four Lanes app window. Must run inside the click: open() needs it.
function artToApp(url,title){
  if(!mindOk()||!canAppWindow())return false;
  M.handoff={url,title:title||"",at:Date.now()}; mSave("handoff"); mFlushAll();
  let p; try{p=DESK.install.open();}catch(e){return false;}
  // if Claude never answers (the app doesn't launch), don't leave the click doing nothing
  let settled=false;const here=msg=>{if(settled)return;settled=true;toast(msg);artOpen(url,title,{here:true});};
  const t=setTimeout(()=>here("The Four Lanes app didn't open, so it opened here. You can switch this in Settings."),5000);
  Promise.resolve(p).then(r=>{if(r==="opened"){if(!settled){settled=true;clearTimeout(t);toast(`Opened ${title||"it"} in the Four Lanes app window.`);}}else{clearTimeout(t);here(r==="cancelled"?"Cancelled. It opened here instead.":"Couldn't open the Four Lanes app, so it opened here.");}})
    .catch(()=>{clearTimeout(t);here("Couldn't open the Four Lanes app, so it opened here.");});
  return true;
}
// in the app window: open whatever the main window handed over, once, then clear it
function handoffCheck(){
  if(!inAppWindow||typeof M==="undefined"||!mindOk())return; const h=M.handoff;
  if(!h||!h.url||!h.at||h.at<=handoffSeen)return; handoffSeen=h.at;
  if(Date.now()-h.at>5*60*1000||!isArtifactUrl(h.url))return;
  ui.awMax=true; artOpen(h.url,h.title||artTitleFor(h.url.match(ART_RE)[0])||"Artifact",{here:true});
  M.handoff={url:null,title:"",at:h.at}; mSave("handoff");
}
function deskIcon(){try{const c=document.createElement("canvas");c.width=c.height=256;const x=c.getContext("2d");
  x.fillStyle="#F6F3EE";x.fillRect(0,0,256,256);x.fillStyle="#A8432F";const r=56;x.beginPath();x.moveTo(r,0);x.arcTo(256,0,256,256,r);x.arcTo(256,256,0,256,r);x.arcTo(0,256,0,0,r);x.arcTo(0,0,256,0,r);x.fill();
  x.strokeStyle="#F6F3EE";x.lineWidth=16;x.lineCap="round";for(let i=0;i<4;i++){const o=60+i*38;x.beginPath();x.moveTo(o,196);x.lineTo(o+40,60);x.stroke();}
  DESK.app&&DESK.app.dock&&DESK.app.dock.setIcon(c.toDataURL("image/png")).catch(()=>{});}catch(e){}}
function artLayout(){
  const box=document.getElementById("artwin"),open=!box.hidden,side=open&&!awPhone()&&!ui.awMax;
  box.classList.toggle("side",side); document.body.classList.toggle("aw-side-on",side); document.body.classList.toggle("aw-on",open&&!side);
  document.documentElement.style.setProperty("--aww",awWidth()+"px");
  const tabs=document.getElementById("aw-tabs");
  if(tabs)tabs.innerHTML=artWin.frames.slice().reverse().map(f=>`<button class="aw-tab ${f===artWin.cur?"on":""}" data-act="art-tab" data-url="${esc(f.url)}" title="${esc(f.title)}">${esc(f.title)}</button>`).join("");
  const mx=document.getElementById("aw-max"); if(mx){mx.hidden=awPhone();mx.textContent=ui.awMax?"◧ Side panel":"⤢ Full screen";}
  const pop=document.getElementById("aw-pop"); if(pop){pop.hidden=awPhone()||!(canAppWindow()||canBrowserWindow());pop.textContent=canAppWindow()?"⧉ Four Lanes window":"⧉ New window";}
  const pill=document.getElementById("aw-pill");
  if(pill){const last=artWin.last;pill.hidden=open||!last||!artWin.frames.includes(last);if(!pill.hidden)pill.innerHTML=`◧ ${esc(last.title)}${artWin.frames.length>1?` <small>+${artWin.frames.length-1}</small>`:""}`;}
}
function artOpen(url,title,opts){
  url=String(url).match(ART_RE)[0];
  if(!(opts&&opts.here)&&!awPhone()&&!inAppWindow){const pr=artPref();
    if(pr==="app"&&artToApp(url,title))return;
    if(pr==="window"){artPopout(url);artCopyToast(url,title);return;}}
  if(inAppWindow)ui.awMax=true;
  const box=document.getElementById("artwin"), host=document.getElementById("aw-frames");
  let fr=artWin.frames.find(x=>x.url===url);
  if(!fr){
    const el=document.createElement("div");el.className="aw-frame";el.title=title||"Artifact";
    el.innerHTML=`<div class="aw-wait"><p class="aw-msg">Opening ${esc(title||"artifact")}…</p></div>`;
    host.appendChild(el);fr={url,el,handle:null,title:title||"Artifact"};artWin.frames.push(fr);
    while(artWin.frames.length>ART_KEEP){const old=artWin.frames.shift();try{old.handle&&old.handle.remove&&old.handle.remove();}catch(e){}old.el.remove();}
    artLoad(fr);
  }else{artWin.frames=artWin.frames.filter(x=>x!==fr).concat(fr);if(title)fr.title=title;}
  if(fr.title==="Artifact"){const t=artTitleFor(url);if(t)fr.title=t;}
  if(fr.handle&&fr.handle.update&&fr.theme!==artTheme()){fr.theme=artTheme();fr.handle.update(artCall(fr.url));}
  artWin.frames.forEach(x=>x.el.hidden=x!==fr);
  artWin.cur=fr; artWin.last=fr;
  document.getElementById("aw-title").textContent=fr.title;
  const out=document.getElementById("aw-out");out.href=fr.url;
  box.hidden=false; artLayout();
  if(awPhone()||ui.awMax)document.getElementById("aw-close").focus({preventScroll:true});
}
function artClose(){const box=document.getElementById("artwin");if(!box||box.hidden)return;box.hidden=true;artWin.cur=null;artLayout();}
ACT["art-close"]=artClose;
ACT["art-tab"]=el=>{const f=artWin.frames.find(x=>x.url===el.dataset.url);if(f)artOpen(f.url,f.title,{here:true});};
ACT["art-max"]=()=>{ui.awMax=!ui.awMax;artLayout();};
ACT["art-pop"]=()=>{const f=artWin.cur;if(!f)return;
  if(canAppWindow()){if(artToApp(f.url,f.title))artClose();return;}
  if(canBrowserWindow()){artPopout(f.url);artCopyToast(f.url,f.title);}};
ACT["art-reopen"]=()=>{const f=artWin.last;if(f)artOpen(f.url,f.title,{here:true});};
ACT["art-pref"]=el=>{artSetPref(el.dataset.v);render();artRelink();toast(el.dataset.v==="app"?"Artifacts will open in the Four Lanes app window.":el.dataset.v==="window"?"Artifacts will open in a separate browser window.":"Artifacts will open in a side panel on this computer.");};
ACT["desk-install"]=()=>{if(!DESK||!DESK.install)return;let p;try{p=DESK.install.request();}catch(e){toast("Couldn't start the install.");return;}
  Promise.resolve(p).then(r=>{if(r==="installed"){deskState="installed";artSetPref("app");render();toast("Four Lanes is installed as an app. Artifacts will now open in its window.");}else if(r==="cancelled")toast("Install cancelled.");else toast("Installing isn't available here.");}).catch(()=>toast("Couldn't install."));};
document.addEventListener("keydown",ev=>{if(ev.key==="Escape"&&artWin.cur&&(awPhone()||ui.awMax)){ev.preventDefault();artClose();}});
// drag the panel's left edge to resize it (iframes swallow pointer events, so they're switched off while dragging)
document.addEventListener("pointerdown",ev=>{const rs=ev.target.closest&&ev.target.closest("#aw-rs");if(!rs)return;ev.preventDefault();document.body.classList.add("aw-drag");
  const move=e=>{const w=Math.max(360,Math.min(window.innerWidth-440,window.innerWidth-e.clientX));document.documentElement.style.setProperty("--aww",w+"px");try{localStorage.setItem("fourlanes.aww",String(w));}catch(x){}};
  const up=()=>{document.body.classList.remove("aw-drag");document.removeEventListener("pointermove",move);document.removeEventListener("pointerup",up);};
  document.addEventListener("pointermove",move);document.addEventListener("pointerup",up);});
window.addEventListener("resize",()=>{if(artWin.frames.length)artLayout();});
// Claude's own page code sees taps on claude.ai links before the page does and opens them in Claude.
// So artifact links in the planner are de-linked as they render: the address moves to data-art and the href goes,
// leaving nothing for Claude to catch. Taps open the window instead. Links marked data-ext stay real links.
function artDelink(root){
  const sel='a[href^="https://claude.ai/"]:not([data-ext])', list=[...root.querySelectorAll(sel)];
  if(root.matches&&root.matches(sel))list.push(root);
  const win=artWindowMode();
  list.forEach(a=>{
    const u=a.getAttribute("href"); if(!isArtifactUrl(u))return;
    if(win){a.target="_blank";a.rel="noopener noreferrer";a.dataset.winlink="";return;} // plain link, opened by the browser
    a.dataset.art=u;a.removeAttribute("href");a.removeAttribute("target");a.setAttribute("role","link");a.tabIndex=0;
  });
}
function artFromEl(a,ev){
  ev.preventDefault();ev.stopPropagation();
  if(a.dataset.act==="mat-open"&&a.dataset.id)touchRecent("material",a.dataset.id);
  const m=a.dataset.id&&S.materials.items.find(x=>x.id===a.dataset.id);
  artOpen(a.dataset.art||a.href,(m&&m.title)||a.textContent.replace(/[↗◎]/g,"").trim());
}
document.addEventListener("click",ev=>{
  const a=ev.target.closest&&ev.target.closest("a[data-art],a[href]"); if(!a||a.dataset.ext!=null)return;
  if(a.dataset.winlink!=null&&a.getAttribute("href")){ // separate-window mode: never intercept, just offer the fallback
    if(a.dataset.act==="mat-open"&&a.dataset.id)touchRecent("material",a.dataset.id);
    const m=a.dataset.id&&S.materials.items.find(x=>x.id===a.dataset.id);
    artCopyToast(a.href,(m&&m.title)||a.textContent.replace(/[↗◎]/g,"").trim()); return;}
  if(a.dataset.art||isArtifactUrl(a.href))artFromEl(a,ev);
},true);
document.addEventListener("keydown",ev=>{if(ev.key!=="Enter")return;const a=ev.target.closest&&ev.target.closest("a[data-art]");if(a)artFromEl(a,ev);},true);
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1)artDelink(n);}).observe(document.documentElement,{childList:true,subtree:true});
artDelink(document);

// after switching modes, rebuild links that aren't redrawn by render() (e.g. the sidebar is, the artifact header isn't)
function artRelink(){if(typeof render==="function")render();artDelink(document);}
