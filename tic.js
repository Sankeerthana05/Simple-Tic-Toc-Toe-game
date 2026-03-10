let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset");
let newGameBtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turn0=true;
var count=0;

//to  store game winning patterns,we use 2-d array
const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [6,7,8],
    [3,4,5],
];

const resetGame=()=>{
    turn0=true;
    enableBoxes();
    msgContainer.classList.add("hide");
    count=0;
};

// adding event listener if we click
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        count++;
        if(turn0){
            box.innerText='O';
            turn0=false;
            box.style.color="#cd3556";
        }
        else{
            box.innerText='X';
            turn0=true;
            box.style.color="#17107e";
           
        }
        box.disabled=true;

        checkWinner();
    });
});


const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};

const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};

const showWinner=(winner)=>{
        msg.innerText=`Congratulations,winner is ${winner}`;
        msgContainer.classList.remove("hide");
        disableBoxes();

};

const showDraw=()=>{
    msg.innerText=`It is a Draw!!`;
    msgContainer.classList.remove("hide");
    disableBoxes();
    count=0;
}


const checkWinner=()=>{
    for(let pattern of winPatterns){
        let pos1=boxes[pattern[0]].innerText;
        let pos2=boxes[pattern[1]].innerText;
        let pos3=boxes[pattern[2]].innerText;

        if(pos1 != ""  && pos2 !=""  && pos3!=""){
            if(pos1===pos2 &&  pos2==pos3){
                showWinner(pos1);
            }
        }
        if(count===9){
            showDraw();
        }
    }
};



newGameBtn.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);