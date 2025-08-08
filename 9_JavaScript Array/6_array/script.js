// let arr = ["apple", "banana", "cherry", "date", "elderberry"];
// console.log(arr); 


// arr[0] = "Mango";
// console.log(arr[0]); 
// console.log(arr[1]);
// console.log(arr[4]); 


// console.log(arr.length);

// console.log(arr.toString()); 
// console.log(arr.join (" and "));


// arr.push("fig");
// console.log(arr);

// arr.pop(4);
// console.log(arr); 

// arr.unshift ("grape");
// console.log(arr);

// arr.push("vissss");
// console.log(arr);


// forEach

// arr.forEach((value, index, arr)=>{
//     console.log(value, index, arr);
    
// })

// let obj = {

//     name: "John",
//     age: 30,
//     city: "New York"
// }


// for of loop

// for (const key in obj) {
//     if(obj.hasOwnProperty.call(obj, key)) {
//         const element = obj[key];
//         console.log(key, element);
//     }
// }


// for (const iterator of arr) {
//     console.log(iterator);
    
// }



//  map , filter , reduce

// let arr = [2, 5, 10, 30, 20,];
// let newArr = [];

// for (let index = 0; index < arr.length; index++) {
//     const element = arr[index];
//     newArr.push(element**2);
// }

// console.log(newArr);


let arr = [2, 5, 10, 30, 20,];

let newArr = arr.map((e)=>{
    return e ** 2;
})

console.log(newArr);

const greaterThanSeven = (e)=>{
    if(e>7){
        return true;
    }

    return false;
}
console.log(newArr.filter(greaterThanSeven));



let arr2 = [1,2,3,4,5,6,];

const red = (a,b)=>{
    return a+b;
}

console.log(arr2.reduce(red));




