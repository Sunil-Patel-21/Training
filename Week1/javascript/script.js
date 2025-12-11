
//  strings 
let text = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

let length = text.length;
// console.log(length);

let char = text.charAt(1);
// console.log(char);

let charCode = text.charCodeAt(1);
// console.log(charCode);

const charAt1 = text.at(1);
// console.log(charAt1);

let text1 = "Hello";
let text2 = "World";
let text3 = text1.concat(" ", text2);
// console.log(text3);

let str = "This is a string";
let newStr = str.slice(0, 10);
// console.log(newStr);
let newStr2 = str.substring(0, 10);
// console.log(newStr2);

let upper = str.toUpperCase();
// console.log(upper);

let lower = str.toLowerCase();
// console.log(lower);

let isWellFormed = str.isWellFormed();
// console.log(isWellFormed);

let trim = str.trim();
// console.log(trim);

let trimStart = str.trimStart();
// console.log(trim);

let index = str.indexOf("a");
// console.log(index);
// console.log(str.valueOf());

// Numbers 

let num = 123.8465177;

let fix = num.toFixed(3);
// console.log(fix);

let precision = num.toPrecision(5);
// console.log(precision);

let roundOf = Math.round(num)
// console.log(roundOf);

let x = Number.MAX_VALUE;
// console.log(x);
let y = Number.MIN_VALUE;
// console.log(y);

// loops 

// for (let i = 1; i <= 5; i++) {
//     console.log(i);
// }

const cars = ["BMW", "Volvo", "Saab", "Ford"];

for (let i = 0; i < cars.length; i++) {
    // console.log(cars[i]);
}


// functions 
function multiply(a, b) {
    return a * b
}
// console.log(multiply(10, 20));

const multiplyArrowFun = (a, b = 10) => {
    return a * b;
}

// console.log(multiplyArrowFun(10, 20));
// console.log(multiplyArrowFun(10));

function greet(name, age) {
    return `Hello ${name}, your age is ${age}`
}
// console.log(greet("sunil", 21));


function sum(...args) {
    let sum = 0;
    for (let i = 0; i < args.length; i++) {
        sum = sum + args[i]
    }
    return sum
}

// console.log(sum(10, 20, 30, 40));

// objects 

const person = {
    firstName: "John",
    lastName: "Doe",
    age: 50,
    eyeColor: "blue",

    myCars: {
        car1: "Ford",
        car2: "BMW",
        car3: "Fiat"
    }
};

person.fullName = function () {
    return this.firstName + " " + this.lastName
},

    // console.log(person.age);
    // console.log(person["age"]);
    // console.log(person.fullName());

    person.firstName = "Jack";
// console.log(person.firstName);
// console.log(person.myCars.car1);


for (let key in person) {
    if (typeof person[key] === "object") {
        for (let innerKey in person[key]) {
            // console.log(innerKey, person[key][innerKey]);
        }
    } else {
        // console.log(key, person[key]);
    }
}

// convert object into array of values

let myArr = Object.values(person);
// console.log(myArr);

let myKeyArr = Object.keys(person);
// console.log(myKeyArr);

const entriesArray = Object.entries(person);
// console.log(entriesArray);

const d = new Date();
// console.log(d.toISOString());

const fruits = ["Banana", "Orange", "Apple", "Mango"];

const size = fruits.length;
// console.log(size);

// let myList = fruits.toString();
// console.log(myList);

const fruit = fruits.at(2);
// console.log(fruit);

fruits.push("Grapes")
// console.log(fruits);

fruits.pop();
// console.log(fruits);

// remove first element from starting
fruits.shift();
// console.log(fruits);

// add new element at starting of an array
fruits.unshift("Lemon");
// console.log(fruits);

const nestedArray = [1, 2, [3, 4]];

const copy1 = [...nestedArray];
// console.log(copy1);
// copy1.at(2).push(10);
// console.log(copy1);
// console.log(nestedArray);

const deepCopy = JSON.parse(JSON.stringify(nestedArray));
// copy1.at(2).push(10);
// console.log(copy1);
// console.log(nestedArray);
// console.log(deepCopy);

const newDeepCopy = structuredClone(nestedArray); // BEST
// nestedArray.at(2).push(200);
// console.log(nestedArray);
// console.log(newDeepCopy);

const copyTwoElement = nestedArray.slice(0, 2);
// console.log(copyTwoElement);

if (fruits.includes("Apple")) {
    let position = fruits.indexOf("Apple") + 1;
    // console.log(position);
}
const numbers = [50, 20, 4, 6, 45, 352, 41, 74];




const result = numbers.find(num => num > 20);
// console.log(result);

const users = [
    { id: 1, name: "John" },
    { id: 2, name: "Alex" },
    { id: 3, name: "Sara" },
];

// find () will take an function in the parameter you can access the element of an array
const user2 = users.find(u => u.id === 2);
// console.log(user2);

const sortedArray = fruits.sort();
// console.log(sortedArray);

const reversedArray = sortedArray.reverse();
// console.log(reversedArray);

const points = [40, 100, 1, 5, 25, 10];
points.sort((a, b) => a - b);
// console.log(points);

const minValue = points.at(0);
// console.log(minValue);

const maxValue = points.at(points.length - 1);
// console.log(maxValue);

// reduce => It will return change the array 
const reduceArr = numbers.reduce((total, currVal) => {
    return total + currVal
}, 0)


// console.log(reduceArr); 
const max = numbers.reduce((acc, curr) => {
    return acc > curr ? acc : curr
})
// console.log(max);


Array.from(text)

console.log(text);






















































