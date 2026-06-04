"use strict";
let newgame = document.querySelector(".newgame");
let dice = document.querySelector(".dice");
let rolldice = document.querySelector(".rolldice");
let holddice = document.querySelector(".hold");

let player0 = document.querySelector(".player--0");
let pointsleft = document.querySelector(".points--0");
let score0 = document.querySelector(".score--0");

let player1 = document.querySelector(".player--1");
let pointsright = document.querySelector(".points--1");
let score1 = document.querySelector(".score--1");
let sum = 0;
let activeplayer = 0;
let score = 0;
let scores = [0, 0];

function roll() {
  let value = Math.floor(Math.random() * 6) + 1;
  dice.src = `dice-${value}.png`;
  dice.style.display = "block";
  score = value;
  sum += score;
  document.querySelector(`.score--${activeplayer}`).textContent = score;
  // sum += score;
  // document.querySelector(`points--${activeplayer}`).textContent = sum;
  // if (score === 1) {
  //   score = 0;
  //   document.querySelector(`.score--${activeplayer}`).textContent = 0;
  //   activeplayer = activeplayer === 0 ? 1 : 0;
  // }
}

function hold() {
  scores[activeplayer] += sum;
  document.querySelector(`.points--${activeplayer}`).textContent =
    scores[activeplayer];
  // score = 0;
  // sum = 0;
  document.querySelector(`.score--${activeplayer}`).textContent = 0;
  activeplayer = activeplayer === 0 ? 1 : 0;
  sum = 0;
}
function newGame() {
  activeplayer = 0;
  score = 0;
  sum = 0;
  dice.style.display = "none";
  score0.textContent = 0;
  score1.textContent = 0;
  pointsleft.textContent = 0;
  pointsright.textContent = 0;
}
rolldice.addEventListener("click", roll);
holddice.addEventListener("click", hold);
newgame.addEventListener("click", newGame);
//   hold.addEventListener("click", function () {
//     activeplayer = activeplayer === 0 ? 1 : 0;
//     pointsleft.textContent = sum;
//     scoreleft.textContent = 0;
//   });
// });

// newgame.addEventListener("click", function () {
//   dice.style.display = "none";
//   sum = 0;
//   scoreleft.textContent = 0;
//   pointsleft.textContent = 0;
//   scoreright.textContent = 0;
//   pointsright.textContent = 0;
// });

// scoreleft;
