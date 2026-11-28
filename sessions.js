// Message for each status
const messages = {
    Accepted: "Your request is accepted. Join on time!",
    Pending: "Your request is pending. Please wait."
};

document.querySelectorAll("#sessionList article").forEach(function (card) {
    const button = card.querySelector("button");
    const status = card.innerText.split("Status:")[1].split("\n")[0].trim();
    const message = document.createElement("p");
    card.appendChild(message);

    button.onclick = function () {
        message.textContent = messages[status];
    };
});