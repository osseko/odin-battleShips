//ship class factory
//should include length, number of times hit, sunk or not
//hit() function
//isSunk() function

import { curry, drop, random } from "lodash";

//gameBoard class factory
//do tests to confirm creation of board
//able to place ships at specific coordinates
//recieiveAttack() funciton
//track of missed attacks
//report if sunk

//player class
//two types of players real, computer


// class of ship  size
// carrier          5
// battleship       4
// destroyer        3
//submarine         3
//patrol boat       2

//board size
//      A   B   C   D   E   F   G   H   I   j
//  1   _   _   _   _   _   _   _   _   _   _
//  2   _   _   _   _   _   _   _   _   _   _
//  3   _   _   _   _   _   _   _   _   _   _
//  4   _   _   _   _   _   _   _   _   _   _
//  5   _   _   _   _   _   _   _   _   _   _   
//  6   _   _   _   _   _   _   _   _   _   _   
//  7   _   _   _   _   _   _   _   _   _   _
//  8   _   _   _   _   _   _   _   _   _   _
//  9   _   _   _   _   _   _   _   _   _   _
//  10  _   _   _   _   _   _   _   _   _   _
//

// class Node{
//     constructor(){

//     }
// }

//localstorage for shipbody, position health

//manualfleet
    //carrier([])
    //battleship([])
    //destroyer([])
    //submarine([])
    //patrolboat([])
// const xVal = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
// const yVal = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// class PlayerTools{
//     constructor(){

//     }
// }

const xVal = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
const yVal = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let color1 = "rgb(75, 76, 146)";
let color2 = "rgb(240, 114, 11)";
let color3 = 'rgb(219, 99, 255)';
let color4 = 'rgb(245, 29, 22)';
let color5 = 'rgb(132, 204, 252)';

export class playerBoard{
    constructor(playArea){
        this.tileList = {};
        this.fleetArr = [];
        this.fleetLife = 5;
        this.battleGround = playArea;
        this.enemyFleet = []
    }

    displayBoard(){
        //place board with values here
        let tileKeys = Object.keys(this.tileList)
        let tileVal = Object.values(this.tileList);
        let keysReverse = tileKeys.reverse();
        let valReverse = tileVal.reverse();
        
        let ground = this.battleGround;
        for(let i = 0; i < tileKeys.length; i++){
            const displayTiles = document.createElement("div");
            displayTiles.id = keysReverse[i];
            displayTiles.classList.add("playerTiles");
            displayTiles.innerText = valReverse[i]
            ground.appendChild(displayTiles);
        }
        //carrier
        this.fleetArr[0].forEach((x) => {
            document.getElementById([x[0], x[1]]).style.backgroundColor = color1;
        })
        //battleship
        this.fleetArr[1].forEach((x) => {
            document.getElementById([x[0], x[1]]).style.backgroundColor = color2;
        })
        //destroyer
        this.fleetArr[2].forEach((x) => {
            document.getElementById([x[0], x[1]]).style.backgroundColor = color3;
        })
        //submarine
        this.fleetArr[3].forEach((x) => {
            document.getElementById([x[0], x[1]]).style.backgroundColor = color4;
        })
        //patrolboat
        this.fleetArr[4].forEach((x) => {
            document.getElementById([x[0], x[1]]).style.backgroundColor = color5;
        })

        let crrArr = [];
        let btlArr = [];
        let dstArr = [];
        let sbmArr = [];
        let ptbArr = [];
        let enemyReverse = this.enemyFleet.reverse();
        for(let i = 0; i < tileKeys.length; i++){
            let getTileId = document.getElementById([keysReverse[i]])

        //    getTileId.addEventListener("mouseover", () => {
    
           
        //    })
            getTileId.addEventListener("click", () => {
                let showTileVal = this.tileList[tileKeys[i]];
                let occupiedTile = Object.values(showTileVal)
                let enemyTile = enemyReverse[i]
                let enemyVal = document.getElementById(enemyTile);
                let tileShip = enemyVal.innerText;
                
                // console.log("enemy", enemyVal.innerText);
                
                if(tileShip !== ''){
                    
                    if(tileShip === "Crr"){
                        crrArr.push(tileShip);
                    } else if(tileShip === "Btl"){
                        btlArr.push(tileShip);
                    } else if(tileShip === "Dst"){
                        dstArr.push(tileShip);
                    } else if(tileShip === "Sbm"){
                        sbmArr.push(tileShip);
                    } else if(tileShip === "PtB"){
                        ptbArr.push(tileShip);
                    }

                    enemyVal.style.backgroundColor = '';
                    enemyVal.innerText = 'X';
                    
                } else {
                    console.log("not found")
                }
                
                // showTileVal.forEach((x) => {
                //     if(x === 'Crr'){
                //         crrArr.push(showTileVal[0]);
                //     } else if (x === "Btl"){
                //         btlArr.push(showTileVal[0]);
                //     } else if (x === "Dst"){
                //         dstArr.push(showTileVal[0]);
                //     } else if (x === "Sbm"){
                //         sbmArr.push(showTileVal[0]);
                //     } else if (x === "PtB"){
                //         ptbArr.push(showTileVal[0]);
                //     }
                // })

                // showTileVal.pop();
                // document.getElementById(tileKeys[i]).style.backgroundColor = ''
                // document.getElementById(tileKeys[i]).innerText = valReverse[i]

                if(crrArr.length === 5){
                    this.fleetLife = this.fleetLife - 1;
                    crrArr = [];
                }
                if(btlArr.length === 4){
                    this.fleetLife = this.fleetLife - 1;
                    btlArr = [];
                }
                if(dstArr.length === 3){
                    this.fleetLife = this.fleetLife - 1;
                    dstArr = [];
                }
                if(sbmArr.length === 3){
                    this.fleetLife = this.fleetLife - 1;
                    sbmArr = [];
                }
                if(ptbArr.length === 2){
                    this.fleetLife = this.fleetLife - 1;
                    ptbArr = [];
                }
                console.log(this.fleetLife);
            })

        }
    }

