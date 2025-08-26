let car = {
  make: "Vauxhall",
  model: "Viva",
  colour: "Green",
  advert: function () {
    console.log(`Car is a ${car.colour} ${car.make} ${car.model}`);
  },
};
car.advert();

let book = {
  title: "A book",
  author: "Some Guy",
  noOfPages: "320",
  advert: function () {
    console.log(
      `${book.title} is a book with ${book.noOfPages} pages, by ${book.author}`
    );
  },
};
book.advert();
