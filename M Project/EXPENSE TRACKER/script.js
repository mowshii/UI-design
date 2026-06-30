let data = [];

function add() {
    let desc = document.getElementById("desc").value;
    let amount = Number(document.getElementById("amount").value);

    data.push({ desc, amount });

    update();
}

function update() {
    let list = document.getElementById("list");
    let balance = 0;

    list.innerHTML = "";

    data.forEach(d => {
        balance += d.amount;
        list.innerHTML += `<li>${d.desc} : ${d.amount}</li>`;
    });

    document.getElementById("balance").innerText = "Balance: " + balance;
}