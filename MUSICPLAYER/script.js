
const songs = [

"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",

"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",

"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"

];
const titles = [
    "Song 1",
    "Song 2",
    "Song 3"
];

let songIndex = 0;

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const playBtn = document.getElementById("playBtn");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

loadSong(songs[songIndex]);

function loadSong(song){

    audio.src = song;
    title.innerText = titles[songIndex];

}

function playPause(){

    if(audio.paused){

        audio.play();
        playBtn.innerText = "⏸";

    }

    else{

        audio.pause();
        playBtn.innerText = "▶";

    }

}

function nextSong(){

    songIndex++;

    if(songIndex >= songs.length){
        songIndex = 0;
    }

    loadSong(songs[songIndex]);
    audio.play();

}

function prevSong(){

    songIndex--;

    if(songIndex < 0){
        songIndex = songs.length - 1;
    }

    loadSong(songs[songIndex]);
    audio.play();

}

/* Progress Bar */

audio.addEventListener("timeupdate", () => {

    progress.value =
    (audio.currentTime / audio.duration) * 100;

});

progress.addEventListener("input", () => {

    audio.currentTime =
    (progress.value / 100) * audio.duration;

});

/* Volume */

volume.addEventListener("input", () => {

    audio.volume = volume.value;

});