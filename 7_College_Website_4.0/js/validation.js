/* ==========================================================
   Admission Form Client-Side Validation (Works with PHP POST)
   Prevents submit only when errors exist; otherwise submits
   to process_admission.php for server-side validation & MySQL insert.
   ========================================================== */

const admissionForm = document.getElementById("admissionForm");
const courseSelect = document.getElementById("course");
const courseNote = document.getElementById("courseNote");
const addressInput = document.getElementById("address");
const addressCounter = document.getElementById("addressCounter");

if (addressInput && addressCounter) {
    addressInput.addEventListener("input", function () {
        addressCounter.textContent = addressInput.value.length + " / 200 characters";
    });
}

if (courseSelect && courseNote) {
    courseSelect.addEventListener("change", function () {
        courseNote.textContent = courseSelect.value !== ""
            ? "Selected Program: B.E. in " + courseSelect.value
            : "";
    });
}

if (admissionForm) {
    admissionForm.addEventListener("submit", function (event) {
        const fullname = document.getElementById("fullname").value.trim();
        const rollNumber = document.getElementById("roll_number").value.trim();
        const email = document.getElementById("email").value.trim();
        const mobile = document.getElementById("mobile").value.trim();
        const gender = document.querySelector('input[name="gender"]:checked');
        const course = document.getElementById("course").value;
        const errorBox = document.getElementById("formError");

        errorBox.style.display = "none";

        const errors = [];
        if (fullname.length < 2) errors.push("Full Name is required (at least 2 characters).");
        if (rollNumber === "") errors.push("Roll Number is required.");

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === "" || !emailPattern.test(email)) {
            errors.push("Please enter a valid Email address.");
        }

        const mobilePattern = /^[0-9]{10}$/;
        if (!mobilePattern.test(mobile)) {
            errors.push("Mobile Number must contain exactly 10 digits.");
        }

        if (!gender) errors.push("Please select your Gender.");
        if (course === "") errors.push("Please select a Course.");

        if (errors.length > 0) {
            event.preventDefault();
            errorBox.innerHTML = "<b>Please fix the following errors:</b><ul><li>" +
                errors.join("</li><li>") + "</li></ul>";
            errorBox.style.display = "block";
        }
    });

    admissionForm.addEventListener("reset", function () {
        document.getElementById("formError").style.display = "none";
        if (courseNote) courseNote.textContent = "";
        if (addressCounter) addressCounter.textContent = "0 / 200 characters";
    });
}