    decoyBoard(){
        for(let i = 0; i < 100; i++){
            const displayTiles = document.createElement("div");
            // displayTiles.id = keysReverse[i];
            displayTiles.classList.add("decoyBoard");
            displayTiles.innerText = ''
            this.battleGroundground.appendChild(displayTiles);
        }


    }
   

    //play functions

}

export class shipMake{
    constructor(){
        this.tileList = {};
        this.tileArr = []; //tileArrSet
        this.reverseTiles = [];
        this.fleetToBePushed = [];
        this.deployFleetArr = [];
    }

    emptyBoard(){
        this.tileArr.forEach((e) => {
            this.tileList[e].pop();
        }) 
    }

    makeTiles(idModifier){
        let tilePair = [];
        let boardTiles = [];

        for(const a of xVal){
            for(const b of yVal){
                tilePair = [a, (b + idModifier)];
                boardTiles.push(tilePair);
            }
        }

        boardTiles.forEach((pair) => {
            this.tileArr.push(pair)
            this.tileList[pair] = [];
        })
    }

    makeBoard(playArea){
        
        const shipVal = Object.values(this.tileList).reverse();
        const rTiles = Object.keys(this.tileList).reverse();
        rTiles.forEach((a) => {
            this.reverseTiles.push(a);
        })
        for(let i = 0; i < this.tileArr.length; i++){
            const playerTiles = document.createElement("div");
                playerTiles.id = this.reverseTiles[i];
                playerTiles.classList.add("playerTiles")
                playerTiles.innerText = this.reverseTiles[i]
            playArea.appendChild(playerTiles);
        }
        
    }

