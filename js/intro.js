const video = document.querySelector("#hero video");
const hero=document.getElementById("hero")
if (sessionStorage.getItem('introPlayed')){
  video.pause();
  hero.style.display="none";
}else {
  sessionStorage.setItem("introPlayed","true");
  video.playbackRate = 1.5;
  video.addEventListener("ended",function(){
    hero.classList.add("intro--finished");
  });

}


