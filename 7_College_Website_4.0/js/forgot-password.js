/* ==========================================================
   Forgot Password Feature (Simulated Client-Side Reset)
   Verifies email in localStorage, validates & updates password.
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {
    const emailInput = document.getElementById("fpEmail");
    const verifyBtn = document.getElementById("verifyEmailBtn");
    const resetStep = document.getElementById("resetPasswordStep");
    const newPassInput = document.getElementById("fpNewPassword");
    const confirmPassInput = document.getElementById("fpConfirmPassword");
    const strengthEl = document.getElementById("fpStrength");
    const updateBtn = document.getElementById("updatePasswordBtn");
    const errorBox = document.getElementById("fpError");
    const successBox = document.getElementById("fpSuccess");

    let verifiedEmail = "";

    attachPasswordToggle("toggleFpNew", "fpNewPassword");
    attachPasswordToggle("toggleFpConfirm", "fpConfirmPassword");

    newPassInput.addEventListener("input", function () {
        const res = evaluatePasswordStrength(newPassInput.value);
        strengthEl.textContent = res.label;
        strengthEl.className = "strength-text " + res.className;
    });

    verifyBtn.addEventListener("click", function () {
        const email = emailInput.value.trim().toLowerCase();
        errorBox.style.display = "none";
        successBox.style.display = "none";

        if (email === "") {
            errorBox.textContent = "Please enter your registered email address.";
            errorBox.style.display = "block";
            return;
        }

        const students = getStudents();
        const found = students.find(s => s.email.toLowerCase() === email);

        if (!found) {
            resetStep.style.display = "none";
            errorBox.textContent = "No student account found with this email address.";
            errorBox.style.display = "block";
            return;
        }

        verifiedEmail = found.email;
        resetStep.style.display = "block";
        successBox.textContent = "Email verified for " + found.name + " (" + found.roll + "). Enter your new password below.";
        successBox.style.display = "block";
    });

    updateBtn.addEventListener("click", function () {
        const newPass = newPassInput.value;
        const confirmPass = confirmPassInput.value;

        errorBox.style.display = "none";
        successBox.style.display = "none";

        if (newPass.length < 5) {
            errorBox.textContent = "New password must be at least 5 characters long.";
            errorBox.style.display = "block";
            return;
        }

        if (newPass !== confirmPass) {
            errorBox.textContent = "New password and Confirm password do not match.";
            errorBox.style.display = "block";
            return;
        }

        const students = getStudents();
        const idx = students.findIndex(s => s.email.toLowerCase() === verifiedEmail.toLowerCase());
        if (idx === -1) {
            errorBox.textContent = "Student record could not be updated.";
            errorBox.style.display = "block";
            return;
        }

        students[idx].password = newPass;
        saveStudents(students);

        newPassInput.value = "";
        confirmPassInput.value = "";
        strengthEl.textContent = "";
        resetStep.style.display = "none";

        successBox.innerHTML =
            '<b>Password Reset Successful!</b> You can now <a href="studentlogin.html" style="color:#1a4d8c; font-weight:bold;">Login with your new password</a>.';
        successBox.style.display = "block";
    });
});
