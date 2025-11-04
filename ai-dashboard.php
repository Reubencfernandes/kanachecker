<?php
session_start();
require_once 'config-ai.php';

// Check if user is logged in (optional - remove if you want public access)
// if (!isset($_SESSION['username'])) {
//     header('Location: login.php');
//     exit;
// }

// Handle form submissions
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['save_prompts'])) {
        file_put_contents(PROMPTS_FILE, $_POST['prompts_content']);
        $success = "Prompts saved successfully!";
    } elseif (isset($_POST['run_controller'])) {
        // Run the controller
        $output = shell_exec('php google-ai-controller.php 2>&1');
        $run_output = $output;
    }
}

// Load current prompts
$currentPrompts = file_exists(PROMPTS_FILE) ? file_get_contents(PROMPTS_FILE) : '';

// Load results if available
$results = [];
$resultsStats = null;
if (file_exists(RESULTS_FILE)) {
    $resultsData = json_decode(file_get_contents(RESULTS_FILE), true);
    $results = $resultsData['results'] ?? [];
    $resultsStats = [
        'generated_at' => $resultsData['generated_at'] ?? 'N/A',
        'total_prompts' => $resultsData['total_prompts'] ?? 0,
        'successful' => $resultsData['successful'] ?? 0,
        'failed' => $resultsData['failed'] ?? 0
    ];
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Google AI Studio Controller - Dashboard</title>
    <link rel="stylesheet" href="style.css">
    <style>
        .ai-container {
            max-width: 1200px;
            margin: 20px auto;
            padding: 20px;
        }

        .ai-header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px;
            border-radius: 10px;
            margin-bottom: 30px;
            text-align: center;
        }

        .ai-header h1 {
            margin: 0;
            font-size: 32px;
        }

        .ai-card {
            background: white;
            border-radius: 10px;
            padding: 25px;
            margin-bottom: 20px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }

        .ai-card h2 {
            margin-top: 0;
            color: #333;
            border-bottom: 2px solid #667eea;
            padding-bottom: 10px;
        }

        .ai-textarea {
            width: 100%;
            min-height: 200px;
            padding: 15px;
            border: 2px solid #ddd;
            border-radius: 5px;
            font-family: 'Courier New', monospace;
            font-size: 14px;
            resize: vertical;
        }

        .ai-button {
            background: #667eea;
            color: white;
            padding: 12px 30px;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 16px;
            margin-right: 10px;
            transition: background 0.3s;
        }

        .ai-button:hover {
            background: #5568d3;
        }

        .ai-button.secondary {
            background: #48bb78;
        }

        .ai-button.secondary:hover {
            background: #38a169;
        }

        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 15px;
            margin-bottom: 20px;
        }

        .stat-box {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 20px;
            border-radius: 8px;
            text-align: center;
        }

        .stat-box .number {
            font-size: 36px;
            font-weight: bold;
            margin: 10px 0;
        }

        .stat-box .label {
            font-size: 14px;
            opacity: 0.9;
        }

        .result-item {
            background: #f7fafc;
            border-left: 4px solid #667eea;
            padding: 15px;
            margin-bottom: 15px;
            border-radius: 5px;
        }

        .result-item.error {
            border-left-color: #f56565;
            background: #fff5f5;
        }

        .result-item .prompt {
            font-weight: bold;
            color: #2d3748;
            margin-bottom: 10px;
        }

        .result-item .response {
            color: #4a5568;
            line-height: 1.6;
            padding: 10px;
            background: white;
            border-radius: 5px;
        }

        .result-item .timestamp {
            font-size: 12px;
            color: #718096;
            margin-top: 10px;
        }

        .alert {
            padding: 15px;
            border-radius: 5px;
            margin-bottom: 20px;
        }

        .alert.success {
            background: #c6f6d5;
            color: #22543d;
            border: 1px solid #9ae6b4;
        }

        .output-box {
            background: #1a202c;
            color: #48bb78;
            padding: 20px;
            border-radius: 5px;
            font-family: 'Courier New', monospace;
            font-size: 13px;
            overflow-x: auto;
            white-space: pre-wrap;
        }

        .nav-link {
            display: inline-block;
            margin-right: 15px;
            color: white;
            text-decoration: none;
            opacity: 0.9;
        }

        .nav-link:hover {
            opacity: 1;
            text-decoration: underline;
        }
    </style>
