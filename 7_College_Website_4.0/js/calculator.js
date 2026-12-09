/* ==========================================================
   Student Marks Calculator (5 Subjects)
   Validates 0-100 range, calculates Total, Percentage, and Grade
   ========================================================== */

document.getElementById("calcBtn").addEventListener("click", function () {
    const subjectIds = ["sub1", "sub2", "sub3", "sub4", "sub5"];
    const errorBox = document.getElementById("calcError");
    const resultBox = document.getElementById("calcResult");

    errorBox.style.display = "none";
    resultBox.style.display = "none";

    let total = 0;

    for (let i = 0; i < subjectIds.length; i++) {
        const rawValue = document.getElementById(subjectIds[i]).value.trim();
        if (rawValue === "") {
            errorBox.textContent = "Please enter marks for all 5 subjects.";
            errorBox.style.display = "block";
            return;
        }

        const mark = Number(rawValue);
        if (isNaN(mark) || mark < 0 || mark > 100) {
            errorBox.textContent = "Marks must be a valid number between 0 and 100.";
            errorBox.style.display = "block";
            return;
        }

        total += mark;
    }

    const percentage = (total / 500) * 100;
    let grade = "";

    if (percentage >= 90) {
        grade = "A+ (Outstanding)";
    } else if (percentage >= 80) {
        grade = "A (Excellent)";
    } else if (percentage >= 70) {
        grade = "B (Very Good)";
    } else if (percentage >= 60) {
        grade = "C (Good)";
    } else if (percentage >= 40) {
        grade = "D (Pass)";
    } else {
        grade = "F (Fail)";
    }

    resultBox.innerHTML =
        "<b>Total Marks:</b> " + total + " / 500<br>" +
        "<b>Percentage:</b> " + percentage.toFixed(2) + "%<br>" +
        "<b>Grade:</b> " + grade;
    resultBox.style.display = "block";
});

document.getElementById("calcResetBtn").addEventListener("click", function () {
    const inputs = document.querySelectorAll(".mark-input");
    inputs.forEach(input => input.value = "");
    document.getElementById("calcError").style.display = "none";
    document.getElementById("calcResult").style.display = "none";
});
