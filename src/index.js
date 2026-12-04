import _, { chain, rest, uniq } from 'lodash';
// import {ships} from './battleships.js'
// import { playerBoardAndPosition } from './battleships.js';
import {playerStatus} from './battleships.js'
import {ships} from './battleships.js'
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


// let player1 = new playerStatus();
//   player1.makeTiles();
// let play1TileSet = player1.tileList;
// let play1tileArr = player1.tileArr;
// let boardTileSet = player1.boardTiles;
// const tileSetReverse = play1tileArr.reverse();
// let tileKeys = Object.keys(play1TileSet);
// let tileKeysReverse = Object.keys(play1TileSet).reverse();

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
  //player name, tiles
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




// function defaultBoard(){ //transfered
//   for(let i = 0; i < tileKeysReverse.length; i++){
//     const playerTiles = document.createElement("div")
//     playerTiles.id = tileKeysReverse[i];
//     playerTiles.classList.add("playerTiles")    
//     playerTiles.innerText = tileKeysReverse[i];
//     playerBox.appendChild(playerTiles);
//   }  
// }




// // defaultBoard();

function fleetRandom(){
  let randomShips = new ships();
  randomShips.storeShips();

  let storeShips = randomShips.fleetArr;
  let carrier = storeShips[0];
  let battleShip = storeShips[1];
  let destroyer = storeShips[2];
  let submarine = storeShips[3];
  let patrolBoat = storeShips[4];

  let valReverse = Object.values(play1TileSet).reverse();

  player1.fleet = storeShips;

  carrier.forEach((v) => {
    player1.placeShipOnBoard(v, "Crr")
  });

  battleShip.forEach((v) => {
    player1.placeShipOnBoard(v, "Btl")
  })

  destroyer.forEach((v) => {
    player1.placeShipOnBoard(v, "Dst")
  })

  submarine.forEach((v) => {
    player1.placeShipOnBoard(v, "Sbm")
  })

  patrolBoat.forEach((v) => {
    player1.placeShipOnBoard(v, "PtB")
  })

  for(let i = 0; i < tileKeysReverse.length; i++){
    
    const playerTiles = document.createElement("div")
    playerTiles.id = tileKeysReverse[i];
    playerTiles.classList.add("playerTiles")    
    playerTiles.innerText = valReverse[i];
    playerBox.appendChild(playerTiles);
  } 
  
  storeShips[0].forEach((x) => {
    console.log(x);
    document.getElementById([x[0], x[1]]).style.backgroundColor = "rgb(23, 26, 216)"
  })

  storeShips[1].forEach((x) => {
    console.log(x);
    document.getElementById([x[0], x[1]]).style.backgroundColor = "rgb(240, 114, 11)"
  })

  storeShips[2].forEach((x) => {
    console.log(x);
    document.getElementById([x[0], x[1]]).style.backgroundColor = "rgb(219, 99, 255)"
  })

  storeShips[3].forEach((x) => {
    console.log(x);
    document.getElementById([x[0], x[1]]).style.backgroundColor = "rgb(245, 29, 22)"
  })

  storeShips[4].forEach((x) => {
    console.log(x);
    document.getElementById([x[0], x[1]]).style.backgroundColor = "rgb(132, 204, 252)"
  })
}

// function manualBoard(makeRandom){
//   let tempFleet = new Array(5).fill(null);
//   let play1TileSet = makeRandom;
//   // let tileReverse = Object.keys(play1TileSet);
//   // let valReverse = Object.values(play1TileSet);
//   let shipDirection = "Vert";
//   let shipCheckArr = []; //uniqArr
  
//   defaultBoard();

// btnToDrag(cVert, 5, 2, shipDirection, 0, tempFleet, shipCheckArr, "rgb(23, 26, 216)");
// btnToDrag(bVert, 4, 2, shipDirection, 1, tempFleet, shipCheckArr, "rgb(240, 114, 11)");
// btnToDrag(dVert, 3, 1, shipDirection, 2, tempFleet, shipCheckArr, "rgb(219, 99, 255)");
// btnToDrag(sVert, 3, 1, shipDirection, 3, tempFleet, shipCheckArr, "rgb(245, 29, 22)");
// btnToDrag(pVert, 2, 0, shipDirection, 4, tempFleet, shipCheckArr, "rgb(132, 204, 252)");


// //ok button
// }


// function btnToDrag(elem, shipBody, center, orientation, arrPlace, fleetPlacement, uniqArr, fleetColor){
//   const tileIds = play1tileArr.reverse();
//   let currentDroppable = null;
//   let arrayShip = []; //pushedarr
 

//   document.addEventListener('keydown', (event) => {
//     if(event.code === 'Digit1' ){
//       orientation = "Vert";
//       return orientation;
//     } 
//     if(event.code === 'Digit2' ){
//       orientation = "Horz";
//       return orientation;
//     }
//   })

//   elem.onmousedown = function(event) {
//     let shiftX = event.clientX - elem.getBoundingClientRect().left;
//     let shiftY = event.clientY - elem.getBoundingClientRect().top;

//     elem.style.position = 'absolute';
//     elem.style.zIndex = 1000;

