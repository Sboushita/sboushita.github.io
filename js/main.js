/* Portfolio interactions — no external runtime dependencies */
document.addEventListener("DOMContentLoaded", () => {
"use strict";
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
let lang="fr", filter="all", expanded=false;
const initialFilter=new URLSearchParams(location.search).get("filter");
const opened=new Set(["Fédération Française de Squash"]), projectOpened=new Set();
try{if(["fr","en"].includes(localStorage.getItem("portfolio-language")))lang=localStorage.getItem("portfolio-language")}catch{}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const tags=a=>'<div class="tags">'+a.map(s=>'<span>'+esc(s)+'</span>').join("")+'</div>';
const list=a=>'<ul class="clean-list">'+a.map(s=>'<li>'+esc(s)+'</li>').join("")+'</ul>';
const cats=["all","events","development","operations","business","marketing","digital"];
const featured=["01","04","07","10","11","15"];
if(cats.includes(initialFilter)){filter=initialFilter;expanded=true;}

// Authentic photo assets: retain existing visual until a local image loads.
const photoMap={"10":"olympic-visit.webp?v=12"};
function attachPhoto(el,file,fr,en){
 if(!el||el.querySelector("img.real-photo")||el.dataset.loadingPhoto)return;
 el.dataset.loadingPhoto="1";
 const img=new Image();img.className="real-photo";img.alt=document.documentElement.lang==="en"?en:fr;img.dataset.altFr=fr;img.dataset.altEn=en;img.decoding="async";
 img.addEventListener("load",()=>{el.classList.add("has-photo");el.append(img);el.removeAttribute("aria-hidden")},{once:true});
 img.addEventListener("error",()=>delete el.dataset.loadingPhoto,{once:true});
 img.src=file;
}
const orgLogos={"easyGym":"easygym-vector-logo.png","PureBreeze":"Logo_monogramme_principal.png","Fédération Française de Squash":"logo-ffsquash.webp","Comité National Olympique Marocain":"logo-cnom.webp","Sports Management School":"https://static.wixstatic.com/media/2565f3_65f94f02075f4db0bdc362c7d01c7720~mv2.png","Université Paris Nanterre":"logo-nanterre.webp","Institut Royal de Formation des Cadres":"logo-irfc.webp","Institut des Sciences du Sport":"https://www.wadifapublic.ma/logos/9d8dc5b9-b4d5-42e4-8273-d0a0fe4be201.png"};
function showCareerLogo(wrap,img){
 const canvas=document.createElement("canvas");
 const scale=Math.min(1,240/Math.max(img.naturalWidth,img.naturalHeight));
 canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));
 canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
 const context=canvas.getContext("2d");
 if(!context)return;
 context.drawImage(img,0,0,canvas.width,canvas.height);
 const pixels=context.getImageData(0,0,canvas.width,canvas.height);
 const rgba=pixels.data;
 for(let i=0;i<rgba.length;i+=4){
  const light=Math.min(rgba[i],rgba[i+1],rgba[i+2]);
  const spread=Math.max(rgba[i],rgba[i+1],rgba[i+2])-light;
  if(light>225&&spread<18)rgba[i+3]*=Math.max(0,1-(light-225)/18);
 }
 context.putImageData(pixels,0,0);
 canvas.className=img.className;
 canvas.setAttribute("aria-hidden","true");
 img.replaceWith(canvas);
 wrap.classList.add("logo-transparent");
}

function logos(){
 const targets=[...$$("[data-org]").map(el=>[el.dataset.org,el.querySelector(".org")]),...$$(".degree").map(el=>[el.querySelector("h3+p")?.textContent,el.querySelector("h3")])];
 targets.forEach(([name,anchor])=>{
  if(!anchor||!orgLogos[name])return;
  const slot=anchor.closest(".career-summary")?.querySelector(".career-logo");
  if((slot??anchor.parentElement).querySelector(".org-logo-wrap"))return;
  const wrap=document.createElement("span");wrap.className="org-logo-wrap";wrap.hidden=true;
  const img=new Image();img.className="org-logo";img.alt="";img.decoding="async";img.referrerPolicy="no-referrer";
  img.addEventListener("load",()=>{
   if(anchor.closest(".career-summary")&&new URL(img.src).origin===location.origin){
    showCareerLogo(wrap,img);
   }
   wrap.hidden=false;
  },{once:true});
  img.addEventListener("error",()=>wrap.remove(),{once:true});
  wrap.append(img);
  if(slot)slot.append(wrap);
  else anchor.before(wrap);
  img.src=orgLogos[name];
 });
}



