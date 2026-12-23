// Popup script — counter with chrome.storage.local persistence
const STORAGE_KEY = "counter";
const valueEl = document.getElementById("value");
const statusEl = document.getElementById("status");
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");

let counter = 0;

// Load persisted value on open
chrome.storage.local.get([STORAGE_KEY], (result) => {
  counter = result[STORAGE_KEY] ?? 0;
  render();
});

function render() {
  valueEl.textContent = counter;
}

function persist() {
  chrome.storage.local.set({ [STORAGE_KEY]: counter }, () => {
    if (chrome.runtime.lastError) {
      statusEl.textContent = "Save failed: " + chrome.runtime.lastError.message;
      return;
    }
    statusEl.textContent = "Saved";
    setTimeout(() => (statusEl.textContent = ""), 1500);
  });
}

incrementBtn.addEventListener("click", () => {
  counter += 1;
  render();
  persist();
});

decrementBtn.addEventListener("click", () => {
  counter -= 1;
  render();
  persist();
});
