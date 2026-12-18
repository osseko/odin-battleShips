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

let pl1TileIds;
let pl2TileIds;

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
  pl1TileIds = Object.keys(player1.tileList);
  const boardBtn = document.createElement("button");
    boardBtn.innerText = "check board";

  play1Options.appendChild(boardBtn);

  boardBtn.addEventListener("click", () => {
    while(play1Area.hasChildNodes()){ 
      play1Area.removeChild(play1Area.firstChild);
    }
    
    
    let pl1Board = new playerBoard(play1Area);
    pl1Board.tileList = player1.tileList;
    pl1Board.fleetArr = player1.fleetToBePushed;
    pl1Board.enemyFleet = pl2TileIds;
    pl1Board.displayBoard();    
  })
  
  const startPlay1 = document.createElement("button");
    startPlay1.innerText = "start play";
  
    play1Options.appendChild(startPlay1);
  startPlay1.addEventListener("click", () => {

  })
})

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
  pl2TileIds = Object.keys(player2.tileList);  
  const boardBtn = document.createElement("button");
    boardBtn.innerText = "check board";

  play2Options.appendChild(boardBtn);

  boardBtn.addEventListener("click", () => {
    while(play2Area.hasChildNodes()){ 
      play2Area.removeChild(play2Area.firstChild);
    }
  
    
    let pl2Board = new playerBoard(play2Area);
    pl2Board.tileList = player2.tileList;
    pl2Board.fleetArr = player2.fleetToBePushed;
    pl2Board.enemyFleet = pl1TileIds;
    pl2Board.displayBoard();

  })  
})


