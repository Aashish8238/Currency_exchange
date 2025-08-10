// setTimeout(()=>{
//     console.log("hello world")
// },2000)




// function greet(name ,callback){
//     console.log("hello"+" "+ name);
//     callback();
// }
// function bye(){
//     console.log('goodbye');
// }
// greet("aashish",bye);









// let promise = new promise((resolve,reject)=>{
//     let success = true;

//     if(success){
//         resolve("data mil gaya");
//     }else{
//         ("error hai")
//     }
// });

// promise
// .then((data)=> console.log(data))
// .catch((err)=> console.log(err));








// function wait(ms){
//     return new Promise((resolve)=>{
//         setTimeout(resolve,ms);
//     });
// }

// async function myfunc() {
//     console.log('start')
//     await wait(2000);
//     console.log('after 2 sec')
// }

// myfunc();




// function orderPizza() {
//   return new Promise((resolve, reject) => {
//     let available = true;

//     if (available) {
//       resolve("Pizza mil gaya 🍕");
//     } else {
//       reject("Pizza out of stock 😭");
//     }
//   });
// }

// orderPizza()
//   .then((msg) => {
//     console.log("Success:", msg);
//   })
//   .catch((err) => {
//     console.log("Failed:", err);
//   });

// async function myfunc(){

//    await setTimeout(()=>{'demo'},1000)
// }


//     setTimeout(()=>{
//         document.getElementById('demo').style.color="red";
//     },2000);


//      setTimeout(()=>{
//         document.getElementById('demo').style.color="blue";
//     },3000);


//      setTimeout(()=>{
//         document.getElementById('demo').style.color="green";
//     },4000);







// backgroundcolor or color change karega text ka

// function delay(ms){
//     return new Promise(resolve=>setTimeout(resolve,ms));
// }

// async function myfunc() {
//     document.getElementById('demo').style.color = "red";
//     await delay(1000);

//     document.getElementById('demo').style.backgroundColor = 'yellow';
//     await delay(1000);

//     document.getElementById('demo').style.color = 'green'
//     await delay(1000);

//     document.getElementById('demo').style.fontSize = '30px';
//     await delay(1000);
// }

// myfunc();




// fetch("https://official-joke-api.appspot.com/random_joke")
//   .then(response => response.json())
//   .then(data => {
//     console.log("Joke:", data.setup);
//     console.log("Punchline:", data.punchline);
//   })
//   .catch(error => {
//     console.log("Error fetching joke:", error);
//   });






// async function getJoke() {
//   try {
//     const response = await fetch("https://official-joke-api.appspot.com/random_joke");
//     const data = await response.json();
//     console.log("Joke:", data.setup);
//     console.log("Punchline:", data.punchline);
//   } catch (error) {
//     console.log("Error fetching joke:", error);
//   }
// }

// getJoke(); // function call




//api se data kaise fetch karte hai

// fetch("https://catfact.ninja/fact")
// .then(response=> response.json())
// .then(data=>{
//     document.getElementById('demo').innerHTML = data.fact;
// })
// .catch(error=>{
//     document.getElementById('demo').innerHTML = `error aa raha hai ${error}`;
// });









// fetch("https://api.currencyapi.com/v3/latest?apikey=cur_live_pWLtbE0PuQQxLSbuODXKHMeTv8F83U3bTKccwD6b&base_currency=USD&currencies=INR")
//       .then(response => response.json())
//       .then(data => {
//         const rate = data.data.EUR.value;
//         document.getElementById("demo").innerText = `₹${rate}`;
//       })
//       .catch(error => {
//         console.log("Error:", error);
//         document.getElementById("demo").innerText = "Error fetching rate.";
//       });








const dropdowns = document.querySelectorAll(".dropdown select")

for(let select of dropdowns){
    for (let currcode in countryList){
    let newoption = document.createElement("option");
    newoption.innerHTML = currcode;
    newoption.value = currcode;
    select.append(newoption);
 }
 select.addEventListener("change",(evt)=>{
        updateflag(evt.target);
    });

}

const updateflag = (element)=>{
    let currcode = element.value;
    let countrycode = countryList[currcode];
    let newsrc =`https://flagsapi.com/${countrycode}/flat/64.png`;
    let img = element.parentElement.querySelector('img');
    img.src = newsrc;
}


function convert(){
let amount= document.getElementById('num').value;
let user1 = document.getElementById('from').value;
let user2 = document.getElementById('to').value;

fetch(`https://api.exchangerate-api.com/v4/latest/${user1}`)
.then(res => res.json())
.then(data => {
    let rate = data.rates[user2];
    let convert = amount*rate;

   document.getElementById('result').innerText = `${amount} ${user1} = ${convert.toFixed(5)} ${user2}`;
  });

}










// function multiply(){
//     let user = parseFloat(document.getElementById('num').value);
//     if(isNaN(user)){
//         document.getElementById('result').innerHTML=`galat data enter kiya hai`;
//     }else{
//         document.getElementById('result').innerHTML= user*user;
//     }
// }