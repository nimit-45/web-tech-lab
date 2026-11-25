

const students = [
    {
        roll: "22CSE101",
        password: "12345",
        name: "Nimit Sharma",
        branch: "Computer Science & Engineering",
        semester: "3rd",
        email: "nimit.sharma@gcetjammu.ac.in",
        courses: 5,
        avgMarks: "77.5%",
        sgpa: "8.0",
        attendance: "96%"
    },
    {
        roll: "22CSE102",
        password: "23456",
        name: "Riya Gupta",
        branch: "Computer Science & Engineering",
        semester: "3rd",
        email: "riya.gupta@gcetjammu.ac.in",
        courses: 5,
        avgMarks: "84.0%",
        sgpa: "8.6",
        attendance: "92%"
    },
    {
        roll: "22ECE103",
        password: "34567",
        name: "Kabir Singh",
        branch: "Electronics & Comm. Engineering",
        semester: "5th",
        email: "kabir.singh@gcetjammu.ac.in",
        courses: 6,
        avgMarks: "79.2%",
        sgpa: "8.1",
        attendance: "89%"
    }
];

document.getElementById("loginBtn").addEventListener("click", function () {
    const rollInput = document.getElementById("rollno").value.trim();
    const passwordInput = document.getElementById("password").value;
    const errorBox = document.getElementById("loginError");

    // Clear previous error
    errorBox.style.display = "none";
    errorBox.textContent = "";

    // Check empty fields
    if (rollInput === "" || passwordInput === "") {
        errorBox.textContent = "Please enter both Roll Number and Password.";
        errorBox.style.display = "block";
        return;
    }

    // Match credentials against predefined student records
    const student = students.find(
        s => s.roll.toLowerCase() === rollInput.toLowerCase() && s.password === passwordInput
    );

    if (student) {
        sessionStorage.setItem("loggedInStudent", JSON.stringify(student));
        window.location.href = "student-portal.html";
    } else {
        errorBox.textContent = "Invalid Roll Number or Password. Please try again.";
        errorBox.style.display = "block";
    }
});
