/* ==========================================================
   Change Password Feature (Logged-In Student Only)
   Verifies current password, validates new password match,
   and updates localStorage + sessionStorage.
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {
    let student = requireStudentSession();
    if (!student) return;

    document.getElementById("headerStudentName").textContent = "Student: " + student.name;
    document.getElementById("headerStudentRoll").textContent = "Roll No: " + student.roll;

    const currentInput = document.getElementById("cpCurrent");
    const newInput = document.getElementById("cpNew");
    const confirmInput = document.getElementById("cpConfirm");
    const strengthEl = document.getElementById("cpStrength");
    const errorBox = document.getElementById("cpError");
    const successBox = document.getElementById("cpSuccess");

    attachPasswordToggle("toggleCpCurrent", "cpCurrent");
    attachPasswordToggle("toggleCpNew", "cpNew");
    attachPasswordToggle("toggleCpConfirm", "cpConfirm");

    newInput.addEventListener("input", function () {
        const res = evaluatePasswordStrength(newInput.value);
        strengthEl.textContent = res.label;
        strengthEl.className = "strength-text " + res.className;
    });

    document.getElementById("changePassBtn").addEventListener("click", function () {
        errorBox.style.display = "none";
        successBox.style.display = "none";

        const currentPass = currentInput.value;
        const newPass = newInput.value;
        const confirmPass = confirmInput.value;

        if (currentPass === "" || newPass === "" || confirmPass === "") {
            errorBox.textContent = "Please fill in all password fields.";
            errorBox.style.display = "block";
            return;
        }

        if (currentPass !== student.password) {
            errorBox.textContent = "Current password is incorrect.";
            errorBox.style.display = "block";
            return;
        }

        if (newPass.length < 5) {
            errorBox.textContent = "New password must be at least 5 characters long.";
            errorBox.style.display = "block";
            return;
        }

        if (newPass === currentPass) {
            errorBox.textContent = "New password must be different from your current password.";
            errorBox.style.display = "block";
            return;
        }

        if (newPass !== confirmPass) {
            errorBox.textContent = "New password and Confirm password do not match.";
            errorBox.style.display = "block";
            return;
        }

        const students = getStudents();
        const idx = students.findIndex(s => s.roll.toLowerCase() === student.roll.toLowerCase());
        if (idx === -1) return;

        students[idx].password = newPass;
        saveStudents(students);
        student = students[idx];
        setLoggedInStudent(student);

        currentInput.value = "";
        newInput.value = "";
        confirmInput.value = "";
        strengthEl.textContent = "";

        successBox.textContent = "Your password has been changed successfully!";
        successBox.style.display = "block";
    });

    setupPortalLogout();
});
