/* ===== IMAGES: paste a photo URL (or data URI) into any slot to replace its placeholder ===== */
var IMG={hero:"",philosophy:""}; /* other slots: set the "img" field in the lists below */

/* Placeholder palettes: soft marble, oak, plaster — swapped out once real photos are added */
function pal(a,b,c){return "linear-gradient(115deg,"+a+" 0%,"+b+" 55%,"+c+" 100%)"}
var P={white:pal("#f4f1ec","#e6e0d6","#d9d2c5"),oak:pal("#d9bf9b","#b99569","#8d6b47"),marble:pal("#efece8","#cfc9c0","#a9a196"),mod:pal("#cdc7bd","#9d948a","#6f675f"),neutral:pal("#e2d6c4","#c8b79d","#a49079"),small:pal("#e9e1d4","#d2c3ad","#b5a287"),warm:pal("#ead9c0","#d4b98f","#b0916a"),sage:pal("#dcd9cb","#b8b5a2","#8f8c78"),blush:pal("#eddcd2","#d8bfb0","#b99d8c")};
function slot(cls,pl,title,cat,img,ratio){
 var d=document.createElement("div");d.className="ph rv "+cls;d.setAttribute("role","img");d.setAttribute("aria-label",title+(cat?" ("+cat+")":""));
 if(ratio)d.style.aspectRatio=ratio;
 d.innerHTML='<div class="bg" style="background-image:'+(img?"url('"+img+"')":P[pl])+'"></div><div class="cap">'+(cat?"<small>"+cat+"</small>":"")+title+"</div>";return d}
function fill(id,list){var el=document.getElementById(id);list.forEach(function(x){el.appendChild(slot(x[0]||"",x[1],x[2],x[3],x[4],x[5]))})}

fill("kgrid",[["k1","white","Minimal White","Kitchen","images/kitchen-minimal-white.jpg"],["k2","oak","Warm Wood","Kitchen","images/kitchen-warm-wood.jpg"],["k3","marble","Marble Luxury","Kitchen","images/kitchen-marble-luxury.jpg"],["k4","mod","Modern Modular","Kitchen","images/kitchen-modern-modular.jpg"],["k5","neutral","Neutral Contemporary","Kitchen",""],["k6","small","Small-Space Kitchens","Kitchen",""]]);
fill("igrid",[["","oak","Kitchens","",""],["","neutral","Living Spaces","",""],["","blush","Bedrooms","",""],["","sage","Wardrobes","",""],["","warm","Dining Spaces","",""],["","marble","Complete Homes","",""]]);
fill("gal",[["","white","","Kitchen","","4/5"],["","neutral","","Living","","1/1"],["","oak","","Kitchen","","3/4"],["","blush","","Bedroom","","4/3"],["","marble","","Detail","","4/5"],["","warm","","Dining","","1/1"],["","mod","","Kitchen","","3/4"],["","sage","","Wardrobe","","4/5"]]);
/* hero + philosophy slots */
[["hero","marble"],["philosophy","neutral"]].forEach(function(s){var el=document.querySelector('[data-slot="'+s[0]+'"]');var b=document.createElement("div");b.className="bg";b.style.backgroundImage=IMG[s[0]]?"url('"+IMG[s[0]]+"')":P[s[1]];el.appendChild(b);el.classList.add("nograd")});

/* services */
var I={k:'<path d="M3 10h18M3 10v10h18V10M7 10V5h4v5M15 14h2"/>',h:'<path d="M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"/>',m:'<rect x="3" y="4" width="18" height="16"/><path d="M3 12h18M12 4v16"/>',w:'<rect x="4" y="3" width="16" height="18"/><path d="M12 3v18M9 11v2M15 11v2"/>',l:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.500c.700.700 1 1.500 1 2.500h6c0-1 .3-1.800 1-2.500A6 6 0 0 0 12 3Z"/>',s:'<path d="M3 3h18v18H3zM3 12h9V3M12 12v9M17 12v9"/>'};
[["k","Kitchen Interior Design","Complete kitchen concepts shaped around how you cook, host and live."],["h","Complete Home Interiors","One cohesive vision across every room, from first sketch to final styling."],["m","Modular Kitchen Planning","Precise, efficient layouts with smart storage and durable finishes."],["w","Wardrobe & Storage Solutions","Custom wardrobes and storage that keep a home calm and organized."],["l","Lighting & Ceiling Design","Layered lighting and false ceilings that set the mood of each space."],["s","Space Planning & Renovation","Reworking floor plans so every square foot works harder and looks better."]].forEach(function(s){
 var a=document.createElement("article");a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+I[s[0]]+'</svg><h3>'+s[1]+'</h3><p>'+s[2]+'</p>';document.getElementById("svc").appendChild(a)});

/* nav */
var hd=document.querySelector("header"),bt=document.getElementById("burger");
bt.onclick=function(){var o=hd.classList.toggle("open");bt.setAttribute("aria-expanded",o);bt.setAttribute("aria-label",o?"Close menu":"Open menu")};
document.querySelectorAll("#links a").forEach(function(a){a.onclick=function(){hd.classList.remove("open");bt.setAttribute("aria-expanded","false")}});

/* contact links */
var wa="https://wa.me/"+CONFIG.whatsapp,mail="mailto:"+CONFIG.email;
["wa1","wa2","wa3"].forEach(function(i){document.getElementById(i).href=wa+"?text="+encodeURIComponent("Hello Interior by Filza, I’d like to book a consultation.")});
document.getElementById("tel").href="tel:"+CONFIG.phone.replace(/\s/g,"");document.getElementById("tel").textContent="Phone: "+CONFIG.phone;
["mail","mail2"].forEach(function(i){var e=document.getElementById(i);e.href=mail;if(i==="mail")e.textContent="Email: "+CONFIG.email});
document.getElementById("ig").href=CONFIG.instagram;
document.getElementById("yr").textContent=new Date().getFullYear();

/* form */
document.getElementById("form").addEventListener("submit",function(ev){
 ev.preventDefault();var ok=true,f=ev.target;
 [["n",function(v){return v.trim().length>1},"Enter your full name."],["p",function(v){return v.replace(/\D/g,"").length>=7},"Enter a valid phone number."],["e",function(v){return /^\S+@\S+\.\S+$/.test(v)},"Enter a valid email address."]].forEach(function(r){
  var el=document.getElementById(r[0]),er=el.parentNode.querySelector(".err"),good=r[1](el.value);er.textContent=good?"":r[2];el.setAttribute("aria-invalid",!good);if(!good)ok=false});
 if(!ok){f.querySelector("[aria-invalid=true]").focus();return}
 var lines=["New inquiry from the website:"];["n","p","e","t","b","l","m"].forEach(function(i){var el=document.getElementById(i);if(el.value.trim())lines.push(el.previousElementSibling.textContent+": "+el.value.trim())});
 document.getElementById("ok").classList.add("show");
 window.open(wa+"?text="+encodeURIComponent(lines.join("\n")),"_blank","noopener");f.reset()});

/* image fade-in on scroll (the only scroll effect) */
var io="IntersectionObserver" in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12}):null;
document.querySelectorAll(".rv").forEach(function(el){io?io.observe(el):el.classList.add("in")});
