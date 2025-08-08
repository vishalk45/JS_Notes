console.log("vishal");

// classSelector

// let boxes = document.getElementsByClassName("box");
// console.log(boxes);

// boxes[2].style.backgroundColor = "red";

// let boxes2 = document.getElementsByClassName(";box");
// console.log(boxes2);
// boxes[3].style.backgroundColor = "green";


// idSelector
// document.getElementById ("3rdbox").style.backgroundColor = "green"


// querySelector
// document.querySelector(".box").style.backgroundColor = "green"


// queryselectorAll
document.querySelectorAll(".box").forEach(e =>{
    e.style.backgroundColor = "red";
})