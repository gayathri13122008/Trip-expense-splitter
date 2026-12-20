const video = document.querySelector("#hero video");
const hero=document.getElementById("hero")
const isReload=performance.getEntriesByType("navigation")[0].type==="reload";
if (sessionStorage.getItem('introPlayed') && !isReload){
  video.pause();
  hero.style.display="none";
}else {
  sessionStorage.setItem("introPlayed","true");
  video.playbackRate = 1.5;
  video.addEventListener("ended",function(){
    hero.classList.add("intro--finished");
  });

}


