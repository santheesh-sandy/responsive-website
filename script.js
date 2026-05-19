console.log("JavaScript Connected Successfully");
// alert("JS File Linked");

let websiteName = "Responsive Webpage";
const year =2026;
var city = "Chennai";
console.log(websiteName);
console.log(year);
console.log(city);


function welcome(){
    alert("Welcome to " + websiteName + "!");
}


function greetUser(name){
    console.log("Hello, " + name + "! Welcome to " + websiteName);
}

greetUser("Ingage");


function add(a,b){
    return a+b;
}

let result = add(5,20);
console.log("The sum is: " + result);


function mouseoDectect(){
    alert("Mouse is over the text!");
}