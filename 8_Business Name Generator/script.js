// Create a business name generator by combining list of objectives by shop name and another word

// Adjectives :
// Crazy 


// Shop names:
// Food 


// ANother word:
// Limited


// function generateBusinessName(adjective, shopName, anotherWord) {
//   let businessName = adjective + " " + shopName + " " + anotherWord;
//   return businessName;
// }

// // Example inputs
// let result = generateBusinessName("Crazy", "Food", "Limited");
// console.log(result);


// Step 1: Arrays banaye
let adjectives = ["Crazy", "Tasty", "Hot", "Fresh"];
let shopNames = ["Food", "Biryani", "Snacks", "Burger"];
let otherWords = ["Limited", "Corner", "Express", "Hub"];


// Step 2: Naam generate kare
for (let i = 0; i < adjectives.length; i++) {
  for (let j = 0; j < shopNames.length; j++) {
    for (let k = 0; k < otherWords.length; k++) {
      let businessName = `${adjectives[i]} ${shopNames[j]} ${otherWords[k]}`;
      console.log(businessName);
    }
  }
}
