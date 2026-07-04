let a=5;
let b=2;
let num1 = document.getElementById("ele-1");
let num2 = document.getElementById("ele-2");
num1.textContent =a;
num2.textContent =b;


let out = document.getElementById("value");
function add(){
  out.textContent = "Value: " + (a+b);
}

function sub(){
  out.textContent = "Value: " + (a-b);
}
function mul(){
  out.textContent = "Value: " + (a*b);
}
function div(){
  out.textContent = "Value: " + (a/b);
}