</head>
<body>
    <div class="ai-container">
        <div class="ai-header">
            <h1>🤖 Google AI Studio Controller</h1>
            <p>Batch process prompts with Google's Gemini AI</p>
            <div style="margin-top: 15px;">
                <a href="home.php" class="nav-link">← Back to Home</a>
            </div>
        </div>

        <?php if (isset($success)): ?>
        <div class="alert success">✅ <?= htmlspecialchars($success) ?></div>
        <?php endif; ?>

        <!-- Prompts Editor -->
        <div class="ai-card">
            <h2>📝 Prompts Editor</h2>
            <p>Enter one prompt per line. Each line will be sent to Google AI Studio separately.</p>
            <form method="POST">
                <textarea name="prompts_content" class="ai-textarea" placeholder="Enter your prompts here, one per line..."><?= htmlspecialchars($currentPrompts) ?></textarea>
                <div style="margin-top: 15px;">
                    <button type="submit" name="save_prompts" class="ai-button">💾 Save Prompts</button>
                    <button type="submit" name="run_controller" class="ai-button secondary">▶️ Run Controller</button>
                </div>
            </form>
        </div>

        <?php if (isset($run_output)): ?>
        <div class="ai-card">
            <h2>🖥️ Controller Output</h2>
            <div class="output-box"><?= htmlspecialchars($run_output) ?></div>
        </div>
        <?php endif; ?>

        <!-- Statistics -->
        <?php if ($resultsStats): ?>
        <div class="ai-card">
            <h2>📊 Statistics</h2>
            <div class="stats-grid">
                <div class="stat-box">
                    <div class="label">Total Prompts</div>
                    <div class="number"><?= $resultsStats['total_prompts'] ?></div>
                </div>
                <div class="stat-box">
                    <div class="label">Successful</div>
                    <div class="number"><?= $resultsStats['successful'] ?></div>
                </div>
                <div class="stat-box">
                    <div class="label">Failed</div>
                    <div class="number"><?= $resultsStats['failed'] ?></div>
                </div>
                <div class="stat-box">
                    <div class="label">Last Run</div>
                    <div class="number" style="font-size: 18px;"><?= htmlspecialchars($resultsStats['generated_at']) ?></div>
                </div>
            </div>
        </div>
        <?php endif; ?>

        <!-- Results Display -->
        <?php if (!empty($results)): ?>
        <div class="ai-card">
            <h2>💬 Results</h2>
            <?php foreach ($results as $result): ?>
            <div class="result-item <?= $result['status'] === 'error' ? 'error' : '' ?>">
                <div class="prompt">
                    <?= $result['status'] === 'success' ? '✅' : '❌' ?>
                    Prompt: <?= htmlspecialchars($result['prompt']) ?>
                </div>
                <?php if ($result['status'] === 'success'): ?>
                <div class="response"><?= nl2br(htmlspecialchars($result['response'])) ?></div>
                <?php else: ?>
                <div class="response" style="color: #c53030;">
                    Error: <?= htmlspecialchars($result['error']) ?>
                </div>
                <?php endif; ?>
                <div class="timestamp">⏰ <?= htmlspecialchars($result['timestamp']) ?></div>
            </div>
            <?php endforeach; ?>
        </div>
        <?php endif; ?>

        <!-- Setup Instructions -->
        <div class="ai-card">
            <h2>⚙️ Setup Instructions</h2>
            <ol>
                <li>Get your Google AI Studio API key from <a href="https://makersuite.google.com/app/apikey" target="_blank">https://makersuite.google.com/app/apikey</a></li>
                <li>Open <code>config-ai.php</code> and replace <code>YOUR_API_KEY_HERE</code> with your actual API key</li>
                <li>Enter your prompts in the text area above (one per line)</li>
                <li>Click "Save Prompts" and then "Run Controller"</li>
                <li>View results below!</li>
            </ol>
            <p><strong>Note:</strong> You can also run the controller from command line: <code>php google-ai-controller.php</code></p>
        </div>
    </div>
</body>
</html>
