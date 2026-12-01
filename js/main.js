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
function renderProjects(){
if(!$("#project-grid"))return;
const t=portfolio.labels[lang], i=lang==="fr"?0:1;
$("#filters").innerHTML=cats.map(c=>'<button type="button" data-filter="'+c+'" aria-pressed="'+(c===filter)+'">'+esc(t[c])+'</button>').join("");
$("#filters").setAttribute("aria-label",i?"Project filters":"Filtres des projets");
let matching=portfolio.projects.filter(p=>filter==="all"||p[4].includes(filter));
let visible=filter==="all"&&!expanded?matching.filter(p=>featured.includes(p[0])):matching;
$("#project-grid").innerHTML=visible.map(p=>'<article class="project-card"><div class="project-cover" aria-hidden="true"><strong>'+p[0]+'</strong><small>'+esc(p[1])+'</small></div><div class="project-body"><small>'+esc(p[1]+' / '+p[2])+'</small><h3>'+esc(p[3])+'</h3><p>'+esc(p[5+i])+'</p><details data-project="'+p[0]+'" '+(projectOpened.has(p[0])?"open":"")+'><summary>'+esc(t.details)+' ↗</summary><p>'+esc(t.role)+'</p>'+list(p[7+i])+'</details></div></article>').join("");
$$("[data-project]").forEach(el=>el.addEventListener("toggle",()=>el.open?projectOpened.add(el.dataset.project):projectOpened.delete(el.dataset.project)));
$("#project-status").textContent=visible.length+" / "+matching.length+" "+t.count;
$("#all-projects").hidden=filter!=="all";
$("#all-projects").textContent=expanded?t.less:t.more;
}
function render(){
const t=portfolio.labels[lang],i=lang==="fr"?0:1;
document.documentElement.lang=lang;
const page=document.body.dataset.page;if(page){const title=page==="home"?"Professional Portfolio":(t[page]||page);document.title="Salim BOUSHITA | "+title;}
$("[data-home-label]").forEach(el=>el.textContent=i?"Home":"Accueil");
$("[data-top-label]").forEach(el=>el.textContent=t.back);
$("nav").setAttribute("aria-label",i?"Main navigation":"Navigation principale");
$$("[data-t]").forEach(el=>{if(t[el.dataset.t])el.textContent=t[el.dataset.t]});
$$("[data-lang]").forEach(el=>el.setAttribute("aria-pressed",String(el.dataset.lang===lang)));
if($("#bio"))$("#bio").innerHTML=portfolio.bio[lang].map(s=>"<p>"+esc(s)+"</p>").join("");
if($("#career"))$("#career").innerHTML=portfolio.experiences.map(e=>'<details data-org="'+esc(e[0])+'" '+(opened.has(e[0])?"open":"")+'><summary class="career-summary"><small>'+esc(e[1][i])+'</small><span><span class="org">'+esc(e[0])+'</span><span class="role">'+esc(e[2][i])+'</span></span><span class="toggle" aria-hidden="true"></span></summary><div class="career-content">'+list(e[3+i])+tags(e[5])+'</div></details>').join("");
$$("[data-org]").forEach(el=>el.addEventListener("toggle",()=>el.open?opened.add(el.dataset.org):opened.delete(el.dataset.org)));
if($("#athletic-list"))$("#athletic-list").innerHTML=portfolio.athletic[lang].map(s=>"<li>"+esc(s)+"</li>").join("");
if($("#degrees"))$("#degrees").innerHTML=portfolio.degrees.map(d=>'<article class="degree"><div><small>'+esc(d[0])+'</small><small>'+esc(Array.isArray(d[1])?d[1][i]:d[1])+'</small></div><div><h3>'+esc(d[3][i])+'</h3><p>'+esc(d[2])+'</p>'+tags(d[4].split(" · "))+'</div></article>').join("");
if($("#skills"))$("#skills").innerHTML=portfolio.skills.map((s,n)=>'<article class="skill"><small>0'+(n+1)+'</small><h3>'+esc(s[0])+'</h3><p>'+esc(s[1+i])+'</p>'+tags(s[3])+'<a href="projects.html?filter='+s[4]+'" data-related="'+s[4]+'">'+esc(t.related)+'</a></article>').join("");
if($("#cross-skills"))$("#cross-skills").innerHTML=portfolio.cross.map(s=>"<span>"+esc(s)+"</span>").join("");
renderProjects();
try{localStorage.setItem("portfolio-language",lang)}catch{}
}
$$("[data-lang]").forEach(b=>b.addEventListener("click",()=>{lang=b.dataset.lang;render()}));
$("#filters")?.addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;filter=b.dataset.filter;renderProjects();const next=$('[data-filter="'+filter+'"]');if(next)next.focus()});
$("#all-projects")?.addEventListener("click",()=>{expanded=!expanded;renderProjects()});
$("#skills")?.addEventListener("click",e=>{const a=e.target.closest("[data-related]");if(a&&$("#project-grid")){e.preventDefault();filter=a.dataset.related;expanded=true;renderProjects()}});
const menu=$("#menu"),nav=$("#navlinks");
function closeMenu(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open))});
nav.addEventListener("click",e=>{if(e.target.closest("a"))closeMenu()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&nav.classList.contains("open")){closeMenu();menu.focus()}});
render();
});
