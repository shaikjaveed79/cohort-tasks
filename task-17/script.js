let heart=document.querySelector('i');
let tops=document.querySelector('img');
tops.addEventListener('click',function(){
    heart.style.opacity='1';
    heart.style.transform='translate(-50%,-50%) scale(1) rotate(0deg)';
    console.log('done')
    ;
    setTimeout(function(){
    heart.style.transform='translate(-50%,-300%) scale(1) rotate(60deg)';
         
    },800);
    setTimeout(function(){
       
heart.style.opacity='0';
        

    },1000)
    setTimeout(function(){
       
        heart.style.transform='translate(-50%,-50%) scale(0) rotate(0deg)';

    },1200)
})