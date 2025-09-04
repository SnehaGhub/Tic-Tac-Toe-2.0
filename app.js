let boxes = document.querySelectorAll('.box');
let resetButton = document.querySelector('#resetButton');
let newGamebtn=document.querySelector("#newGame");
let statusContainer = document.querySelector(".status-container");
let status= document.querySelector("#status");
let turnO= true; 
const winPatterns= [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];
const resetGame = () => {
    turnO= true;
    enableBoxes();
    statusContainer.classList.add("hide");
};
boxes.forEach(box => {
    box.addEventListener('click', () => {
        if (turnO) {
            box.innerText = 'O';
            box.style.color = '#b0413e';
            turnO = false;
        } else {
            box.innerText = 'X';
            box.style.color = '#191913';
            turnO = true;
        }
        box.disabled = true;
        checkWin();
    });
});
const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
}
const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}
const showWinner = (winner) => {
    statusContainer.classList.remove("hide");
    status.innerText = `Congratulations, Winner is ${winner} :)`;
    disableBoxes();
}
const checkWin = () => {
    for(let pattern of winPatterns){
      let pos1Val = boxes[pattern[0]].innerText;
      let pos2Val = boxes[pattern[1]].innerText;
      let pos3Val = boxes[pattern[2]].innerText;
        if (pos1Val !== '' && pos2Val !== '' && pos3Val !== '') {
      if (pos1Val === pos2Val && pos2Val === pos3Val ) {
          showWinner(pos1Val);
      }
    }
}
};
newGamebtn.addEventListener("click", resetGame);
resetButton.addEventListener("click", resetGame);
