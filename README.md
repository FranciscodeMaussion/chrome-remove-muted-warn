# Hide Meet Mic Muted Banner

<p align="center">
  <img src="icon.svg" width="128" alt="Muted mic with warning icon"/>
</p>

A Chrome extension that removes the **"Microphone muted by system"** notification banner from Google Meet.

## The Problem

When you mute your microphone **system-wide** (e.g. via your OS audio settings, a hardware mute button, or a keyboard shortcut), Google Meet displays a persistent notification banner that reads _"Microphone muted by system"_.

This causes two issues:

1. **The banner blocks part of the screen.** It sits on top of the Meet UI, covering participants or shared content. There is no way to permanently dismiss it as long as the system mic remains muted.

2. **Dismissing it with the X mutes you _inside_ Meet too.** Clicking the close button on the banner doesn't just hide the notification -- it also toggles your microphone off within Google Meet itself. This means that when you later unmute at the system level, you are still muted in Meet and have to remember to unmute in both places. If you forget, other participants can't hear you and you may not realize it.

Together these make the banner actively harmful: it obstructs the screen, and the only way to remove it introduces a hidden mute state that is easy to miss.

## How It Works

The extension uses a CSS rule and a small content script that:

- Watches the Meet page for the muted-by-system toast/banner as it appears in the DOM.
- Hides it with `display: none` so it never covers the UI.
- Runs a periodic re-scan as a safety net in case the banner is re-injected by Meet.

No data is collected, no network requests are made, and the extension only runs on `meet.google.com`.

## Installation

1. Clone or download this repository.
2. Open `chrome://extensions` in Chrome.
3. Enable **Developer mode** (toggle in the top-right corner).
4. Click **Load unpacked** and select the folder containing this extension.
5. Join a Google Meet call -- the banner will no longer appear.

## Files

| File | Purpose |
|---|---|
| `manifest.json` | Extension manifest (Manifest V3) |
| `hide-muted.css` | CSS rule targeting known `data-error-type` attributes |
| `content.js` | Content script that finds and hides the toast by text content |
| `icon.svg` | Extension icon |
