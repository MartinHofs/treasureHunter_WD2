// Treasure Hunter - starter file
// Work through the study guide one step at a time.
// Each STEP section below holds the functions for that step.
// Lines marked "GIVEN" are already complete and should not need changes.

/* ================= STEP 1: constants and startup ================= */
// TODO: add the strict mode directive as the very FIRST statement in this file
"use strict";

// TODO: declare the constants GRID_SIZE, MAX_HEALTH, TRAP_DAMAGE and FATIGUE_EVERY
//       (values are listed in the guide)
const GRID_SIZE = 6;
const MAX_HEALTH = 100;
const TRAP_DAMAGE = 15;
const FATIGUE_EVERY = 5;

// GIVEN: data used by later steps
const CLASSES = {
  warrior: { health: 100, attack: 12, description: "Sturdy fighter. Health 100, attack 12." },
  rogue: { health: 80, attack: 9, description: "Quick and careful. Health 80, attack 9." },
  mage: { health: 70, attack: 15, description: "Fragile but powerful. Health 70, attack 15." }
};
const TILE_SYMBOLS = { empty: "·", trap: "X", loot: "$", enemy: "E", key: "K", treasure: "T" };
const LOOT_ITEMS = ["Gem", "Rope", "Healing Herb", "Silver Pouch"];
const ITEM_INFO = {
  "Key": "opens the treasure chest. Needed to win. Works while carried.",
  "Rope": "halves trap damage. Works while carried.",
  "Healing Herb": "use it to heal 20 health.",
  "Gem": "use it for +25 gold.",
  "Silver Pouch": "use it for +15 gold."
};

// GIVEN: game state shared by the steps
let player = null;
let map = [];
let visited = [];
let treasureRow = 0;
let treasureCol = 0;
let keyRow = 0;
let keyCol = 0;
let gameOver = false;
let bestDistance = Infinity;
let lastSettings = null;
const scores = [];

function startUp() {
  // TODO (Step 1): log the loaded message and put the game title in the heading
  console.log("GAME LOADED: " + GAME_TITLE);
  document.getElementById("gameTitle").textContent = GAME_TITLE;
  showClassInfo()
}
// TODO (Step 1): run startUp when the window finishes loading
window.onload = startUp;


/* ================= STEP 2: stats, operators, types ================= */
function practiceBasics() {
  // TODO (Step 2): operator and type practice (see the guide for the exact list)
  let value = 10;
  console.log(value);
  value += 5;
  console.log(value);
  value -= 3;
  console.log(value);
  value *= 2;
  console.log(value);
  value /= 4;
  console.log(value);
  value %= 4;
  console.log(value);
  value++;
  console.log(value);
  value--;
  console.log(value);
  console.log(typeof("5"), typeof(5), typeof(true), typeof(null), typeof(undefined))
  console.log("5" + 3, Number("5") + 3)
  console.log(parseInt("42px"), parseFloat("3.75abc"), parseInt("abc"), isNaN(parseInt("abc")))
  console.log("She said 'go' and left")
  console.log("It's a trap")
}

function renderStats(name, health, gold, steps) {
  // TODO (Step 2): write the five formatted stats into the page
  // ids: statName, statHealth, statGold, statSteps, statGoldPerStep
  document.getElementById("statName").textContent = name
  document.getElementById("statHealth").textContent = `${health} / ${MAX_HEALTH} (${((health / MAX_HEALTH) * 100).toFixed(1)}%)`
  document.getElementById("statGold").textContent = gold.toLocaleString("en-US")
  document.getElementById("statSteps").textContent = steps
  document.getElementById("statGoldPerStep").textContent = steps === 0 ? "0" : (gold / steps).toPrecision(3)
}


/* ================= STEP 3: start form ================= */
function highlightField(field) {
  // TODO (Step 3): give the field a light background color
  field.style.backgroundColor = "#fff7d6"
}
function unhighlightField(field) {
  // TODO (Step 3): remove the background color again
  field.style.backgroundColor = ""
}
function countName() {
  // TODO (Step 3): show "length / 12" in the element with id nameCount
  const name = document.getElementById("playerName").value
  let length = name.length
  document.getElementById("nameCount").textContent = length + " / 12"
}
function showClassInfo() {
  // TODO (Step 3): show the description of the chosen class in the element with id classInfo
  const playerClass = document.getElementById("playerClass").value
  const chosenClass = CLASSES[playerClass].description
  document.getElementById("classInfo").textContent = chosenClass
}

function validateStart(name, bonusText) {
  // TODO (Step 3): return an error message (string), or "" when everything is valid
  const playerName = name.trim().toLowerCase()
  const bonus = parseInt(bonusText, 10)
  if (playerName == "") {
    return "Name cannot be blank."
  }
  if (playerName == "admin") {
    return "The name 'admin' is reserved."
  }
  if (isNaN(bonus)) {
    return "Bonus gold must be a number."
  }
  if (bonus < 0 || bonus > 100) {
    return "Bonus gold must be between 0 and 100."
  }
  return "";
}

function handleStart(event) {
  // TODO (Step 3): stop the default submit, read the three fields, validate,
  //                show the error or call startGame; use try / catch / finally
  event.preventDefault()
  try {

  }
  catch (err) {

  }
  finally {
    
  }
}


