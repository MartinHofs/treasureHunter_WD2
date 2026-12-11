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
  console.log("Game loaded: " + GAME_TITLE);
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
  console.log('She said "go" and left')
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
    return 'The name "admin" is reserved.'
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
    const nameBox = document.forms["startForm"].elements["playerName"]
    const name = nameBox.value.trim()
    const className = document.getElementById("playerClass").value
    const bonusText = document.getElementById("bonusGold").value
    const message = validateStart(name, bonusText)
    if (message !== "") {
      document.getElementById("formError").textContent = message
      return
    }
    document.getElementById("formError").textContent = ""
    nameBox.value = name
    startGame(name, className, parseInt(bonusText, 10))
  }
  catch (err) {
    document.getElementById("formError").textContent = "Something went wrong: " + err.message
  }
  finally {
    console.log("Start form processed");
  }
}


/* ================= STEP 4: player object and Date ================= */
function createPlayer(name, className, bonusGold) {
  // TODO (Step 4): return an object with properties and methods (see the guide)
  // A method is a function stored inside an object. Written as name: function (parameters) { ... },. Inside it, this means the player object itself, so this.health is the player's health.
  return {
    name: name,
    className: className,
    health: CLASSES[className].health,
    attack: CLASSES[className].attack,
    gold: bonusGold,
    steps: 0,
    row: 0,
    col: 0,
    inventory: [],
    startTime: new Date(),
    takeDamage: function (amount) {
      this.health -= amount;
      if (this.health < 0) {
        this.health = 0;
      }
      console.log(`${this.name} took ${amount} damage and now has ${this.health} health.`);
    },
    heal: function (amount) {
      this.health += amount;
      if (this.health > MAX_HEALTH) {
        this.health = MAX_HEALTH;
      }
      console.log(`${this.name} healed ${amount} and now has ${this.health} health.`);
    },
    addGold: function (amount) {
      this.gold += amount;
      console.log(`${this.name} gained ${amount} gold and now has ${this.gold} gold.`);
    },
    isAlive: function () {
      return this.health > 0;
    },
    getStartLabel: function () {
      const month = this.startTime.getMonth() + 1;
      const day = this.startTime.getDate();
      const year = this.startTime.getFullYear();
      const hours = this.startTime.getHours();
      const minutes = String(this.startTime.getMinutes()).padStart(2, "0");
      return `${month}/${day}/${year} ${hours}:${minutes}`;
    },
    getElapsedSeconds: function () {
      const elapsedSeconds = Math.round((new Date() - this.startTime) / 1000)
      return elapsedSeconds
    }
  };
}


/* ================= STEP 5: the map (2D array) ================= */
function randomInt(max) {
  // TODO (Step 5): return a random whole number from 0 up to max - 1
  return Math.floor(Math.random() * max);
}

function placeTiles(grid, type, count) {
  // TODO (Step 5): place "count" tiles of "type" on random "empty" tiles, never at row 0 column 0
  let placed = 0;
  while (placed < count) {
    const r = randomInt(GRID_SIZE); // row
    const c = randomInt(GRID_SIZE); // column
    if (grid[r][c] === "empty" && !(r === 0 && c === 0)) {
      grid[r][c] = type;
      placed++;
      if (type === "treasure") {
        treasureRow = r;
        treasureCol = c;
      } else if (type === "key") {
        keyRow = r;
        keyCol = c;
      }
    }
  }
}

function practiceLoops() {
  // TODO (Step 5): three loop exercises that count down and count by steps (see the guide)
  let line = "";
  for (let i = 10; i >= 1; i--) {
    line += i + " ";
  }
  console.log(line.trim());
  let total = 0;
  for (let i = 2; i <= 20; i+= 2) {
    total += i;
  }
  console.log(total)
  let list = [];
  for (let i = 100; i > 0; i -= 25) {
    list.push(i)
  }
  console.log(list)
}

function buildMap() {
  // TODO (Step 5): build and return the 2D array, then place the tiles
  const grid = [];
  for (let r = 0; r < GRID_SIZE; r++) {
    const row = [];
    for (let c = 0; c < GRID_SIZE; c++) {
      row.push("empty");
    }
    grid.push(row);
  }
  placeTiles(grid, "treasure", 1)
  placeTiles(grid, "key", 1)
  placeTiles(grid, "trap", 6)
  placeTiles(grid, "loot", 8)
  placeTiles(grid, "enemy", 2)
  return grid;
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
  const p = document.createElement("p");
  p.textContent = message;
  const log = document.getElementById("log");
  log.appendChild(p);
  log.scrollTop = log.scrollHeight;
  document.getElementById("lastEvent").textContent = message
  console.log(message.textContent)
}