//     document.body.append(elem);
//     moveAt(event.pageX, event.pageY);

//     function moveAt(pageX, pageY) {
//       elem.style.left = pageX - shiftX + 'px';
//       elem.style.top = pageY - shiftY + 'px';
//     }

//     function onMouseMove(event) {
//       moveAt(event.pageX, event.pageY);
    
//       elem.hidden = true;
//       let elemBelow = document.elementFromPoint(event.clientX, event.clientY);
//       elem.hidden = false;

//       if(!elemBelow) return;

//       belowId(elemBelow, tileIds);
       
//     }

//     document.addEventListener('mousemove', onMouseMove);

//     elem.onmouseup = function() {
//       document.removeEventListener('mousemove', onMouseMove);
//       elem.onmouseup = null;
//       if(arrayShip.length === 0){
//         return;
//       } else {
//           fleetPlacement[arrPlace] = arrayShip;
//           for(let i = 0; i < shipBody; i++){
//            let fleetPush1 = fleetPlacement[arrPlace][i][0];
//            let fleetPush2 = fleetPlacement[arrPlace][i][1];
//            let tileForPush = [fleetPush1, fleetPush2];
//            let shipTiles = document.getElementById(tileForPush);
//           shipTiles.style.backgroundColor = fleetColor;
//               console.log("fleet", fleetPlacement);
//         }
//       } 
//         // elem.hidden = true;
//         fleetPlacement[arrPlace].forEach((arr) => {
//           uniqArr.push(arr);
//         })
//       };
//     };

//     function belowId(dropObject, arrIds){
//         let droppableBelow = dropObject.closest('.playerTiles');
//         if(currentDroppable != droppableBelow){
//           if(currentDroppable){
//             leaveDroppable(arrayShip, uniqArr);
//             arrayShip = [];
//           }
//           currentDroppable = droppableBelow;
//           if(currentDroppable){
//             enterDroppable(currentDroppable, arrIds, arrayShip);
//           }
//         }
//     }

//     function uniqCheckerManual(pushedArr, tileColor, arrCheck){
//       let uniq = true;

//       pushedArr.forEach((x) => {
//         arrCheck.forEach((pair) => {
//           if(x[0] === pair[0] && x[1] === pair[1]){
//             console.log("pair", x, pair)
//             uniq = false;
//           } 
//         })         
//       })
//       if(uniq === true){
//         pushedArr.forEach((x) => {
//           document.getElementById([x[0], x[1]]).style.backgroundColor = tileColor
//         })
//       }
//     }

//     function enterDroppable(tile, tileIds, pushedArr){

//       const xVal = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
//       const yVal = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
   
//       // let tileReverse = Object.keys(play1TileSet).reverse();
//       let idIndex = tileKeys.indexOf(tile.id);
//       let tileArr = [];
//       let yCatch = [];
//       let xCatch = [];
//       let adjustedY = [];
//       let adjust = center;

//       function vertical(){    
//       for(let i = 0; i < shipBody;i++){
//         let storedY = [tileIds[idIndex][0], (tileIds[idIndex][1]-adjust)+i];
//           tileArr.push(storedY);
//           if(tileArr.length === shipBody){
//             tileArr.forEach((x) => {
//               yCatch.push(x[1]);
//             })
//           }
//           if(yCatch.length === shipBody){
//             let adjustY = 0;
//             if(yCatch[tileArr.length-1] > 10){
//               adjustY = 10 - yCatch[tileArr.length-1];
//             }else if(yCatch[0] === 0){
//               adjustY = 1;
//             }else if(yCatch[0] === -1){
//               adjustY = 2
//             }else {
//               adjust = 0;
//             }
//             yCatch.forEach((p) => {
//               adjustedY.push(p + adjustY);
//             })
//           }  
//           if(adjustedY.length === shipBody){
//             adjustedY.forEach((L) => { 
//               pushedArr.push([tileArr[i][0], L]);              
//             })
//           }
//         }

//         uniqCheckerManual(pushedArr, "pink", uniqArr);
//       }
      
//       function horizontal(){
//         let xIndex = xVal.indexOf(tileIds[idIndex][0]);
//         let xPlace = [];
//         for(let j = 0; j < shipBody; j++){
//           let storedX = [xVal[xIndex+adjust-j], tileIds[idIndex][1]]
//           tileArr.push(storedX);
//           if(tileArr.length === shipBody){
//             tileArr.forEach((x) => {
//               xCatch.push(x[0]);
//               let xNum = xVal.indexOf(x[0]);
//               xPlace.push(xNum);
            
//             })
//           }
//           let cFactor = 0;
//           let xTemp = [];
//           xPlace.forEach((r) => {
//             if(r === -1){
//               cFactor++;
//             } else {
//               xTemp.push(r);
//             }
//           })
//           if(xTemp[xTemp.length-1] === 0){
//             while(xTemp.length < shipBody){
//               xTemp.unshift(xTemp[0]+1);
//             }
//           } else if(xTemp[0] >= 9){
//             while(xTemp.length < shipBody){
//               xTemp.push(xTemp[xTemp.length-1]-1);
//             }
//           }
//           if(xTemp.length === shipBody){
//             xTemp.forEach((m) => {
//               pushedArr.push([xVal[m], storedX[1]]);   
//           })
          