/* ================= STEP 4: player object and Date ================= */
function createPlayer(name, className, bonusGold) {
  // TODO (Step 4): return an object with properties and methods (see the guide)
  return null;
}


/* ================= STEP 5: the map (2D array) ================= */
function randomInt(max) {
  // TODO (Step 5): return a random whole number from 0 up to max - 1
  return 0;
}

function placeTiles(grid, type, count) {
  // TODO (Step 5): place "count" tiles of "type" on random "empty" tiles, never at row 0 column 0
}

function practiceLoops() {
  // TODO (Step 5): three loop exercises that count down and count by steps (see the guide)
}

function buildMap() {
  // TODO (Step 5): build and return the 2D array, then place the tiles
  return [];
}

// GIVEN: prints the map to the console, one row per line
function printMap(grid) {
  for (let r = 0; r < grid.length; r++) {
    console.log(grid[r].map(function (tile) { return TILE_SYMBOLS[tile]; }).join(" "));
  }
}


/* ================= STEP 6: drawing the grid (DOM) ================= */
function addLog(message) {
  // TODO (Step 6): append a <p> with the message to the element with id log, and also show the message in the element with id lastEvent
}

function setBanner(name, className) {
  // TODO (Step 6): fill the element with id banner (the name appears in bold)
}

function renderGrid() {
  // TODO (Step 6): redraw every cell of the grid
}

// GIVEN helpers
function showGameScreen() {
  document.getElementById("startScreen").classList.add("hidden");
  document.getElementById("gameArea").classList.remove("hidden");
}
function renderInventory() {
  const list = document.getElementById("inventory");
  list.textContent = "";
  for (let i = 0; i < player.inventory.length; i++) {
    const li = document.createElement("li");
    li.textContent = player.inventory[i] + ": " + ITEM_INFO[player.inventory[i]];
    list.appendChild(li);
  }
}


/* ================= STEP 7: movement and keyboard ================= */
function movePlayer(direction) {
  // TODO (Step 7): move the player one tile; return true when moved, false otherwise
  return false;
}

function handleKey(event) {
  // TODO (Step 7): translate keys into directions and call movePlayer
}
// TODO (Step 7): listen for the keydown event on the document

// GIVEN: runs after every move; each later step enables one more line
function afterMove(isFirstVisit) {
  let result = "";
  // STEP 8: result = resolveTile(isFirstVisit);
  // STEP 9: updateHint();
  // STEP 7: renderGrid();
  // STEP 7: renderStats(player.name, player.health, player.gold, player.steps);
  // STEP 7: renderInventory();
  if (result === "won") {
    setTimeout(function () { endGame(true); }, 100);
  } else if (result === "lost") {
    setTimeout(function () { endGame(false); }, 100);
  }
}


/* ================= STEP 8: tile outcomes and inventory ================= */
function hasItem(name) {
  // TODO (Step 8): true when the inventory holds the item
  return false;
}

function addItem(item) {
  // TODO (Step 8): add an item (rules in the guide)
}

function useFirstItem() {
  // TODO (Step 8): use up the first item (rules in the guide)
}

function dropLastItem() {
  // TODO (Step 8)
}

function sortInventory() {
  // TODO (Step 8)
}

function resolveTile(isFirstVisit) {
  // TODO (Step 8): handle the tile under the player (trap, loot, enemy, key, treasure); return "won", "lost" or ""
  return "";
}


/* ================= STEP 9: hot / cold ================= */
function updateHint() {
  // TODO (Step 9): distance to the next goal (the Key until the Key is carried, then the treasure) and a hot/cold message
}


/* ================= STEP 10: the fight loop ================= */
function startFight() {
  // TODO (Step 10): fight loop between the player and an enemy object
  addLog("An enemy blocks the way. (fight not written yet)");
}


/* ================= STEP 11: ending the game ================= */
function applyScreenSize() {
  // TODO (Step 11): show window and screen size; pick a cell size from the window width
}

function renderScores() {
  // TODO (Step 11): list the top 3 scores; show the next daily challenge date
}

function endGame(won) {
  // TODO (Step 11): final score, dialogs, high score list
  console.log("endGame called. won =", won);
}

function quitGame() {
  // TODO (Step 11): confirm before quitting
}


/* ================= start of a game ================= */
function startGame(name, className, bonusGold) {
  console.log("startGame called with:", name, className, bonusGold);

  // GIVEN: reset the shared state
  lastSettings = { name: name, className: className, bonusGold: bonusGold };
  visited = ["0,0"];
  gameOver = false;
  bestDistance = Infinity;
  document.getElementById("log").textContent = "";

  // Each later step adds lines here, in this order:
  // STEP 4: player = createPlayer(name, className, bonusGold);
  // STEP 5: map = buildMap();  then  printMap(map);
  // STEP 6: showGameScreen();  setBanner(...);  addLog("The hunt begins!");
  // STEP 4: show player.getStartLabel() in the element with id statStarted
  // STEP 11: applyScreenSize();  renderScores();
  // STEP 9: updateHint();
  // STEP 6: renderGrid();
  // STEP 7: renderStats(...);  renderInventory();
}
