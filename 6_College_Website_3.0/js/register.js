/* ==========================================================
   Student Registration System
   Validates fields live & on submit, checks password strength,
   prevents duplicate email/roll number, saves to localStorage.
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {
    const nameInput = document.getElementById("regName");
    const rollInput = document.getElementById("regRoll");
    const emailInput = document.getElementById("regEmail");
    const mobileInput = document.getElementById("regMobile");
    const branchInput = document.getElementById("regBranch");
    const semesterInput = document.getElementById("regSemester");
    const passwordInput = document.getElementById("regPassword");
    const confirmInput = document.getElementById("regConfirmPassword");

    const nameCount = document.getElementById("regNameCount");
    const strengthEl = document.getElementById("regPasswordStrength");
    const formError = document.getElementById("regFormError");
    const formSuccess = document.getElementById("regFormSuccess");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobileRegex = /^[0-9]{10}$/;

    attachPasswordToggle("toggleRegPass", "regPassword");
    attachPasswordToggle("toggleRegConfirm", "regConfirmPassword");

    // Live character counter & validation for Full Name
    nameInput.addEventListener("input", function () {
        const len = nameInput.value.length;
        nameCount.textContent = len + " / 50 characters";
        document.getElementById("errRegName").textContent =
            nameInput.value.trim().length < 2 ? "Enter at least 2 characters." : "";
    });

    // Live validation for Roll Number
    rollInput.addEventListener("input", function () {
        document.getElementById("errRegRoll").textContent =
            rollInput.value.trim() === "" ? "Roll Number is required." : "";
    });

    // Live validation for Email
    emailInput.addEventListener("input", function () {
        const val = emailInput.value.trim();
        document.getElementById("errRegEmail").textContent =
            val !== "" && !emailRegex.test(val) ? "Enter a valid email address." : "";
    });

    // Live validation for Mobile
    mobileInput.addEventListener("input", function () {
        const val = mobileInput.value.trim();
        document.getElementById("errRegMobile").textContent =
            val !== "" && !mobileRegex.test(val) ? "Mobile number must be exactly 10 digits." : "";
    });

    // Live Password Strength Indicator + match check
    passwordInput.addEventListener("input", function () {
        const result = evaluatePasswordStrength(passwordInput.value);
        strengthEl.textContent = result.label;
        strengthEl.className = "strength-text " + result.className;

        if (confirmInput.value !== "") {
            document.getElementById("errRegConfirm").textContent =
                confirmInput.value !== passwordInput.value ? "Passwords do not match." : "";
        }
    });

    confirmInput.addEventListener("input", function () {
        document.getElementById("errRegConfirm").textContent =
            confirmInput.value !== passwordInput.value ? "Passwords do not match." : "";
    });

    // Register button click
    document.getElementById("registerBtn").addEventListener("click", function () {
        formError.style.display = "none";
        formSuccess.style.display = "none";

        const name = nameInput.value.trim();
        const roll = rollInput.value.trim().toUpperCase();
        const email = emailInput.value.trim().toLowerCase();
        const mobile = mobileInput.value.trim();
        const branch = branchInput.value;
        const semester = semesterInput.value;
        const genderEl = document.querySelector('input[name="regGender"]:checked');
        const password = passwordInput.value;
        const confirmPassword = confirmInput.value;

        const errors = [];

        if (name.length < 2) errors.push("Full Name is required (minimum 2 characters).");
        if (roll === "") errors.push("Roll Number is required.");
        if (!emailRegex.test(email)) errors.push("Please enter a valid Email Address.");
        if (!mobileRegex.test(mobile)) errors.push("Mobile Number must be exactly 10 digits.");
        if (branch === "") errors.push("Please select your Branch.");
        if (semester === "") errors.push("Please select your Semester.");
        if (!genderEl) errors.push("Please select your Gender.");
        if (password.length < 5) errors.push("Password must be at least 5 characters long.");
        if (password !== confirmPassword) errors.push("Password and Confirm Password do not match.");

        if (errors.length > 0) {
            formError.innerHTML = "<b>Please fix the following:</b><ul><li>" + errors.join("</li><li>") + "</li></ul>";
            formError.style.display = "block";
            return;
        }

        // Duplicate check using Array.filter / find
        const students = getStudents();
        const duplicateEmail = students.filter(s => s.email.toLowerCase() === email);
        const duplicateRoll = students.find(s => s.roll.toLowerCase() === roll.toLowerCase());

        if (duplicateRoll) {
            formError.textContent = "A student with Roll Number " + roll + " is already registered.";
            formError.style.display = "block";
            return;
        }

        if (duplicateEmail.length > 0) {
            formError.textContent = "An account with Email " + email + " is already registered.";
            formError.style.display = "block";
            return;
        }

        const newStudent = {
            roll: roll,
            password: password,
            name: name,
            email: email,
            mobile: mobile,
            branch: branch,
            semester: semester,
            gender: genderEl.value,
            courses: 5,
            avgMarks: "0%",
            sgpa: "N/A",
            attendance: "100%"
        };

        students.push(newStudent);
        saveStudents(students);

        formSuccess.innerHTML =
            "<b>Registration Successful!</b> Welcome, " + name + " (" + roll + "). " +
            'You can now <a href="studentlogin.html" style="color:#1a4d8c; font-weight:bold;">Login to Student Portal</a>.';
        formSuccess.style.display = "block";

        // Reset form fields
        document.getElementById("registerForm").reset();
        nameCount.textContent = "0 / 50 characters";
        strengthEl.textContent = "";
    });
});
