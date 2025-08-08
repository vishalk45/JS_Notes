document.querySelector(".child").addEventListener("click", (e) => {
    e.stopPropagation()
    alert("child was clicked")
})

document.querySelector(".childContainer").addEventListener("click", (e) => {
    e.stopPropagation()
    alert("childContainer was clicked")
})

document.querySelector(".container").addEventListener("click", (e) => {
    alert("container was clicked")
})


// this called Event Bubbling

function getRandomColor(){
    let val1 = Math.ceil(0 + Math.random()*255);
    let val2 = Math.ceil(0 + Math.random()*255);
    let val3 = Math.ceil(0 + Math.random()*255);
    return `rgb(${val1}, ${val2}, ${val3})`
}

// setInterval(() => {
//     document.querySelector(".child").style.backgroundColor = getRandomColor()
// }, 1000);

let a = setTimeout(() => {
    document.querySelector(".child").style.backgroundColor = getRandomColor()
}, 1000);

console.log(a);
