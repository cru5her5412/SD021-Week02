for (let i = 0; i < 5; i++) {
  console.log("Iteration number", i);
}
let counter = 1;
while (counter <= 5) {
  console.log("Iteration Number", counter);
  counter++;
}
let keepLooping = false;
let i = 0;
while (keepLooping === false) {
  console.log("Iteration number", i);
  keepLooping = Math.random() < 0.1;
  i++;
}
let myFavouriteFoods = ["Pizza", "Chicken", "Bacon"];
for (let i = 0; i < myFavouriteFoods.length; i++) {
  console.log(myFavouriteFoods[i]);
}
for (let food of myFavouriteFoods) {
  console.log(food);
}
myFavouriteFoods.forEach(function (food, index) {
  console.log(index, food);
});
favAnimals = ["Dog", "Cat", "Chinchilla", "Bird", "Rat", "Fox", "Bear"];
for (i = 0; i < favAnimals.length; i++) {
  console.log(favAnimals[i]);
}
favColours = ["Red", "Green", "Blue", "Grey", "Orange", "Yellow", "Black"];
favColours.forEach(function (colour, index) {
  console.log(colour, index);
});
favNumbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
i = 0;
while (i < favNumbers.length) {
  console.log(favNumbers[i]);
  i++;
}
