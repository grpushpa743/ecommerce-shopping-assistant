function sendMessage() {
    const input = document.getElementById("userInput");
    const message = input.value;

    if (message.trim() === "") {
        return;
    }

    alert("You asked: " + message);

    input.value = "";
}