# Key Learnings from Building Chrome Extensions

A collection of custom Chrome Extensions built to explore browser automation, productivity tools, UI enhancements, and web page interactions.

This repository serves as a central hub for different Chrome Extensions I've created while learning the Chrome Extensions API and browser development.

---

# Chrome Extension Architecture

Before building an extension, it's important to understand the core components that make it work.

## 1. Manifest File (`manifest.json`)

The `manifest.json` file is the heart of every Chrome Extension.

It tells Chrome:

* Extension name and version
* Permissions required
* Background scripts
* Content scripts
* Popup pages
* Icons
* Accessible resources

Without a manifest file, Chrome cannot load your extension.

---

## 2. Content Scripts

Content Scripts run directly inside web pages.

They can:

* Read page content
* Modify DOM elements
* Inject custom UI
* Listen for user interactions

Examples:

* Dark mode injectors
* Auto-fill forms
* Website customizers
* Productivity overlays

```javascript
console.log("Content script loaded!");

document.body.style.border = "3px solid red";
```

---

## 3. Background Service Workers

In Manifest V3, background pages were replaced by Service Workers.

They run in the background and handle:

* Browser events
* Extension lifecycle events
* Notifications
* API requests
* Message passing

Example:

```javascript
chrome.runtime.onInstalled.addListener(() => {
  console.log("Extension Installed");
});
```

---

## 4. Popup UI

The popup is the small interface shown when users click the extension icon.

Typically built using:

* HTML
* CSS
* JavaScript

Or frameworks such as:

* React
* Vue
* Svelte
* Next.js (with extension tooling)

Example structure:

```text
popup/
├── popup.html
├── popup.css
└── popup.js
```

---

## 5. Options Page

Used for extension settings and preferences.

Examples:

* Theme selection
* API key storage
* User configurations
* Feature toggles

```json
{
  "options_page": "options/options.html"
}
```

---

# Chrome Extension Folder Structure

A recommended structure:

```text
my-extension/
│
├── manifest.json
├── background.js
├── content.js
│
├── popup/
│   ├── popup.html
│   ├── popup.css
│   └── popup.js
│
├── options/
│   ├── options.html
│   └── options.js
│
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
│
└── assets/
```

---

# Manifest V3 Template

Start every extension by creating a `manifest.json`.

```json
{
  "manifest_version": 3,
  "name": "My Custom Extension",
  "version": "1.0.0",
  "description": "A description of what your extension does.",

  "icons": {
    "16": "icons/icon16.png",
    "48": "icons/icon48.png",
    "128": "icons/icon128.png"
  },

  "action": {
    "default_title": "Open Extension",
    "default_icon": "icons/icon48.png",
    "default_popup": "popup/popup.html"
  },

  "background": {
    "service_worker": "background.js"
  },

  "content_scripts": [
    {
      "matches": [
        "https://*.google.com/*",
        "https://*.github.com/*"
      ],
      "js": ["content.js"],
      "run_at": "document_end"
    }
  ],

  "permissions": [
    "storage",
    "tabs",
    "activeTab"
  ],

  "host_permissions": [
    "https://*.google.com/*",
    "https://*.github.com/*"
  ],

  "web_accessible_resources": [
    {
      "resources": [
        "images/my-image.png"
      ],
      "matches": [
        "<all_urls>"
      ]
    }
  ]
}
```

---

# Common Permissions

## storage

Save user data locally.

```javascript
chrome.storage.local.set({
  theme: "dark"
});
```

---

## activeTab

Access the currently active tab.

```javascript
chrome.tabs.query({
  active: true,
  currentWindow: true
});
```

---

## tabs

Read and manage browser tabs.

```javascript
chrome.tabs.create({
  url: "https://github.com"
});
```

---

## scripting

Inject scripts dynamically.

```javascript
chrome.scripting.executeScript({
  target: { tabId: tab.id },
  files: ["content.js"]
});
```

---

# Message Passing

Content Scripts and Service Workers communicate through messages.

### Content Script

```javascript
chrome.runtime.sendMessage({
  action: "getData"
});
```

### Background Script

```javascript
chrome.runtime.onMessage.addListener(
  (request, sender, sendResponse) => {
    if (request.action === "getData") {
      sendResponse({
        success: true
      });
    }
  }
);
```

---

# Building Extensions with HTML/CSS/JavaScript

For vanilla extensions:

1. Create project files.
2. Add `manifest.json`.
3. Add popup and scripts.
4. Load extension into Chrome.

No build step is required.

---

# Building Extensions with React

React extensions require a build process.

Development:

```bash
npm install
npm run dev
```

Production Build:

```bash
npm run build
```

This generates a `dist` folder containing the compiled extension.

Typical React extension structure:

```text
dist/
├── manifest.json
├── assets/
├── popup.html
└── ...
```

Load the `dist` folder into Chrome.

---

# Loading the Extension in Chrome

### Step 1

Open:

```text
chrome://extensions
```

### Step 2

Enable:

```text
Developer Mode
```

(top-right corner)

### Step 3

Click:

```text
Load Unpacked
```

### Step 4

Select:

* Project folder (Vanilla JS)
* `dist` folder (React/Vue/Svelte)

Chrome will load the extension immediately.

---

# Debugging Extensions

## Inspect Popup

Right-click popup → Inspect

or

```text
Extensions
→ Details
→ Inspect Views
```

---

## Inspect Content Scripts

Open DevTools on the target website.

```text
F12
```

Check:

```text
Console
Sources
Network
```

---

## Inspect Service Worker

```text
chrome://extensions
```

Select your extension:

```text
Service Worker → Inspect
```

---

# Useful Chrome APIs

| API           | Purpose               |
| ------------- | --------------------- |
| storage       | Store data            |
| tabs          | Manage tabs           |
| runtime       | Lifecycle events      |
| scripting     | Inject scripts        |
| notifications | Browser notifications |
| alarms        | Scheduled tasks       |
| contextMenus  | Right-click menus     |
| downloads     | File downloads        |
| bookmarks     | Bookmark management   |

---

# Publishing to Chrome Web Store

1. Create production build.
2. Test thoroughly.
3. Zip extension files.
4. Create a developer account.
5. Upload package.
6. Add screenshots.
7. Add store listing details.
8. Submit for review.

After approval, the extension becomes publicly available through the Chrome Web Store.

---

# Quick Tips

* Always start with `manifest.json`.
* Request the minimum permissions required.
* Keep content scripts lightweight.
* Use Service Workers for background tasks.
* Store settings using `chrome.storage`.
* Test on multiple websites.
* Follow Manifest V3 standards.
* Avoid unnecessary permissions to improve user trust.

---




