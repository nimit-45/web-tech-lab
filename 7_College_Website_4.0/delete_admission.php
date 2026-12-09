<?php
require_once "db_connect.php";

$id = isset($_GET["id"]) ? (int)$_GET["id"] : 0;

if ($id > 0) {
    $stmt = $conn->prepare("DELETE FROM admissions WHERE id = ?");
    if ($stmt) {
        $stmt->bind_param("i", $id);
        if ($stmt->execute()) {
            $stmt->close();
            $conn->close();
            header("Location: admin_admissions.php?status=deleted");
            exit;
        }
        $stmt->close();
    }
}

$conn->close();
header("Location: admin_admissions.php?status=error");
exit;
?>
