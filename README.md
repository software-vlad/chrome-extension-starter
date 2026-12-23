# Chrome Extension Starter

Professional, minimal Manifest V3 Chrome extension starter with a persisted popup counter.

[![Manifest V3](https://img.shields.io/badge/manifest-v3-blue.svg)](https://developer.chrome.com/docs/extensions/mv3/intro/)
[![Chrome Extension](https://img.shields.io/badge/chrome-extension-4285F4?logo=googlechrome&logoColor=white)](https://developer.chrome.com/docs/extensions/)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/software-vlad/chrome-extension-starter/pulls)

A minimal, production-ready Chrome extension template featuring a popup counter that persists via `chrome.storage.local`, a background service worker, and a clean, styled popup. Use it as the foundation for your own extension.

## Features

- **Manifest V3** — modern extension platform
- **Popup counter** — increment/decrement buttons with live display
- **Persistent storage** — counter survives reloads via `chrome.storage.local`
- **Background service worker** — `onInstalled` lifecycle hook
- **Styled popup** — dark theme, responsive controls
- **MIT licensed**

## Install (load unpacked)

1. Open Chrome and navigate to `chrome://extensions`.
2. Enable **Developer mode** (toggle in the top right).
3. Click **Load unpacked** and select this folder (`chrome-extension-starter`).
4. The extension appears in your toolbar — click its icon to open the popup.

> Reload the extension after editing source files so changes take effect.

## Usage

- Click **+** to increment the counter.
- Click **−** to decrement the counter.
- The value is saved automatically to `chrome.storage.local` and restored when you reopen the popup.

## Manifest permissions

| Field | Value | Purpose |
|-------|-------|---------|
| `manifest_version` | `3` | Chrome extension platform version |
| `name` | `Starter Extension` | Extension display name |
| `version` | `1.0.0` | Release version |
| `action.default_popup` | `popup.html` | Toolbar popup page |
| `background.service_worker` | `background.js` | Background service worker |
| `permissions` | `storage` | Read/write `chrome.storage.local` |

## Project structure

```
chrome-extension-starter/
├── manifest.json        # Extension manifest (Manifest V3)
├── popup.html           # Popup UI
├── popup.js             # Counter logic + storage
├── styles/popup.css     # Popup styles
├── background.js        # Service worker
├── LICENSE              # MIT license
├── README.md            # This file
└── .gitignore           # Git ignore rules
```

## Keywords

chrome extension, manifest v3, popup, background service worker, storage, starter template, browser extension, counter
