<?php
/* ==========================================================
   MySQL Database Connection (XAMPP Localhost)
   Security Note: Keep real production passwords out of GitHub.
   For local XAMPP default setup, root password is empty "".
   ========================================================== */

$host = "localhost";
$username = "root";
$password = "";
$database = "college_db";

// Create MySQLi connection
$conn = new mysqli($host, $username, $password, $database);

// Check connection
if ($conn->connect_error) {
    die("Database connection failed: " . htmlspecialchars($conn->connect_error, ENT_QUOTES, "UTF-8"));
}

$conn->set_charset("utf8mb4");
?>
