<?php
require_once "db_connect.php";

function e($value) {
    return htmlspecialchars((string)$value, ENT_QUOTES, "UTF-8");
}

$status = $_GET["status"] ?? "";
$result = $conn->query("SELECT id, student_name, roll_number, email, mobile, course, gender FROM admissions ORDER BY id DESC");
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Admissions - GCET Jammu</title>
    <link rel="stylesheet" href="style.css">
    <style>
        .action-btn {
            display: inline-block;
            padding: 6px 12px;
            border-radius: 4px;
            text-decoration: none;
            color: white;
            font-size: 13px;
            font-weight: bold;
            margin-right: 5px;
        }
        .edit-btn { background-color: #1a4d8c; }
        .edit-btn:hover { background-color: #133968; }
        .delete-btn { background-color: #c62828; }
        .delete-btn:hover { background-color: #9b1c1c; }
        .table-wrap { overflow-x: auto; }
    </style>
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
            <a href="admission.html">Admission</a>
            <a href="admin_admissions.php" class="active-link">Admin Admissions</a>
            <a href="contact.html">Contact</a>
        </div>
    </div>

    <div class="container">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
            <h2 style="color: #1a4d8c; margin: 0;">Admin Admission Management</h2>
            <a href="admission.html" class="login-btn" style="text-decoration: none; border: none;">+ New Admission</a>
        </div>

        <?php if ($status === "updated"): ?>
            <div class="msg-success" style="display: block;">Student admission record updated successfully!</div>
        <?php elseif ($status === "deleted"): ?>
            <div class="msg-success" style="display: block;">Student admission record deleted successfully!</div>
        <?php elseif ($status === "error"): ?>
            <div class="msg-error" style="display: block;">Could not complete the requested action.</div>
        <?php endif; ?>

        <div class="table-wrap">
            <table>
                <tr>
                    <th>ID</th>
                    <th>Student Name</th>
                    <th>Roll Number</th>
                    <th>Email</th>
                    <th>Mobile</th>
                    <th>Course</th>
                    <th>Gender</th>
                    <th>Actions</th>
                </tr>
                <?php if ($result && $result->num_rows > 0): ?>
                    <?php while ($row = $result->fetch_assoc()): ?>
                        <tr>
                            <td><?php echo e($row["id"]); ?></td>
                            <td><b><?php echo e($row["student_name"]); ?></b></td>
                            <td><?php echo e($row["roll_number"]); ?></td>
                            <td><?php echo e($row["email"]); ?></td>
                            <td><?php echo e($row["mobile"]); ?></td>
                            <td><?php echo e($row["course"]); ?></td>
                            <td><?php echo e($row["gender"]); ?></td>
                            <td style="white-space: nowrap;">
                                <a href="edit_admission.php?id=<?php echo (int)$row["id"]; ?>" class="action-btn edit-btn">Edit</a>
                                <a href="delete_admission.php?id=<?php echo (int)$row["id"]; ?>"
                                   class="action-btn delete-btn"
                                   onclick="return confirm('Are you sure you want to delete this admission record?');">
                                   Delete
                                </a>
                            </td>
                        </tr>
                    <?php endwhile; ?>
                <?php else: ?>
                    <tr>
                        <td colspan="8" style="text-align: center; color: #666;">
                            No admission records found yet. Submit the Admission Form to add a record.
                        </td>
                    </tr>
                <?php endif; ?>
            </table>
        </div>
    </div>

    <div class="footer">
        <p>&copy; 2026 GCET Jammu. All Rights Reserved.</p>
        <p><b>Submitted by: Nimit Sharma</b></p>
    </div>

    <button type="button" id="backToTop">↑ Top</button>
    <script src="js/script.js"></script>
</body>
</html>
<?php $conn->close(); ?>