//           uniqCheckerManual(pushedArr, "yellow", uniqArr)

//           }
//         }
//       }

//       if(orientation === "Horz"){
//         horizontal();
//       } else if(orientation === "Vert"){
//         vertical()
//       }
//     }

//     function leaveDroppable(pushedArr, arrCheck){
//       let uniq = true;

//       for(let i = 0; i < shipBody; i++){
//         let lveX = pushedArr[i][0];
//         let lveY = pushedArr[i][1];

//         arrCheck.forEach((p) => {
//           if(lveX === p[0] && lveY === p[1]){
//             console.log("notNot")
//             uniq = false;
//           }
//         })
//       }
      
//       if(uniq === true){
//         pushedArr.forEach((t) => {
//           document.getElementById([t[0], t[1]]).style.backgroundColor = ''
//         })
//       }
//     }
//     elem.ondragstart = function() {
//       return false;
//     };


// }

// //add uniqChecker
// const drawShipCard = document.createElement("div");

// document.body.appendChild(drawShipCard);

// const emptyBoard = document.createElement("button");
//   emptyBoard.id = "emptyBoard";
//   emptyBoard.classList.add("gameButton");
//   emptyBoard.innerText = "reset";

// const manualPlace = document.createElement("button");
//   manualPlace.id = "manualPlace";
//   manualPlace.classList.add("gameButton");
//   manualPlace.innerText = "manual";

// const randPlace = document.createElement("button");
//   randPlace.id = "randPlace";
//   randPlace.classList.add("gameButton");
//   randPlace.innerText = "random";

// const okPlace = document.createElement("button");
//   okPlace.id = "okPlace";
//   okPlace.classList.add("gameButton");
//   okPlace.innerText ="ok";

// drawShipCard.appendChild(emptyBoard);
// drawShipCard.appendChild(manualPlace);
// drawShipCard.appendChild(randPlace);
// drawShipCard.appendChild(okPlace);

// emptyBoard.addEventListener("click", () => {
//   while(playerBox.hasChildNodes()){
//     playerBox.removeChild(playerBox.firstChild);
//   }
//   player1.emptyBoard();
//   makePlayerTiles(player1.tileList);

// })

// manualPlace.addEventListener("click", () => {
//   while(playerBox.hasChildNodes()){
//     playerBox.removeChild(playerBox.firstChild);
//   }
//   player1.emptyBoard();
//   manualBoard(player1.tileList);
// })

// randPlace.addEventListener("click", () =>{
//   while(playerBox.hasChildNodes()){
//     playerBox.removeChild(playerBox.firstChild);
//   }
//   player1.emptyBoard();
//   fleetRandom();
// })

// okPlace.addEventListener("click", () => {
//   console.log("ok, fleet to position");

//   console.log(player1.fleet);

// })

// const manualShips = document.createElement("div");

// const mnlCarrier = document.createElement("div");
//   mnlCarrier.id = "mnlCarrier";
//   mnlCarrier.innerText = "Carrier";

//   const cVert = document.createElement("button");
//     cVert.innerText = "Carr";
//     cVert.classList.add("shipDrag");
  
//   mnlCarrier.appendChild(cVert);

// const mnlBattleShip = document.createElement("div");
//   mnlBattleShip.id = "mnlBattleShip";
//   mnlBattleShip.innerText = "BattleShip";

//   const bVert = document.createElement("button");
//     bVert.innerText = "Bttl";
//     bVert.classList.add("shipDrag");


//   mnlBattleShip.appendChild(bVert);

// const mnlDestroyer = document.createElement("div");
//   mnlDestroyer.id = "mnlDestoryer";
//   mnlDestroyer.innerText = "Destroyer";

//   const dVert = document.createElement("button");
//     dVert.innerText = "Dest";
//     dVert.classList.add("shipDrag");

//   mnlDestroyer.appendChild(dVert);

// const mnlSubmarine = document.createElement("div");
//   mnlSubmarine.id = "mnlSubmarine";
//   mnlSubmarine.innerText = "Submarine";

//   const sVert = document.createElement("button");
//     sVert.innerText = "Subm";
//     sVert.classList.add("shipDrag");

//   mnlSubmarine.appendChild(sVert);

// const mnlPatrolBoat = document.createElement("div");
//   mnlPatrolBoat.id = "mnlPatrolBoat";
//   mnlPatrolBoat.innerText = "Patrol Boat";

//   const pVert = document.createElement("button");
//     pVert.innerText = "Ptrl";
//     pVert.classList.add("shipDrag");

//   mnlPatrolBoat.appendChild(pVert);

// manualShips.appendChild(mnlCarrier);
// manualShips.appendChild(mnlBattleShip);
// manualShips.appendChild(mnlDestroyer);
// manualShips.appendChild(mnlSubmarine);
// manualShips.appendChild(mnlPatrolBoat);

// drawShipCard.appendChild(manualShips);

// document.body.appendChild(component());
