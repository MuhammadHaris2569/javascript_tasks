//constants

const PI = 3.14;
let radius;
let circumference;
// radius = window.prompt("enter the radius of circle:");

console.log("haris");
document.getElementById("2").onclick = function(){

radius = document.getElementById("1").value ;
radius = Number(radius);

circumference = 2 * PI * radius;
console.log(circumference);
//window.alert(circumference);
document.getElementById("3").textContent  ="the circumference of a circle is: "+ circumference + "cm";
comsole.log('haris');
}




