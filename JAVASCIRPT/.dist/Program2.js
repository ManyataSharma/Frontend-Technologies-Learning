/*{ let num = prompt ("Enter a Number");
if(num % 5 === 0){
    console.log("Is multiple of 5");
}else {
    console.log("Is not multiple of 5");
} 
}
// program 3
let score = prompt ("Enter the marks scored:");
if ( score >=90 && score <=100 ){
    console.log("A");
}else if (score >=70 && score <=89 ){
    console.log("B");
}else if (score >=60 && score <=69 ){
    console.log("C");
}else if (score >=50 && score <=59 ){
    console.log("D");
}else { (score >=0 && score <=49 )
    console.log("F ");
} 

// program 4
for (let num=0; num<=100 ; num++){
    if (num%2 ===0){
        console.log("num=", num);
    }
} 

//program 5
let gameNum = 25 ;
let userNum = prompt ("Guess the game number");
while ( userNum != gameNum){
    userNum = prompt("you entered wrong number.Guess again");
}
console.log("Congratulations. You guessed correct number"); 


// Program 6
let fullName = prompt("Enter your full name");
console.log(fullName);
let userName = "@" + fullName + fullName.length ;
console.log(userName);


// Program 7
let marksOfStudents = [85,97,44,37,76,60];
let sum = 0 ;
for(let marks of marksOfStudents){
    console.log(marks);
    sum = sum + marks;
}
let avg = sum / marksOfStudents.length ;
console.log(`avg marks of the class = ${avg}`);


// Program 8
let  items = [250,645,300,900,50];
for(let i=0;i<items.length;i++){
    let offer = items[i]/10;
    items[i] = items[i] - offer;
}
console.log(items);


//Program 9
 let companies = ["Bloomberg","Microsoft","Uber","Google","IBM","Netflix"];
 console.log(companies);
 companies.shift("Bloomberg");
 companies.splice(2,1,"Ola");
 companies.push("Amazon");

// Program 10
let arr = [1,2,3,4,55,66];
let newArr = arr.filter((val) => {
    return val%2 === 0;
});
console.log(newArr);

// Program 11
let marks = [ 90,80,70,60,50,100,110,120,130];
let newMarks = marks.filter((val) =>{
    return val > 90 ;
});
console.log(newMarks);
*/

// Program 12
let numbers = prompt("enter the numbers :");
let arr = [];
for (let i=1;i<=numbers;i++){
    arr[i-1]=i;
}
console.log(arr);
const sum = arr.reduce((previousValue , currentValue) => {
    return previousValue + currentValue ;
});
console.log(sum);

const product = arr.reduce((previousValue , currentValue) => {
    return previousValue * currentValue ;
});
console.log(product);


