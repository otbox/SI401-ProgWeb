
function StartGame () {
    PlayerName1I = document.getElementById("Player1Tf").value
    PlayerName2I = document.getElementById("Player2Tf").value

    document.getElementById("TurnText").textContent = "Turno de " + PlayerName1I
    document.getElementById("PlayersName").textContent = PlayerName1I  + "(O) X " + PlayerName2I + "(X)";
    document.getElementById("Menu").style.display = "none"
}

Turn = true;
Board = new Array(9);


function showConfig () {
    document.getElementById("Menu").style.display = "flex"
    gameEnd = true;
    Clear()
}

let cc = 0;
function verifyWin() {
    var arr1 = [[1,2,3], [4,5,6], [7,8,9],[1,5,9], [3,5,7], [1,4,7], [2,5,8],[3,6,9]]
    var end = false;
    for (const c of  arr1) {
        var a = 0;
        var aa = 0;
        for (const d of c) {
            if (Board[d] == "X"){
                if (++a > 2) {
                    alert("Ganhou Jogador " + PlayerName1I);
                    end = true;
                }
            }
            if (Board[d] == "O"){
                if (++aa > 2) {
                    alert("Ganhou Jogador " + PlayerName2I);
                    end = true;
                }
            }
        }
    }
    cc++;
    if (cc > 9) {
        alert("Velha! Empate");
        end = true;
    }
    if (end) {
        document.getElementById("TurnText").textContent = "Fim de Jogo";
        end = false;
        cc = 0;
        return true;
    }
    return false;
}
gameEnd = false;
function Place(a) {
    let buttonText =  document.getElementById(a).textContent
    if (buttonText == "" && !gameEnd) {
        Board[a] = Turn ? "X" : "O";
        document.getElementById(a).textContent = Turn ? "X" : "O";
        document.getElementById("TurnText").textContent = !Turn ? "Turno de " + PlayerName1I : "Turno de " + PlayerName2I;
        Turn ? Turn = false : Turn = true;
    }
    gameEnd = verifyWin();
}

function Clear() {
    for (let a = 1; a <= 9; a++) document.getElementById(a).textContent = "";
    for (let a = 1; a <= 10; a++) Board[a] = "";
    document.getElementById("TurnText").textContent = "Turno de O";
    Turn = false;
}