function setBanner(name, className) {
  // TODO (Step 6): fill the element with id banner (the name appears in bold)
  const banner = document.getElementById("banner")
  banner.innerHTML = "Exploring as <strong>" + name + "</strong> the " + className
  console.log(banner.innerHTML)
}

function renderGrid() {
  // TODO (Step 6): redraw every cell of the grid
  const grid = document.getElementById("grid");
  grid.innerHTML = "";
  grid.style.gridTemplateColumns = "repeat(" + GRID_SIZE + ", var(--cell))"
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      cell.setAttribute("data-row", r);
      cell.setAttribute("data-col", c);
      const key = r + "," + c;
      if (r === player.row && c === player.col) {
        cell.textContent = "P";
        cell.classList.add("player");
      } else if (visited.includes(key)) {
        cell.textContent = TILE_SYMBOLS[map[r][c]];
        cell.classList.add("revealed", map[r][c]);
      } else {
        cell.textContent = "?";
      }
      grid.appendChild(cell);
      cell.onmouseover = function () {
        document.getElementById("hoverInfo").textContent = "Row " + r + ", Column " + c
      };
      cell.onmouseout = function () {
        document.getElementById("hoverInfo").textContent = ""
      }
    }
  }
  console.log("Cells drawn: " + document.getElementsByClassName("cell").length);
  console.log("Div elements on page: " + document.getElementsByTagName("div").length);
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
  if (player === null || gameOver) {
    return false;
  }
  let newRow = player.row;
  let newCol = player.col;
  switch (direction) {
    case "up":
      newRow--;
      break;
    case "down":
      newRow++;
      break;
    case "left":
      newCol--;
      break;
    case "right":
      newCol++;
      break;
    default:
      return false;
  }
  newRow = Math.min(Math.max(newRow, 0), GRID_SIZE - 1);
  newCol = Math.min(Math.max(newCol, 0), GRID_SIZE - 1);
  if (newRow === player.row && newCol === player.col) {
    addLog("A wall blocks the way.");
    return false
  }
  player.row = newRow;
  player.col = newCol;
  player.steps++;
  const key = newRow + "," + newCol;
  const isFirstVisit = !visited.includes(key)
  if (isFirstVisit) {
    visited.push(key)
  }
  afterMove(isFirstVisit);
  return true;
}

function handleKey(event) {
  // TODO (Step 7): translate keys into directions and call movePlayer
  let direction = "";
  switch (event.key) {
    case "ArrowUp":
    case "w":
      direction = "up"
      break
    case "ArrowDown":
    case "s":
      direction = "down"
      break
    case "ArrowLeft":
    case "a":
      direction = "left"
      break
    case "ArrowRight":
    case "d":
      direction = "right"
      break
  }
  if (direction != "") {
    event.preventDefault();
    movePlayer(direction);
  }
}
// TODO (Step 7): listen for the keydown event on the document
document.addEventListener("keydown", handleKey);

// GIVEN: runs after every move; each later step enables one more line
function afterMove(isFirstVisit) {
  let result = "";
  result = resolveTile(isFirstVisit);
  updateHint();
  renderGrid();
  renderStats(player.name, player.health, player.gold, player.steps);
  renderInventory();
  if (result === "won") {
    setTimeout(function () { endGame(true); }, 100);
  } else if (result === "lost") {
    setTimeout(function () { endGame(false); }, 100);
  }
}


/* ================= STEP 8: tile outcomes and inventory ================= */
function hasItem(name) {
  // TODO (Step 8): true when the inventory holds the item
  return player.inventory.indexOf(name) !== -1;
}

function addItem(item) {
  // TODO (Step 8): add an item (rules in the guide)
  if (player.inventory.length >= 3) {
    addLog("The pack is full. " + item + " was left behind.");
    return;
  }
  if (item === "Rope" || item === "Key") {
    player.inventory.push(item)
  } else {
    player.inventory.unshift(item)
  }
}

