console.log("Welcome to Spotify");
// 2. Initialize the variables
let songIndex = 0;
let audioElement = new Audio('songs/1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif'); //update time
let masterSongName = document.getElementById('masterSongName');
let songItems= Array.from(document.getElementsByClassName('songItem')) ; // 6.step
//  1. play songs k liya
  let song = [
    {songName: "Warriyo - Mortals", filePath: "songs/1.mp3", coverPath: "covers/1.jpg"},
    {songName: "Cielo - Huma-Huma", filePath: "songs/2.mp3", coverPath: "covers/2.jpg"},
    {songName: "DEAF KEV - Invincible", filePath: "songs/3.mp3", coverPath: "covers/3.jpg"},
    {songName: "Different Heaven", filePath: "songs/4.mp3", coverPath: "covers/4.jpg"},
    {songName: "Janji-Heroes-Tonight-feat", filePath: "songs/5.mp3", coverPath: "covers/5.jpg"},
    {songName: "Rabba - Salam-e-Ishq", filePath: "songs/2.mp3", coverPath: "covers/6.jpg"},
    {songName: "Sakhiyaan-Salam-e-Ishq", filePath: "songs/2.mp3", coverPath: "covers/7.jpg"},
    {songName: "Bhula Dena - Salam", filePath: "songs/2.mp3", coverPath: "covers/8.jpg"},
    {songName: "Tumhari Kasam-Salam", filePath: "songs/2.mp3", coverPath: "covers/9.jpg"},
    {songName: "Na Jaana -Salam", filePath: "songs/4.mp3", coverPath: "covers/10.jpg"},
  ]
//5.
songItems.forEach((element, i) => {
    // console.log(element, i); 
    element.getElementsByTagName("img")[0].src= song[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText= song[i].songName;
});
   //  audioElement.play();
// 3.Handle play/pause click
masterPlay.addEventListener('click', ()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove('fa-play-circle');
       masterPlay.classList.add('fa-pause-circle');
       gif.style.opacity=1; // css ki file main value add
    }
    else{
        audioElement.pause();
         masterPlay.classList.remove('fa-pause-circle');
       masterPlay.classList.add('fa-play-circle');
       gif.style.opacity=0; // css ki file main value add
    }
})
// 4. Listen to Events timeupdate k liya 
 audioElement.addEventListener('timeupdate',()=>{
    // console.log('timeupdate');
    // Update Seekbar
    progress = parseInt((audioElement.currentTime/audioElement.duration)* 100);
    // console.log(progress);
    myProgressBar.value = progress;
 });
 myProgressBar.addEventListener('change', ()=>{
    audioElement.currentTime = myProgressBar.value * audioElement.duration/100;
 })
// 7.song par click
const makeAllPlays= ()=>{
Array.from(document.getElementsByClassName('songItemPlay'))
.forEach((element)=>{
    element.classList.remove('fa-pause-circle');
    element.classList.add('fa-play-circle');
})
}
Array.from(document.getElementsByClassName('songItemPlay'))
.forEach((element)=>{
    element.addEventListener('click',(e)=>{
 makeAllPlays();
//  id=indexs 1-9
songIndex = parseInt(e.target.id);
 e.target.classList.remove('fa-play-circle');
 e.target.classList.add('fa-pause-circle');
//  click si song play
// audioElement.src=`songs/${songIndex+1}.mp3`;
audioElement.src = song[songIndex].filePath;
masterSongName.innerText = song[songIndex].songName;
audioElement.currentTime = 0;
audioElement.play();
gif.style.opacity=1;
   masterPlay.classList.remove('fa-play-circle');
       masterPlay.classList.add('fa-pause-circle');      
    })
})
// 8. forward and backward song ko access
// next k liya
document.getElementById('next').addEventListener('click',()=>{
    if(songIndex>=9){
        songIndex =0;
    } else{
        songIndex +=1;
    }
    audioElement.src=`songs/${songIndex+1}.mp3`;
    masterSongName.innerText = song[songIndex].songName;
audioElement.currentTime = 0;
audioElement.play();
   masterPlay.classList.remove('fa-play-circle');
       masterPlay.classList.add('fa-pause-circle');      
})
// preious k liya
document.getElementById('previous').addEventListener('click',()=>{
    if(songIndex<=0){
        songIndex =0;
    } else{
        songIndex -=1;
    }
    audioElement.src=`songs/${songIndex+1}.mp3`;
    // songs and name show
    masterSongName.innerText = song[songIndex].songName;
audioElement.currentTime = 0;
audioElement.play();
   masterPlay.classList.remove('fa-play-circle');
       masterPlay.classList.add('fa-pause-circle');      
})