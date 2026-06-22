var h1=document.querySelector('h1');
var inc=document.querySelector('#inc');
var dec=document.querySelector('#dec');
let a=0;
inc.addEventListener("click",function(){
    a+=1;
    h1.innerHTML=a;
})
dec.addEventListener("click",function(){
    h1=document.querySelector('h1');

    a-=1;
    h1.innerHTML=a;
})