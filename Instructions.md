#**INSTRUCTIONS**

A Chrome extension (Manifest V3) that uses the Gemini API to suggest answers and explanations for **ungraded practice quizzes** on the GLA student portal. It's an early prototype.

## Features
- Suggests an answer with a short explanation
- Configurable Gemini API key and model
- Optional auto-select and Save & Next (both off by default)
- Never clicks Final Submit

## Setup

### 1. Get the code
```bash
git clone https://github.com/Progamer8077/Dirty_Deed_Done_Dirt_Cheap.git
```

### 2. Get a Gemini API key
Create a free key at [Google AI Studio](https://aistudio.google.com/apikey).

### 3. Load the extension in Chrome
1. Go to `chrome://extensions`
2. Turn on **Developer mode** (top right)
3. Click **Load unpacked** and select the cloned folder

### 4. Configure
1. Click the extension icon
2. Paste your Gemini API key, choose a model, and click **Save settings**

## Usage
1. Sign in to the GLA portal and open an ungraded practice quiz
2. Click the extension icon, then **Analyze current question**
3. The suggested answer and explanation appear in a panel at the bottom right of the page

Start with both automation checkboxes off and check the suggestions before enabling them.

## Limitations
- Tested only against one portal layout, and only single-choice MCQs
- Your API key is stored in Chrome's local extension storage. Use a restricted key and revoke it if exposed.
- Model availability and quotas depend on your Google AI Studio account

## Disclaimer
For ungraded practice and learning only. Don't use it on graded assessments. You're responsible for following your institution's academic integrity rules.
