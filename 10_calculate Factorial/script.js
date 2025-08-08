// Factorial using for loop
// function factorialWithFor(n) {
//   let fact = 1;

//   for (let i = 1; i <= n; i++) {
//     fact *= i;
//   }

//   return fact;
// }

// console.log("Factorial (with for loop):", factorialWithFor(5)); // 120


let a = 6

function factorial(number) {
  let arr = Array.from(Array(number + 1).keys())
  let c = arr.slice(1,).reduce((a, b)=> a * b)
  return c

}

function facFor(number){
  
  let fact = 1;

  for(let index = 1; index <= number; index++){
    fact = fact * index
  }
  return fact
}

console.log(factorial(a));
console.log(facFor (a));
