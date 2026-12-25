
// =========================================
// LINGUA — LANGUAGE TRANSLATOR
// Main JavaScript
// =========================================

const sourceLanguage = document.getElementById("sourceLanguage");
const targetLanguage = document.getElementById("targetLanguage");

const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");

const translateButton = document.getElementById("translateButton");
const buttonText = document.getElementById("buttonText");

const swapButton = document.getElementById("swapLanguages");
const clearButton = document.getElementById("clearText");
const copyButton = document.getElementById("copyButton");

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

const characterCount = document.getElementById("characterCount");
const outputLanguage = document.getElementById("outputLanguage");
const translationStatus = document.getElementById("translationStatus");
const errorMessage = document.getElementById("errorMessage");

const MAX_CHARACTERS = 5000;

let currentTranslation = "";

// =========================================
// THEME MANAGEMENT
// =========================================

function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    const isDark = theme === "dark";

    themeIcon.textContent = isDark ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );
}

const savedTheme = localStorage.getItem("lingua-theme") || "light";

applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
    const currentTheme =
        document.documentElement.getAttribute("data-theme");

    const newTheme = currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);
    localStorage.setItem("lingua-theme", newTheme);
});

// =========================================
// LANGUAGE DISPLAY
// =========================================

function updateOutputLanguage() {
    const selectedOption =
        targetLanguage.options[targetLanguage.selectedIndex];

    outputLanguage.textContent = selectedOption.textContent;
}

targetLanguage.addEventListener("change", () => {
    updateOutputLanguage();
    clearTranslation();
});

sourceLanguage.addEventListener("change", clearTranslation);

// =========================================
// CHARACTER COUNTER
// =========================================

inputText.addEventListener("input", () => {
    characterCount.textContent =
        `${inputText.value.length} / ${MAX_CHARACTERS}`;

    clearTranslation();
    errorMessage.textContent = "";
});

// =========================================
// CLEAR TRANSLATION
// =========================================

function clearTranslation() {
    currentTranslation = "";

    outputText.innerHTML =
        '<span class="output-placeholder">Your translation will appear here...</span>';

    copyButton.disabled = true;
    translationStatus.textContent = "READY";
}

// =========================================
// CLEAR INPUT
// =========================================

clearButton.addEventListener("click", () => {
    inputText.value = "";

    characterCount.textContent = `0 / ${MAX_CHARACTERS}`;

    errorMessage.textContent = "";

    clearTranslation();

    inputText.focus();
});

// =========================================
// SWAP LANGUAGES
// =========================================

swapButton.addEventListener("click", () => {
    const previousSource = sourceLanguage.value;
    const previousTarget = targetLanguage.value;

    const translatedText = currentTranslation;

    sourceLanguage.value = previousTarget;
    targetLanguage.value = previousSource;

    if (translatedText) {
        inputText.value = translatedText;

        characterCount.textContent =
            `${inputText.value.length} / ${MAX_CHARACTERS}`;
    }

    updateOutputLanguage();
    clearTranslation();

    errorMessage.textContent = "";
});

// =========================================
// TRANSLATION
// =========================================

async function translateText() {
    const text = inputText.value.trim();

    const source = sourceLanguage.value;
    const target = targetLanguage.value;

    errorMessage.textContent = "";

    if (!text) {
        errorMessage.textContent =
            "Please enter some text to translate.";

        inputText.focus();
        return;
    }

    if (text.length > MAX_CHARACTERS) {
        errorMessage.textContent =
            "Please enter fewer than 5000 characters.";

        return;
    }

    if (source === target) {
        currentTranslation = text;
        outputText.textContent = text;
        copyButton.disabled = false;
        translationStatus.textContent = "COMPLETE";
        return;
    }

    translateButton.disabled = true;
    buttonText.textContent = "Translating...";
    translationStatus.textContent = "PROCESSING";

    outputText.textContent = "Translating your text...";

    try {
        const response = await fetch("/api/translate", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                text: text,
                source: source,
                target: target
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error || "Translation failed. Please try again."
            );
        }

        if (!data.translation) {
            throw new Error("No translation was returned.");
        }

        currentTranslation = data.translation;

        outputText.textContent = data.translation;

        copyButton.disabled = false;
        translationStatus.textContent = "COMPLETE";

    } catch (error) {
        outputText.textContent = "";

        errorMessage.textContent = error.message;

        translationStatus.textContent = "ERROR";

        copyButton.disabled = true;

    } finally {
        translateButton.disabled = false;
        buttonText.textContent = "Translate text";
    }
}

translateButton.addEventListener("click", translateText);

// =========================================
// COPY TRANSLATION
// =========================================

copyButton.addEventListener("click", async () => {
    if (!currentTranslation) {
        return;
    }

    try {
        await navigator.clipboard.writeText(currentTranslation);

        copyButton.innerHTML = "<span>✓</span> Copied!";

        setTimeout(() => {
            copyButton.innerHTML = "<span>▢</span> Copy";
        }, 1800);

    } catch (error) {
        errorMessage.textContent =
            "Unable to copy. Please select and copy the text manually.";
    }
});

// =========================================
// INITIAL SETUP
// =========================================

updateOutputLanguage();

characterCount.textContent = `0 / ${MAX_CHARACTERS}`;

console.log("Lingua initialized successfully.");
