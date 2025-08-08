// create a faulty calculator using javascript

// this faulty calculator does following :
// 1 it take two numbers as an input form from users
// 2 it perform wrong operation as follows :

// +  ---> -
// * ---> +
// - ---> /
// / ---> **


// it perform wrong operation 10% of the times


let num1 = parseFloat(prompt("Enter first number:"));
let num2 = parseFloat(prompt("Enter second number:"));
let operator = prompt("Enter operator (+, -, *, /):");

let isFaulty = Math.random() < 0.1; // 10% faulty chance

if (isFaulty) {
    alert("⚠️ Faulty calculator activated!");
    
    if (operator === "+") {
        alert(num1 - num2);
    }

     else if (operator === "-") {
        alert(num1 / num2);
    }
    
    else if (operator === "*") {
        alert(num1 + num2);
    }
    
    else if (operator === "/") {
        alert(num1 ** num2);
    }
    
    else {
        alert("Invalid operator");
    }

}


else {
    alert("✅ Normal calculator activated");

    if (operator === "+") {
        alert(num1 + num2);
    } 
    
    else if (operator === "-") {
        alert(num1 - num2);
    } 
    
    else if (operator === "*") {
        alert(num1 * num2);
    }
    
    else if (operator === "/") {
        alert(num1 / num2);
    }
    
    else {
        alert("Invalid operator");
    }
}
