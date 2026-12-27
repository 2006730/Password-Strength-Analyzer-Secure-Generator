const COMMON_PASSWORDS = new Set([
  "password", "123456", "12345678", "123456789", "qwerty",
  "abc123", "password1", "admin", "letmein", "welcome"
]);

const SYMBOLS = "!@#$%^&*()-_=+[]{};:,.<>?";

const inputEl = document.getElementById("passwordInput");
const toggleBtn = document.getElementById("toggleVisibility");
const copyBtn = document.getElementById("copyBtn");
const meterBar = document.getElementById("meterBar");
const ratingText = document.getElementById("ratingText");
const entropyText = document.getElementById("entropyText");
const feedbackList = document.getElementById("feedbackList");
const lengthRange = document.getElementById("lengthRange");
const lengthValue = document.getElementById("lengthValue");
const generateBtn = document.getElementById("generateBtn");

function calculateEntropy(pw) {
  if (!pw) return 0;
  let pool = 0;
  if (/[a-z]/.test(pw)) pool += 26;
  if (/[A-Z]/.test(pw)) pool += 26;
  if (/[0-9]/.test(pw)) pool += 10;
  if (/[^a-zA-Z0-9\s]/.test(pw)) pool += SYMBOLS.length;
  return pool ? Number((pw.length * Math.log2(pool)).toFixed(2)) : 0;
}

function updateAnalysis() {
  const pw = inputEl.value;
  const entropy = calculateEntropy(pw);
  const isCommon = COMMON_PASSWORDS.has(pw.trim().toLowerCase());
  const tips = [];

  if (pw) {
    if (pw.length < 12) tips.push("Use at least 12 characters.");
    if (!/[a-z]/.test(pw)) tips.push("Add lowercase letters.");
    if (!/[A-Z]/.test(pw)) tips.push("Add uppercase letters.");
    if (!/[0-9]/.test(pw)) tips.push("Add digits.");
    if (!/[^a-zA-Z0-9\s]/.test(pw)) tips.push("Add symbols.");
    if (isCommon) tips.push("Found in common weak password list.");
  }

  let rating = "Weak";
  let width = "20%";
  let color = "#ef4444";

  if (!pw) {
    rating = "-";
    width = "0%";
  } else if (!isCommon && pw.length >= 8 && entropy >= 80) {
    rating = "Very Strong";
    width = "100%";
    color = "#22c55e";
  } else if (!isCommon && pw.length >= 8 && entropy >= 60) {
    rating = "Strong";
    width = "75%";
    color = "#84cc16";
  } else if (!isCommon && entropy >= 40) {
    rating = "Fair";
    width = "50%";
    color = "#eab308";
  }

  ratingText.textContent = `Rating: ${rating}`;
  entropyText.textContent = `Entropy: ${entropy} bits`;
  meterBar.style.width = width;
  meterBar.style.background = color;
  feedbackList.innerHTML = tips.map((t) => `<li>${t}</li>`).join("");
}

function randomInt(max) {
  const limit = Math.floor(0x100000000 / max) * max;
  const arr = new Uint32Array(1);
  let value;
  do {
    crypto.getRandomValues(arr);
    value = arr[0];
  } while (value >= limit);
  return value % max;
}

function generatePassword() {
  const length = Number(lengthRange.value);
  const pools = [];
  if (document.getElementById("optLower").checked) pools.push("abcdefghijklmnopqrstuvwxyz");
  if (document.getElementById("optUpper").checked) pools.push("ABCDEFGHIJKLMNOPQRSTUVWXYZ");
  if (document.getElementById("optDigits").checked) pools.push("0123456789");
  if (document.getElementById("optSymbols").checked) pools.push(SYMBOLS);

  if (!pools.length) {
    alert("Select at least one character type.");
    return;
  }

  const chars = pools.map((p) => p[randomInt(p.length)]);
  const all = pools.join("");
  while (chars.length < length) {
    chars.push(all[randomInt(all.length)]);
  }

  // Fisher-Yates shuffle using CSPRNG
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  inputEl.value = chars.join("");
  updateAnalysis();
}

inputEl.addEventListener("input", updateAnalysis);
lengthRange.addEventListener("input", () => {
  lengthValue.textContent = lengthRange.value;
});
toggleBtn.addEventListener("click", () => {
  const isPass = inputEl.type === "password";
  inputEl.type = isPass ? "text" : "password";
  toggleBtn.textContent = isPass ? "Hide" : "Show";
});
copyBtn.addEventListener("click", async () => {
  if (!inputEl.value) return;
  await navigator.clipboard.writeText(inputEl.value);
  copyBtn.textContent = "Copied";
  setTimeout(() => (copyBtn.textContent = "Copy"), 1200);
});
generateBtn.addEventListener("click", generatePassword);

updateAnalysis();