let books = [];

function addBook() {
    let b = document.getElementById("book").value;
    books.push(b);
    document.getElementById("book").value = "";
    display();
}

function display() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    books.forEach((b, i) => {
        list.innerHTML += `<li>${b} <button onclick="remove(${i})">X</button></li>`;
    });
}

function remove(i) {
    books.splice(i, 1);
    display();
}

function searchBook() {
    let s = document.getElementById("search").value.toLowerCase();
    let list = document.getElementById("list");
    list.innerHTML = "";

    books.filter(b => b.toLowerCase().includes(s))
         .forEach((b, i) => {
            list.innerHTML += `<li>${b}</li>`;
         });
}