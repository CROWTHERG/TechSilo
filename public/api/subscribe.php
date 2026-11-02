<?php
// public/api/subscribe.php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);
$email = isset($input['email']) ? trim(strtolower($input['email'])) : '';

if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Valid email required']);
    exit;
}

// Paths
$dataDir = __DIR__ . '/../../data';
$subscribersFile = $dataDir . '/subscribers.csv';
$postsFile = $dataDir . '/sent_posts.json';

if (!is_dir($dataDir)) {
    mkdir($dataDir, 0755, true);
}

// Check if already subscribed
$existing = [];
if (file_exists($subscribersFile)) {
    $handle = fopen($subscribersFile, 'r');
    while (($row = fgetcsv($handle)) !== false) {
        if (isset($row[0]) && $row[0] === $email) {
            http_response_code(200);
            echo json_encode(['success' => true, 'message' => 'Already subscribed', 'email' => $email]);
            exit;
        }
        $existing[] = $row;
    }
    fclose($handle);
}

// Add subscriber
$timestamp = date('Y-m-d H:i:s');
$handle = fopen($subscribersFile, 'a');
fputcsv($handle, [$email, $timestamp, $_SERVER['REMOTE_ADDR'] ?? 'unknown']);
fclose($handle);

// Send welcome email
$subject = 'Welcome to TechSilo Newsletter';
$welcomeMessage = "Hey,\n\nThanks for subscribing to TechSilo.\n\nYou'll get one email every Sunday with:\n- The best tools I found that week\n- One honest take on tech news\n- Maybe a rant about JavaScript\n\nNo spam. Unsubscribe anytime.\n\n- TechSilo";

sendEmail($email, $subject, $welcomeMessage);

echo json_encode([
    'success' => true,
    'message' => 'Subscribed! Check your inbox.',
    'email' => $email
]);

// Helper function
function sendEmail($to, $subject, $body) {
    $headers = "From: TechSilo <noreply@techsilo.world>\r\n";
    $headers .= "Reply-To: hello@techsilo.world\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion();
    
    @mail($to, $subject, $body, $headers);
}