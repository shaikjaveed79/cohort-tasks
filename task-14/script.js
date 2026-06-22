let box=document.querySelector('.box');
let button=document.querySelector('button');
button.addEventListener('click',function(){
    let c1=Math.floor(Math.random()*256);
    let c2=Math.floor(Math.random()*256);
    let c3=Math.floor(Math.random()*256);
    box.style.backgroundColor=`rgb(${c1},${c2},${c3})`;
})
const iplTeams = [
  {
    name: "RCB",
    fullName: "Royal Challengers Bangalore",
    trophies: 0,
    captain: "Faf du Plessis"
  },
  {
    name: "KKR",
    fullName: "Kolkata Knight Riders",
    trophies: 2,
    captain: "Shreyas Iyer"
  },
  {
    name: "CSK",
    fullName: "Chennai Super Kings",
    trophies: 5,
    captain: "Ruturaj Gaikwad"
  },
  {
    name: "SRH",
    fullName: "Sunrisers Hyderabad",
    trophies: 1,
    captain: "Pat Cummins"
  },
  {
    name: "GT",
    fullName: "Gujarat Titans",
    trophies: 1,
    captain: "Shubman Gill"
  },
  {
    name: "DC",
    fullName: "Delhi Capitals",
    trophies: 0,
    captain: "Rishabh Pant"
  }
];
let guess=document.querySelector('#g');
let team=document.querySelector('#team');
let full=document.querySelector('#fn');
let tr=document.querySelector('#tr');
let cap=document.querySelector('#cap');
guess.addEventListener('click',function(){
    let ran=Math.floor(Math.random()*(iplTeams.length-1));
    let t=iplTeams[ran];
     team.textContent = `Team: ${t.name}`;
  full.textContent = `Full Name: ${t.fullName}`;
  tr.textContent = `Trophies: ${t.trophies}`;
  cap.textContent = `Captain: ${t.captain}`;
  
})