function useFirstItem() {
  // TODO (Step 8): use up the first item (rules in the guide)
  if (player === null || gameOver) {
    return;
  }
  const first = player.inventory[0]
  if (first === undefined) {
    addLog("Nothing to use.")
    return
  }
  if (first === "Rope" || first === "Key") {
    addLog(first + " cannot be used up. It works while carried.")
    return
  }
  const item = player.inventory.shift();
  if (item === "Healing Herb") {
    player.heal(20)
    addLog("Healing Herb used: +20 health.")
  } else if (item === "Gem") {
     	player.addGold(25)
    addLog("Gem used: +25 gold.")  
  } else {
    player.addGold(15)
    addLog(item + "used: +15 gold.")
  }
  renderStats(player.name, player.health, player.gold, player.steps)
  renderInventory()
}

function dropLastItem() {
  // TODO (Step 8)
  if (player === null || gameOver) {
    return;
  }
  const last = player.inventory[player.inventory.length - 1]
  if (last === undefined) {
    addLog("Nothing to drop.")
    return
  }
  if (last === "Key") {
    addLog("The Key is needed to open the chest and cannot be dropped.")
    return
  }
  player.inventory.pop()
  addLog(last + " dropped.")
  renderInventory()
}

function sortInventory() {
  // TODO (Step 8)
  player.inventory.sort()
  renderInventory()
}

function resolveTile(isFirstVisit) {
  // TODO (Step 8): handle the tile under the player (trap, loot, enemy, key, treasure); return "won", "lost" or ""
  const tile = map[player.row][player.col]
  if (tile === "trap" && isFirstVisit) {
    const damage = hasItem("Rope") ? Math.ceil(TRAP_DAMAGE / 2) : TRAP_DAMAGE
    player.takeDamage(damage)
    addLog("Trap! -" + damage + " health.")
  } else if (tile === "loot") {
    const amount = (randomInt(5) + 1) * 10
    const item = LOOT_ITEMS[randomInt(LOOT_ITEMS.length)]
    player.addGold(amount)
    addLog("Loot! +" + amount + " gold and " + item + ".")
    addItem(item)
    map[player.row][player.col] = "empty"
  } else if (tile === "enemy") {
    startFight()
  } else if (tile === "key") {
    if (player.inventory.length >= 3) {
      const dropped = player.inventory.pop()
      addLog("The pack was full. " + dropped + " was dropped to make room for the Key.")
    }
    addItem("Key")
    addLog("Key found! It opens the treasure chest.")
    map[player.row][player.col] = "empty"
    bestDistance = Infinity
  } else if (tile === "treasure") {
    if (hasItem("Key")) {
      addLog("The Key turns. The treasure chest is open!")
      return "won"
    } else {
      addLog("The treasure chest is locked. Find the Key (K).")
    }
  }
  if (player.steps % FATIGUE_EVERY === 0 && player.isAlive()) {
    player.takeDamage(1);
    addLog("Fatigue: -1 health.")
  }
  if (!player.isAlive()) {
    return "lost"
  }
  return "";
}


/* ================= STEP 9: hot / cold ================= */
function updateHint() {
  // TODO (Step 9): distance to the next goal (the Key until the Key is carried, then the treasure) and a hot/cold message
  let targetRow = treasureRow
  let targetCol = treasureCol
  let targetName = "the treasure chest"
  if (!hasItem("Key")) {
    targetRow = keyRow
    targetCol = keyCol
    targetName = "the Key"
  }
  document.getElementById("hintTarget").textContent = "The hint points to " + targetName + "."
  const rowDiff = player.row - targetRow
  const colDiff = player.col - targetCol
  const distance = Math.sqrt(Math.pow(rowDiff, 2) + Math.pow(colDiff, 2))
  const movesAway = Math.abs(rowDiff) + Math.abs(colDiff)
  const rounded = Math.round(distance * 10) / 10
  let word
  if (distance <= 1.5) {
    word = "Burning hot"
  } else if (distance <= 3) {
    word = "Warm"
  } else if (distance <= 4.5) {
    word = "Cool"
  } else {
    word = "Cold"
  }
  bestDistance = Math.min(bestDistance, distance)
  const bestRounded = Math.round(bestDistance * 10) / 10
  document.getElementById("hint").textContent = word + ": about " + Math.ceil(distance) + " tiles away (" + movesAway + " moves, straight line " + rounded + ")"
  document.getElementById("bestDistance").textContent = "Closest approach so far: " + bestRounded
}


