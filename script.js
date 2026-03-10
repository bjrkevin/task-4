// 1. Functions

function greetUser(name){
console.log("Welcome to Stackly, " + name);
}
greetUser("Kevin");

function calculateSalary(basic, bonus){
return basic + bonus;
}
console.log("Total Salary:", calculateSalary(20000,5000));

function checkEvenOdd(num){
return num % 2 === 0 ? "Even" : "Odd";
}
console.log(checkEvenOdd(7));

function findMax(a,b,c){
return Math.max(a,b,c);
}
console.log("Max:", findMax(5,9,3));

function calculateGST(price){
return price + price * 0.18;
}
console.log("Price with GST:", calculateGST(1000));

function login(username,password){
if(username==="admin" && password==="1234"){
console.log("Login Successful");
}else{
console.log("Login Failed");
}
}
login("admin","1234");


// 2. Default Parameters

function createEmployee(name,role="Trainee"){
console.log(name + " - " + role);
}
createEmployee("Kevin");

function calculateDiscount(price,discount=10){
return price - (price * discount/100);
}
console.log(calculateDiscount(1000));

function orderFood(item,quantity=1){
console.log("Ordered",quantity,item);
}
orderFood("Burger");


// 3. Scope

var company="Stackly";

function showCompany(){
console.log(company);
}
showCompany();

if(true){
var a=10;
let b=20;
const c=30;
console.log(a,b,c);
}

function testScope(){
let x=50;
console.log("Inside:",x);
}
testScope();


// 4. Hoisting

console.log(hoistVar);
var hoistVar = "Hoisted";

function hoistFunc(){
console.log("Function Hoisted");
}
hoistFunc();


// 5. Function Types

function namedFunction(){
console.log("Named Function Example");
}
namedFunction();

let multiply = function(a,b){
return a*b;
}
console.log(multiply(3,4));

let square = num => num*num;
console.log(square(5));


// 6. Callback & Higher Order Functions

function processData(callback){
callback();
}

function showMessage(){
console.log("Processing Done");
}

processData(showMessage);

function calculate(a,b,operation){
return operation(a,b);
}

function add(x,y){
return x+y;
}

console.log(calculate(5,3,add));

function task(callback){
console.log("Calculation Done");
callback();
}

task(()=>console.log("Task Completed"));


// 7. Currying

function addCurry(a){
return function(b){
return function(c){
return a+b+c;
}
}
}

console.log(addCurry(2)(3)(4));

function multiplyCurry(a){
return function(b){
return function(c){
return a*b*c;
}
}
}

console.log(multiplyCurry(2)(3)(4));


// 8. IIFE

(function(){
console.log("Website Loaded");
})();

(function(price){
let discount = price * 0.1;
console.log("Discount Price:",price-discount);
})(1000);


// 9. Generator Functions

function* coupons(){
yield "DISC10";
yield "DISC20";
yield "DISC30";
}

let c = coupons();
console.log(c.next().value);
console.log(c.next().value);
console.log(c.next().value);


// 10. Spread Operator

let arr1=[1,2,3];
let arr2=[4,5,6];

let merged=[...arr1,...arr2];
console.log(merged);

let clone=[...arr1];
console.log(clone);

let obj1={name:"John"};
let obj2={role:"Developer"};

let mergedObj={...obj1,...obj2};
console.log(mergedObj);


// 11. Rest Operator

function sumAll(...numbers){
return numbers.reduce((a,b)=>a+b,0);
}

console.log(sumAll(10,20,30));

function showArgs(first,...rest){
console.log("First:",first);
console.log("Rest:",rest);
}
showArgs(1,2,3,4);

function totalBill(...prices){
return prices.reduce((a,b)=>a+b);
}
console.log("Bill:",totalBill(100,200,300));


// 12. Destructuring

let numbers=[10,20,30,40];

let [x,y,z,w]=numbers;
console.log(x,y,z,w);

let person={name:"Naveen",role:"Developer",salary:40000};
let {name,role,salary}=person;

console.log(name,role,salary);

let arr=[1,2,3,4,5];
let [first,...rest]=arr;
let last=rest.pop();

console.log(first,last);

let nested=[1,[2,3],4];
let [a1,[b1,c1],d1]=nested;
console.log(a1,b1,c1,d1);


// 13. Array Manipulation

let nums=[1,2,3,4,5];

nums.push(6);
console.log(nums);

nums.pop();
console.log(nums);

nums.shift();
console.log(nums);

nums.unshift(0);
console.log(nums);

let spliceArr=[1,2,3,40,50,6];
spliceArr.splice(3,2,4,5);
console.log(spliceArr);