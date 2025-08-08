// list of all mouse event :
// https://developer.mozilla.org/en-US/docs/Web/API/Element#mouse_events

let button = document.getElementById("btn");

button.addEventListener("dblclick", ()=>{
    // alert("I was Clicked ... Yah !!")
    document.querySelector(".box").innerHTML = "<b>yeah u are clicked</b> ... enjoy yoour click"
})


button.addEventListener("contextmenu", ()=>{
   alert("Dont hack us by right click please")
})

button.addEventListener("keydown", (e)=>{
   console.log(e.key);
})
