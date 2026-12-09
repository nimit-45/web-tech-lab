<?php
require_once "db_connect.php";

function e($value) {
    return htmlspecialchars((string)$value, ENT_QUOTES, "UTF-8");
}

$id = isset($_GET["id"]) ? (int)$_GET["id"] : (int)($_POST["id"] ?? 0);
$errors = [];

if ($id <= 0) {
    header("Location: admin_admissions.php?status=error");
    exit;
}

// Handle UPDATE form submission
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $student_name = trim($_POST["student_name"] ?? "");
    $roll_number  = trim($_POST["roll_number"] ?? "");
    $email        = trim($_POST["email"] ?? "");
    $mobile       = trim($_POST["mobile"] ?? "");
    $course       = trim($_POST["course"] ?? "");
    $gender       = trim($_POST["gender"] ?? "");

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
    if ($course === "") {
        $errors[] = "Please select a Course.";
    }
    if ($gender === "") {
        $errors[] = "Please select Gender.";
    }

    if (empty($errors)) {
        $stmt = $conn->prepare(
            "UPDATE admissions SET student_name = ?, roll_number = ?, email = ?, mobile = ?, course = ?, gender = ? WHERE id = ?"
        );
        $stmt->bind_param("ssssssi", $student_name, $roll_number, $email, $mobile, $course, $gender, $id);

        if ($stmt->execute()) {
            $stmt->close();
            $conn->close();
            header("Location: admin_admissions.php?status=updated");
            exit;
        } else {
            $errors[] = "Failed to update record in database.";
        }
        $stmt->close();
    }

    $record = [
        "id" => $id,
        "student_name" => $student_name,
        "roll_number" => $roll_number,
        "email" => $email,
        "mobile" => $mobile,
        "course" => $course,
        "gender" => $gender
    ];
} else {
    // Load existing record using Prepared Statement
    $stmt = $conn->prepare("SELECT id, student_name, roll_number, email, mobile, course, gender FROM admissions WHERE id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    $res = $stmt->get_result();
    $record = $res->fetch_assoc();
    $stmt->close();

    if (!$record) {
        $conn->close();
        header("Location: admin_admissions.php?status=error");
        exit;
    }
}

$courses = [
    "Computer Science Engineering",
    "Civil Engineering",
    "Electronics & Comm. Engineering",
    "Electrical Engineering",
    "Mechanical Engineering"
];
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Edit Admission - GCET Jammu</title>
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
            <a href="admission.html">Admission</a>
            <a href="admin_admissions.php" class="active-link">Admin Admissions</a>
            <a href="contact.html">Contact</a>
        </div>
    </div>

    <div class="container">
        <div class="auth-card" style="max-width: 560px;">
            <h2 style="color: #1a4d8c; text-align: center; margin-top: 0;">Edit Student Admission (#<?php echo (int)$record["id"]; ?>)</h2>

            <?php if (!empty($errors)): ?>
                <div class="msg-error" style="display: block; margin-bottom: 15px;">
                    <ul>
                        <?php foreach ($errors as $err): ?>
                            <li><?php echo e($err); ?></li>
                        <?php endforeach; ?>
                    </ul>
                </div>
            <?php endif; ?>

            <form action="edit_admission.php" method="POST">
                <input type="hidden" name="id" value="<?php echo (int)$record["id"]; ?>">

                <div class="form-group">
                    <label for="student_name">Student Name</label>
                    <input type="text" id="student_name" name="student_name" value="<?php echo e($record["student_name"]); ?>" required>
                </div>

                <div class="form-group">
                    <label for="roll_number">Roll Number</label>
                    <input type="text" id="roll_number" name="roll_number" value="<?php echo e($record["roll_number"]); ?>" required>
                </div>

                <div class="form-group">
                    <label for="email">Email Address</label>
                    <input type="email" id="email" name="email" value="<?php echo e($record["email"]); ?>" required>
                </div>

                <div class="form-group">
                    <label for="mobile">Mobile Number</label>
                    <input type="text" id="mobile" name="mobile" maxlength="10" value="<?php echo e($record["mobile"]); ?>" required>
                </div>

                <div class="form-group">
                    <label for="course">Course</label>
                    <select id="course" name="course" required>
                        <?php foreach ($courses as $c): ?>
                            <option value="<?php echo e($c); ?>" <?php echo ($record["course"] === $c) ? "selected" : ""; ?>>
                                <?php echo e($c); ?>
                            </option>
                        <?php endforeach; ?>
                    </select>
                </div>

                <div class="form-group">
                    <label>Gender</label>
                    <input type="radio" name="gender" value="Male" <?php echo ($record["gender"] === "Male") ? "checked" : ""; ?>> Male &nbsp;&nbsp;
                    <input type="radio" name="gender" value="Female" <?php echo ($record["gender"] === "Female") ? "checked" : ""; ?>> Female &nbsp;&nbsp;
                    <input type="radio" name="gender" value="Other" <?php echo ($record["gender"] === "Other") ? "checked" : ""; ?>> Other
                </div>

                <div style="display: flex; gap: 10px; margin-top: 20px;">
                    <button type="submit" class="login-btn" style="border: none; flex: 1;">Save Changes</button>
                    <a href="admin_admissions.php" class="secondary-btn" style="text-decoration: none; text-align: center;">Cancel</a>
                </div>
            </form>
        </div>
    </div>

    <div class="footer">
        <p>&copy; 2026 GCET Jammu. All Rights Reserved.</p>
        <p><b>Submitted by: Nimit Sharma</b></p>
    </div>

    <script src="js/script.js"></script>
</body>
</html>
<?php $conn->close(); ?>