    fleetMethod(btnPos, playArea, idModifier, lowY, upY){
        this.makeTiles(idModifier);

        const startChoice = document.createElement("div");
            startChoice.id = "startChoice";
            startChoice.innerText = "manual or random";

        const randomBtn = document.createElement("button");
            randomBtn.id = "randomBtn";
            randomBtn.classList.add("startBtn");
            randomBtn.innerText = "random ships"

        const manualBtn = document.createElement("button");
            manualBtn.id = "manualBtn"
            manualBtn.classList.add("startBtn");
            manualBtn.innerText = "manual Placement"

            btnPos.appendChild(manualBtn);
            btnPos.appendChild(randomBtn);

        randomBtn.addEventListener("click", () => {

            while(playArea.hasChildNodes()){
              playArea.removeChild(playArea.firstChild);
            }
        
            this.emptyBoard();

            let randomPress = new randomShips(idModifier, lowY, upY);
            randomPress.storeShips();

            let rFleet = randomPress.fleetArr;
            
            rFleet[0].forEach((b) => {
                randomPress.placeShipOnBoard(b, "Crr", this.tileList);
            })

            rFleet[1].forEach((b) => {
                randomPress.placeShipOnBoard(b, "Btl", this.tileList)
            })

            rFleet[2].forEach((b) => {
                randomPress.placeShipOnBoard(b, "Dst", this.tileList)
            })

            rFleet[3].forEach((b) => {
                randomPress.placeShipOnBoard(b, "Sbm", this.tileList)
            })

            rFleet[4].forEach((b) => {
                randomPress.placeShipOnBoard(b, "PtB", this.tileList)
            })
             
            this.makeBoard(playArea)
            
            rFleet[0].forEach((t) => {
                document.getElementById([t]).style.backgroundColor = color1
            })

            rFleet[1].forEach((t) => {
                document.getElementById([t]).style.backgroundColor = color2
            })

            rFleet[2].forEach((t) => {
                document.getElementById([t]).style.backgroundColor = color3
            })

            rFleet[3].forEach((t) => {
                document.getElementById([t]).style.backgroundColor = color4
            })

            rFleet[4].forEach((t) => {
                document.getElementById([t]).style.backgroundColor = color5
            })

            this.fleetToBePushed = rFleet;
        }) 
        
        manualBtn.addEventListener("click", () => {

            while(playArea.hasChildNodes()){
              playArea.removeChild(playArea.firstChild);
            }
        
            this.emptyBoard();

            this.makeTiles;
            this.makeBoard(playArea);

            const manualShips = document.createElement("div");
                manualShips.id = "manualShips";

            const crrBtnPos = document.createElement("div");
            const mnlCarrier = document.createElement("button");
                mnlCarrier.classList.add("mnlShipBtn");
                mnlCarrier.innerText = "Carrier";

            const btlBtnPos = document.createElement("div");
            const mnlBattleShip = document.createElement("button");
                mnlBattleShip.classList.add("mnlShipBtn");
                mnlBattleShip.innerText = "BattleShip";

            const dstBtnPos = document.createElement("div");
            const mnlDestroyer = document.createElement("button");
                mnlDestroyer.classList.add("mnlShipBtn");
                mnlDestroyer.innerText = "Destroyer";

            const subBtnPos = document.createElement("div");
            const mnlSubmarine = document.createElement("button");
                mnlSubmarine.classList.add("mnlShipBtn");
                mnlSubmarine.innerText = "Submarine";

            const ptbBtnPos = document.createElement("div");
            const mnlPatrolBoat =document.createElement("button");
                mnlPatrolBoat.classList.add("mnlShipBtn");
                mnlPatrolBoat.innerText = "PatrolBoat";

                crrBtnPos.appendChild(mnlCarrier);
                btlBtnPos.appendChild(mnlBattleShip);
                dstBtnPos.appendChild(mnlDestroyer);
                subBtnPos.appendChild(mnlSubmarine);
                ptbBtnPos.appendChild(mnlPatrolBoat);

                manualShips.append(crrBtnPos, btlBtnPos, dstBtnPos, subBtnPos, ptbBtnPos);
            
                btnPos.appendChild(manualShips);

            const manualOk = document.createElement("button");
                manualOk.classList.add("mnlShipBtn");
                manualOk.innerText = "send Ships";

            const placeAgain = document.createElement("button");
                placeAgain.classList.add("mnlShipBtn");
                placeAgain.innerText = "place again";

                btnPos.appendChild(manualOk);
                btnPos.appendChild(placeAgain);

            let shipDirection = "Vert";
            let fleetPlacementArr = []; //fleetplacement
            let uniqArrCheck = []; //uniqArr
            let tileKeys = Object.keys(this.tileList); //settilekeys
            console.log(tileKeys)
            //carrier
            buttonToDrag(this.tileArr, mnlCarrier, 5, 2, shipDirection, 0, fleetPlacementArr, uniqArrCheck, color1, tileKeys, this.tileList, "Crr", lowY, upY);
            //battleship
            buttonToDrag(this.tileArr, mnlBattleShip, 4, 2, shipDirection, 1, fleetPlacementArr, uniqArrCheck, color2, tileKeys, this.tileList, "Btl", lowY, upY);
            //detroyer
            buttonToDrag(this.tileArr, mnlDestroyer, 3, 1, shipDirection, 2, fleetPlacementArr, uniqArrCheck, color3, tileKeys, this.tileList, "Dst", lowY, upY);
            //submarine
            buttonToDrag(this.tileArr, mnlSubmarine, 3, 1, shipDirection, 3, fleetPlacementArr, uniqArrCheck, color4, tileKeys, this.tileList, "Sbm", lowY, upY);
            //patrolboat
            buttonToDrag(this.tileArr, mnlPatrolBoat, 2, 0, shipDirection, 4, fleetPlacementArr, uniqArrCheck, color5, tileKeys, this.tileList, "Ptb", lowY, upY);

            manualOk.addEventListener("click", () => {
                this.fleetToBePushed = fleetPlacementArr; 
                console.log(this.tileList, this.fleetToBePushed);
            })
        })
    }

