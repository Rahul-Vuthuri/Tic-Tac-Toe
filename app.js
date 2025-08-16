let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset-btn");
let newGameBtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turnO =true;
let cnt=0;
 
const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetGame=()=>{
    turnO=true;
     cnt=0;
    enableBoxes();
    msgContainer.classList.add("hide");
}




boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        // console.log("Box was Clicked");
        if(turnO){
            box.innerText="O";
            box.style.color="#0a9396";
            turnO=false;
        }
        else{
            box.innerText="X";
            box.style.color="#ee6c4d";
            turnO=true;
        }
        box.disabled=true;
        cnt++;


        let isWinner=checkWinner();
        if(cnt===9 && !isWinner){
            gameDraw();
        }
    });
});

const gameDraw=()=>{
    msg.innerText=`Game was a Draw.`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }

}

const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }

}



const showWinner=(winner)=>{
    msg.innerText=`🎉 Congratulations! ${winner} wins! 🎉`;
    msgContainer.classList.remove("hide");
    disableBoxes();
     confetti({
        particleCount: 200,
        spread: 70,
        origin: { y: 0.6 },
    });
}

const checkWinner=()=>{
    for(let pattern of winPatterns){
        let pos1value=boxes[pattern[0]].innerText;
        let pos2value=boxes[pattern[1]].innerText;
        let pos3value=boxes[pattern[2]].innerText;
        
        if(pos1value!="" && pos2value!="" && pos3value!=""){
            if(pos1value===pos2value && pos2value===pos3value){
                // console.log("winner",pos1value);
                showWinner(pos1value);
                return true;
            }
        }
    }
    return false;
};

newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);