let heading = document.getElementById("heading");
console.dir(heading);

let headings = document.getElementsByClassName("headings");
console.dir(headings);
console.log( headings);

let firstElements = document.querySelector("heading"); // gives first  element
console.dir(firstElements);

let allElements = document.querySelectorAll("headings"); // all elements
console.dir(allElements);

// Practice Question 1
let h2 = document.querySelector("h2");
console.dir(h2.innerText);
h2.innerText = h2.innerText + " from ApnaCollege Students";

// Practice Question 2
let box = document.querySelectorAll(".box");
console.dir(box);
box[0].innerText = "Hello";
box[1].innerText = "From";
box[2].innerText = "ApnaCollege ";

// alternate and simpler method using for of loop for practice ques 2 //
let index = 1;
for (let boxes of box){
    box.innerText = `Hello From ApnaCollege ${index}`;
    index ++;
}

// Practice Question 3
let newButton = document.createElement("button");
newButton.innerText= "click me";
newButton.style.backgroundColor = "Red";
newButton.style.textEmphasisColor = "white";

let body = document.querySelector("body");
console.dir(body);
body.prepend(newButton);

// Practice Question 4 
let p = document.querySelector("p");
p.classList.add("newPara");

// Practice Question 5
let modeButton = document.querySelector(".mode");
let Body = document.querySelector("body");
let currentMode = "dark";

modeButton.addEventListener("click" , () => {
    if(currentMode==="light"){
        currentMode = "dark";
        Body.style.backgroundColor = "black";
    } else {
        currentMode = "light";
        Body.style.backgroundColor = "white";
    }

console.log(currentMode);
});