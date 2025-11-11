// Toggle functions
function showLogin() {
    document.getElementById("loginForm").classList.add("active");
    document.getElementById("signupForm").classList.remove("active");
    document.getElementById("loginTab").classList.add("active");
    document.getElementById("signupTab").classList.remove("active");
}

function showSignup() {
    document.getElementById("signupForm").classList.add("active");
    document.getElementById("loginForm").classList.remove("active");
    document.getElementById("signupTab").classList.add("active");
    document.getElementById("loginTab").classList.remove("active");
}

// Signup form handler
document.addEventListener("DOMContentLoaded", function () {
    const signupForm = document.getElementById("signupFormElement");
    const successMessage = document.getElementById("successMessage");

    if (signupForm) {
        signupForm.addEventListener("submit", function (event) {
            event.preventDefault(); // prevent form from submitting normally

            // You can add form validation logic here

            // Show success message
            signupForm.parentElement.style.display = "none"; // hide form
            successMessage.style.display = "block"; // show success
        });
    }
});
