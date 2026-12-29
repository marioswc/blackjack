const blackjackModule = (() => {
  "use strict";

  const btnStart = document.getElementById("btn-start");
  const btnAsk = document.getElementById("btn-ask");
  const btnStop = document.getElementById("btn-stop");
  const counterPoints = document.querySelectorAll("small");
  const cardsContainer = document.querySelectorAll(".cards");

  let deck = [],
    points = [];
  const types = ["C", "D", "H", "S"],
    special = ["A", "J", "Q", "K"];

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
    return _.shuffle(deck);
  };

  const getCard = () => {
    // get a interger random value from the length of arr deck
    let randomCardIndex = Math.floor(Math.random() * deck.length);
    const card = deck.splice(randomCardIndex, 1)[0]; // create an arr and get the current random value obtained
    return card;
  };

  const cardValue = (card) => {
    // get the value from the card name
    const value = card.substring(0, card.length - 1);
    return isNaN(value) ? (value === "A" ? 11 : 10) : value * 1;
  };

  const collectPoints = (card, turn) => {
    // start heres
    points[turn] = points[turn] + cardValue(card);
    counterPoints[turn].textContent = points[turn];
    return points[turn];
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
        alert("You lost! You went over 21.");
      } else if (pointsSystem > 21) {
        alert("You won! System went over 21.");
      } else if (pointsSystem > pointsPlayer) {
        alert("You lost! System scored higher than you.");
      } else if (pointsSystem === pointsPlayer) {
        alert("It's a tie! Nobody wins.");
      } else {
        alert("You won! You scored higher than System.");
      }
      // after the winner enable the restart button
      btnStart.textContent = "Restart game";
      btnStart.disabled = false;
    }, 100);
  };

  const systemHit = (minPoints) => {
    btnStop.disabled = true;
    btnAsk.disabled = true;
    const systemIndex = points.length - 1;
    let pointsSystem = 0;
    do {
      const cardSystem = getCard();
      renderImageCard(cardSystem, systemIndex);
      pointsSystem = collectPoints(cardSystem, systemIndex);
    } while (pointsSystem < minPoints && minPoints <= 21);
    checkWinner(points[0], pointsSystem);
  };

  const startGame = (players = 2) => {
    points = Array(players).fill(0); // start the with players
    cleanGame();
    deck = createDeck();
  };

  const cleanGame = () => {
    // clean all vars and body and then create the new dock
    deck = [];
    counterPoints.forEach((item) => (item.textContent = 0));
    cardsContainer.forEach((item) => (item.innerHTML = ""));
    btnAsk.disabled = false;
    btnStart.disabled = true;
    btnStart.textContent = "Start";
  };

  // listener buttons
  btnStart.addEventListener("click", () => {
    // restart or start the game, so is the same
    startGame(2);
  });

  btnAsk.addEventListener("click", () => {
    const card = getCard();
    const pointsPlayer = collectPoints(card, 0);
    btnStop.disabled = points[0] <= 0; // disabled or enable if the number es minor or equal to 0
    renderImageCard(card, 0);
    // check if the player has more than 21
    if (pointsPlayer >= 21) {
      // Player lost and check winners and render computer hits
      systemHit(pointsPlayer);
    }
  });

  btnStop.addEventListener("click", () => {
    // hits the compueter cards
    systemHit(points[0]);
  });

  return { startGame };
})();
