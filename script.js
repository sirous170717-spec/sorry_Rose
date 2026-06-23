const love100 = [
"دوستت دارم","I Love You","Je T'aime","Te Amo","Ti Amo",
"Ich Liebe Dich","Seni Seviyorum","Mən səni sevirəm","أحبك",
"Я тебя люблю","我爱你","愛してる","사랑해","Σ' αγαπώ",
"Eu Te Amo","Mahal Kita","Volim Te","Kocham Cię",
"Te iubesc","Jeg elsker dig","Jag älskar dig",
"Ik hou van jou","Eg elskar deg","Minä rakastan sinua",
"Es mīlu tevi","Aš tave myliu","Ma armastan sind",
"Ես քեզ սիրում եմ","אני אוהב אותך","Aku cinta kamu",
"Saya cinta kamu","Anh yêu em","Em yêu anh",
"ผมรักคุณ","ខ្ញុំស្រឡាញ់អ្នក","म तिमीलाई माया गर्छु",
"मैं तुमसे प्यार करता हूँ","میں تم سے محبت کرتا ہوں",
"আমি তোমাকে ভালোবাসি","நான் உன்னை காதலிக்கிறேன்",
"నేను నిన్ను ప్రేమిస్తున్నాను","ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ",
"ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു","હું તને પ્રેમ કરું છું",
"ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ","زه تا سره مینه لرم",
"Ez te hez dikim","Nakupenda","Ngiyakuthanda",
"Ke a go rata","Mo nifẹ rẹ","A hụrụ m gị n'anya",
"Ndagukunda","Te sakam","Miluji tě",
"Ľúbim ťa","Szeretlek","Ljubim te",
"Te dua","Obicham te","Ég elska þig",
"Ek is lief vir jou","Aloha wau ia'oe",
"Munayki","Rwy'n dy garu di","Tha gaol agam ort",
"Is breá liom tú","Mi amas vin",
"Kei te aroha ahau ki a koe",
"Ua ou alofa ia te oe",
"Ou te alofa ia te oe",
"Tiako ianao",
"Ndimakukonda",
"Ndagukunda cyane",
"Te quiero mucho",
"Je t’adore",
"I cherish you"
];

const ringText = love100.join(" • ");

document.getElementById("textCircle1").textContent =
ringText + " • " + ringText;

document.getElementById("textCircle2").textContent =
ringText + " • " + ringText;

/* موزیک پلیر */

const songs = [
"Joonami.mp3",
"NegaraneToam.mp3",
"Bargard.mp3"
];

let currentSong = 0;

const audio = document.getElementById("audio");

const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const progress = document.getElementById("progress");

const currentTimeEl =
document.getElementById("currentTime");

const durationEl =
document.getElementById("duration");

audio.src = songs[currentSong];

function formatTime(time){

if(isNaN(time)) return "00:00";

let minutes = Math.floor(time / 60);

let seconds = Math.floor(time % 60);

if(seconds < 10){
seconds = "0" + seconds;
}

return `${minutes}:${seconds}`;
}

/* پخش */

playBtn.addEventListener("click",()=>{

if(audio.paused){

audio.play();

playBtn.innerHTML = "⏸";

}else{

audio.pause();

playBtn.innerHTML = "▶";

}

});

/* بعدی */

nextBtn.addEventListener("click",()=>{

currentSong++;

if(currentSong >= songs.length){
currentSong = 0;
}

audio.src = songs[currentSong];

audio.play();

playBtn.innerHTML = "⏸";

});

/* قبلی */

prevBtn.addEventListener("click",()=>{

currentSong--;

if(currentSong < 0){
currentSong = songs.length - 1;
}

audio.src = songs[currentSong];

audio.play();

playBtn.innerHTML = "⏸";

});

/* زمان */

audio.addEventListener("loadedmetadata",()=>{

durationEl.textContent =
formatTime(audio.duration);

});

audio.addEventListener("timeupdate",()=>{

const percent =
(audio.currentTime / audio.duration) * 100;

progress.style.width =
percent + "%";

currentTimeEl.textContent =
formatTime(audio.currentTime);

});

/* پایان آهنگ */

audio.addEventListener("ended",()=>{

currentSong++;

if(currentSong >= songs.length){
currentSong = 0;
}

audio.src = songs[currentSong];

audio.play();

});

/* کلیک روی نوار */

document
.querySelector(".progress-container")
.addEventListener("click",(e)=>{

const width =
e.currentTarget.clientWidth;

const clickX = e.offsetX;

audio.currentTime =
(clickX / width) * audio.duration;

});

/* شروع */

window.addEventListener("load",()=>{

audio.load();

});