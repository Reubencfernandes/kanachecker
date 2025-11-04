<?php
/**
 * Google AI Studio Controller
 *
 * This script reads prompts from a text file and sends them to Google AI Studio API
 * Results are saved to a JSON file for later viewing
 */

require_once 'config-ai.php';

class GoogleAIController {
    private $apiKey;
    private $model;
    private $apiUrl;
    private $results = [];

    public function __construct() {
        $this->apiKey = GOOGLE_AI_API_KEY;
        $this->model = GOOGLE_AI_MODEL;
        $this->apiUrl = GOOGLE_AI_API_URL;

        if ($this->apiKey === 'YOUR_API_KEY_HERE') {
            throw new Exception('Please set your Google AI Studio API key in config-ai.php');
        }
    }

    /**
     * Read prompts from text file
     * Each line is treated as a separate prompt
     */
    public function readPrompts($filePath) {
        if (!file_exists($filePath)) {
            throw new Exception("Prompts file not found: $filePath");
        }

        $content = file_get_contents($filePath);
        $prompts = array_filter(array_map('trim', explode("\n", $content)));

        echo "📄 Loaded " . count($prompts) . " prompts from file\n\n";
        return $prompts;
    }

    /**
     * Send a single prompt to Google AI Studio
     */
    public function sendPrompt($prompt, $retryCount = 0) {
        $endpoint = $this->apiUrl . $this->model . ':generateContent?key=' . $this->apiKey;

        $requestData = [
            'contents' => [
                [
                    'parts' => [
                        ['text' => $prompt]
                    ]
                ]
            ],
            'generationConfig' => [
                'temperature' => TEMPERATURE,
                'maxOutputTokens' => MAX_OUTPUT_TOKENS,
                'topP' => TOP_P,
                'topK' => TOP_K
            ]
        ];

        $ch = curl_init($endpoint);
        curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
        curl_setopt($ch, CURLOPT_POST, true);
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($requestData));
        curl_setopt($ch, CURLOPT_HTTPHEADER, [
            'Content-Type: application/json'
        ]);

        $response = curl_exec($ch);
        $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $error = curl_error($ch);
        curl_close($ch);

        if ($error) {
            if ($retryCount < MAX_RETRIES) {
                echo "⚠️  Network error, retrying in " . RETRY_DELAY . " seconds... (Attempt " . ($retryCount + 1) . "/" . MAX_RETRIES . ")\n";
                sleep(RETRY_DELAY);
                return $this->sendPrompt($prompt, $retryCount + 1);
            }
            throw new Exception("cURL Error: $error");
        }

        if ($httpCode !== 200) {
            $errorData = json_decode($response, true);
            $errorMsg = $errorData['error']['message'] ?? 'Unknown error';

            if ($retryCount < MAX_RETRIES && $httpCode >= 500) {
                echo "⚠️  Server error ($httpCode), retrying in " . RETRY_DELAY . " seconds...\n";
                sleep(RETRY_DELAY);
                return $this->sendPrompt($prompt, $retryCount + 1);
            }

            throw new Exception("API Error ($httpCode): $errorMsg");
        }

        $data = json_decode($response, true);

        if (isset($data['candidates'][0]['content']['parts'][0]['text'])) {
            return $data['candidates'][0]['content']['parts'][0]['text'];
        }

        throw new Exception("Unexpected API response format");
    }

    /**
     * Process all prompts and collect results
     */
    public function processPrompts($prompts) {
        $total = count($prompts);
        $counter = 1;

        foreach ($prompts as $prompt) {
            echo "[$counter/$total] Processing: " . substr($prompt, 0, 60) . "...\n";

            try {
                $response = $this->sendPrompt($prompt);

                $result = [
                    'prompt' => $prompt,
                    'response' => $response,
                    'status' => 'success',
                    'timestamp' => date('Y-m-d H:i:s')
                ];

                echo "✅ Success\n";
                echo "📝 Response: " . substr($response, 0, 100) . "...\n\n";

            } catch (Exception $e) {
                $result = [
                    'prompt' => $prompt,
                    'response' => null,
                    'status' => 'error',
                    'error' => $e->getMessage(),
                    'timestamp' => date('Y-m-d H:i:s')
                ];

                echo "❌ Error: " . $e->getMessage() . "\n\n";
            }

            $this->results[] = $result;
            $counter++;

            // Small delay between requests to avoid rate limiting
            if ($counter <= $total) {
                sleep(1);
            }
        }
    }

    /**
     * Save results to JSON file
     */
    public function saveResults($filePath) {
        $data = [
            'generated_at' => date('Y-m-d H:i:s'),
            'total_prompts' => count($this->results),
            'successful' => count(array_filter($this->results, fn($r) => $r['status'] === 'success')),
            'failed' => count(array_filter($this->results, fn($r) => $r['status'] === 'error')),
            'results' => $this->results
        ];

        file_put_contents($filePath, json_encode($data, JSON_PRETTY_PRINT));
        echo "💾 Results saved to: $filePath\n";
    }

    /**
     * Get the results array
     */
    public function getResults() {
        return $this->results;
    }
}

// Main execution (when run from command line or browser)
if (php_sapi_name() === 'cli' || isset($_GET['run'])) {
    try {
        echo "=== Google AI Studio Controller ===\n\n";

        $controller = new GoogleAIController();

        // Read prompts from file
        $prompts = $controller->readPrompts(PROMPTS_FILE);

        // Process all prompts
        $controller->processPrompts($prompts);

        // Save results
        $controller->saveResults(RESULTS_FILE);

        echo "\n✨ All done! Check results.json for full output.\n";

    } catch (Exception $e) {
        echo "❌ Fatal Error: " . $e->getMessage() . "\n";
        exit(1);
    }
}
?>
