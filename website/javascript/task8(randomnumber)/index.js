const mybutton = document.getElementById("mybutton");
const mylabel = document.getElementById("mylabel1");
const mylabe2 = document.getElementById("mylabel2");
const mylabe3 = document.getElementById("mylabel3");

let random1;
let random2;
let random3;


const min  = 1;
const max  = 6;


mybutton.onclick = function(){
random1 = Math.floor(Math.random() * max ) + min;
random2 = Math.floor(Math.random() * max ) + min;
random3 = Math.floor(Math.random() * max ) + min;

    mylabel1.textContent = random1;
    mylabel2.textContent = random2;
    mylabel3.textContent = random3;


}






