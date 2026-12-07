// ===== Basics =====
const guideName = 'TUPM Food Spots';
const currentYear = new Date().getFullYear();

// Starting price per meal (pesos)
const kuhMealPrice = 80;
const sisigPrice = 120;
const inasalPrice = 150;

// Running total, starts at 0 and grows
let totalPrice = 0;
totalPrice = totalPrice + kuhMealPrice;
totalPrice = totalPrice + sisigPrice;
totalPrice = totalPrice + inasalPrice;

// Computed by the script, not typed by hand
const placeCount = 3;
const averagePrice = Math.round(totalPrice / placeCount);

// Write the guide name into the header
const nameEl = document.getElementById('guide-name');
if (nameEl) {
  nameEl.textContent = guideName;
}

// Dynamic copyright line in the footer
const copyrightEl = document.getElementById('copyright');
if (copyrightEl) {
  copyrightEl.textContent = '© ' + currentYear + ' ' + guideName;
}

// Computed summary (index only)
const summaryEl = document.getElementById('place-summary');
if (summaryEl) {
  summaryEl.textContent =
    placeCount + ' places listed, starting at ₱' + averagePrice + ' on average';
}

// ===== Decision 1: rating label (all three places) =====
const kuhMealRating = 4.5;
const sisigRating = 4;
const inasalRating = 3;

// Kuh Meal Kalaw
let kuhMealLabel;
if (kuhMealRating >= 4.5) {
  kuhMealLabel = 'Top pick';
} else if (kuhMealRating >= 3.5) {
  kuhMealLabel = 'Great choice';
} else {
  kuhMealLabel = 'Worth a try';
}

// Daddy's Sisig
let sisigLabel;
if (sisigRating >= 4.5) {
  sisigLabel = 'Top pick';
} else if (sisigRating >= 3.5) {
  sisigLabel = 'Great choice';
} else {
  sisigLabel = 'Worth a try';
}

// Inasal Chicken Bacolod
let inasalLabel;
if (inasalRating >= 4.5) {
  inasalLabel = 'Top pick';
} else if (inasalRating >= 3.5) {
  inasalLabel = 'Great choice';
} else {
  inasalLabel = 'Worth a try';
}

const kuhMealRatingEl = document.getElementById('rating-kuhmeal');
if (kuhMealRatingEl) {
  kuhMealRatingEl.textContent = 'Rating: ' + kuhMealLabel;
}

const sisigRatingEl = document.getElementById('rating-sisig');
if (sisigRatingEl) {
  sisigRatingEl.textContent = 'Rating: ' + sisigLabel;
}

const inasalRatingEl = document.getElementById('rating-inasal');
if (inasalRatingEl) {
  inasalRatingEl.textContent = 'Rating: ' + inasalLabel;
}

// ===== Decision 2: getting there =====
const mealCost = 150;
const walkMinutes = 8;
const isRaining = false;

// Both conditions must be true to walk
const canWalk = walkMinutes <= 10 && isRaining === false;
const transportCost = canWalk ? 0 : 15;
const tripTotal = mealCost + transportCost;

const tripEl = document.getElementById('trip-result');
if (tripEl) {
  tripEl.textContent =
    'Meal: ₱' + mealCost +
    ' | Transport: ₱' + transportCost +
    ' | Trip total: ₱' + tripTotal;
}

// ===== Decision 3: open or closed =====
const isKuhMealOpen = true;
const openMessage = isKuhMealOpen ? 'Open today' : 'Closed today';

const spotStatusEl = document.getElementById('spot-status');
if (spotStatusEl) {
  spotStatusEl.textContent = 'Kuh Meal Kalaw: ' + openMessage;
}

// ===== Console logs =====
console.log('Guide name:', guideName);
console.log('Current year:', currentYear);
console.log('Average price:', averagePrice);
console.log('Kuh Meal rating:', kuhMealLabel);
console.log('Sisig rating:', sisigLabel);
console.log('Inasal rating:', inasalLabel);
console.log('Transport cost:', transportCost);
console.log('Spot status:', openMessage);