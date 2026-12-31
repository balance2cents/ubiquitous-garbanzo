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
function artFallback(fr,why){
  const m=fr.el.querySelector(".aw-msg"); if(!m)return;
  m.textContent=why||"This artifact couldn't open inside Four Lanes. Use “Open in Claude” above.";
  fr.el.classList.add("aw-failed");
}
async function artLoad(fr){
  try{
    const embed=window.claude&&window.claude.use?await window.claude.use("embed"):null;
    if(!embed||!embed.render){artFallback(fr,"Opening artifacts inside Four Lanes isn't available here. Use “Open in Claude” above.");return;}
    fr.handle=await embed.render(fr.el,artCall(fr.url));
    if(!fr.handle){artFallback(fr);return;}
    fr.theme=artTheme();
    if(fr.handle.onStatus)fr.handle.onStatus(s=>{if(s&&(s.status==="blocked"||s.status==="fallback"))artFallback(fr);});
  }catch(e){console.error(e);artFallback(fr);}
}
// Phone: full screen inside Four Lanes. Computer: a side panel next to Four Lanes (resizable, tabs), or, if you
// choose it in Settings, a separate browser window. "⧉ New window" pops the current one out any time.
const awPhone=()=>window.matchMedia("(max-width: 899px)").matches;
function artPref(){try{return localStorage.getItem("fourlanes.artmode")||"side";}catch(e){return "side";}}
function artSetPref(v){try{localStorage.setItem("fourlanes.artmode",v);}catch(e){}}
function awWidth(){let w=0;try{w=Number(localStorage.getItem("fourlanes.aww"))||0;}catch(e){}if(!w)w=Math.round(window.innerWidth*.46);return Math.max(360,Math.min(window.innerWidth-440,w));}
function artPopout(url){const w=window.open(url,"_blank","popup=yes,width=1100,height=900");if(w){try{w.opener=null;}catch(e){}return true;}return false;}
function artLayout(){
  const box=document.getElementById("artwin"),open=!box.hidden,side=open&&!awPhone()&&!ui.awMax;
  box.classList.toggle("side",side); document.body.classList.toggle("aw-side-on",side); document.body.classList.toggle("aw-on",open&&!side);
  document.documentElement.style.setProperty("--aww",awWidth()+"px");
  const tabs=document.getElementById("aw-tabs");
  if(tabs)tabs.innerHTML=artWin.frames.slice().reverse().map(f=>`<button class="aw-tab ${f===artWin.cur?"on":""}" data-act="art-tab" data-url="${esc(f.url)}" title="${esc(f.title)}">${esc(f.title)}</button>`).join("");
  const mx=document.getElementById("aw-max"); if(mx){mx.hidden=awPhone();mx.textContent=ui.awMax?"◧ Side panel":"⤢ Full screen";}
  const pop=document.getElementById("aw-pop"); if(pop)pop.hidden=awPhone();
  const pill=document.getElementById("aw-pill");
  if(pill){const last=artWin.last;pill.hidden=open||!last||!artWin.frames.includes(last);if(!pill.hidden)pill.innerHTML=`◧ ${esc(last.title)}${artWin.frames.length>1?` <small>+${artWin.frames.length-1}</small>`:""}`;}
}
function artOpen(url,title){
  url=String(url).match(ART_RE)[0];
  if(!awPhone()&&artPref()==="window"){if(artPopout(url)){toast(`Opened ${title||"it"} in a new window.`);return;}toast("Your browser blocked the new window, so it opened in the side panel.");}
  const box=document.getElementById("artwin"), host=document.getElementById("aw-frames");
  let fr=artWin.frames.find(x=>x.url===url);
  if(!fr){
    const el=document.createElement("div");el.className="aw-frame";el.title=title||"Artifact";
    el.innerHTML=`<div class="aw-wait"><p class="aw-msg">Opening ${esc(title||"artifact")}…</p></div>`;
    host.appendChild(el);fr={url,el,handle:null,title:title||"Artifact"};artWin.frames.push(fr);
    while(artWin.frames.length>ART_KEEP){const old=artWin.frames.shift();try{old.handle&&old.handle.remove&&old.handle.remove();}catch(e){}old.el.remove();}
    artLoad(fr);
  }else{artWin.frames=artWin.frames.filter(x=>x!==fr).concat(fr);if(title)fr.title=title;}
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
ACT["art-tab"]=el=>{const f=artWin.frames.find(x=>x.url===el.dataset.url);if(f)artOpen(f.url,f.title);};
ACT["art-max"]=()=>{ui.awMax=!ui.awMax;artLayout();};
ACT["art-pop"]=()=>{const f=artWin.cur;if(!f)return;if(artPopout(f.url)){artClose();toast("Opened in a new window. Four Lanes stays here.");}else toast("Your browser blocked the new window. Allow pop-ups for claude.ai, or use Open in Claude.");};
ACT["art-reopen"]=()=>{const f=artWin.last;if(f)artOpen(f.url,f.title);};
ACT["art-pref"]=el=>{artSetPref(el.dataset.v);render();toast(el.dataset.v==="window"?"Artifacts will open in a separate window on this computer.":"Artifacts will open in a side panel on this computer.");};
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
  list.forEach(a=>{
    const u=a.getAttribute("href"); if(!isArtifactUrl(u))return;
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
  if(a.dataset.art||isArtifactUrl(a.href))artFromEl(a,ev);
},true);
document.addEventListener("keydown",ev=>{if(ev.key!=="Enter")return;const a=ev.target.closest&&ev.target.closest("a[data-art]");if(a)artFromEl(a,ev);},true);
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1)artDelink(n);}).observe(document.documentElement,{childList:true,subtree:true});
artDelink(document);
