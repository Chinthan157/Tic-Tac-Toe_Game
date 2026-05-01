let boxes = document.querySelectorAll(".box");
let player = document.querySelector(".player");
let newgame = document.querySelector(".reset");
let winpattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
]
let turno;
const result = Math.random() < 0.5 ? 1 : 2;   
if(result == 1){
    turno = true;
    player.innerText = "player 1: O";
}else{
    turno = false;
    player.innerText = "player 2: X";
}

let count = 0;


boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if(turno){
             box.innerHTML = "O";
             box.style.backgroundColor = "black";
             box.style.color = "white";
             turno = false;
             player.innerText = "player 2: X";
        }else{
            box.innerHTML = "X";
            box.style.backgroundColor = "white";
            turno = true;
            player.innerText = "player 1: O";
        }
       box.disabled = true;
       count++;
       let iswinner = winner();

       if(count == 9 && !iswinner){
        let draw = document.querySelector(".draw");
        draw.classList.remove("hide");
        newgame.classList.remove("hide");
        player.innerText = "";

        boxes.forEach((box) => {
            box.disabled = true;
            box.style.visibility = "hidden";
        })
       }
    }); 
});     

const winner = () => {
    for(pattern of winpattern){
        let posval1 = boxes[pattern[0]].innerText;
        let posval2 = boxes[pattern[1]].innerText;
        let posval3 = boxes[pattern[2]].innerText;
        
        if(posval1 != "" && posval2 !="" && posval3 !=""){
            if(posval1 == posval2 && posval2 == posval3){

                boxes.forEach((box) => {
                    box.disabled = true;
                    box.style.visibility = "hidden";
                });

                let winner = document.querySelector(".winner");
                winner.classList.remove("hide");
                winner.innerText += ` ${posval1}`;
                player.innerText = "";
                newgame.classList.remove("hide");

                return true;
            }
        }
    }
        return false;
}
let rebtn = document.querySelector(".reset-btn");
rebtn.addEventListener("click", () => {
    location.reload();
});
