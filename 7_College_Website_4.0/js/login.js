/* ==========================================================
   Advanced Student Login System
   Login via Roll Number OR Email, Show/Hide Password,
   Remember Me (localStorage), Failed Attempt Counter,
   and Session Storage redirect to student-portal.html.
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {
    const identifierInput = document.getElementById("loginIdentifier");
    const passwordInput = document.getElementById("password");
    const rememberCheckbox = document.getElementById("rememberMe");
    const loginBtn = document.getElementById("loginBtn");
    const errorBox = document.getElementById("loginError");
    const successBox = document.getElementById("loginSuccess");
    const attemptInfo = document.getElementById("attemptInfo");

    attachPasswordToggle("toggleLoginPass", "password");

    // Restore Remember Me preference from localStorage
    const rememberedUser = localStorage.getItem("rememberedUser");
    if (rememberedUser) {
        identifierInput.value = rememberedUser;
        rememberCheckbox.checked = true;
    }

    let failedAttempts = 0;
    const maxAttempts = 3;

    loginBtn.addEventListener("click", function () {
        const identifier = identifierInput.value.trim();
        const password = passwordInput.value;

        errorBox.style.display = "none";
        successBox.style.display = "none";

        if (identifier === "" || password === "") {
            errorBox.textContent = "Please enter both Email / Roll Number and Password.";
            errorBox.style.display = "block";
            return;
        }

        const students = getStudents();
        const student = students.find(
            s =>
                (s.roll.toLowerCase() === identifier.toLowerCase() ||
                    s.email.toLowerCase() === identifier.toLowerCase()) &&
                s.password === password
        );

        if (student) {
            failedAttempts = 0;
            attemptInfo.textContent = "";

            if (rememberCheckbox.checked) {
                localStorage.setItem("rememberedUser", identifier);
            } else {
                localStorage.removeItem("rememberedUser");
            }

            setLoggedInStudent(student);
            sessionStorage.setItem("justLoggedIn", "true");

            successBox.textContent = "Login successful! Redirecting to your Student Portal...";
            successBox.style.display = "block";

            setTimeout(function () {
                window.location.href = "student-portal.html";
            }, 600);
        } else {
            failedAttempts++;
            const remaining = maxAttempts - failedAttempts;

            if (remaining > 0) {
                errorBox.textContent = "Invalid Email / Roll Number or Password.";
                errorBox.style.display = "block";
                attemptInfo.textContent = "Remaining login attempts: " + remaining;
            } else {
                // Temporarily disable login button for 15 seconds
                errorBox.textContent = "Too many failed login attempts. Login is locked for 15 seconds.";
                errorBox.style.display = "block";
                loginBtn.disabled = true;

                let secondsLeft = 15;
                attemptInfo.textContent = "Try again in " + secondsLeft + " seconds...";

                const timer = setInterval(function () {
                    secondsLeft--;
                    if (secondsLeft > 0) {
                        attemptInfo.textContent = "Try again in " + secondsLeft + " seconds...";
                    } else {
                        clearInterval(timer);
                        failedAttempts = 0;
                        loginBtn.disabled = false;
                        attemptInfo.textContent = "You can try logging in again now.";
                    }
                }, 1000);
            }
        }
    });
});
