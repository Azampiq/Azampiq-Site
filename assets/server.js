if (document.getElementById("opening-countdown")) {
const openingDeadline=Date.parse("2026-12-08T18:00:00+03:00");
const openingCountdown=document.getElementById("opening-countdown");
function updateOpeningCountdown(){
  const remaining=Math.ceil((openingDeadline-Date.now())/1000);
  if(remaining<=0){
    document.getElementById("opening-label").textContent="Анонс открытия Анархии";
    openingCountdown.hidden=true;
    document.getElementById("opening-note").hidden=true;
    const modeStatus = document.getElementById("anarchy-status");
    if (modeStatus) modeStatus.textContent = "Проверь доступность в меню сервера";
    return;
  }
  openingCountdown.textContent=[
    Math.floor(remaining/86400),Math.floor(remaining/3600)%24,
    Math.floor(remaining/60)%60,remaining%60
  ].map(value=>String(value).padStart(2,"0")).join(":");
  setTimeout(updateOpeningCountdown,1000-Date.now()%1000);
}
updateOpeningCountdown();
}
const onlineCount=document.querySelector("#online-count");
if (onlineCount) onlineCount.textContent="Отключён в этой копии";
const joinToggle=document.querySelector("#how-to-join-toggle");
const joinSteps=document.querySelector("#join-steps");
if (joinToggle && joinSteps) {
  joinToggle.addEventListener("click",()=>{
    joinSteps.hidden=!joinSteps.hidden;
    joinToggle.setAttribute("aria-expanded",String(!joinSteps.hidden));
  });
}
