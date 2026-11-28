const form = document.getElementById("registerForm");

// Runs only after the HTML checks pass
form.onsubmit = function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm").value;

    if (name.length < 3) {
        alert("Name must have at least 3 letters.");
    } else if (password !== confirmPassword) {
        alert("Passwords do not match.");
    } else {
        alert("Account created successfully!");
    }
};

