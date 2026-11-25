

const admissionForm = document.getElementById("admissionForm");
const courseSelect = document.getElementById("course");
const courseNote = document.getElementById("courseNote");

if (courseSelect && courseNote) {
    courseSelect.addEventListener("change", function () {
        if (courseSelect.value !== "") {
            const selectedText = courseSelect.options[courseSelect.selectedIndex].text;
            courseNote.textContent = "Selected Program: B.E. in " + selectedText;
        } else {
            courseNote.textContent = "";
        }
    });
}

if (admissionForm) {
    admissionForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const fullname = document.getElementById("fullname").value.trim();
        const email = document.getElementById("email").value.trim();
        const mobile = document.getElementById("mobile").value.trim();
        const dob = document.getElementById("dob").value;
        const gender = document.querySelector('input[name="gender"]:checked');
        const course = document.getElementById("course").value;
        const address = document.getElementById("address").value.trim();

        const errorBox = document.getElementById("formError");
        const successBox = document.getElementById("formSuccess");

        errorBox.style.display = "none";
        successBox.style.display = "none";

        const errors = [];

        if (fullname === "") {
            errors.push("Full Name is required.");
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === "" || !emailPattern.test(email)) {
            errors.push("Please enter a valid Email address.");
        }

        const mobilePattern = /^[0-9]{10}$/;
        if (!mobilePattern.test(mobile)) {
            errors.push("Mobile Number must contain exactly 10 digits.");
        }

        if (dob === "") {
            errors.push("Date of Birth is required.");
        }

        if (!gender) {
            errors.push("Please select your Gender.");
        }

        if (course === "") {
            errors.push("Please select a Course.");
        }

        if (address === "") {
            errors.push("Address is required.");
        }

        if (errors.length > 0) {
            errorBox.innerHTML = "<b>Please fix the following errors:</b><ul><li>" +
                errors.join("</li><li>") + "</li></ul>";
            errorBox.style.display = "block";
            return;
        }

        successBox.innerHTML =
            "<b>Application Submitted Successfully!</b> Thank you, " + fullname +
            ". Your admission details for " + courseSelect.options[courseSelect.selectedIndex].text +
            " have been recorded.";
        successBox.style.display = "block";
    });

    // Clear messages on Reset
    admissionForm.addEventListener("reset", function () {
        document.getElementById("formError").style.display = "none";
        document.getElementById("formSuccess").style.display = "none";
        if (courseNote) {
            courseNote.textContent = "";
        }
    });
}
