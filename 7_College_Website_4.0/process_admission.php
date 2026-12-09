<?php
require_once "db_connect.php";

// Helper function to sanitize input and prevent XSS
function clean_input($value) {
    return htmlspecialchars(trim($value), ENT_QUOTES, "UTF-8");
}

$errors = [];
$success = false;
$submitted = [];

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    // Receive and trim raw POST inputs
    $student_name = trim($_POST["student_name"] ?? "");
    $roll_number  = trim($_POST["roll_number"] ?? "");
    $email        = trim($_POST["email"] ?? "");
    $mobile       = trim($_POST["mobile"] ?? "");
    $course       = trim($_POST["course"] ?? "");
    $gender       = trim($_POST["gender"] ?? "");

    // Server-side validation
    if ($student_name === "" || strlen($student_name) < 2) {
        $errors[] = "Full Name is required (at least 2 characters).";
    }

    if ($roll_number === "") {
        $errors[] = "Roll Number is required.";
    }

    if ($email === "" || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = "Please enter a valid Email Address.";
    }

    if (!preg_match("/^[0-9]{10}$/", $mobile)) {
        $errors[] = "Mobile Number must contain exactly 10 digits.";
    }

    $allowed_courses = [
        "Computer Science Engineering",
        "Civil Engineering",
        "Electronics & Comm. Engineering",
        "Electrical Engineering",
        "Mechanical Engineering"
    ];
    if ($course === "" || !in_array($course, $allowed_courses, true)) {
        $errors[] = "Please select a valid Course.";
    }

    $allowed_genders = ["Male", "Female", "Other"];
    if ($gender === "" || !in_array($gender, $allowed_genders, true)) {
        $errors[] = "Please select your Gender.";
    }

    // Insert into MySQL using a Prepared Statement (prevents SQL Injection)
    if (empty($errors)) {
        $stmt = $conn->prepare(
            "INSERT INTO admissions (student_name, roll_number, email, mobile, course, gender) VALUES (?, ?, ?, ?, ?, ?)"
        );

        if ($stmt) {
            $stmt->bind_param("ssssss", $student_name, $roll_number, $email, $mobile, $course, $gender);

            if ($stmt->execute()) {
                $success = true;
                $submitted = [
                    "id"           => $stmt->insert_id,
                    "student_name" => clean_input($student_name),
                    "roll_number"  => clean_input($roll_number),
                    "email"        => clean_input($email),
                    "mobile"       => clean_input($mobile),
                    "course"       => clean_input($course),
                    "gender"       => clean_input($gender)
                ];
            } else {
                $errors[] = "Could not save admission record to database. Please try again.";
            }
            $stmt->close();
        } else {
            $errors[] = "Database query preparation failed.";
        }
    }
} else {
    $errors[] = "Invalid request method. Please submit the Admission Form first.";
}

$conn->close();
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admission Status - GCET Jammu</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="header">
        <div class="header-left">
            <img src="images/logo.jpg" alt="GCET Logo">
            <div class="header-titles">
                <h1>Govt. College of Engineering and Technology, Jammu</h1>
                <p>(Autonomous College)</p>
            </div>
        </div>
        <div class="header-actions">
            <button type="button" id="themeToggleBtn" class="theme-btn">Dark Mode</button>
            <a href="register.html" class="theme-btn" style="text-decoration: none;">Register</a>
            <a href="studentlogin.html" class="login-btn">Student Login</a>
        </div>
    </div>

    <div class="nav">
        <button type="button" id="menuToggleBtn" class="menu-toggle">☰ Menu</button>
        <div class="nav-links" id="navLinks">
            <a href="index.html">Home</a>
            <a href="about.html">About</a>
            <a href="faculty.html">Faculty</a>
            <a href="students.html">Students</a>
            <a href="gallery.html">Gallery</a>
            <a href="admission.html" class="active-link">Admission</a>
            <a href="admin_admissions.php">Admin Admissions</a>
            <a href="contact.html">Contact</a>
        </div>
    </div>

    <div class="container">
        <h2 style="color: #1a4d8c; text-align: center;">Admission Form Submission Status</h2>

        <?php if ($success): ?>
            <div class="msg-success" style="display: block; max-width: 650px; margin: 20px auto;">
                <b>Admission Submitted Successfully!</b> Your record has been saved to the database (Record ID: #<?php echo $submitted["id"]; ?>).
            </div>

            <div class="card-box" style="max-width: 650px; margin: 20px auto; background: #f9f9f9; padding: 20px; border: 1px solid #ccc; border-radius: 8px;">
                <h3 style="margin-top: 0; color: #1a4d8c;">Submitted Student Details</h3>
                <table>
                    <tr><th>Field</th><th>Details</th></tr>
                    <tr><td><b>Full Name</b></td><td><?php echo $submitted["student_name"]; ?></td></tr>
                    <tr><td><b>Roll Number</b></td><td><?php echo $submitted["roll_number"]; ?></td></tr>
                    <tr><td><b>Email</b></td><td><?php echo $submitted["email"]; ?></td></tr>
                    <tr><td><b>Mobile</b></td><td><?php echo $submitted["mobile"]; ?></td></tr>
                    <tr><td><b>Course</b></td><td><?php echo $submitted["course"]; ?></td></tr>
                    <tr><td><b>Gender</b></td><td><?php echo $submitted["gender"]; ?></td></tr>
                </table>

                <div style="text-align: center; margin-top: 20px; display: flex; justify-content: center; gap: 12px; flex-wrap: wrap;">
                    <a href="admission.html" class="info-btn" style="text-decoration: none;">Submit Another Application</a>
                    <a href="admin_admissions.php" class="login-btn" style="text-decoration: none; border: none;">View All Admissions (Admin)</a>
                </div>
            </div>
        <?php else: ?>
            <div class="msg-error" style="display: block; max-width: 650px; margin: 20px auto;">
                <b>Submission Failed. Please fix the following errors:</b>
                <ul>
                    <?php foreach ($errors as $err): ?>
                        <li><?php echo clean_input($err); ?></li>
                    <?php endforeach; ?>
                </ul>
            </div>

            <div style="text-align: center; margin-top: 20px;">
                <a href="admission.html" class="info-btn" style="text-decoration: none;">Go Back to Admission Form</a>
            </div>
        <?php endif; ?>
    </div>

    <div class="footer">
        <p>&copy; 2026 GCET Jammu. All Rights Reserved.</p>
        <p><b>Submitted by: Nimit Sharma</b></p>
    </div>

    <button type="button" id="backToTop">↑ Top</button>
    <script src="js/script.js"></script>
</body>
</html>
