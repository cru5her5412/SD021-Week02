const images = {
  imgURLs: ["Mobie.jpeg", "Kittens.jpeg"],
  altTxt: ["Doggo", "Kittens", "Kitten"],
};
if (images.altTxt.length > images.imgURLs.length) {
  len = images.altTxt.length;
} else {
  len = images.imgURLs.length;
}
images.imgURLs.push("Blu.jpeg");
for (i = 0; i < len; i++) {
  const img = document.createElement("img");
  img.alt = images.altTxt[i];
  img.src = images.imgURLs[i];
  img.height = "100";
  const imageContainer = document.querySelector(".image-container");
  imageContainer.appendChild(img);
}

let imgURLs = ["Mobie.jpeg", "Kittens.jpeg"];
let altTxt = ["Doggo", "Kittens", "Kitten"];

imgURLs.push("Blu.jpeg");
if (altTxt.length > imgURLs.length) {
  len = altTxt.length;
} else {
  len = imgURLs.length;
}
for (i = 0; i < len; i++) {
  const img = document.createElement("img");
  img.alt = altTxt[i];
  img.src = imgURLs[i];
  img.height = "100";
  const imageContainer = document.querySelector(".image-container");
  imageContainer.appendChild(img);
}

let car = {
  make: "Vauxhall",
  model: "Viva",
  colour: "Blue",
};
console.log(`the car is a ${car.colour} ${car.make} ${car.model}`);
let book = {
  title: "A book about stuff",
  author: "John Smith",
  noOfPages: 540,
};
sentence = `${book.title} is a book with ${book.noOfPages} pages written by ${book.author}`;
console.log(sentence);