    getPlayerBoard(playArea){
        const shipVal = Object.values(this.tileList).reverse();
        const shipArr = this.fleetToBePushed;

        for(let i = 0; i < this.tileArr.length; i++){
            const playerTiles = document.createElement("div");
                playerTiles.id = this.reverseTiles[i];
                playerTiles.classList.add("playerTiles")
                playerTiles.innerText = shipVal[i]
            playArea.appendChild(playerTiles);
        }

        shipArr[0].forEach((arr) => {
            let tileColor = document.getElementById([arr]);
            tileColor.style.backgroundColor = color1;
        })
        shipArr[1].forEach((arr) => {
            let tileColor = document.getElementById([arr]);
            tileColor.style.backgroundColor = color2;
        })
        shipArr[2].forEach((arr) => {
            let tileColor = document.getElementById([arr]);
            tileColor.style.backgroundColor = color3;
        })
        shipArr[3].forEach((arr) => {
            let tileColor = document.getElementById([arr]);
            tileColor.style.backgroundColor = color4;
        })
        shipArr[4].forEach((arr) => {
            let tileColor = document.getElementById([arr]);
            tileColor.style.backgroundColor = color5;
        })

    }
    
}

class randomShips{
    constructor(idModifier, lowY, upY){
        this.randomFleet = {};
        this.fleetArr = [];
        this.uniqTile = [];  
        this.idModifier = idModifier;
        this.lowerY = lowY;
        this.upperY = upY;
    }

    storeShips(){
        if(this.fleetArr.length === 5){
            return;
        } else {
            this.carrier();
            this.battleShip();
            this.destroyer();
            this.submarines();
            this.patrolBoat();
        }
    }

    findPoint(){
        function getRandVal(a){
            let val = Math.floor(Math.random() * a.length)
            return a[val];
        }     
        let xRand = getRandVal(xVal);

        let yRand = getRandVal(yVal);
    
        return [xRand, yRand + this.idModifier]
    }

    drawDirection(arr, body){
        let startPoint = arr;
        let arr0Index = xVal.indexOf(startPoint[0]);
        let arr1Index = startPoint[1];
        let index = 0;
        let upDir = [startPoint];
        let rightDir = [startPoint];
        let downDir = [startPoint];
        let leftDir = [startPoint];
        while(index < body-1){
            upDir.push([xVal[arr0Index], arr1Index-(1 + index)]);
            rightDir.push([xVal[arr0Index+(1+index)], arr1Index]);
            downDir.push([xVal[arr0Index], arr1Index+(1+index)]);
            leftDir.push([xVal[arr0Index-(1+index)], arr1Index]);
            index++
        }
        const stored = [upDir, rightDir, downDir, leftDir]
        const randFactor = Math.floor(Math.random() * stored.length);
        return stored[randFactor]
    }

    drawShipLength(point, body){
        let boardCheck;
        let shipBody = [];
        
        while(boardCheck !== true){
            const drawShip = this.drawDirection(point, body)
            for(const pair of drawShip){
            if(pair[0] === undefined || pair[1] < this.lowerY || pair[1] > this.upperY){
                    boardCheck = false;
                    break;
                } else {
                    boardCheck = true;
                }
            }
            if(boardCheck !== false){
                shipBody = drawShip
            }
        }
        return shipBody;
    }
    
