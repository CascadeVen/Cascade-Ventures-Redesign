// Cascade Ventures site script. gaId: Google Analytics 4 ID (G-XXXXXXXXXX); leave empty to run no analytics.
var CONFIG={endpoint:"/api/contact",gaId:""};
var btn=document.querySelector(".menu"),nl=document.getElementById("nl");
function closeMenu(){nl.classList.remove("open");btn.setAttribute("aria-expanded","false")}
btn.addEventListener("click",function(){var o=nl.classList.toggle("open");btn.setAttribute("aria-expanded",o)});
addEventListener("keydown",function(e){if(e.key==="Escape"&&nl.classList.contains("open")){closeMenu();btn.focus()}});
document.getElementById("yr").textContent=new Date().getFullYear();
// Old single-page links (#services etc.) forward to the new pages.
var LEG={services:"/services",pricing:"/pricing",audit:"/visibility-audit",work:"/projects",testimonials:"/why-cascade",about:"/about",contact:"/contact",privacy:"/privacy",terms:"/terms",refunds:"/refunds"};
if(location.pathname==="/"&&LEG[location.hash.slice(1)])location.replace(LEG[location.hash.slice(1)]);
// Pricing buttons pass ?package=Name so the quote form can mention it.

// Guided forms (quote and audit): tap through the button steps, then leave details on the last step.
document.querySelectorAll("form[data-guided]").forEach(function(f){var steps=[].slice.call(f.querySelectorAll(".qstep")),n=0,prog=f.querySelector(".qprog"),sum=f.querySelector(".qsum"),names=[];
f.querySelectorAll(".qopt").forEach(function(b){if(names.indexOf(b.dataset.name)<0)names.push(b.dataset.name)});
function pkgFill(){var pk=(location.hash.match(/^#package=([^&]*)/)||[])[1],pe=f.querySelector(".qpkg"),pf=f.elements["Package of interest"];try{pk=pk?decodeURIComponent(pk.replace(/\+/g," ")):new URLSearchParams(location.search).get("package")}catch(e){pk=null}if(!pe||!pf)return;pk=pk?pk.slice(0,80):"";pf.value=pk;pe.textContent=pk?"Package of interest: "+pk:"";pe.hidden=!pk}pkgFill();addEventListener("hashchange",pkgFill);
function show(i,focus){n=i;steps.forEach(function(s,k){s.hidden=k!==i});prog.textContent="Step "+(i+1)+" of "+steps.length;
f.querySelectorAll(".qopt").forEach(function(b){b.setAttribute("aria-pressed",f.elements[b.dataset.name].value===b.dataset.val?"true":"false")});
if(sum)sum.textContent=names.map(function(k){return f.elements[k].value}).filter(Boolean).join(" · ");
if(focus){var h=steps[i].querySelector(".qh");h.focus();h.scrollIntoView({block:"nearest"})}}
f.addEventListener("click",function(e){var b=e.target.closest(".qopt");if(b){f.elements[b.dataset.name].value=b.dataset.val;show(n+1,true);return}if(e.target.closest(".qback"))show(n-1,true)});
function pre(){var pf=f.elements["Package of interest"],v=pf&&pf.value?pf.value.toLowerCase().replace(/^the /,""):"";if(!v)return show(0,false);var m=[].slice.call(steps[0].querySelectorAll(".qopt")).filter(function(b){var d=b.dataset.val.toLowerCase().replace(/^the /,"");return d.indexOf(v)>-1||v.indexOf(d)>-1||v.split(" ").some(function(w){return w.length>5&&d.indexOf(w)>-1})})[0];if(m){f.elements[m.dataset.name].value=m.dataset.val;show(1,false)}else show(0,false)}
pre();addEventListener("hashchange",pre)});
function setup(f){var st=f.nextElementSibling,sb=f.querySelector("button[type=submit]"),label=sb.textContent,t0=Date.now(),alt=f.dataset.alt||"";
function say(m,err,nf){st.textContent=m;st.className="status on";st.setAttribute("role",err?"alert":"status");if(!nf)st.focus()}
function check(i){var v=i.value.trim(),k=i.dataset.v,m="";
if(k==="req"&&!v||k==="email"&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)||k==="url"&&v&&!/^https?:\/\/\S+\.\S+/.test(v)||k==="long"&&v.length<10)m=i.dataset.m;
i.setAttribute("aria-invalid",m?"true":"false");document.getElementById("e-"+i.id).textContent=m;return m}
f.querySelectorAll("[data-v]").forEach(function(i){i.addEventListener("blur",function(){if(i.value.trim())check(i)});i.addEventListener("input",function(){if(i.getAttribute("aria-invalid")==="true")check(i)})});
f.addEventListener("submit",function(ev){ev.preventDefault();st.className="status";var bad=null,n=0;
f.querySelectorAll("[data-v]").forEach(function(i){if(check(i)){n++;if(!bad)bad=i}});
if(bad){var d=bad.closest("details");if(d)d.open=true;say(n===1?"Please fix the highlighted field and send again.":"Please fix the "+n+" highlighted fields and send again.",true,true);bad.focus();return}
if(f.querySelector(".hp input").value)return;
var fd={};new FormData(f).forEach(function(v,k){if(k!=="hp"&&v!=="")fd[k]=fd[k]?fd[k]+", "+v:v});
var who="";
sb.disabled=true;sb.textContent="Sending…";
fetch(CONFIG.endpoint,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({form:f.dataset.kind,fields:fd,elapsed:Date.now()-t0})})
.then(function(r){if(!r.ok){var e=new Error(r.status);e.s=r.status;throw e}return r.json()}).then(function(j){if(!j||j.ok!==true)throw new Error("bad response");if(window.gtag)gtag("event","generate_lead",{form_type:f.dataset.kind});f.reset();f.hidden=true;say("Thank you"+(who?", "+who:"")+". Your request has been sent. A person will read it and follow up to talk through next steps. You have not committed to anything.",false)})
.catch(function(e){var tail=alt?" You can also reach us at "+alt+".":"";say(e&&e.s===429?"You have sent a few requests in a short time. Please wait a few minutes and try again."+tail:"We could not send your request. Your details are still in the form, so please try again in a moment."+tail,true)})
.then(function(){sb.disabled=false;sb.textContent=label})})}
document.querySelectorAll("form[data-kind]").forEach(setup);
function loadGA(){var g=document.createElement("script");g.async=true;g.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(CONFIG.gaId);document.head.append(g);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",CONFIG.gaId,{anonymize_ip:true})}
function setChoice(v){try{localStorage.setItem("cv-consent",v)}catch(e){}document.getElementById("consent").hidden=true;if(v==="yes")loadGA()}
(function(){if(!CONFIG.gaId)return;var c=null;try{c=localStorage.getItem("cv-consent")}catch(e){}if(c==="yes")return loadGA();if(c==="no")return;document.getElementById("consent").hidden=false;document.getElementById("c-yes").onclick=function(){setChoice("yes")};document.getElementById("c-no").onclick=function(){setChoice("no")}})();

(function(){var v=document.querySelector(".hero-media video");if(v&&matchMedia("(prefers-reduced-motion:reduce)").matches){v.removeAttribute("autoplay");v.pause()}})();

(function(){document.querySelectorAll("main a:not(.btn)").forEach(function(a){var p=a.parentNode;if(p&&p.textContent.trim()===a.textContent.trim())a.classList.add("solo")});var b=document.getElementById("mbar"),ft=document.querySelector("footer");if(!b)return;function f(){var end=ft&&ft.getBoundingClientRect().top<window.innerHeight-20;b.classList.toggle("on",window.scrollY>480&&!end)}addEventListener("scroll",f,{passive:true});f()})();
