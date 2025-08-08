console.log("heyy this is a javascript file");

var a = 10;
var b = 20;
var c = "is the sum of a and b";

console.log(a + b + c);
console.log(typeof a, typeof b, typeof c);



let x = "VIshal Bhai";
let y = 10;
let z = true;
const p = 3.14;
let q = undefined;
let r = null;

console.log(x, y, z, p, q, r);
console.log(typeof x, typeof y, typeof z, typeof p, typeof q, typeof r);

// type of null is an object, this is a bug in JavaScript



// objects in JavaScript
let myObj = { 

    name: "Vishal",
    channel: "CodeWithHarry",
    isActive: true,
    marks: 34.56,
    friends: ["Vishal", "Harry", "Rohan"],

}

console.log(myObj);

console.log(myObj.name);
console.log(myObj["channel"]);
myObj.name = "Vishal Bhai";
console.log(myObj);



