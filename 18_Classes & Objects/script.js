// let obj = {
//     a: 1,
//     b: "Harry"
// }

// console.log(obj);

// let animal = {
//     eats: true
// }

// let rabbit = {
//     jumbs: true
// }

// rabbit._proto__ = animal;  //sets rabbit.[[Prototype]] = Animal

class Animal {
  constructor(name) {
    this.name = name;
    console.log("Object is created");
  }

  eats() {
    console.log("kha raha hu");
  }

  jumps() {
    console.log("kud raha hu");
  }
}

class Lion extends Animal {
    constructor(name) {
    super(name)
    console.log("Object is created and he is a lion");
  }
}

let a = new Animal("Bunny");
console.log(a);

let e = new Lion("shera");
console.log(e);
