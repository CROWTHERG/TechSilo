<?php
// public/api/unsubscribe.php

header('Content-Type: text/html');

$email = isset($_GET['email']) ? trim(strtolower($_GET['email'])) : '';

if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo '<h1>Invalid request</h1>';
    exit;
}

$dataDir = __DIR__ . '/../../data';
$subscribersFile = $dataDir . '/subscribers.csv';
$unsubscribedFile = $dataDir . '/unsubscribed.csv';

if (!file_exists($subscribersFile)) {
    echo '<h1>Not found</h1>';
    exit;
}

// Read all subscribers
$subscribers = [];
$handle = fopen($subscribersFile, 'r');
while (($row = fgetcsv($handle)) !== false) {
    if (isset($row[0]) && $row[0] !== $email) {
        $subscribers[] = $row;
    }
}
fclose($handle);

// Write back (without unsubscribed)
$handle = fopen($subscribersFile, 'w');
foreach ($subscribers as $row) {
    fputcsv($handle, $row);
}
fclose($handle);

// Log unsubscribe
$handle = fopen($unsubscribedFile, 'a');
fputcsv($handle, [$email, date('Y-m-d H:i:s')]);
fclose($handle);

echo '
<!DOCTYPE html>
<html>
<head>
    <title>Unsubscribed — TechSilo</title>
    <style>
        body { background: #121212; color: #fff; font-family: system-ui; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; }
        .box { text-align: center; max-width: 400px; padding: 40px; }
        h1 { color: #ff6b35; }
        a { color: #ff6b35; }
    </style>
</head>
<body>
    <div class="box">
        <h1>You\'re unsubscribed</h1>
        <p>You won\'t receive any more emails from TechSilo.</p>
        <p>Changed your mind? <a href="https://www.techsilo.world/newsletter">Subscribe again</a></p>
        <p><a href="https://www.techsilo.world">← Back to site</a></p>
    </div>
</body>
</html>
';