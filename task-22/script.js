let main=document.querySelector('main');
let cover=document.querySelector('.cover');
main.addEventListener('mousemove',(dets)=>{
    let x=dets.clientX;
    let y=dets.clientY;
    cover.style.setProperty("--x",x+'px');
    cover.style.setProperty("--y",y+'px');
});
let characters='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
let h2=document.querySelector('h2');
// let p=document.querySelector('p');
        let letters=h2.innerText;
let interval=null;
let text=document.querySelector('.text');
text.addEventListener('mouseenter',(det)=>{
        console.log('hello');
        clearInterval(null);
        let iteration=0;
        interval=setInterval(()=>{
            const str=letters.split("").map((char,index)=>{
                if (index<iteration){
                    return char;
                }
                return characters.split("")[Math.floor(Math.random()*52)]
            }).join("")
            h2.innerText=str;
            iteration+=0.6;
              if (iteration >= letters.length) {
            clearInterval(interval);
        }
        },30)
        
    });

