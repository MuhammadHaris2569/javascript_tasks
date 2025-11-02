//for input box
let  a;
a= window.prompt("what is your username?");
console.log(`your name is ${a}`);
console.log(`hello`);
let username;
document.getElementById("my1").onclick = function() {

 username= document.getElementById("my2").value;
 document.getElementById("myh1").textContent = `your name is ${username}`;


}