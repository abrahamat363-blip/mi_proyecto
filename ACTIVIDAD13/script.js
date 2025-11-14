const audio = document.getElementById("audio");
const play = document.getElementById("play");
const pause = document.getElementById("pause");
const volume = document.getElementById("volume");

play.addEventListener("click", () => audio.play());
pause.addEventListener("click", () => audio.pause());
volume.addEventListener("input", () => audio.volume = volume.value);
