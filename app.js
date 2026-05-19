// task 1
const productCart = [
  { name: "Laptop", price: 1200, quantity: 1 },
  { name: "Mouse", price: 120, quantity: 2 },
  { name: "Keyboard", price: 240, quantity: 1 },
];

let totalPrice = 0;
for (let i = 0; i < productCart.length; i++) {
  totalPrice += productCart[i].price * productCart[i].quantity;
}

console.log(`კალათის საერთო ღირებულება: ${totalPrice}₾`);

if (totalPrice > 100) {
  console.log("გილოცავთ! თქვენ მიიღეთ უფასო მიტანის სერვისი!");
} else {
  console.log("მიტანის სერვისისთვის საჭიროა 100₾-ზე მეტი თანხა.");
}

// task 2
const products = [
  { name: "Computer", price: 4500 },
  { name: "Laptop", price: 1200 },
  { name: "Phone", price: 840 },
];

let mostExpensive = products[0];
for (let i = 1; i < products.length; i++) {
  if (products[i].price > mostExpensive.price) {
    mostExpensive = products[i];
  }
}

console.log(
  `ყველაზე ძვირადღირებული პროდუქტია: ${mostExpensive.name} - ${mostExpensive.price}₾`,
);

// task 3 - join()
const fruits = ["Strawberry", "Blueberry", "Kiwi"];

const result = fruits.join(", ");
console.log(result);

// task 4 - reverse()
const numbers = [1, 2, 3, 4, 5];

numbers.reverse();
alert(numbers);

// task 5 - concat()
const nums1 = [1, 2, 3];
const nums2 = [4, 5, 6];

const combined = nums1.concat(nums2);
console.log(combined);

// task 6 - push()
const colors = ["Black", "Red", "Blue"];

colors.push("Purple");
console.log(colors);

// task 7 - pop()
const animals = ["Cat", "Tiger", "Fox"];

const removedAnimal = animals.pop();

console.log("განახლებული მასივი:", animals);
console.log("ამოღებული ცხოველი:", removedAnimal);
