/* ==========================================================
   Student Profile Management
   Displays student details, toggles Edit Profile form,
   validates & saves updates to localStorage + sessionStorage,
   and refreshes displayed profile live without page reload.
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {
    let student = requireStudentSession();
    if (!student) return;

    const editBtn = document.getElementById("editProfileBtn");
    const cancelBtn = document.getElementById("cancelEditBtn");
    const saveBtn = document.getElementById("saveProfileBtn");
    const editFormBox = document.getElementById("editProfileBox");

    const editName = document.getElementById("editName");
    const editEmail = document.getElementById("editEmail");
    const editMobile = document.getElementById("editMobile");
    const editNameCount = document.getElementById("editNameCount");
    const errorBox = document.getElementById("profileError");
    const successBox = document.getElementById("profileSuccess");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const mobileRegex = /^[0-9]{10}$/;

    function renderProfile(data) {
        document.getElementById("headerStudentName").textContent = "Student: " + data.name;
        document.getElementById("headerStudentRoll").textContent = "Roll No: " + data.roll;
        document.getElementById("profName").textContent = data.name;
        document.getElementById("profRoll").textContent = data.roll;
        document.getElementById("profEmail").textContent = data.email;
        document.getElementById("profMobile").textContent = data.mobile || "Not set";
        document.getElementById("profBranch").textContent = data.branch;
        document.getElementById("profSemester").textContent = data.semester;
        document.getElementById("profGender").textContent = data.gender || "Not set";
    }

    renderProfile(student);

    editName.addEventListener("input", function () {
        editNameCount.textContent = editName.value.length + " / 50 characters";
    });

    editBtn.addEventListener("click", function () {
        errorBox.style.display = "none";
        successBox.style.display = "none";

        editName.value = student.name;
        editEmail.value = student.email;
        editMobile.value = student.mobile || "";
        editNameCount.textContent = editName.value.length + " / 50 characters";
        editFormBox.style.display = "block";
    });

    cancelBtn.addEventListener("click", function () {
        editFormBox.style.display = "none";
        errorBox.style.display = "none";
    });

    saveBtn.addEventListener("click", function () {
        errorBox.style.display = "none";
        successBox.style.display = "none";

        const newName = editName.value.trim();
        const newEmail = editEmail.value.trim().toLowerCase();
        const newMobile = editMobile.value.trim();

        const errors = [];
        if (newName.length < 2) errors.push("Full Name must be at least 2 characters.");
        if (!emailRegex.test(newEmail)) errors.push("Please enter a valid Email Address.");
        if (!mobileRegex.test(newMobile)) errors.push("Mobile Number must be exactly 10 digits.");

        if (errors.length > 0) {
            errorBox.innerHTML = "<b>Please fix the following:</b><ul><li>" + errors.join("</li><li>") + "</li></ul>";
            errorBox.style.display = "block";
            return;
        }

        const students = getStudents();
        const duplicateEmail = students.find(
            s => s.email.toLowerCase() === newEmail && s.roll.toLowerCase() !== student.roll.toLowerCase()
        );
        if (duplicateEmail) {
            errorBox.textContent = "This email is already used by another student.";
            errorBox.style.display = "block";
            return;
        }

        const idx = students.findIndex(s => s.roll.toLowerCase() === student.roll.toLowerCase());
        if (idx === -1) return;

        students[idx].name = newName;
        students[idx].email = newEmail;
        students[idx].mobile = newMobile;

        saveStudents(students);
        student = students[idx];
        setLoggedInStudent(student);

        // Refresh UI immediately without reloading page
        renderProfile(student);
        editFormBox.style.display = "none";
        successBox.textContent = "Profile updated successfully!";
        successBox.style.display = "block";
    });

    setupPortalLogout();
});
