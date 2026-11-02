<?php
// scripts/cpanel-scheduler.php
// Place this in your cPanel public_html or home directory
// Set up cron: php /home/youruser/techsilo/scripts/cpanel-scheduler.php

$rootDir = dirname(__DIR__);
$nodePath = '/usr/bin/node'; // Adjust if different on your server
$scriptPath = $rootDir . '/scripts/blog-cli.mjs';
$logPath = $rootDir . '/logs/blog-generation.log';

// Create logs directory if needed
if (!is_dir(dirname($logPath))) {
    mkdir(dirname($logPath), 0755, true);
}

// Load API key from environment or config
$apiKey = getenv('GROQ_API_KEY');
if (!$apiKey && file_exists($rootDir . '/.env')) {
    $env = parse_ini_file($rootDir . '/.env');
    $apiKey = $env['GROQ_API_KEY'] ?? null;
}

if (!$apiKey) {
    error_log("GROQ_API_KEY not found");
    exit(1);
}

// Run the generator
$command = sprintf(
    'cd %s && GROQ_API_KEY=%s %s %s 2>&1',
    escapeshellarg($rootDir),
    escapeshellarg($apiKey),
    escapeshellarg($nodePath),
    escapeshellarg($scriptPath)
);

$output = [];
$returnCode = 0;
exec($command, $output, $returnCode);

// Log output
$timestamp = date('Y-m-d H:i:s');
$logEntry = "[$timestamp] Exit code: $returnCode\n" . implode("\n", $output) . "\n" . str_repeat("-", 50) . "\n";
file_put_contents($logPath, $logEntry, FILE_APPEND | LOCK_EX);

echo "Done. Check $logPath for details.\n";