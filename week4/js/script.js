
document.addEventListener("DOMContentLoaded", function () {


    // =====================================
    // 1. SPLASH SCREEN
    // =====================================

    const splashScreen =
        document.getElementById("splashScreen");

    if (splashScreen) {

        setTimeout(function () {

            splashScreen.classList.add("hide");

            setTimeout(function () {

                splashScreen.remove();

            }, 700);

        }, 3500);

    }


    // =====================================
    // 2. SHOW / HIDE PASSWORD
    // =====================================

    const togglePassword =
        document.getElementById("togglePassword");

    const password =
        document.getElementById("password");

    if (togglePassword && password) {

        togglePassword.addEventListener("click", function () {

            if (password.type === "password") {

                password.type = "text";

                togglePassword.textContent = "Hide";

            } else {

                password.type = "password";

                togglePassword.textContent = "Show";

            }

        });

    }


    // =====================================
    // 3. LOGIN VALIDATION
    // =====================================

    const loginForm =
        document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const username =
                document.getElementById("username").value.trim();

            const userPassword =
                document.getElementById("password").value;

            const message =
                document.getElementById("loginMessage");


            // DEMONSTRATION ACCOUNT

            const validUsername = "student";

            const validPassword = "TNHS2026";


            if (
                username === validUsername &&
                userPassword === validPassword
            ) {

                sessionStorage.setItem(
                    "tnhsLoggedIn",
                    "true"
                );

                message.style.color = "green";

                message.textContent =
                    "Login successful! Redirecting...";

                setTimeout(function () {

                    window.location.href = "Dashboard.html";

                }, 1000);

            } else {

                message.style.color = "red";

                message.textContent =
                    "Invalid username or password. Please try again.";

            }

        });

    }


    // =====================================
    // 4. PROTECT DASHBOARD
    // =====================================

    const protectedPages = [
        "Dashboard.html"
    ];

    const currentPage =
        window.location.pathname.split("/").pop();

    if (
        protectedPages.includes(currentPage) &&
        sessionStorage.getItem("tnhsLoggedIn") !== "true"
    ) {

        window.location.replace("HomePage.html");

        return;

    }


    // =====================================
    // 5. LOGOUT
    // =====================================

    const logoutBtn =
        document.getElementById("logoutBtn");

    if (logoutBtn) {

        logoutBtn.addEventListener("click", function (event) {

            event.preventDefault();

            sessionStorage.removeItem("tnhsLoggedIn");

            window.location.href = "HomePage.html";

        });

    }


    // =====================================
    // 6. CONTACT FORM
    // =====================================

    const contactForm =
        document.getElementById("contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const message =
                document.getElementById("contactMessage");

            message.textContent =
                "Thank you for contacting us! This is a demo form. Your message has not been sent.";

            contactForm.reset();

        });

    }


});
