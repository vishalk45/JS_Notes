// async function getData() {
//     // simulate getting data froma server:
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve(455);
//     }, 3500);
//   });
// }

// settle means resolve or reject 
// resolve means promise has been settled succesfully 
// reject means promise has not settled succesfully

async function getData() {
    // simulate getting data froma server:
   let x = await fetch('https://jsonplaceholder.typicode.com/todos/1')
   let data = await x.json()
   console.log(data);  
}


async function main(){

console.log("Loading Modules");

console.log("Do Something Else");

console.log("Load Data");

let data = await getData();

console.log(data);
console.log("process data");
console.log("task 2");

}

main()

// data.then((v)=>{

//     console.log(data);
//     console.log("process data");
//     console.log("task 2");

// })
