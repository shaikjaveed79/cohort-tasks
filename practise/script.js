// console.log("Hello, World!");
// fetch(`https://randomuser.me/api/`)
//     .then(function(notReadableData){
//         return notReadableData.json();
//     }).then(function(aslidata){
//         console.log(aslidata.results[0].name.first);
//     });
// function abcd(){
//     let a=12;
//     console.log(a)
// }
// try{
//     let b=12;
//     console.log(b.name);
// }
// catch(err){
//     console.log("Error:",err);
// }
// console.log("This will run even if there is an error above.");
//practise of async await
//build  a small whether app with open whether api
//  function getweather(city) {
//      let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=03b1824f355a29ff797a31aadb62da2c`

//     fetch(url).then((raw) => raw. json()).then((data) => {
//         console.log(data.weather[0].description);
//     });
// }
// getweather("Delhi");
// async function getwhether(city){
//     try{
//         let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=03b1824f355a29ff797a31aadb62da2c`;
//     let rawdata=await fetch(url);
//     let data=await rawdata.json();
    
//     if(!rawdata.ok){
//         throw new Error("city is invalid ")
//     }
//      return data;
//     }
//     catch(err){
//         console.log("error:",err)
//     }
   
// }
// getwhether("Delhi").then((data)=>{
//     if(data.main.temp<20){
//         throw new Error(`weather is too cold${data.main.temp}`)
//     };
//     if(data.main.temp>30){
//         throw new Error(`weather is too hot${data.main.temp}`)
//     }
// })
function sendemail(email){
    return new Promise((resolve,reject)=>{
        let delay=Math.floor(Math.random()*3000)+1000;
        setTimeout(()=>{
            let success=Math.random()>0.5;
            if(success){
                resolve(`email sent to ${email} after ${delay} ms`);
            }
            else{
                reject(`failed to send email to ${email} after ${delay} ms`);
                
            }
        },delay)
    });
}
let users = [
    "user1@gmail.com",
    "user2@gmail.com",
    "user3@gmail.com",
    "user4@gmail.com",
    "user5@gmail.com"
];
let emailtasks=users.map((email)=>sendemail(email));
Promise.all(emailtaks).then((results)=>{
    console.log("All emails sent successfully:",results);
}).catch((error)=>{    console.log("Error sending emails:",error);
}).finally(()=>{    console.log("Email sending process completed.");
});