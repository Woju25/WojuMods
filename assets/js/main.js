(() => {
  const root=document.documentElement;
  const themeButtons=document.querySelectorAll("[data-outfit]");
  const themeToggle=document.querySelector(".theme-nav-toggle");
  const character=document.getElementById("hero-character");
  const placeholder=document.getElementById("character-placeholder");
  const themeLabel=()=>document.querySelectorAll(".theme-nav-label").forEach(el=>el.textContent="STYLE: "+(root.dataset.theme==="nightrunner"?"NIGHTRUNNER":"MECHANIC"));
  const applyTheme=(theme,persist=true)=>{
    const selected=theme==="nightrunner"?"nightrunner":"mechanic";
    root.dataset.theme=selected;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content",selected==="mechanic"?"#eef0f3":"#11100f");
    if(persist)try{localStorage.setItem("woju-theme",selected)}catch(e){}
    themeButtons.forEach(button=>{
      const active=button.dataset.outfit===selected;
      button.classList.toggle("active",active);
      button.setAttribute("aria-pressed",String(active));
    });
    themeLabel();
    if(character){
      const next=character.dataset[selected];
      if(next&&character.getAttribute("src")!==next){
        character.classList.add("changing");
        window.setTimeout(()=>{
          character.src=next;
          character.alt=selected==="mechanic"?"Woju original character wearing the Mechanic outfit":"Woju original character wearing the Nightrunner outfit";
          character.classList.remove("changing");
        },180);
      }
    }
  };
  let saved="mechanic";
  try{saved=localStorage.getItem("woju-theme")||"mechanic"}catch(e){}
  applyTheme(saved,false);
  themeButtons.forEach(button=>button.addEventListener("click",()=>applyTheme(button.dataset.outfit)));
  if(themeToggle)themeToggle.addEventListener("click",()=>applyTheme(root.dataset.theme==="mechanic"?"nightrunner":"mechanic"));
  if(character){
    character.addEventListener("load",()=>{if(placeholder)placeholder.style.display="none"});
    character.addEventListener("error",()=>{if(placeholder)placeholder.style.display="flex"});
  }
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
  const year=document.getElementById("year");
  if(year)year.textContent=new Date().getFullYear();
})();