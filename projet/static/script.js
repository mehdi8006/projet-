const sourceText = document.getElementById("sourceText");
const sourceLanguage = document.getElementById("sourceLanguage");
const targetLanguage = document.getElementById("targetLanguage");
const translateBtn = document.getElementById("translateBtn");
const result = document.getElementById("result");
const copyBtn = document.getElementById("copyBtn");
const errorBox = document.getElementById("errorBox");
const charCount = document.getElementById("charCount");

sourceText.addEventListener("input", () => {
  charCount.textContent = `${sourceText.value.length.toLocaleString()} / 12,000`;
  errorBox.hidden = true;
});

document.getElementById("clearBtn").addEventListener("click", () => {
  sourceText.value = "";
  result.textContent = "Your translation will appear here…";
  result.classList.add("placeholder");
  copyBtn.disabled = true;
  charCount.textContent = "0 / 12,000";
  errorBox.hidden = true;
  sourceText.focus();
});

document.getElementById("swapBtn").addEventListener("click", () => {
  if (sourceLanguage.value === "Auto-detect") return;
  const oldSource = sourceLanguage.value;
  sourceLanguage.value = targetLanguage.value;
  targetLanguage.value = oldSource;
  const oldText = sourceText.value;
  const translatedText = result.classList.contains("placeholder") ? "" : result.textContent;
  if (translatedText) {
    sourceText.value = translatedText;
    result.textContent = oldText || "Your translation will appear here…";
    result.classList.toggle("placeholder", !oldText);
    copyBtn.disabled = !oldText;
    charCount.textContent = `${sourceText.value.length.toLocaleString()} / 12,000`;
  }
});

translateBtn.addEventListener("click", async () => {
  const text = sourceText.value.trim();
  errorBox.hidden = true;
  if (!text) {
    showError("Enter some text to translate.");
    sourceText.focus();
    return;
  }
  translateBtn.disabled = true;
  translateBtn.innerHTML = "<span>Translating…</span><span>◌</span>";
  result.textContent = "Translating locally with Qwen3…";
  result.classList.remove("placeholder");
  copyBtn.disabled = true;

  try {
    const response = await fetch("/api/translate", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        text,
        source_language: sourceLanguage.value,
        target_language: targetLanguage.value
      })
    });
    const data = await response.json();
    if (!response.ok || data.error) throw new Error(data.error || "Translation failed.");
    result.textContent = data.translation;
    copyBtn.disabled = false;
  } catch (error) {
    result.textContent = "Your translation will appear here…";
    result.classList.add("placeholder");
    showError(error.message || "Something went wrong.");
  } finally {
    translateBtn.disabled = false;
    translateBtn.innerHTML = "<span>Translate</span><span aria-hidden='true'>→</span>";
  }
});

copyBtn.addEventListener("click", async () => {
  if (copyBtn.disabled) return;
  try {
    await navigator.clipboard.writeText(result.textContent);
    copyBtn.textContent = "Copied!";
    setTimeout(() => copyBtn.textContent = "Copy translation", 1400);
  } catch {
    showError("Clipboard access was blocked by the browser.");
  }
});

function showError(message) {
  errorBox.textContent = message;
  errorBox.hidden = false;
}

async function checkOllama() {
  const dot = document.getElementById("statusDot");
  const label = document.getElementById("statusText");
  try {
    const response = await fetch("/api/health");
    const data = await response.json();
    if (data.ollama === "online" && data.model_installed) {
      dot.classList.add("online");
      label.textContent = "Ollama ready · Qwen3 0.6B";
    } else if (data.ollama === "online") {
      label.textContent = "Ollama online · model not found";
    } else {
      label.textContent = "Ollama not running";
    }
  } catch {
    label.textContent = "Cannot check Ollama";
  }
}
checkOllama();
