// ===== Daily Spark – Random Quote Generator =====

// Background colour themes – a new one is picked with every quote
const THEMES = [
  ["#0f172a", "#312e81"], ["#134e4a", "#0e7490"], ["#4c0519", "#9d174d"],
  ["#1e3a8a", "#6d28d9"], ["#422006", "#b45309"], ["#14532d", "#047857"],
  ["#3b0764", "#be185d"], ["#0c4a6e", "#1d4ed8"],
];

const FAV_KEY = "dailyspark_favourites";

// ---------- State ----------
let activeCategory = "All";
let currentQuote = null;
let lastIndex = -1;
let seen = 0;
let favourites = loadFavourites();

// ---------- DOM ----------
const $ = (id) => document.getElementById(id);
const quoteCard = $("quoteCard");
const quoteText = $("quoteText");
const quoteAuthor = $("quoteAuthor");
const quoteTag = $("quoteTag");
const favBtn = $("favBtn");

// ---------- Helpers ----------
function loadFavourites() {
  try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch (e) { return []; }
}
function saveFavourites() {
  try { localStorage.setItem(FAV_KEY, JSON.stringify(favourites)); } catch (e) { /* blocked */ }
}
function isFavourite(q) {
  return favourites.some((f) => f.text === q.text);
}
function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ---------- Core: show a random quote ----------
function newQuote() {
  // Pick from the selected category only
  const pool = QUOTES.filter((q) => activeCategory === "All" || q.category === activeCategory);

  // Make sure we never show the same quote twice in a row
  let index;
  do {
    index = Math.floor(Math.random() * pool.length);
  } while (pool.length > 1 && QUOTES.indexOf(pool[index]) === lastIndex);

  currentQuote = pool[index];
  lastIndex = QUOTES.indexOf(currentQuote);
  seen++;

  // Update the screen
  quoteText.textContent = currentQuote.text;
  quoteAuthor.textContent = currentQuote.author;
  quoteTag.textContent = currentQuote.category;
  $("seenCount").textContent = seen;
  updateFavButton();

  // Replay the fade animation
  quoteCard.classList.remove("fade");
  void quoteCard.offsetWidth; // forces the browser to restart the animation
  quoteCard.classList.add("fade");

  // Change the background colours
  const [c1, c2] = randomItem(THEMES);
  document.body.style.background = `linear-gradient(135deg, ${c1}, ${c2})`;
  document.querySelector('meta[name="theme-color"]').setAttribute("content", c1);
}

// ---------- Categories ----------
function renderCategories() {
  const categories = ["All", ...new Set(QUOTES.map((q) => q.category))];
  const nav = $("categories");
  nav.innerHTML = "";
  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "pill" + (cat === activeCategory ? " active" : "");
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeCategory = cat;
      renderCategories();
      newQuote();
    });
    nav.appendChild(btn);
  });
}

// ---------- Copy / Share / Save ----------
function quoteAsText() {
  return `"${currentQuote.text}" — ${currentQuote.author}`;
}

async function copyQuote() {
  try {
    await navigator.clipboard.writeText(quoteAsText());
    toast("Copied to clipboard 📋");
  } catch (e) {
    toast("Couldn't copy – please copy manually");
  }
}

async function shareQuote() {
  if (navigator.share) {
    try { await navigator.share({ title: "Daily Spark", text: quoteAsText() }); } catch (e) { /* cancelled */ }
  } else {
    // Fallback for desktop browsers: open WhatsApp share
    window.open(`https://wa.me/?text=${encodeURIComponent(quoteAsText())}`, "_blank", "noopener");
  }
}

function toggleFavourite() {
  if (isFavourite(currentQuote)) {
    favourites = favourites.filter((f) => f.text !== currentQuote.text);
    toast("Removed from saved");
  } else {
    favourites.unshift(currentQuote);
    toast("Saved ♥");
  }
  saveFavourites();
  updateFavButton();
}

function updateFavButton() {
  const saved = currentQuote && isFavourite(currentQuote);
  favBtn.textContent = saved ? "♥ Saved" : "♡ Save";
  favBtn.classList.toggle("saved", saved);
  $("favCount").textContent = favourites.length;
}

// ---------- Saved quotes drawer ----------
function openDrawer() {
  const list = $("favList");
  list.innerHTML = "";
  if (!favourites.length) {
    list.innerHTML = '<p class="empty-msg">No saved quotes yet. Tap ♡ Save on a quote you love.</p>';
  }
  favourites.forEach((q) => {
    const li = document.createElement("li");
    li.innerHTML = "<p></p><small></small><button title='Remove'>✕</button>";
    li.querySelector("p").textContent = q.text;
    li.querySelector("small").textContent = "— " + q.author;
    li.querySelector("button").addEventListener("click", () => {
      favourites = favourites.filter((f) => f.text !== q.text);
      saveFavourites();
      updateFavButton();
      openDrawer();
    });
    list.appendChild(li);
  });
  $("drawer").classList.remove("hidden");
}

// ---------- Toast ----------
let toastTimer;
function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
}

// ---------- Events ----------
$("newQuoteBtn").addEventListener("click", newQuote);
$("copyBtn").addEventListener("click", copyQuote);
$("shareBtn").addEventListener("click", shareQuote);
favBtn.addEventListener("click", toggleFavourite);
$("favListBtn").addEventListener("click", openDrawer);
$("closeDrawer").addEventListener("click", () => $("drawer").classList.add("hidden"));
$("drawer").addEventListener("click", (e) => { if (e.target.id === "drawer") e.target.classList.add("hidden"); });

document.addEventListener("keydown", (e) => {
  if (e.target.tagName === "BUTTON" && e.key === " ") return; // let buttons handle space
  if (e.key === " " || e.key.toLowerCase() === "n") { e.preventDefault(); newQuote(); }
  if (e.key === "Escape") $("drawer").classList.add("hidden");
});

// ---------- Start: show a random quote as soon as the app opens ----------
renderCategories();
newQuote();
