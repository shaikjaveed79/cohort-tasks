const pianokeys = document.querySelectorAll(".key");
volumeSlider=document.querySelector(".volume-slider input");
checkbox=document.querySelector(".keys-checkbox input");

let allkeys = [],
audio=new Audio(
    "./a.wav"
);
const playTune=(key)=>{
    audio.src=`./${key}.wav`;
    audio.play();
    const clickedkey=document.querySelector(`[data-key="${key}"]`);
    clickedkey.classList.add("active");
    setTimeout(()=>{
        clickedkey.classList.remove("active");
    },150);
};
pianokeys.forEach(key=>{
    console.log(key.dataset.key);
    allkeys.push(key.dataset.key);
    key.addEventListener("click",()=>playTune(key.dataset.key));
    
});
const handlevolume=(e)=>{
    audio.volume=e.target.value;
}
const pressedkey=(e)=>{
    console.log(e);
    if(allkeys.includes(e.key)) playTune(e.key);
}
const showhidekeys=()=>{
    pianokeys.forEach(key=>key.classList.toggle("hide"));
}
document.addEventListener("keydown",pressedkey);
volumeSlider.addEventListener("input",handlevolume);
checkbox.addEventListener("click",showhidekeys);
