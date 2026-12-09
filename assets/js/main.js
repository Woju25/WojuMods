(() => {
  const toggle=document.querySelector(".menu-toggle");
  const nav=document.querySelector(".nav-links");
  if(toggle&&nav){
    toggle.addEventListener("click",()=>{
      const open=toggle.getAttribute("aria-expanded")==="true";
      toggle.setAttribute("aria-expanded",String(!open));
      nav.style.display=open?"":"flex";
      nav.style.flexDirection="column";
      nav.style.alignItems="stretch";
    });
    nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
      toggle.setAttribute("aria-expanded","false");
      nav.removeAttribute("style");
    }));
  }
  const character=document.getElementById("hero-character");
  const placeholder=document.getElementById("character-placeholder");
  const buttons=document.querySelectorAll("[data-outfit]");
  if(character){
    character.addEventListener("load",()=>{if(placeholder)placeholder.style.display="none";});
    character.addEventListener("error",()=>{if(placeholder)placeholder.style.display="flex";});
    character.dataset.currentOutfit="mechanic";
  }
  buttons.forEach(button=>button.addEventListener("click",()=>{
    if(!character)return;
    const outfit=button.dataset.outfit;
    const next=character.dataset[outfit];
    if(!next||character.dataset.currentOutfit===outfit)return;
    character.classList.add("changing");
    window.setTimeout(()=>{
      character.src=next;
      character.alt=outfit==="mechanic"?"Woju original character wearing the Mechanic outfit":"Woju original character wearing the Nightrunner outfit";
      character.dataset.currentOutfit=outfit;
      character.classList.remove("changing");
    },180);
    buttons.forEach(item=>{
      const active=item===button;
      item.classList.toggle("active",active);
      item.setAttribute("aria-pressed",String(active));
    });
  }));
  const year=document.getElementById("year");
  if(year)year.textContent=new Date().getFullYear();
})();