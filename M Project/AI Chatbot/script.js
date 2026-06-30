function send() {
    let input = document.getElementById("input");
    let chat = document.getElementById("chat");

    let text = input.value;
    if (text === "") return;

    chat.innerHTML += `<div class="msg user">${text}</div>`;

    let reply = getReply(text.toLowerCase());

    setTimeout(() => {
        chat.innerHTML += `<div class="msg bot">${reply}</div>`;
        chat.scrollTop = chat.scrollHeight;
    }, 500);

    input.value = "";
}

function getReply(text) {
    if (text.includes("hello")) return "Hi! 👋";
    if (text.includes("name")) return "I am your AI assistant.";
    if (text.includes("how are you")) return "I'm just code, but I'm doing great!";
    return "I don't understand that yet 🤖";
}