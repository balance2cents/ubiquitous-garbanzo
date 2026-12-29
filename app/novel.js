"use strict";
/* Four Lanes — Palimpsest inside the Novel folder.
   The embed lives outside #view, because render() rewrites #view on every change and would reload the writing desk.
   Once opened it stays loaded, so moving to another page and back keeps the place in a chapter. */
const PALIMPSEST="https://claude.ai/artifact/1TNHADg8T5BAhcPs5SFEcm";
const novelDesk={handle:null,started:false,theme:null};
function novelFolder(){const f=folderByRef("book","book")||FOLD().find(x=>x.kind==="book"&&!x.archived);return f&&!f.archived?f:null;}
function onNovelDesk(){if(ui.route.view!=="folder"||ui.route.tab!=="palimpsest")return false;const f=fById(ui.route.id);return !!f&&f.kind==="book"&&!f.archived;}
function viewNovelDesk(f,tabs){
  return `<div class="nd-h"><div class="crumbs">${crumbs(f.id)}</div>${tabSeg(tabs,"palimpsest","ws-tab")}<a class="lnk nd-out" data-ext href="${PALIMPSEST}" target="_blank" rel="noopener">Open on its own ↗</a></div>`;
}
function novelTheme(){const t=uiTheme();return t==="light"||t==="dark"?t:null;}
function novelCall(){const c={server:"Artifacts",tool:"render_artifact",input:{slug:PALIMPSEST}},t=novelTheme();if(t)c.theme=t;return c;}
function novelSize(){
  const el=document.getElementById("noveldesk"); if(!el||el.hidden)return;
  const top=el.getBoundingClientRect().top+window.scrollY;
  el.style.height=Math.max(460,Math.floor(window.innerHeight-top))+"px";
}
function novelFailed(){
  const p=document.getElementById("nd-msg"); if(p)p.textContent="Palimpsest couldn't open inside Four Lanes this time. Your writing is safe in Palimpsest itself.";
}
async function novelStart(){
  const n=novelDesk; if(n.started)return; n.started=true; n.theme=novelTheme();
  try{
    const embed=window.claude&&window.claude.use?await window.claude.use("embed"):null;
    if(!embed||!embed.render){novelFailed();return;}
    n.handle=await embed.render(document.getElementById("nd-frame"),novelCall());
    if(!n.handle){novelFailed();return;}
    if(n.handle.onStatus)n.handle.onStatus(s=>{if(s&&(s.status==="blocked"||s.status==="fallback"))novelFailed();});
  }catch(e){console.error(e);novelFailed();}
}
function novelSync(){
  const el=document.getElementById("noveldesk"), on=onNovelDesk();
  document.body.classList.toggle("novel-on",on); el.hidden=!on;
  if(!on)return;
  novelSize(); novelStart();
  const n=novelDesk; if(n.handle&&n.handle.update&&n.theme!==novelTheme()){n.theme=novelTheme();n.handle.update(novelCall());}
}
window.addEventListener("resize",novelSize);
ACT["go-palimpsest"]=()=>{const f=novelFolder();if(!f){toast("The Novel folder is archived. Restore it to open Palimpsest here.");return;}go({view:"folder",id:f.id,tab:"palimpsest"});};
// The address …#palimpsest opens the desk directly.
function novelFromHash(){if(location.hash!=="#palimpsest")return;const f=novelFolder();if(f){ui.route={view:"folder",id:f.id,tab:"palimpsest"};saveUi();}}
window.addEventListener("hashchange",()=>{if(location.hash==="#palimpsest"){novelFromHash();render();}});
