

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const user = document.getElementById("user").value;
        const pass = document.getElementById("pass").value;

        if (user === "233014214" && pass === "tar1Qul") {
            alert("Login successful");
            localStorage.setItem("isLoggedIn", "true");
            window.location.replace("home.html");
        } else {
            alert("Invalid credentials! Please try again.");
        }
    });
}