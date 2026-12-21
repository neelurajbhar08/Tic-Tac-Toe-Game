let box = document.querySelectorAll(".box");
let info = document.querySelector(".info");

let turn = "X";
info.innerHTML = "X turn";
const click = new Audio("bclick.mp3");
let gameOver = false;

box.forEach(elem => {

    elem.addEventListener("click", function() {

        if(gameOver) {
          return;
        }
        click.play();
        if(elem.innerText !== ""){
            return;
        }
         elem.innerHTML = "X";
        if(turn === "X") {
            elem.innerText = turn;
            turn = "O";
            info.innerHTML = "O turn";
           
        }
        else {
            elem.innerText = turn;
            turn = "X";
            info.innerHTML = "x turn";
            
        }
      winner();
    });
    
});

const win = new Audio("win.wav");
const draw = new Audio("draw.wav");

function winner() {
    let winFound = false;
let checkWIn = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];
for (let ele of checkWIn) {
    let value1 = box[ele[0]].innerText;
    let value2 = box[ele[1]].innerText;
    let value3 = box[ele[2]].innerText;

    if(value1 !== "" && value2 !== "" && value3 !=="") {
    if( value1 === value2 && value2 === value3) {
        info.innerHTML = value1 + " is winner!!"
        winFound = true;
        win.play();
        gameOver = true;
         
        box.forEach((singleBox, index) => {
            if(index === ele[0] || index === ele[1] || index === ele[2]) {
                 
            }
            else {
                singleBox.style.background = "rgba(255, 255, 255, 0.2)";
                singleBox.style.color = "rgba(255, 255, 255, 0.2)"; 
            }
        });
    }
  }
 }
 let filled = 0;
box.forEach(boxes => {
    if(boxes.innerText !== "") {
        filled++;
    }
});
if(filled === 9 && !winFound) {
    info.innerHTML = "Draw";
    draw.play();
     }
}


let resetBtn = document.querySelector(".resetBtn");
const sound = new Audio("click3.wav");

resetBtn.addEventListener("click", () => {
    sound.play();
    box.forEach(clear => {
        clear.innerHTML = " "; 
        clear.style.background = "rgba(255, 255, 255, 0.2)";
        clear.style.color = "white";
    });
    gameOver = false;
    turn = "X";
    info.innerHTML = "X turn";
});