/* ================= STEP 10: the fight loop ================= */
function startFight() {
  // TODO (Step 10): fight loop between the player and an enemy object
  const enemy = { name: "Goblin", health: 30, attack: 8 }
  addLog("A " + enemy.name + " attacks!")
  for (const key in enemy) {
    addLog(" " + key + ": " + enemy[key])
  }
  let round = 0
  do {
    round++
    if (round > 30) {
      addLog("The goblin runs off.")
      break
    }
    const playerRoll = randomInt(6) + 1
    const enemyRoll = randomInt(6) + 1
    if (playerRoll === enemyRoll) {
      addLog("Round " + round + ": both sides miss.")
      continue
    } else if (playerRoll > enemyRoll) {
      enemy.health = Math.max(0, enemy.health - player.attack)
      addLog("Round " + round + ": hit for " + player.attack + ". " + enemy.name + " health " + enemy.health)
    } else {
      player.takeDamage(enemy.attack)
      addLog("Round " + round + ": " + enemy.name + "hit for " + enemy.attack + ". Player health " + player.health + ".")
    }
  } while (enemy.health > 0 && player.isAlive())
  if (player.isAlive() && enemy.health <= 0) {
    player.addGold(20)
    addLog("Goblin defeated! +20 gold")
    map[player.row][player.col] = "empty"
  } else if (!player.isAlive()) {
    addLog("The goblin wins this fight.")
  }
}


/* ================= STEP 11: ending the game ================= */
function applyScreenSize() {
  // TODO (Step 11): show window and screen size; pick a cell size from the window width
  document.getElementById("screenInfo").textContent = "Window " + window.innerWidth + " x " + window.innerHeight + ", screen " + screen.width + " x " + screen.height + "."
  let size
  if (window.innerWidth < 600) {
    size = "40px"
  } else {
    size = "56px"
  }
  document.documentElement.style.setProperty("--cell", size)
}
window.onresize = applyScreenSize

function renderScores() {
  // TODO (Step 11): list the top 3 scores; show the next daily challenge date
  const list = document.getElementById("scores")
  list.innerHTML = ""
  for (let i = 0; i < 3 && i < scores.length; i++) {
    const entry = scores[i]
    const usDate = entry.date.toLocaleDateString("en-US")
    const ukDate = entry.date.toLocaleDateString("en-GB")
    const li = document.createElement("li")
    li.textContent = entry.initials + " - " + entry.score + " pts - " + entry.seconds + "s - " + usDate + " (" + ukDate + ")"
    list.appendChild(li)
  }
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)
  const days = Math.round((tomorrow - today) / (1000 * 60 * 60 * 24))
  const usDate = tomorrow.toLocaleDateString("en-US")
  document.getElementById("nextChallenge").textContent = "Next daily challenge: " + usDate + " (in " + days + " day)"
}

function endGame(won) {
  // TODO (Step 11): final score, dialogs, high score list
  console.log("endGame called. won =", won);
  if (gameOver) {
    return
  }
  gameOver = true
  const seconds = player.getElapsedSeconds()
  const score = Math.max(0, player.gold + player.health * 2 - seconds)
  if (won) {
    alert("Treasure found! Score: " + score)
  } else {
    alert("Game over. Score: " + score)
  }
  let initials = prompt("Enter 3 initials")
  if (initials === null || initials.trim() === "") {
    initials = "???"
  } else {
    initials = initials.trim().toUpperCase().slice(0, 3)
  }
  const entry = { initials: initials, score: score, seconds: seconds, date: new Date() }
  scores.push(entry)
  scores.sort((a, b) => b.score - a.score)
   const rankMessage = "Final rank: #" + (scores.indexOf(entry) + 1)
  console.log(rankMessage)
  addLog(rankMessage)
  renderScores()
  if (confirm("Play again?")) {
    startGame(lastSettings.name, lastSettings.className, lastSettings.bonusGold)
  }
}

function quitGame() {
  // TODO (Step 11): confirm before quitting
  if (player === null || gameOver) {
    return
  }
  if (confirm("Quit the current game?")) {
    endGame(false)
  }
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
  player = createPlayer(name, className, bonusGold);
  map = buildMap();
  printMap(map);
  showGameScreen();
  setBanner(name, className);
  renderGrid()
  addLog("The hunt begins!");
  document.getElementById("statStarted").textContent = player.getStartLabel();
  applyScreenSize();
  renderScores();
  updateHint();
  renderGrid();
  renderStats(player.name, player.health, player.gold, player.steps);
  renderInventory();
}
