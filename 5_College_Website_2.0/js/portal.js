
document.addEventListener("DOMContentLoaded", function () {
    const storedData = sessionStorage.getItem("loggedInStudent");

    // Redirect to login page if no active session exists
    if (!storedData) {
        alert("Please log in first to access the Student Portal.");
        window.location.href = "studentlogin.html";
        return;
    }

    const student = JSON.parse(storedData);

    // Populate header & welcome message dynamically
    document.getElementById("headerStudentName").textContent = "Student: " + student.name;
    document.getElementById("headerStudentRoll").textContent = "Roll No: " + student.roll;
    document.getElementById("welcomeHeading").textContent = "Welcome, " + student.name + "!";

    // Populate stats
    document.getElementById("statCourses").textContent = student.courses;
    document.getElementById("statAvgMarks").textContent = student.avgMarks;
    document.getElementById("statSgpa").textContent = student.sgpa;
    document.getElementById("statAttendance").textContent = student.attendance;

    // Populate personal info card
    document.getElementById("infoName").textContent = student.name;
    document.getElementById("infoRoll").textContent = student.roll;
    document.getElementById("infoBranch").textContent = student.branch;
    document.getElementById("infoSemester").textContent = student.semester;
    document.getElementById("infoEmail").textContent = student.email;

    // Demonstrate difference between sessionStorage and localStorage (updates live on theme toggle)
    function updateStorageStatus() {
        const storageDemo = document.getElementById("storageStatus");
        if (storageDemo) {
            const themePref = localStorage.getItem("theme") || "light";
            storageDemo.innerHTML =
                "<b>sessionStorage:</b> Active login session for <b>" + student.roll +
                "</b> (clears when tab closes or on logout).<br>" +
                "<b>localStorage:</b> Saved theme preference is <b>" + themePref +
                "</b> (persists even after closing the browser).";
        }
    }

    updateStorageStatus();

    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
        themeBtn.addEventListener("click", function () {
            setTimeout(updateStorageStatus, 0);
        });
    }

    // Logout button with confirmation prompt
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function (event) {
            event.preventDefault();
            const confirmed = confirm("Are you sure you want to log out?");
            if (confirmed) {
                sessionStorage.removeItem("loggedInStudent");
                window.location.href = "studentlogin.html";
            }
        });
    }
});
