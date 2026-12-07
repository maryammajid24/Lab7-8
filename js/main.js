// Lab 7 &8: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.

// PART B: CHANGE THE PAGE
// - Set the h1 (#pageTitle) text to a title of your choice.
// - Hide note button (#noteBtn): toggle the class d-none on #note,
//   change the button text between "Hide note" and "Show note",
//   and update aria-expanded.
// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.

// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
// - Draw the cards into #tourList with map and join.
// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.
// Lab 7 & 8: Campus Cafe
// AI disclosure: I used ChatGPT to help generate the JavaScript based on
// the provided starter files, Week 10 and 11 walkthroughs, and rubric.


// ========================================
// PART B: CHANGE THE PAGE
// ========================================

// Change the page heading.
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe | Menu";


// Hide and show the welcome note.
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");
// Connects the toggle button to the note for screen readers.
noteBtn.setAttribute("aria-controls", "note");

// Toggles the note visibility and accessibility state.
noteBtn.addEventListener("click", () => {
  const isHidden = note.classList.toggle("d-none");

  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", !isHidden);
});


// Dark mode toggle.
const themeBtn = document.querySelector("#themeBtn");

// Switches the Bootstrap color theme between light and dark.
themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";

  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", goDark);
});


// ========================================
// PART C: CARDS FROM AN ARRAY
// ========================================

const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");
const count = document.querySelector("#count");

const savedIds = [];

// Makes changes to the saved total available to screen readers.
savedCount.parentElement.setAttribute("role", "status");
savedCount.parentElement.setAttribute("aria-live", "polite");


// Returns the required price label for each menu item.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  }

  return "$" + price;
}


// Creates the HTML for one card using its data and saved state.
function cardHTML(item) {
  const isSaved = savedIds.includes(item.id);

  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100">
        <div class="card-body d-flex flex-column">

          <h3 class="card-title">${item.title}</h3>

          <p>${item.category} · ${priceLabel(item.price)}</p>

          <button type="button"
            class="btn-solid theme-primary mt-auto save-btn${isSaved ? " is-saved" : ""}"
            data-id="${item.id}"
            aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>

        </div>
      </div>
    </div>`;
}


// Draws cards from data and updates the number of displayed items.
function renderItems(list) {
  if (list.length === 0) {
    tourList.innerHTML = '<p>No menu items match your search.</p>';
  } else {
    tourList.innerHTML = list.map(cardHTML).join("");
  }

  count.textContent = `Showing ${list.length} of ${items.length} items`;
}


// Handles all Save buttons using one listener on the card container.
tourList.addEventListener("click", event => {
  const btn = event.target.closest(".save-btn");

  if (!btn) return;

  const id = Number(btn.dataset.id);
  const isSaved = btn.classList.toggle("is-saved");

  btn.textContent = isSaved ? "Saved" : "Save";
  btn.setAttribute("aria-pressed", isSaved);

  if (isSaved) {
    savedIds.push(id);
  } else {
    savedIds.splice(savedIds.indexOf(id), 1);
  }

  savedCount.textContent = savedIds.length;
});


// ========================================
// OPTIONAL: FILTER AND SEARCH
// Week 11 Walkthrough, Part 3
// ========================================

let activeCategory = "All";
let query = "";

const filterButtons = document.querySelectorAll(".filter-btn");
const searchBox = document.querySelector("#searchBox");


// Filters the menu using the active category and search text.
function update() {
  const shown = items.filter(item =>
    (activeCategory === "All" || item.category === activeCategory) &&
    item.title.toLowerCase().includes(query)
  );

  renderItems(shown);
}


// Adds a click listener to each category filter button.
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    activeCategory = btn.dataset.category;

    // Updates the selected state of every filter button.
    filterButtons.forEach(button => {
      const isActive = button === btn;

      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", isActive);
    });

    update();
  });
});


// Updates the menu whenever the visitor types in the search box.
searchBox.addEventListener("input", event => {
  query = event.target.value.toLowerCase().trim();

  update();
});


// Draws the full menu when the page first loads.
update();
