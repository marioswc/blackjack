const btnStart = document.getElementById("btn-start");
const btnAsk = document.getElementById("btn-ask");
const btnStop = document.getElementById("btn-stop");
const counterPoints = document.querySelectorAll("small");
const cardsContainer = document.querySelectorAll(".cards");

let deck = [];
let pointsSystem = 0;
let pointsPlayer = 0;
const types = ["C", "D", "H", "S"];
const special = ["A", "J", "Q", "K"];

const createDeck = () => {
  // add number cards
  for (let i = 2; i <= 10; i++) {
    types.forEach((type) => {
      deck.push(i + `${type}`);
    });
  }

  //   add especial cards
  types.forEach((type) => {
    special.forEach((item) => {
      deck.push(item + `${type}`);
    });
  });

  // shuffle deck
  deck = _.shuffle(deck);
  return deck;
};

const getCard = () => {
  // get a interger random value from the length of arr deck
  let randomCardIndex = Math.floor(Math.random() * deck.length);
  const card = deck.splice(randomCardIndex, 1)[0]; // create an arr and get the current random value obtained
  return card;
};

const cardValue = (card) => {
  //
  const value = card.substring(0, card.length - 1);
  return isNaN(value) ? (value === "A" ? 11 : 10) : value * 1;
};

const renderImageCard = (pathCard, position) => {
  // render cards images lookin for their path
  const imgCard = document.createElement("img");
  imgCard.src = `./assets/cards/${pathCard}.png`;
  imgCard.classList.add("card");
  cardsContainer[position].appendChild(imgCard);
};

const checkWinner = (pointsPlayer, pointsSystem) => {
  // time out to check winner and render images
  setTimeout(() => {
    if (pointsPlayer > 21) {
      alert("Perdiste chaval, más de 21");
    } else if (pointsSystem > 21) {
      alert("Ganaste chaval, machine más de 21");
    } else if (pointsSystem > pointsPlayer) {
      alert("Perdiste chaval, machine más puntos que tu");
    } else if (pointsSystem === pointsPlayer) {
      alert("Empate chaval, nadie gana :`D");
    }
  }, 100);
};

// TODO: Hit all cards for computer using pointsPlayer as minValue
const systemHit = (minPoints) => {
  btnStop.disabled = true;
  btnAsk.disabled = true;
  do {
    const cardSystem = getCard();
    console.log("Machine: ", cardSystem);
    renderImageCard(cardSystem, 1);
    pointsSystem = pointsSystem + cardValue(cardSystem);
    counterPoints[1].textContent = pointsSystem;
  } while (pointsSystem < minPoints && minPoints <= 21);
  checkWinner(pointsPlayer, pointsSystem);
  btnStart.disabled = false; // enable the start button after the winner
  btnStart.textContent = "Restart game";
};

const restartGame = () => {
  // clean all vars and body and then create the new dock
  deck = [];
  pointsPlayer = 0;
  pointsSystem = 0;
  counterPoints[0].textContent = 0;
  counterPoints[1].textContent = 0;
  cardsContainer[0].innerHTML = "";
  cardsContainer[1].innerHTML = "";
  btnAsk.disabled = false;
  btnStop.disabled = false;
  btnStart.disabled = true;
  btnStart.textContent = "Start";
  createDeck();
};

// listener buttons
btnStart.addEventListener("click", () => {
  // restart game or start is the same
  restartGame();
});

btnAsk.addEventListener("click", () => {
  const card = getCard();
  pointsPlayer = pointsPlayer + cardValue(card); // update user points
  console.log("Player: ", card);
  renderImageCard(card, 0);
  counterPoints[0].textContent = pointsPlayer;
  // check if the player has more than 21
  if (pointsPlayer > 21) {
    // Player lost and check winners and render computer hits
    systemHit(pointsPlayer);
  } else if (pointsPlayer === 21) {
    // user wins and clear the game but render the computer hits
    systemHit(pointsPlayer);
  }
});

btnStop.addEventListener("click", () => {
  // hits the compueter cards
  systemHit(pointsPlayer);
});
