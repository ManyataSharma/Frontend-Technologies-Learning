class ToyotaCar {
    constructor (brand, mileage){
        console.log("creating an object");
        this.brand = brand;
        this.mileage = mileage;
    }
    start(){
        console.log("start");
    }
    stop(){
        console.log("stop");
    }
}

let fortuner = new ToyotaCar ("fortuner",10);
console.log(fortuner);
let lexus = new ToyotaCar ("lexus",15);
console.log(lexus);

class Person {
    constructor(){
        console.log("enter parent constructor");
        this.species = "homo sapeins";
    }
    eat (){
        console.log("eat");
    }
    sleep (){
        console.log("sleep");
    }
}
class Engineer extends Person {
    constructor(branch){
        console.log("enter child constructor");
        super(); // to invoke parent class constructor
        this.branch = branch;
        console.log("exit child constructor");

    }
    work(){
        console.log("solve probmelms build something");
    }
}
let manyataObject = new Engineer("software Engineer");

// Practice Ques 1
class user {
    constructor(name,email){
        this.name = name;
        this.email = email;      
    }
    viewData(){
        console.log("user can view data by this method");

    }  
    }
class Admin extends user {
    constructor(name, email){
        super(name,email);
    }
    editData(){
        console.log("some edited data");
    }
}    
let student1 = new user("manyata","abc@email.com");
let student2 = new user("rajveer","xyz@email.com");
let admin = new user("admin","admin@email.com");