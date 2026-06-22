let tops=document.querySelector('.top');
let h3=document.querySelector('h3');
let btn=document.querySelector('button');
btn.addEventListener('click',function(){
    btn.style.pointerEvents='none';
    console.log('clicked');
    
    btn.style.opacity='0.5';
    let a=0;
    let r=Math.floor(Math.random()*100);
        console.log(`your music will be downloded in ${(50+r)/100} sec`);

    let id=setInterval(() => {
        a++;
        h3.innerHTML=a+'%';
        tops.style.width=a+"%";
    }, 50+r);
    setTimeout(function(){
        clearInterval(id);
        btn.innerHTML='Downloded';
    },(50+r)*100);
})