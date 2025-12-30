//      --- Question Set- 2 ---

// Section - 1 
let laptop = {
    brand : "",
    price: 60000,

    start : function(){
        console.log("Laptop Started!!");
    },

    PriceIncrese: function(){
        laptop.price += laptop.price*0.1
        console.log(laptop.price);
    }
}

// Requied to write Same Object with different data 10 times

// Section - 2
class Employee{
    constructor(name,salary){
        this.name = name,
        this.salary = salary
    }
    showDetails(){
        console.log(`Name : ${this.name} \nSalary: ${this.salary}`);
    }
}

let emp1 = new Employee("Yash",70);
let emp2 = new Employee("Kaivu",90);
let emp3 = new Employee("Shreyas",40);

//Because it is more time taking and more complex, class helps in making userFriendly and helps writing code clean

//Section - 3
class BankAccount{
    constructor(name,balance){
        this.accountHolderName = name;
        this.balance = balance;
    }
    deposit(addedAmount){
        this.balance += addedAmount;
    }
}

let Anay = new BankAccount("Anay",10000);
let Rishubh = new BankAccount("Rishubh",40000);

Anay.deposit(100000);

//new -> create's objects this objects have there own attributes, so changing Anay's despoiste will not affect rishubh's balance.

//Section - 4:
class Profile{
    constructor(username){
        this.username = username;
        this.fun = () => {
            console.log(`Username: ${this.username}`);
            console.log(this);
        }
    }
    // printName = this.fun;
    printName(){
        console.log(`Username: ${this.username}`);
    }
    check = function()  {
        console.log(this.fun === undefined);
    }
}

let user1 = new Profile("Anay");
console.log(user1.printName());

//Section - 5:
class Vehicle{
    constructor(type,wheel){
        this.type = type;
        this.wheel = wheel;
        this.count = 1;
        this.fun = function(){
            this.count++;
            console.log("Function cala",this.count);
        }
    }
}

Vehicle.prototype.fun = function(){
    this.count++;
    console.log("Function cala",rhis.count);
}

let bike = new Vehicle("bike",2);
let car = new Vehicle("car",4);
let auto = new Vehicle("Autoriksh",3);

bike.fun();
car.fun();
auto.fun();

//Section - 6 
function Showbrand(){
    console.log(this.brand);
}
let obj1 = {
    brand: "Mercedis"
}
let obj2 = {
    brand: "Audii"
}

Showbrand.call(obj1);
Showbrand.call(obj2);
//Call Helps in using objects as a coustructors for a function thank you!!

//Section - 7:
function Introduce(city,role){
    this.role = role
    this.city = city

    console.log(this.name,this.role,this.city);
    
}

let  obj = {
    name: 'Shreyas'
}

Introduce.apply(obj,["Dombivli","Full-stack devloper"]);
//Only need to give arguments in a array.

//Section - 8 :
function greet(){
    console.log("Hello", this.name);
}

let greetings = greet.bind(obj);
greetings();
//As only used as storing the function as counstructor, and this feature is not avaliable for other .call and .apply thus used for later calling.
