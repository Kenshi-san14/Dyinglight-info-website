<?php

$db_name = "dying_light";
$table_name = "feedback";
$file_name = "form_data.txt";

$name = isset($_POST['username']) ? ($_POST['username']) : 'не вказано';
$email = isset($_POST['email']) ? ($_POST['email']) : 'не вказано';
$comment = isset($_POST['comment']) ? ($_POST['comment']) : 'не вказано';

$str = "Новий фідбек:\n\n";
$timestamp = date('Y-m-d H:i:s');
$str .= "Дата: $timestamp\n";
$str .= "Ім'я користувача: $name\n";
$str .= "Email: $email\n";
$str .= "Коментар: $comment\n\n";

$h = fopen($file_name, 'a');
fwrite($h, $str);
fclose($h);

try {
    $conn = mysqli_connect("localhost", "root", "", "", "3307")
        or die("Не вдається встановити з'єднання: " . mysqli_error());
    mysqli_query($conn, "CREATE DATABASE IF NOT EXISTS $db_name")
        or die("База даних не створюється: " . mysqli_error($conn));
    mysqli_select_db($conn, $db_name)
        or die("Помилка відкриття бази даних: " . mysqli_error($conn));

    mysqli_query($conn, "CREATE TABLE IF NOT EXISTS $table_name (
ID INT AUTO_INCREMENT,
username VARCHAR(100) NOT NULL,
email VARCHAR(50) NOT NULL,
comment TEXT NOT NULL,
sent TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
PRIMARY KEY (ID))");

    $name_escaped = mysqli_real_escape_string($conn, $name);
    $email_escaped = mysqli_real_escape_string($conn, $email);
    $comment_escaped = mysqli_real_escape_string($conn, $comment);

    mysqli_query($conn, "INSERT INTO $table_name (username, email, comment) 
VALUES ('$name_escaped', '$email_escaped', '$comment_escaped')");

    mysqli_close($conn);

    header("Location: contacts.html?status=success#feedbackForm");
    exit();
} catch (Exception $e) {
    header("Location: contacts.html?status=error#feedbackForm");
    exit();
}

?>