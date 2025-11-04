<?php
/**
 * Google AI Studio Configuration
 *
 * To get your API key:
 * 1. Go to https://makersuite.google.com/app/apikey
 * 2. Create a new API key
 * 3. Replace 'YOUR_API_KEY_HERE' with your actual key
 */

// Google AI Studio API Configuration
define('GOOGLE_AI_API_KEY', 'YOUR_API_KEY_HERE');
define('GOOGLE_AI_MODEL', 'gemini-pro'); // or 'gemini-1.5-flash', 'gemini-1.5-pro'
define('GOOGLE_AI_API_URL', 'https://generativelanguage.googleapis.com/v1beta/models/');

// Controller Settings
define('PROMPTS_FILE', __DIR__ . '/prompts.txt');
define('RESULTS_FILE', __DIR__ . '/results.json');
define('MAX_RETRIES', 3);
define('RETRY_DELAY', 2); // seconds

// API Request Settings
define('TEMPERATURE', 0.7);
define('MAX_OUTPUT_TOKENS', 1024);
define('TOP_P', 0.95);
define('TOP_K', 40);
?>
