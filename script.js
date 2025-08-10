const openBtn = document.getElementById("openCounterBtn");
const closeBtn = document.getElementById("closeCounterBtn");
const counterSection = document.getElementById("counterSection");
const textInput = document.getElementById("textInput");
const wordCount = document.getElementById("wordCount");
const charCount = document.getElementById("charCount");

// Open Counter
openBtn.addEventListener("click", () => {
    counterSection.classList.remove("hidden");
    counterSection.scrollIntoView({ behavior: "smooth" });
});

// Close Counter
closeBtn.addEventListener("click", () => {
    counterSection.classList.add("hidden");
});

// Count Words & Characters
textInput.addEventListener("input", () => {
    const text = textInput.value.trim();
    const words = text === "" ? 0 : text.split(/\s+/).length;
    const chars = text.length;

    wordCount.textContent = words;
    charCount.textContent = chars;
});
