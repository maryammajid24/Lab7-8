// PART A: warm-up page (practice.html). Write your five tasks below the helper.

// PART A: JavaScript Warm-Up

const results = document.querySelector("#results");

// Helper provided: writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Task 1: Variables
const studentName = "Maryam";
const city = "Mississauga";
let visits = 0;

visits = visits + 1;

show(`Hello, ${studentName} from ${city}. Visits: ${visits}.`);


// Task 2: Function and if
// Returns the ticket category based on age.
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  } else {
    return "Senior";
  }
}

show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);


// Task 3: Array of five places
const places = [
  "Toronto",
  "Mississauga",
  "Tokyo",
  "Kyoto",
  "Osaka"
];

show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);

for (const place of places) {
  show(place);
}


// Task 4: Array of four objects
const cafeItems = [
  { title: "Latte", category: "Drinks", price: 4 },
  { title: "Matcha", category: "Drinks", price: 6 },
  { title: "Croissant", category: "Snacks", price: 3 },
  { title: "Chicken Wrap", category: "Meals", price: 8 }
];

for (const item of cafeItems) {
  show(`${item.title}: $${item.price}`);
}


// Task 5: Function with a loop
// Adds the prices of all items and returns the total.
function totalPrice(items) {
  let total = 0;

  for (const item of items) {
    total = total + item.price;
  }

  return total;
}

show(`Total price: $${totalPrice(cafeItems)}`);