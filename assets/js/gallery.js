(() => {
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const modal=$("#auth-modal"), feedback=$("#auth-feedback"), grid=$("#mod-grid");
let mode="signin", user=null;
const mods=[]; // Add published mod records here after the gallery catalogue is supplied.
const openModal=()=>{modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.classList.add("modal-open")};
const closeModal=()=>{modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.classList.remove("modal-open")};
$("#login-open")?.addEventListener("click",openModal);
$$("[data-auth-close]").forEach(el=>el.addEventListener("click",closeModal));
$("#auth-mode")?.addEventListener("click",()=>{mode=mode==="signin"?"signup":"signin";$("#auth-title").innerHTML=mode==="signin"?"SIGN IN TO<br><em>INTERACT.</em>":"JOIN THE<br><em>COMMUNITY.</em>";$("#email-submit").textContent=mode==="signin"?"SIGN IN ↗":"CREATE ACCOUNT ↗";$("#auth-mode").textContent=mode==="signin"?"New here? Create an account":"Already registered? Sign in"});
$("#google-signin")?.addEventListener("click",()=>feedback.textContent="Supabase project configuration is required before Google sign-in can be activated.");
$("#email-auth-form")?.addEventListener("submit",e=>{e.preventDefault();feedback.textContent="Supabase project configuration is required before email sign-in can be activated."});
$("#mod-search")?.addEventListener("input",e=>{const q=e.target.value.toLowerCase();$$(".mod-card",grid).forEach(card=>card.hidden=!card.textContent.toLowerCase().includes(q))});
$$(".filter-chip").forEach(btn=>btn.addEventListener("click",()=>{$$(".filter-chip").forEach(x=>x.classList.toggle("active",x===btn));$("#active-category-label").textContent=(btn.dataset.character==="all"?"ALL RESONATORS":btn.dataset.character.toUpperCase())+" / MOD ARCHIVE";$("#active-category-title").innerHTML=btn.dataset.character==="all"?"LATEST <em>RELEASES.</em>":btn.dataset.character.toUpperCase()+" <em>MODS.</em>"}));
$$("[data-scroll-target]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();document.getElementById(a.dataset.scrollTarget)?.scrollIntoView({behavior:"smooth"})}));
if(!mods.length)$("#result-count").textContent="CATALOGUE SETUP PENDING";
})();