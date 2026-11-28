//Task 1
function createPlayerSettings() {
  let settings = {
    sound: true,
    music: true,
    difficulty: "normal",
  };

  return {
    setSetting(key, value) {
      settings[key] = value;
    },

    getSetting(key) {
      return settings[key];
    },
  };
}

const playerSettings = createPlayerSettings();

playerSettings.setSetting("sound", false);

console.log(playerSettings.getSetting("sound")); // false
console.log(playerSettings.getSetting("difficulty")); // normal

//Task 2
(function () {
  console.log("Гра запущена!");
})();

//Task 3
const getPlayerGold = (() => {
  let gold = 1000;

  return function () {
    return gold;
  };
})();

console.log(getPlayerGold()); // 1000

//Task 4
const player = (() => {
  let name = "Leonid";
  let level = 10;

  return {
    getName() {
      return name;
    },

    setName(newName) {
      name = newName;
    },

    getLevel() {
      return level;
    },
  };
})();

console.log(player.getName()); // Leonid
console.log(player.getLevel()); // 10

player.setName("Alex");

console.log(player.getName()); // Alex

//Task 5
const inventory = (() => {
  let itemsCount = 0;

  return {
    addItems(count) {
      itemsCount += count;
    },

    removeItems(count) {
      if (count > itemsCount) {
        console.log("Недостатньо предметів.");
        return;
      }

      itemsCount -= count;
    },

    getItemsCount() {
      return itemsCount;
    },
  };
})();

inventory.addItems(10);

console.log(inventory.getItemsCount()); // 10

inventory.removeItems(3);

console.log(inventory.getItemsCount()); // 7

inventory.removeItems(10);
// Недостатньо предметів.

console.log(inventory.getItemsCount()); // 7

//Task 6
const character = (() => {
  let level = 1;

  return {
    levelUp() {
      level++;
    },

    getLevel() {
      return level;
    },

    resetLevel() {
      level = 1;
    },
  };
})();

console.log(character.getLevel()); // 1

character.levelUp();
character.levelUp();

console.log(character.getLevel()); // 3

character.resetLevel();

console.log(character.getLevel()); // 1

//Task 7
function countDown(number) {
  console.log(number);

  if (number === 0) {
    return;
  }

  countDown(number - 1);
}

countDown(5);


//Additional 1
function changePlayerHealth(playerObj, newHealth) {
  playerObj.health = newHealth;
}

let playerOne = {
  name: "Alex",
  health: 100,
};

changePlayerHealth(playerOne, 75);
console.log(playerOne.health);


//Additional 2
function replacePlayerObject(playerObj) {
  playerObj = {
    name: "NewPlayer",
    health: 200,
  };
}

let playerTwo = {
  name: "Leonid",
  health: 100,
};

replacePlayerObject(playerTwo);
console.log(playerTwo);


//Additional 3
const goldWallet = (function () {
  let gold = 0;

  return {
    addGold: function (amount) {
      if (amount > 0) {
        gold = gold + amount;
      }
    },
    spendGold: function (amount) {
      if (amount > 0 && amount <= gold) {
        gold = gold - amount;
      }
    },
    getGold: function () {
      return gold;
    },
  };
})();

goldWallet.addGold(500);
console.log(goldWallet.getGold());

goldWallet.spendGold(200);
console.log(goldWallet.getGold());

goldWallet.spendGold(400);
console.log(goldWallet.getGold());