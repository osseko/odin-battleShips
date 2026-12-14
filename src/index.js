import _, { chain, rest, uniq } from 'lodash';
import './main.css';
import { shipMake } from './battleships.js';
import { playerBoard } from './battleships.js';
function component() {
  const element = document.createElement("div");

  // Lodash, currently included via a script, is required for this line to work
  // Lodash, now imported by this script
  element.innerHTML = _.join(["Hello", "webpack", "battleship"], " ");

  return element;
}

const element = document.createElement("h1");
element.textContent = "Hello native CSS, webpack";
element.id = "csspack"
document.body.appendChild(element);

const ins = document.createTextNode("1 vertical, 2 horizontal");
document.body.appendChild(ins);

const gameBody = document.createElement("div");
  gameBody.id = "gameBody";

  document.body.appendChild(gameBody);

const titleCard = document.createElement("div");
  titleCard.id = "titleCard";
  
  const  battleShipTitle = document.createElement("h1");
    battleShipTitle.id = "battleShipTitle";
    battleShipTitle.innerText = "Battle Ship";

    titleCard.appendChild(battleShipTitle);
  
  const modeDiv = document.createElement("div");
    modeDiv.id = "modeDiv";
    modeDiv.style.backgroundColor = "pink"
    titleCard.appendChild(modeDiv);
  const vsPlayer = document.createElement("button");
    vsPlayer.id = "vsPlayer";
    vsPlayer.classList.add = "modeButton"
    vsPlayer.innerText = "vs Player";

  const vsCom = document.createElement("button");
    vsCom.id = "vsCom";
    vsCom.classList.add = "modeButton";
    vsCom.innerText = "vs Com";

    modeDiv.appendChild(vsPlayer);
    modeDiv.appendChild(vsCom);

gameBody.appendChild(titleCard);

const play1Area = document.createElement("div");
  play1Area.id = "play1Area"
  play1Area.classList.add("boardArea");
  play1Area.style.border = "thick solid #0000ff";

  gameBody.appendChild(play1Area);

  //player1 id === 0, 1, 10
  //player2 id === 10, 11, 20


const play1Options = document.createElement("div");
  play1Options.id = "playOptions";
  
  gameBody.appendChild(play1Options);

vsPlayer.addEventListener("click", () => {
  let player1 = new shipMake();
  player1.fleetMethod(play1Options, play1Area, 0, 1, 10);


  const boardBtn = document.createElement("button");
    boardBtn.innerText = "check board";

  play1Options.appendChild(boardBtn);

  boardBtn.addEventListener("click", () => {
    while(play1Area.hasChildNodes()){ 
      play1Area.removeChild(play1Area.firstChild);
    }
    
    // player1.getPlayerBoard(play1Area);
    let bTiles = player1.tileList;
    let bFleet = player1.fleetToBePushed;
    let pl1Board = new playerBoard(play1Area);
    pl1Board.tileList = bTiles;
    pl1Board.fleetArr = bFleet;
    pl1Board.displayBoard(); 
  }) 
})

// different ids for each player tile

const play2Area = document.createElement("div");
  play2Area.id = "play2Area"
  play2Area.classList.add("boardArea");
  play2Area.style.border = "thick solid #0000ff";

  gameBody.appendChild(play2Area);

const play2Options = document.createElement("div");
  play2Options.id = "playOptions";
  
  gameBody.appendChild(play2Options);

vsPlayer.addEventListener("click", () => {
  let player2 = new shipMake();
  player2.fleetMethod(play2Options, play2Area, 10, 11, 20);


  const boardBtn = document.createElement("button");
    boardBtn.innerText = "check board";

  play2Options.appendChild(boardBtn);

  boardBtn.addEventListener("click", () => {
    while(play2Area.hasChildNodes()){ 
      play2Area.removeChild(play2Area.firstChild);
    }
  
    let bTiles = player2.tileList;
    let bFleet = player2.fleetToBePushed;
    let pl2Board = new playerBoard(play2Area);
    pl2Board.tileList = bTiles;
    pl2Board.fleetArr = bFleet;
    pl2Board.displayBoard();
  })  
})



