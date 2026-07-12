let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let newDrawBtn = document.querySelector("#new-draw-btn");


let turnO = true;
let count = 0;

const winPaterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
const resetGame = ()=>{
    turnO = true;
    count = 0;
    enableBoxes();
    msgContainer.classList.add("hide");

};
 
boxes.forEach((box) => {
    box.addEventListener("click", ()=>{
        if(turnO){
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;
        count++;


        checkWinner ();
        
    });
});


const disableBoxes = ()=>{
    box.forEach(box => box.disabled = true);
    };

const enableBoxes = ()=>{
    boxes.forEach(box =>{
        box.disabled = false;
        box.innerText = "";
        
    })
}

const showWinner = (winner)=>{
        msg.innerText = `Congratulations, winner is ${winner}`;
        msgContainer.classList.remove("hide");
        disableBoxes();
}

const showDraw = ()=>{
    msg.innerText = `Game Draw!`;
    msgContainer.classList.remove("hide");
    disableBoxes();
}

const checkWinner = ()=>{
    for(let pateren of winPaterns){
        let pos1val = boxes[pateren[0]]. innerText;
        let pos2val = boxes[pateren[1]]. innerText;
        let pos3val = boxes[pateren[2]]. innerText;
        
        if(pos1val && pos2val && pos3val && pos1val === pos2val && pos2val === pos3val){
                showWinner(pos1val);
                return;
        }
    }
    if(count === 9){
        showDraw();
    }
};


newGameBtn.addEventListener("click", resetGame );
resetBtn.addEventListener("click", resetGame );
newDrawBtn.addEventListener("click",resetGame);

