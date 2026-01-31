let boxes = document.querySelectorAll(".box");
let resetButton = document.querySelector("#reset");
let newGameButton = document.querySelector("#newGame");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let count = 0;

let turnO = true; //Player X , Player O

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];


const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
};

boxes.forEach((box) => {
    box.addEventListener("click" , () => {
        if(turnO){
            // turn of player O
            box.innerText = "O";
            turnO = false;
        }else {
        // turn of player X
        box.innerText = "X";
        turnO = true;
        }
    box.disabled = true;
    count ++;

   let isWinner = checkWinner();
   if(count === 9 && !isWinner){
    gameDraw();
   }
});
});
const gameDraw = () => {
    msg.innerText = `Game was a Draw.`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};
const disableBoxes = () => {
    for (let box of boxes){
        box.disabled = true;
    }
};
const enableBoxes = () => {
    for (let box of boxes){
        box.disabled = false;
        box.innerText = ""
    }
};
const showWinner = (winner) => {
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
};
const checkWinner = () => {
    for(let pattern of winPatterns){
        let pos0Val = boxes[pattern[0]].innerText;
        let pos1Val = boxes[pattern[1]].innerText;
        let pos2Val = boxes[pattern[2]].innerText;

        if(pos0Val != "" && pos1Val != "" && pos2Val != ""){
            if (pos0Val === pos1Val && pos1Val === pos2Val){
                showWinner(pos0Val);
                return true; 
            }
        }
    }
};

newGameButton.addEventListener("click", resetGame);
resetButton.addEventListener("click" ,resetGame);
