/* ==========================================================
   Student-Specific Portal Logic
   Checks sessionStorage, populates DOM, shows welcome notification,
   updates Storage Info live, and handles logout confirmation.
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {
    const student = requireStudentSession();
    if (!student) return;

    // Populate header & welcome message dynamically
    document.getElementById("headerStudentName").textContent = "Student: " + student.name;
    document.getElementById("headerStudentRoll").textContent = "Roll No: " + student.roll;
    document.getElementById("welcomeHeading").textContent = "Welcome, " + student.name + "!";

    // Welcome notification banner after fresh login
    const welcomeBanner = document.getElementById("welcomeBanner");
    const welcomeBannerText = document.getElementById("welcomeBannerText");
    const dismissWelcomeBtn = document.getElementById("dismissWelcomeBtn");

    if (sessionStorage.getItem("justLoggedIn") === "true" && welcomeBanner) {
        welcomeBannerText.textContent = "Welcome back, " + student.name + "! You are logged in as " + student.roll + ".";
        welcomeBanner.classList.add("show");
        sessionStorage.removeItem("justLoggedIn");
    }

    if (dismissWelcomeBtn && welcomeBanner) {
        dismissWelcomeBtn.addEventListener("click", function () {
            welcomeBanner.classList.remove("show");
        });
    }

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
    document.getElementById("infoMobile").textContent = student.mobile || "Not set";

    // Storage Info (updates live when Dark Mode is toggled)
    function updateStorageStatus() {
        const storageDemo = document.getElementById("storageStatus");
        if (storageDemo) {
            const themePref = localStorage.getItem("theme") || "light";
            const totalAccounts = getStudents().length;
            storageDemo.innerHTML =
                "<b>sessionStorage:</b> Active login session for <b>" + student.roll +
                "</b> (clears when tab closes or on logout).<br>" +
                "<b>localStorage:</b> Saved theme is <b>" + themePref +
                "</b> and <b>" + totalAccounts + "</b> student records are stored persistently.";
        }
    }

    updateStorageStatus();

    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
        themeBtn.addEventListener("click", function () {
            setTimeout(updateStorageStatus, 0);
        });
    }

    setupPortalLogout();
});
