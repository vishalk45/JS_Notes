
function nice (name){

    console.log("Hey this is " + name + " here!");
    console.log("Hey " + name + " you're nice!");
    console.log("Hey " + name + " you're very smart!");
    console.log("Hey " + name + "you're very smart!");
       
}


nice ("vishal")


function sum (a, b){
    console.log(a + b);
}

sum (5, 12);


function sum1 (a, b, c, d = 5){
    return a + b + c + d;
}
result1 = sum1(5, 12, 3);
result2 = sum1(5, 22, 38);
result3 = sum1(5, 52, 5);
result4 = sum1(5, 22, 13);

console.log("The sum of these number is " + result1);
console.log("The sum of these number is " + result2);
console.log("The sum of these number is " + result3);
console.log("The sum of these number is " + result4);


// arrow function
const func1 = (a, b) => {
    return a + b;
}
console.log(func1(5, 12));
console.log(func1(8, 10));
console.log(func1(10, 15));
console.log(func1(25, 32));





// function nice(name1, name2, name3, name4) {
//     console.log("Hey this is " + name1 + " here!");
//     console.log("Hey " + name2 + " you're nice!");
//     console.log("Hey " + name3 + " you're very smart!");
//     console.log("Hey " + name4 + " you're very talented!");
// }

// nice("Vishal", "Amit", "Ravi", "Rahul");
