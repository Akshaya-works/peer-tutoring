const form = document.getElementById("tutorSearchForm");
const searchInput = document.getElementById("searchInput");
const tutors = document.querySelectorAll("main article");
const noResult = document.createElement("p");
tutors[0].before(noResult);

// Search by name
function filterTutors(event) {
    event.preventDefault();
    const search = searchInput.value.trim().toLowerCase();
    let count = 0;

    tutors.forEach(function (card) {
        const name = card.querySelector("h3").innerText.toLowerCase();
        const show = name.includes(search);

        card.hidden = !show;
        if (show) count++;
    });

    noResult.textContent = count ? "" : "No tutors found.";
}
form.addEventListener("input", filterTutors);
form.addEventListener("submit", filterTutors);

// Request Session
tutors.forEach(function (card) {
    const button = card.querySelector("button");
    button.onclick = function () {
        if (confirm("Send a session request?")) {
            button.textContent = "Requested";
            button.disabled = true;
        }
    };
});
