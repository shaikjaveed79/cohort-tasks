let main=document.querySelector('main');
let btn=document.querySelector('button');
let arr=['i can do it','just focus on ur studies','dont compare wit others','only six months is there','make sure to earn the samsung certificate','master ur skills','dont be lazy','dedicate ur time to something usefull']
btn.addEventListener('click',function(){
    let h1=document.createElement('h1');
    let r1=Math.floor(Math.random()*arr.length);
    let r2=Math.floor(Math.random()*360);
    let r3=Math.floor(Math.random()*256);
    let r6=Math.floor(Math.random()*256);
    let r4=Math.floor(Math.random()*256);
    let r5=Math.floor(Math.random()*90);
    let r7=Math.floor(Math.random()*90);
    
    
    h1.innerHTML=arr[r1];
    h1.style.fontSize='30px';
    h1.style.rotate=r2+'deg';
    h1.style.color=`rgb(${r3},${r4},${r6})`;
    h1.style.position='absolute';
    h1.style.top=r5+"%";
    h1.style.left=r7+"%";
    main.appendChild(h1);

})