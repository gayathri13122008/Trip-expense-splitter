const video = document.querySelector("#hero video");;
video.playbackRate = 1.5;

video.addEventListener("ended", function () {
  console.log("Intro finished");
  document.getElementById("hero").classList.add("intro--finished");
});