    uniqCheck(arr, tileSet){
        let result;
        if(tileSet.length === 0){
            result = true;
        }else if(tileSet.length > 1){
            for(let i = 0; i < tileSet.length; i++){
                if(arr[0] === tileSet[i][0] && arr[1] === tileSet[i][1]){
                    result = false;
                    break;
                } else {
                    result = true;
                }
            }
        }
        return result;
    }

    drawUniqShipTile(body, bodyTiles, idModifier, lowY, upY){
        let isUniq;
        let stored = [];

        while(bodyTiles.length !== body){   
            this.drawShipLength(this.findPoint(), body)
                .forEach((P) => {
                    stored.push(P)
                })
            stored.forEach((V) => {
                isUniq = this.uniqCheck(V, this.uniqTile);
                if(isUniq === false){
                    bodyTiles = [];
                    stored = [];
                } else {
                    bodyTiles.push(V);
                }
            })   
            if(bodyTiles.length === body){
                bodyTiles.forEach((p)=>{
                    this.uniqTile.push(p);   
                })
                this.fleetArr.push(bodyTiles);    
            }
        }   
    }

    carrier(){
        const body = 5;  
        let bodyTiles = [];
        this.drawUniqShipTile(body, bodyTiles)
    }

    battleShip(){
        const body = 4;  
        let bodyTiles = [];
        this.drawUniqShipTile(body, bodyTiles)
    }

    destroyer(){
        const body = 3;  
        let bodyTiles = [];
        this.drawUniqShipTile(body, bodyTiles)
    }

    submarines(){
        const body = 3;  
        let bodyTiles = [];
        this.drawUniqShipTile(body, bodyTiles)
    }

    patrolBoat(){
        const body = 2;  
        let bodyTiles = [];
        this.drawUniqShipTile(body, bodyTiles)
    }

    placeShipOnBoard(tile, shipType, boardTileSet){
        boardTileSet[tile].push(shipType)
    }
}

