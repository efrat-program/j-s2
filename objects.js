

const book = {
  title: "מבוך הבדולח",
  author: "מיה קינן",
  pages: 320,
  price: 60
};
console.log(`${book.title} - ${book.pages} עמודים`);

book.inStock = true;  
book.price = 55;      



function bookCard(b) {
  return `
    
      <h3> ${b.title}</h3>
      <p>${b.author}</p>
      <p>${b.pages} עמודים</p>
      <p> ${b.price} ש"ח</p>
    `;
}
document.body.innerHTML = bookCard(book);


function createBook(title, author, pages, price = 50) {
  return { title, author, pages, price };
}
const book2 = createBook("דם קר", "יונה ספיר", 250);

function render() {
  document.body.innerHTML = `
    <div style="display:flex; gap:16px">
      ${bookCard(book)}
      ${bookCard(book2)}
    </div>
    <button onclick="giveDiscount()">הנחה של 10% לספר הראשון</button>`;
}
render();



function discount(b, percent) {
  b.price = +(b.price * (1 - percent / 100)).toFixed(2);     
}

function giveDiscount() {
  discount(book, 10);
  render();  
}

function addOne(n) {
  n = n + 1;  
  return n;
}
let x = 5;
addOne(x);
console.log(x);  
