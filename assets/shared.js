const legalDialog=document.querySelector("#legal-dialog");
const legalBody=document.querySelector("#legal-body");
for(const link of document.querySelectorAll("[data-document]")){
  link.addEventListener("click",event=>{
    event.preventDefault();
    const documentTemplate=document.getElementById(link.dataset.document);
    document.querySelector("#legal-title").textContent=documentTemplate.dataset.title;
    legalBody.replaceChildren(documentTemplate.content.cloneNode(true));
    legalDialog.showModal();
    legalBody.scrollTop=0;
  });
}

(() => {
  const hash = location.hash.slice(1);
  if (["offer", "privacy", "payments"].includes(hash)) {
    document.querySelector('[data-document="' + hash + '"]')?.click();
  }
})();
(() => {
  if (matchMedia('(max-width: 650px)').matches) return;
  const snow = document.querySelector('.azampiq-snow');
  const flakes = document.createDocumentFragment();
  for (let i = 0; i < 96; i++) {
    const flake = document.createElement('span');
    flake.textContent = i % 2 === 0 ? '\u2744' : '\u2745';
    const duration = 12 + Math.random() * 12;
    flake.style.setProperty('--x', (Math.random() * 120 - 20) + '%');
    flake.style.setProperty('--size', (8 + Math.random() * 8) + 'px');
    flake.style.setProperty('--opacity', 0.60 + Math.random() * 0.35);
    flake.style.setProperty('--duration', duration + 's');
    flake.style.setProperty('--delay', (-Math.random() * duration) + 's');
    flake.style.setProperty('--drift', (8 + Math.random() * 12) + 'vw');
    flakes.append(flake);
  }
  snow.append(flakes);
})();

(function(){
  const button=document.getElementById('theme-toggle');
  if(!button)return;
  function update(){
    const light=document.documentElement.dataset.theme==='light';
    button.textContent=light?'☀ Светлая':'☾ Тёмная';
    button.setAttribute('aria-label',light?'Включить тёмную тему':'Включить светлую тему');
    button.setAttribute('aria-pressed',String(light));
  }
  button.addEventListener('click',function(){
    const next=document.documentElement.dataset.theme==='light'?'dark':'light';
    document.documentElement.dataset.theme=next;
    try{localStorage.setItem('azampiq.theme',next)}catch(e){}
    update();
  });
  new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  update();
})();
