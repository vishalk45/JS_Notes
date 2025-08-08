console.log('This is promise');

let prom1 = new Promise((resolve, reject)=>{

    let a = Math.random();
    if (a<0.5){
        reject("No random was not supporting you");
    }

   else {
     setTimeout(()=>{
        console.log('Yes i am done');
        resolve("vishal")
    },3000)
   }

})


let prom2 = new Promise((resolve, reject)=>{

    let a = Math.random();
    if (a<0.5){
        reject("No random was not supporting you2");
    }

   else {
     setTimeout(()=>{
        console.log('Yes i am done2');
        resolve("vishal2")
    },3000)
   }

})


let p3 = Promise.all([prom1, prom2])
p3.then((a)=>{
    console.log(a);  
}).catch(err=>{
    console.log(err);
    
})



// prom1.then((a)=>{
//     console.log(a);
    
// })

// if error is coming: use this code 
// .catch((err)=>{
//     console.log(err);
// })













// console.log('This is Promises');

// let prom1 = new Promise((resolve, reject) => {
//     let a = Math.random();
//     if (a < 0.5) {
//         reject("No random number was not supporting you")
//     }
//     else {
//         setTimeout(() => {
//             console.log("Yes I am done")
//             resolve("Harry")
//         }, 3000);
//     }
// })

// let prom2 = new Promise((resolve, reject) => {
//     let a = Math.random();
//     if (a < 0.5) {
//         reject("No random number was not supporting you 2")
//     }
//     else {
//         setTimeout(() => {
//             console.log("Yes I am done 2")
//             resolve("Harry 2")
//         }, 1000);
//     }
// })

 
// let p3 = Promise.race([prom1, prom2])
// p3.then((a)=>{
//     console.log(a)
// }).catch(err=>{
//     console.log(err)
// })