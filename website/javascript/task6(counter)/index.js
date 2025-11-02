//counter program
const increaseb1 = document.getElementById("increaseb1");
const resetb2 = document.getElementById("resetb2");
const decreaseb3 = document.getElementById("decreaseb3");

const countlabel = document.getElementById("countlabel");
let count = 0;

increaseb1.onclick = function() {
    count++;
    countlabel.textContent = count;
}


decreaseb3.onclick = function() {
    count--;
    countlabel.textContent = count;
}

resetb2.onclick = function() {
    count=0;
    countlabel.textContent = count;
}


