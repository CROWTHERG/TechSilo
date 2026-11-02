<?php
header("Content-Type: application/json");
$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    echo json_encode(["error" => "No data"]);
    exit;
}

$to = implode(", ", $data['subscribers']);
$subject = $data['subject'];
$message = $data['html'];
$headers = "MIME-Version: 1.0" . "\r\n";
$headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
$headers .= 'From: <newsletter@techsilo.world>' . "\r\n";

if(mail(null, $subject, $message, $headers . "Bcc: $to")) {
    echo json_encode(["success" => true]);
} else {
    http_response_code(500);
}
?>