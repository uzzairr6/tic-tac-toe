let boxes = document.querySelectorAll(".box");
let turnO = true;

let newgame = document.querySelector("#new-btn");
let winner = document.querySelector("#winner");
let container = document.querySelector(".msg-container");
let restgame = document.querySelector("#reset");
const winningpattern = [
  [0,1,2], [0,3,6], [0,4,8], 
  [1,4,7], [2,5,8], [2,4,6], 
  [3,4,5], [6,7,8]
];

// Click event for each box
boxes.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (turnO) {
      btn.innerText = "O";
      turnO = false;
    } else {
      btn.innerText = "X";
      turnO = true;
    }
    btn.style.pointerEvents = "none";  // disables clicked box
    checkwinner();
  });
});
const reset=()=>{
turnO=true;
enableboxes();
container.classList.add("hide")
}
const dsableboxes=()=>{
  for(let box of boxes){
    box.disabled=true;
  }
}
const enableboxes=()=>{
  for(let box of boxes){
    box.disables=false;
    box.innerText=""
  }
}
// Show winner
const showwinner = (player) => {
  winner.innerText = `Congratulations! 🎉 Winner is ${player}`;
  container.classList.remove("hide");
  disableboxes();
}

// Check winner
const checkwinner = () => {
  for (let pattern of winningpattern) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    if (pos1 !== "" && pos2 !== "" && pos3 !== "") {
      if (pos1 === pos2 && pos2 === pos3) {
        showwinner(pos1);
      }
    }
  }
};
newgame.addEventListener("click",(reset));
resetgame.addEventListener("click",(reset))




