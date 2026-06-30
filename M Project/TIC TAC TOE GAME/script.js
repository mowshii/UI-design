let current = "X";
let board = Array(9).fill("");

function load() {
    let grid = document.getElementById("grid");
    grid.innerHTML = "";

    board.forEach((val, i) => {
        grid.innerHTML += `<div class="cell" onclick="move(${i})">${val}</div>`;
    });
}

function move(i) {
    if (board[i] !== "") return;

    board[i] = current;
    current = current === "X" ? "O" : "X";

    load();
}

function reset() {
    board = Array(9).fill("");
    load();
}

load();