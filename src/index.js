import _, { chain, rest, uniq } from 'lodash';
import './main.css';
import { shipMake } from './battleships.js';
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

const playArea = document.createElement("div");
  playArea.id = "playArea"
  playArea.style.border = "thick solid #0000ff";

  gameBody.appendChild(playArea);

const playOptions = document.createElement("div");
  playOptions.id = "playOptions";
  
  gameBody.appendChild(playOptions);

vsPlayer.addEventListener("click", () => {
  let shipper = new shipMake();
  shipper.fleetMethod(playOptions, playArea);
  console.log(shipper);
})



