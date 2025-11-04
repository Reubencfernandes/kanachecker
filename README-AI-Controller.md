# Google AI Studio Controller

A PHP-based controller for batch processing prompts using Google's Gemini AI API.

## Features

- 📝 Read prompts from a text file (one per line)
- 🤖 Send prompts to Google AI Studio (Gemini API)
- 💾 Save responses to JSON format
- 🌐 Web dashboard for managing prompts and viewing results
- 🔄 Automatic retry logic for failed requests
- 📊 Statistics tracking (success/failure rates)
- 💻 CLI and web interface support

## Files

- `config-ai.php` - API configuration and settings
- `google-ai-controller.php` - Main controller logic
- `ai-dashboard.php` - Web interface for managing prompts
- `prompts.txt` - Input file with prompts (one per line)
- `results.json` - Output file with AI responses

## Setup

### 1. Get Google AI Studio API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Create a new API key
4. Copy the API key

### 2. Configure the Controller

Edit `config-ai.php` and replace `YOUR_API_KEY_HERE` with your actual API key:

```php
define('GOOGLE_AI_API_KEY', 'your-actual-api-key-here');
```

### 3. Add Your Prompts

Edit `prompts.txt` and add your prompts, one per line:

```
What is the hiragana character for 'ka'?
Translate 'Hello, how are you?' to Japanese.
Explain the difference between hiragana and katakana.
```

## Usage

### Option 1: Web Interface (Recommended)

1. Open `ai-dashboard.php` in your browser:
   ```
   http://localhost/kanachecker/ai-dashboard.php
   ```

2. Edit prompts in the text area
3. Click "Save Prompts"
4. Click "Run Controller"
5. View results below!

### Option 2: Command Line

Run the controller from terminal:

```bash
php google-ai-controller.php
```

View results:

```bash
cat results.json
```

## Configuration Options

In `config-ai.php`, you can customize:

```php
// Choose your model
define('GOOGLE_AI_MODEL', 'gemini-pro');  // or 'gemini-1.5-flash', 'gemini-1.5-pro'

// API Parameters
define('TEMPERATURE', 0.7);           // Creativity (0.0 - 1.0)
define('MAX_OUTPUT_TOKENS', 1024);    // Max response length
define('TOP_P', 0.95);                // Nucleus sampling
define('TOP_K', 40);                  // Top-k sampling

// Retry Settings
define('MAX_RETRIES', 3);             // Retry attempts for failed requests
define('RETRY_DELAY', 2);             // Delay between retries (seconds)
```

## Output Format

Results are saved to `results.json`:

```json
{
  "generated_at": "2025-11-04 10:30:00",
  "total_prompts": 5,
  "successful": 5,
  "failed": 0,
  "results": [
    {
      "prompt": "What is the hiragana character for 'ka'?",
      "response": "The hiragana character for 'ka' is か.",
      "status": "success",
      "timestamp": "2025-11-04 10:30:01"
    }
  ]
}
```

## Error Handling

The controller includes:

- ✅ Automatic retry for network errors
- ✅ Retry for server errors (5xx)
- ✅ Detailed error messages in results
- ✅ Rate limiting protection (1 second delay between requests)

## Requirements

- PHP 7.4 or higher
- cURL extension enabled
- Google AI Studio API key
- Internet connection

## API Models

Available Gemini models:

- `gemini-pro` - Best for text tasks
- `gemini-1.5-flash` - Fast responses
- `gemini-1.5-pro` - Most capable

## Limits

Google AI Studio free tier includes:

- 60 requests per minute
- 1,500 requests per day
- 1 million tokens per month

For higher limits, upgrade to paid plan.

## Troubleshooting

**"Please set your Google AI Studio API key"**
- Edit `config-ai.php` and add your API key

**"API Error 400: Invalid API key"**
- Check your API key is correct
- Ensure there are no extra spaces

**"cURL Error: Connection timeout"**
- Check your internet connection
- The controller will retry automatically

**"API Error 429: Too many requests"**
- You've hit the rate limit
- Wait a minute and try again

## Examples

### Japanese Learning Prompts

```
Translate 'Good morning' to Japanese
What is the hiragana for 'su'?
Explain when to use katakana vs hiragana
Create a quiz question about Japanese particles
Generate 5 Japanese vocabulary words for beginners
```

### Quiz Generation

```
Create a multiple choice question about hiragana
Generate a fill-in-the-blank question for katakana
Make a matching quiz for Japanese greetings
```

## License

Part of the KANACHECKER project.