function buttonToDrag(tileArrSet, button, shipBody, shipCenter, orientation, arrPlace, fleetPlacement, uniqArr, fleetColor, setTileKeys, tileList, shipType, lowY, upY){

    const tileIds = tileArrSet; //arrids // tileids
    let currentDroppable = null;
    let arrayShip = []; //pushedarr

    document.addEventListener('keydown', (event) => {
        if(event.code === 'Digit1'){
            orientation = "Vert"
            return orientation;
        }
        if(event.code === 'Digit2'){
            orientation = "Horz"
            return orientation;
        }
    })

    button.onmousedown = function(event){
        console.log(tileIds)
        let shiftX = event.clientX - button.getBoundingClientRect().left;
        let shiftY = event.clientY - button.getBoundingClientRect().top;

        button.style.position = 'absolute';
        button.style.zIndex = 1000;

        document.body.append(button);
        moveAt(event.pageX, event.pageY);

        function moveAt(pageX, pageY){
            button.style.left = pageX - shiftX + 'px';
            button.style.top = pageY - shiftY + 'px';
        }
    
        function onMouseMove(event){
            moveAt(event.pageX, event.pageY);

            button.hidden = true;
            let elemBelow = document.elementFromPoint(event.clientX, event.clientY);
            button.hidden = false;
            if(!elemBelow) return;

            belowId(elemBelow, tileIds);
        }

        document.addEventListener('mousemove', onMouseMove);

        button.onmouseup = function(){
            document.removeEventListener('mousemove', onMouseMove);
            button.onmouseup = null;
            if(arrayShip.length === 0){
                return;
            } else {
                fleetPlacement[arrPlace] = arrayShip;
                for(let i = 0; i < shipBody; i++){
                    let tileForPush = [fleetPlacement[arrPlace][i][0], fleetPlacement[arrPlace][i][1]]
                    let shipTiles = document.getElementById(tileForPush);
                    shipTiles.style.backgroundColor = fleetColor;
                }
            }
            fleetPlacement[arrPlace].forEach((arr) => {
                uniqArr.push(arr);
                tileList[arr].push(shipType)
            })
            button.hidden = true;
        }

        function belowId(dropObject, arrIds){
            let droppableBelow = dropObject.closest('.playerTiles');
            if(currentDroppable){
                leaveDroppable(arrayShip, uniqArr);
                arrayShip = [];
            }
                currentDroppable = droppableBelow;
            if(currentDroppable){
                enterDroppable(currentDroppable, arrIds, arrayShip);
            }
        }

        function uniqCheckerMnl(pushedArr, tileColor, arrCheck){
            let uniq = true;

            pushedArr.forEach((x) => {
                arrCheck.forEach((pair) => {
                    if(x[0] === pair[0] && x[1] === pair[1]){
                        uniq = false;
                    }
                })
            })

            if(uniq === true){
                pushedArr.forEach((x) => {
                    document.getElementById([x[0], x[1]]).style.backgroundColor = tileColor;
                })
            } else {
                return;
            }
            console.log(uniq)
        }

        function enterDroppable(tile, tileIds, pushedArr){
         
            console.log(pushedArr)
            let idIndex = setTileKeys.indexOf(tile.id);
            let tileArr = [];
            let yCatch = [];
            let xCatch = [];
            let adjustedY = [];
            let adjust = shipCenter;
              
            function vertical(){
                for(let i = 0; i < shipBody; i++){
                    let storedY = [tileIds[idIndex][0], (tileIds[idIndex][1]-adjust)+i];
                    
                    tileArr.push(storedY);
                    
                    if(tileArr.length === shipBody){
                        tileArr.forEach((x) => {
                            yCatch.push(x[1]);
                        })
                    }
              
                    if(yCatch.length === shipBody){
                        let adjustY = 0;
                        if(yCatch[tileArr.length - 1] > upY){
                            adjustY = upY - yCatch[tileArr.length-1];
                        }else if(yCatch[0] === (lowY - 1)){
                            adjustY = 1;
                        }else if(yCatch[0] === (lowY - 2)){
                            adjustY = 2;
                        }else {
                            adjust = 0;
                        }
                        yCatch.forEach((p) => {
                            adjustedY.push(p + adjustY);
                        })
                    }
                          console.log(adjustedY, yCatch[tileArr.length -1])
                    if(adjustedY.length === shipBody){
                        adjustedY.forEach((L) => {
                            pushedArr.push([tileArr[i][0], L]);
                        })
                    }
                }
                uniqCheckerMnl(pushedArr, "pink", uniqArr);   
            }

            function horizontal(){
                let xIndex = xVal.indexOf(tileIds[idIndex][0]);
                let xPlace = [];

                for(let j = 0; j < shipBody; j++){
                    let storedX = [xVal[xIndex+adjust-j], tileIds[idIndex][1]];
                    tileArr.push(storedX);
                    if(tileArr.length === shipBody){
                        tileArr.forEach((x) => {
                            xCatch.push(x[0]);
                            let xNum = xVal.indexOf(x[0]);
                            xPlace.push(xNum);
                        })
                        let cFactor = 0;
                        let xTemp = [];
                        xPlace.forEach((r) => {
                            if(r === -1){
                                cFactor++;
                            } else {
                                xTemp.push(r)
                            }
                        })
                        if(xTemp[xTemp.length-1] === 0){
                            while(xTemp.length < shipBody){
                                xTemp.unshift(xTemp[0]+1);
                            }
                        }else if(xTemp[0] >= 9){
                            while(xTemp.length < shipBody){
                                xTemp.push(xTemp[xTemp.length-1]-1);
                            }
                        }
                        if(xTemp.length === shipBody){
                            xTemp.forEach((m) => {
                                pushedArr.push([xVal[m], storedX[1]]);
                            })
                        }

                        uniqCheckerMnl(pushedArr, "yellow", uniqArr);
                    }
                }
            }

            if(orientation === "Horz"){
                horizontal();
            } else if(orientation === "Vert"){
                vertical();
            }
        }

        function leaveDroppable(pushedArr, arrCheck){
            let uniq = true;

            for(let i = 0; i < shipBody; i++){
                let lveX = pushedArr[i][0];
                let lveY = pushedArr[i][1];

                arrCheck.forEach((p) => {
                    if(lveX === p[0] && lveY === p[1]){
                        uniq = false;
                    }
                })
            }

            if(uniq === true){
                pushedArr.forEach((t) => {
                    document.getElementById([t[0], t[1]]).style.backgroundColor = '';
                })
            }

        }
        button.ondragstart = function(){
            return false;
        };
    }
}
