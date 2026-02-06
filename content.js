// Hide "Microphone muted by system" toast popup in Google Meet.

const MUTED_TEXTS = [
  "microphone muted by system",
  "mic muted by system",
];

function containsMutedText(el) {
  const text = el.textContent.toLowerCase();
  return MUTED_TEXTS.some((t) => text.includes(t));
}

function hideToasts() {
  // Find spans/divs that directly contain the muted text.
  // Then walk up a few levels to get the toast card, but never hide
  // anything larger than 500px wide (safety check to avoid nuking the page).
  const allEls = document.querySelectorAll("span, div");
  for (const el of allEls) {
    if (!containsMutedText(el)) continue;
    if (el.offsetWidth > 500 || el.children.length > 8) continue;

    // Walk up at most 3 levels to get the popup card wrapper.
    let toast = el;
    for (let i = 0; i < 3; i++) {
      const parent = toast.parentElement;
      if (!parent || parent === document.body) break;
      if (parent.offsetWidth > 500) break;
      toast = parent;
    }

    toast.style.setProperty("display", "none", "important");
  }
}

const observer = new MutationObserver(() => hideToasts());

// Re-scan every 2s for the lifetime of the page as a safety net.
setInterval(hideToasts, 7000);

const waitForBody = setInterval(() => {
  if (document.body) {
    clearInterval(waitForBody);
    hideToasts();
    observer.observe(document.body, { childList: true, subtree: true });
  }
}, 100);