function photos(){
 

 
 $$("[data-photo]").forEach(el=>attachPhoto(el,el.dataset.photo,el.dataset.fr,el.dataset.en));
 $$(".project-card").forEach(card=>{const id=card.querySelector("[data-project]")?.dataset.project;if(photoMap[id])attachPhoto(card.querySelector(".project-cover"),photoMap[id],"Visite olympique — photographie anonymisée","Olympic visit — anonymised photograph")});
 $$(".real-photo").forEach(img=>img.alt=document.documentElement.lang==="en"?img.dataset.altEn:img.dataset.altFr);
}

function renderProjects(){
if(!$("#project-grid"))return;
const t=portfolio.labels[lang], i=lang==="fr"?0:1;
$("#filters").innerHTML=cats.map(c=>'<button type="button" data-filter="'+c+'" aria-pressed="'+(c===filter)+'">'+esc(t[c])+'</button>').join("");
$("#filters").setAttribute("aria-label",i?"Project filters":"Filtres des projets");
let matching=portfolio.projects.filter(p=>filter==="all"||p[4].includes(filter));
let visible=filter==="all"&&!expanded?matching.filter(p=>featured.includes(p[0])):matching;
$("#project-grid").innerHTML=visible.map(p=>'<article class="project-card"><div class="project-cover" aria-hidden="true"><strong>'+p[0]+'</strong><small>'+esc(p[1])+'</small></div><div class="project-body"><small>'+esc(p[1]+' / '+p[2])+'</small><h3>'+esc(i ? p[3] : (p[9] ?? p[3]))+'</h3><p>'+esc(p[5+i])+'</p><details data-project="'+p[0]+'" '+(projectOpened.has(p[0])?"open":"")+'><summary>'+esc(t.details)+' ↗</summary><p>'+esc(t.role)+'</p>'+list(p[7+i])+'</details></div></article>').join("");
$$("[data-project]").forEach(el=>el.addEventListener("toggle",()=>el.open?projectOpened.add(el.dataset.project):projectOpened.delete(el.dataset.project)));
$("#project-status").textContent=visible.length+" / "+matching.length+" "+t.count;
$("#all-projects").hidden=filter!=="all";
$("#all-projects").textContent=expanded?t.less:t.more;
photos();
}
function render(){
const t=portfolio.labels[lang],i=lang==="fr"?0:1;
document.documentElement.lang=lang;
$$("[data-fr-text]").forEach(el=>el.textContent=i?el.dataset.enText:el.dataset.frText);
$$("[data-profile-label]").forEach(el=>el.textContent=i?"Profile":"Profil");
$$("[data-project-count]").forEach(el=>el.textContent=i?"Selected work":"Réalisations sélectionnées");
const page=document.body.dataset.page;if(page){const title=page==="home"?"Professional Portfolio":(t[page]||page);document.title="Salim BOUSHITA | "+title;}
$$("[data-home-label]").forEach(el=>el.textContent=i?"Home":"Accueil");
$$("[data-top-label]").forEach(el=>el.textContent=t.back);
$("nav").setAttribute("aria-label",i?"Main navigation":"Navigation principale");
$$("[data-t]").forEach(el=>{if(t[el.dataset.t])el.textContent=t[el.dataset.t]});
$$("[data-lang]").forEach(el=>el.setAttribute("aria-pressed",String(el.dataset.lang===lang)));
if($("#bio"))$("#bio").innerHTML=portfolio.bio[lang].map(s=>"<p>"+esc(s)+"</p>").join("");
if($("#career"))$("#career").innerHTML=portfolio.experiences.map(e=>'<details data-org="'+esc(e[0])+'" '+(opened.has(e[0])?"open":"")+'><summary class="career-summary"><span class="career-logo" aria-hidden="true"></span><span class="career-heading"><span class="org">'+esc(e[0])+'</span><span class="career-meta"><span class="role">'+esc(e[2][i])+'</span><small class="career-date">'+esc(e[1][i])+'</small></span></span><span class="toggle" aria-hidden="true"></span></summary><div class="career-content">'+list(e[3+i])+tags(e[5])+'</div></details>').join("");
$$("[data-org]").forEach(el=>el.addEventListener("toggle",()=>el.open?opened.add(el.dataset.org):opened.delete(el.dataset.org)));
if($("#athletic-list"))$("#athletic-list").innerHTML=portfolio.athletic[lang].map(s=>"<li>"+esc(s)+"</li>").join("");
if($("#degrees"))$("#degrees").innerHTML=portfolio.degrees.map(d=>'<article class="degree"><div><small>'+esc(d[0])+'</small><small>'+esc(Array.isArray(d[1])?d[1][i]:d[1])+'</small></div><div><h3>'+esc(d[3][i])+'</h3><p>'+esc(d[2])+'</p>'+tags(d[4].split(" · "))+'</div></article>').join("");
if($("#skills"))$("#skills").innerHTML=portfolio.skills.map((s,n)=>'<article class="skill"><small>0'+(n+1)+'</small><h3>'+esc(i ? s[0] : (s[5] ?? s[0]))+'</h3><p>'+esc(s[1+i])+'</p>'+tags(i ? s[3] : (s[6] ?? s[3]))+'<a href="projects.html?filter='+s[4]+'" data-related="'+s[4]+'">'+esc(t.related)+'</a></article>').join("");
if($("#cross-skills"))$("#cross-skills").innerHTML=(i ? portfolio.cross : (portfolio.crossFr ?? portfolio.cross)).map(s=>"<span>"+esc(s)+"</span>").join("");
renderProjects();
photos();
logos();
try{localStorage.setItem("portfolio-language",lang)}catch{}
}
$$("[data-lang]").forEach(b=>b.addEventListener("click",()=>{lang=b.dataset.lang;render()}));
$("#filters")?.addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;filter=b.dataset.filter;renderProjects();const next=$('[data-filter="'+filter+'"]');if(next)next.focus()});
$("#all-projects")?.addEventListener("click",()=>{expanded=!expanded;renderProjects()});
$("#skills")?.addEventListener("click",e=>{const a=e.target.closest("[data-related]");if(a&&$("#project-grid")){e.preventDefault();filter=a.dataset.related;expanded=true;renderProjects()}});
const menu=$("#menu"),nav=$("#navlinks"),profile=$("#profile-menu");
if(profile){document.addEventListener("click",e=>{if(!profile.contains(e.target))profile.open=false});document.addEventListener("keydown",e=>{if(e.key==="Escape"&&profile.open){profile.open=false;profile.querySelector("summary").focus()}})}
function closeMenu(){if(profile)profile.open=false;nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
nav.addEventListener("click",e=>{if(e.target.closest("a"))closeMenu()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){closeMenu();menu.focus()}});
render();
const progress=document.querySelector(".reading-progress");
if(progress){const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform="scaleX("+ (max>0?Math.min(1,Math.max(0,scrollY/max)):0)+")"};addEventListener("scroll",update,{passive:true});addEventListener("resize",update);update();}
const dialog=document.querySelector("#project-dialog");
if(dialog){
 let returnFocus=null;
 const close=()=>dialog.close();
 dialog.querySelector("[data-close-dialog]").addEventListener("click",close);
 dialog.addEventListener("click",e=>{if(e.target===dialog)close()});
 dialog.addEventListener("close",()=>{returnFocus?.focus();returnFocus=null});
 $("#project-grid").addEventListener("click",e=>{
  const summary=e.target.closest("summary");
  if(!summary||typeof dialog.showModal!=="function")return;
  const detail=summary.closest("[data-project]");
  if(!detail)return;
  const p=portfolio.projects.find(x=>x[0]===detail.dataset.project);
  if(!p)return;
  e.preventDefault();returnFocus=summary;
  const i=lang==="fr"?0:1,t=portfolio.labels[lang];
  dialog.querySelector("[data-dialog-content]").innerHTML='<p class="eyebrow">'+esc(p[1]+" / "+p[2])+'</p><h2 id="project-dialog-title">'+esc(i ? p[3] : (p[9] ?? p[3]))+'</h2><p class="muted">'+esc(p[5+i])+'</p><h3>'+esc(t.role)+'</h3>'+list(p[7+i])+tags(p[4].map(c=>t[c]));
  dialog.querySelector("[data-close-dialog]").setAttribute("aria-label",i?"Close":"Fermer");
  dialog.showModal();
 });
}
});
