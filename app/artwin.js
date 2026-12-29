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
function artOpen(url,title){
  url=String(url).match(ART_RE)[0];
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
  artWin.cur=fr;
  document.getElementById("aw-title").textContent=fr.title;
  const out=document.getElementById("aw-out");out.href=fr.url;
  box.hidden=false;document.body.classList.add("aw-on");
  document.getElementById("aw-close").focus({preventScroll:true});
}
function artClose(){const box=document.getElementById("artwin");if(!box||box.hidden)return;box.hidden=true;document.body.classList.remove("aw-on");artWin.cur=null;}
ACT["art-close"]=artClose;
document.addEventListener("keydown",ev=>{if(ev.key==="Escape"&&artWin.cur){ev.preventDefault();artClose();}});
// Every artifact link in the planner opens in the window. Cmd/Ctrl/Shift-click, and links marked data-ext, keep the normal behavior.
document.addEventListener("click",ev=>{
  const a=ev.target.closest&&ev.target.closest("a[href]"); if(!a||a.dataset.ext!=null)return;
  if(!isArtifactUrl(a.href)||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
  ev.preventDefault();ev.stopPropagation();
  if(a.dataset.act==="mat-open"&&a.dataset.id)touchRecent("material",a.dataset.id);
  const m=a.dataset.id&&S.materials.items.find(x=>x.id===a.dataset.id);
  artOpen(a.href,(m&&m.title)||a.textContent.replace(/[↗◎]/g,"").trim());
},true);
