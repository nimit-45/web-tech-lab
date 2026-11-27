/* ==========================================================
   Shared Student Storage & Auth Helpers (Classroom Demo)
   localStorage: registeredStudents, theme, rememberedUser
   sessionStorage: loggedInStudent, justLoggedIn
   ========================================================== */

const STUDENTS_KEY = "registeredStudents";
const SESSION_KEY = "loggedInStudent";

const defaultStudents = [
    {
        roll: "22CSE101",
        password: "12345",
        name: "Nimit Sharma",
        email: "nimit.sharma@gcetjammu.ac.in",
        mobile: "9876543210",
        branch: "Computer Science & Engineering",
        semester: "3rd",
        gender: "Male",
        courses: 5,
        avgMarks: "77.5%",
        sgpa: "8.0",
        attendance: "96%"
    },
    {
        roll: "22CSE102",
        password: "23456",
        name: "Riya Gupta",
        email: "riya.gupta@gcetjammu.ac.in",
        mobile: "9876501234",
        branch: "Computer Science & Engineering",
        semester: "3rd",
        gender: "Female",
        courses: 5,
        avgMarks: "84.0%",
        sgpa: "8.6",
        attendance: "92%"
    },
    {
        roll: "22ECE103",
        password: "34567",
        name: "Kabir Singh",
        email: "kabir.singh@gcetjammu.ac.in",
        mobile: "9876512345",
        branch: "Electronics & Comm. Engineering",
        semester: "5th",
        gender: "Male",
        courses: 6,
        avgMarks: "79.2%",
        sgpa: "8.1",
        attendance: "89%"
    }
];

function getStudents() {
    const raw = localStorage.getItem(STUDENTS_KEY);
    if (!raw) {
        localStorage.setItem(STUDENTS_KEY, JSON.stringify(defaultStudents));
        return defaultStudents.slice();
    }
    try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultStudents.slice();
    } catch (e) {
        localStorage.setItem(STUDENTS_KEY, JSON.stringify(defaultStudents));
        return defaultStudents.slice();
    }
}

function saveStudents(studentsArray) {
    localStorage.setItem(STUDENTS_KEY, JSON.stringify(studentsArray));
}

function getLoggedInStudent() {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    try {
        return JSON.parse(raw);
    } catch (e) {
        return null;
    }
}

function setLoggedInStudent(student) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(student));
}

function requireStudentSession() {
    const student = getLoggedInStudent();
    if (!student) {
        alert("Access denied. Please log in first.");
        window.location.href = "studentlogin.html";
        return null;
    }
    // Sync with latest record from localStorage if available
    const students = getStudents();
    const fresh = students.find(s => s.roll.toLowerCase() === student.roll.toLowerCase());
    if (!fresh) {
        sessionStorage.removeItem(SESSION_KEY);
        window.location.href = "studentlogin.html";
        return null;
    }
    setLoggedInStudent(fresh);
    return fresh;
}

function evaluatePasswordStrength(password) {
    if (!password) {
        return { label: "", className: "" };
    }
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) {
        return { label: "Password Strength: Weak", className: "strength-weak" };
    } else if (score <= 3) {
        return { label: "Password Strength: Medium", className: "strength-medium" };
    } else {
        return { label: "Password Strength: Strong", className: "strength-strong" };
    }
}

function attachPasswordToggle(buttonId, inputId) {
    const btn = document.getElementById(buttonId);
    const input = document.getElementById(inputId);
    if (btn && input) {
        btn.addEventListener("click", function () {
            if (input.type === "password") {
                input.type = "text";
                btn.textContent = "Hide";
            } else {
                input.type = "password";
                btn.textContent = "Show";
            }
        });
    }
}

function setupPortalLogout() {
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function (event) {
            event.preventDefault();
            if (confirm("Are you sure you want to log out?")) {
                sessionStorage.removeItem(SESSION_KEY);
                sessionStorage.removeItem("justLoggedIn");
                window.location.href = "studentlogin.html";
            }
        });
    }
}
