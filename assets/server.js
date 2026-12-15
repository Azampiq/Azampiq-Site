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
const serverAddress=document.querySelector("#server-ip").textContent;
const joinToggle=document.querySelector("#how-to-join-toggle");
const joinSteps=document.querySelector("#join-steps");
joinToggle.addEventListener("click",()=>{joinSteps.hidden=!joinSteps.hidden;joinToggle.setAttribute("aria-expanded",String(!joinSteps.hidden));});
async function refreshOnline(){
  try{
    const response=await fetch("https://api.mcstatus.io/v2/status/java/"+serverAddress,{
      signal:AbortSignal.timeout(8000)
    });
    if(!response.ok) throw new Error("Status unavailable");
    const status=await response.json();
    const count=status.players?.online;
    onlineCount.textContent=status.online===false?"Офлайн":
      Number.isSafeInteger(count)&&count>=0?count.toLocaleString("ru-RU"):"Недоступен";
  }catch{
    onlineCount.textContent="Недоступен";
  }
}
refreshOnline();
setInterval(refreshOnline,60000);
let copyStatusTimer;
document.querySelector("#copy-ip").addEventListener("click",async()=>{
  const status=document.querySelector("#copy-status");
  try {
    await navigator.clipboard.writeText(document.querySelector("#server-ip").textContent);
    clearTimeout(copyStatusTimer);
    status.textContent="IP скопирован";
    copyStatusTimer=setTimeout(()=>{status.textContent="";},3000);
  } catch {
    clearTimeout(copyStatusTimer);
    status.textContent="Выдели и скопируй адрес вручную.";
  }
});
