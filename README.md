# GLA Practice Quiz Assistant (prototype)

A Chrome Manifest V3 extension tailored to the supplied GLA portal HTML.

## Features
- Gemini API key and model are configurable in the extension popup.
- Reads `.question-text`, `.question .option`, and `input[type=radio]` from the visible quiz panel.
- Can suggest an answer and explanation.
- Optional automatic radio selection.
- Optional Save & Next automation.
- Explicitly stops when the page exposes **Final Submit**; it never clicks final submission.

## Install
1. Extract this ZIP to a normal folder.
2. Open `chrome://extensions`.
3. Turn on **Developer mode**.
4. Choose **Load unpacked** and select the extracted `gla-practice-assistant` folder.
5. Open the GLA portal and sign in normally.
6. Open an ungraded practice quiz.
7. Open the extension popup, paste your Gemini API key, choose a model, and save settings.
8. Start with both automation checkboxes OFF. Click **Analyze current question** and verify the suggestion.
9. Only after testing, enable automatic selection / Save & Next if appropriate for your practice workflow.

## Important limitations
- This is a first prototype based on the supplied rendered HTML, not a live-tested integration.
- It supports the single-choice MCQ structure visible in the supplied page. Other quiz types may need additional selectors.
- The extension does not read or store your portal password, cookies, or session tokens.
- The API key is stored locally in Chrome extension storage, but a key used in a browser can still be exposed to local users or malicious extensions. Use an API key with suitable restrictions and usage limits; revoke it if exposed.
- Gemini API model availability and quotas depend on your Google AI Studio account.
- The extension will not click the final-submit action.
