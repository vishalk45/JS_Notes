console.log("hello Word");
// 
// document.body.childNode[1].childNodes
// VM936:1 Uncaught TypeError: Cannot read properties of undefined (reading '1')
//     at <anonymous>:1:24
// (anonymous) @ VM936:1Understand this error
// document.body.childNodes[1].childNodes
// NodeList(11) [text, div.box, text, div.box, text, div.box, text, div.box, text, div.box, text]
// let cont = document.childNodes[1]
// undefined
// cont
// <html lang=​"en">​<head>​…​</head>​<body>​…​</body>​</html>​
// let cont = document.body.childNodes[1]
// undefined
// cont
// <div class=​"container">​…​</div>​
// cont.firs
// undefined
// cont.firstChild
// #text
//     cont.lastChild
// #text
// cont.firstElementChild
// <div class=​"box">​Box1​</div>​
// cont.lastElementChild

    
// <div class=​"box">​Box5​</div>​
// cont.lastElementChild.style.color = "red"
// 'red'
// cont.lastElementChild.style.backgroundColor = "green"
// 'green'




document.body.firstElementChild
document.body.firstElementChild.childNodes
document.body.firstElementChild.children