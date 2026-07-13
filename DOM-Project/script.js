var allelems=document.querySelectorAll('.elem');
var allfullelems=document.querySelectorAll('.fullelem');
var allfullelemsbackbtn=document.querySelectorAll('.fullelem .back');
allelems.forEach(function(elem){
    // console.log(elem);
    elem.addEventListener('click',function(){
        allfullelems[elem.id].style.display='block';
    })
    
});
allfullelemsbackbtn.forEach(function(back){
    back.addEventListener('click',function(){
        allfullelems[back.id].style.display='none';

    })
})