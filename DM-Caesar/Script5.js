// Language Management
const languageToggle = document.getElementById("languageToggle");
let currentLanguage = localStorage.getItem("language") || "en";

// Initialize language
if (currentLanguage === "kh") {
  languageToggle.checked = true;
  switchToKhmer();
} else {
  languageToggle.checked = false;
  switchToEnglish();
}

languageToggle.addEventListener("change", function () {
  if (this.checked) {
    switchToKhmer();
    localStorage.setItem("language", "kh");
    showTranslationPopup(
      "ភាសាត្រូវបានផ្លាស់ប្តូរទៅជាភាសាខ្មែរ",
      "Language changed to Khmer",
    );
  } else {
    switchToEnglish();
    localStorage.setItem("language", "en");
    showTranslationPopup(
      "Language changed to English",
      "ភាសាត្រូវបានផ្លាស់ប្តូរទៅជាភាសាអង់គ្លេស",
    );
  }
});

function switchToKhmer() {
  document.body.classList.add("khmer");
  updateTextContent("kh");
}

function switchToEnglish() {
  document.body.classList.remove("khmer");
  updateTextContent("en");
}

function updateTextContent(lang) {
  document.querySelectorAll("[data-en], [data-kh]").forEach((element) => {
    if (lang === "kh" && element.hasAttribute("data-kh")) {
      element.textContent = element.getAttribute("data-kh");
    } else if (lang === "en" && element.hasAttribute("data-en")) {
      element.textContent = element.getAttribute("data-en");
    }
  });
}

function showTranslationPopup(messageEn, messageKh) {
  const popup = document.getElementById("translationPopup");
  const popupMessage = document.getElementById("popupMessage");

  if (currentLanguage === "kh") {
    popupMessage.textContent = messageKh;
  } else {
    popupMessage.textContent = messageEn;
  }

  popup.classList.remove("hidden");
  setTimeout(() => {
    popup.classList.add("hidden");
  }, 3000);
}

function closeTranslationPopup() {
  document.getElementById("translationPopup").classList.add("hidden");
}

// Dark Mode Toggle
const darkModeToggle = document.getElementById("darkModeToggle");
const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)");

// Check for saved theme or preferred scheme
if (
  localStorage.getItem("color-theme") === "dark" ||
  (!("color-theme" in localStorage) && prefersDarkScheme.matches)
) {
  document.documentElement.classList.add("dark");
  darkModeToggle.checked = true;
} else {
  document.documentElement.classList.remove("dark");
  darkModeToggle.checked = false;
}

darkModeToggle.addEventListener("change", function () {
  if (this.checked) {
    document.documentElement.classList.add("dark");
    localStorage.setItem("color-theme", "dark");
  } else {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("color-theme", "light");
  }
});

// Caesar Cipher Functions
let caesarShift = 3;

function updateShift() {
  caesarShift = Math.min(
    25,
    Math.max(1, parseInt(document.getElementById("caesarShiftSlider").value)),
  );
  document.getElementById("caesarShiftValue").textContent = caesarShift;
  document.getElementById("caesarShiftSlider").value = caesarShift;
}

function increaseShift() {
  caesarShift = Math.min(25, caesarShift + 1);
  document.getElementById("caesarShiftValue").textContent = caesarShift;
  document.getElementById("caesarShiftSlider").value = caesarShift;
}

function decreaseShift() {
  caesarShift = Math.max(1, caesarShift - 1);
  document.getElementById("caesarShiftValue").textContent = caesarShift;
  document.getElementById("caesarShiftSlider").value = caesarShift;
}

function caesarCipher(text, shift, encrypt = true) {
  return text.replace(/[A-Za-z]/g, function (char) {
    const base = char <= "Z" ? 65 : 97;
    const offset = encrypt ? shift : (26 - shift) % 26;
    return String.fromCharCode(
      ((char.charCodeAt(0) - base + offset) % 26) + base,
    );
  });
}

function encryptCaesar() {
  const input = document.getElementById("caesarInput").value;
  const bruteForce = document.getElementById("caesarBruteForceToggle").checked;

  if (bruteForce) {
    let results = [];
    for (let shift = 1; shift <= 25; shift++) {
      const encrypted = caesarCipher(input, shift, true);
      results.push(`Shift ${shift.toString().padStart(2, "0")}: ${encrypted}`);
    }
    document.getElementById("caesarOutput").value = results.join("\n");
  } else {
    const encrypted = caesarCipher(input, caesarShift, true);
    document.getElementById("caesarOutput").value = encrypted;
  }

  // Animation feedback
  const button = event.target.closest("button");
  button.classList.add("scale-95");
  setTimeout(() => button.classList.remove("scale-95"), 300);
}

function decryptCaesar() {
  const input = document.getElementById("caesarInput").value;
  const bruteForce = document.getElementById("caesarBruteForceToggle").checked;

  if (bruteForce) {
    let results = [];
    for (let shift = 1; shift <= 25; shift++) {
      const decrypted = caesarCipher(input, shift, false);
      results.push(`Shift ${shift.toString().padStart(2, "00")}: ${decrypted}`);
    }
    document.getElementById("caesarOutput").value = results.join("\n");
  } else {
    const decrypted = caesarCipher(input, caesarShift, false);
    document.getElementById("caesarOutput").value = decrypted;
  }

  // Animation feedback
  const button = event.target.closest("button");
  button.classList.add("scale-95");
  setTimeout(() => button.classList.remove("scale-95"), 300);
}

// Affine Cipher Functions
function modInverse(a, m) {
  for (let x = 1; x < m; x++) {
    if ((a * x) % m === 1) return x;
  }
  return 1;
}

function affineCipher(text, a, b, encrypt = true) {
  const m = 26;
  if (encrypt) {
    return text.replace(/[A-Za-z]/g, function (char) {
      const base = char <= "Z" ? 65 : 97;
      const x = char.charCodeAt(0) - base;
      const encrypted = (a * x + b) % m;
      return String.fromCharCode(encrypted + base);
    });
  } else {
    const aInv = modInverse(a, m);
    return text.replace(/[A-Za-z]/g, function (char) {
      const base = char <= "Z" ? 65 : 97;
      const y = char.charCodeAt(0) - base;
      const decrypted = (aInv * (y - b + m)) % m;
      return String.fromCharCode(decrypted + base);
    });
  }
}

function encryptAffine() {
  const input = document.getElementById("affineInput").value;
  const a = parseInt(document.getElementById("affineA").value);
  const b = parseInt(document.getElementById("affineB").value) % 26;

  if (input) {
    const encrypted = affineCipher(input, a, b, true);
    document.getElementById("affineOutput").value = encrypted;
  }
}

function decryptAffine() {
  const input = document.getElementById("affineInput").value;
  const a = parseInt(document.getElementById("affineA").value);
  const b = parseInt(document.getElementById("affineB").value) % 26;

  if (input) {
    const decrypted = affineCipher(input, a, b, false);
    document.getElementById("affineOutput").value = decrypted;
  }
}

// Transposition Cipher Functions
let transpositionMethod = "rail";
let railCount = 3;

function setTranspositionMethod(method) {
  transpositionMethod = method;

  // Update button styles
  document.querySelectorAll(".method-btn").forEach((btn) => {
    btn.classList.remove(
      "active",
      "border-accent",
      "bg-accent/10",
      "text-accent",
    );
    btn.classList.add("border-gray-300", "dark:border-gray-600");
  });

  if (method === "rail") {
    document
      .getElementById("railFenceBtn")
      .classList.add("active", "border-accent", "bg-accent/10", "text-accent");
    document
      .getElementById("railFenceBtn")
      .classList.remove("border-gray-300", "dark:border-gray-600");
    document.getElementById("railFenceControls").classList.remove("hidden");
    document.getElementById("columnarControls").classList.add("hidden");
  } else {
    document
      .getElementById("columnarBtn")
      .classList.add("active", "border-accent", "bg-accent/10", "text-accent");
    document
      .getElementById("columnarBtn")
      .classList.remove("border-gray-300", "dark:border-gray-600");
    document.getElementById("railFenceControls").classList.add("hidden");
    document.getElementById("columnarControls").classList.remove("hidden");
  }
}

function adjustRails(delta) {
  railCount = Math.max(2, Math.min(10, railCount + delta));
  document.getElementById("railCount").textContent = railCount;
}

function railFenceEncrypt(text, rails) {
  if (rails <= 1) return text;

  const fence = Array(rails)
    .fill()
    .map(() => []);
  let rail = 0;
  let direction = 1;

  for (let i = 0; i < text.length; i++) {
    fence[rail].push(text[i]);
    rail += direction;

    if (rail === rails - 1 || rail === 0) {
      direction *= -1;
    }
  }

  return fence.flat().join("");
}

function railFenceDecrypt(text, rails) {
  if (rails <= 1) return text;

  const pattern = Array(text.length).fill(0);
  let rail = 0;
  let direction = 1;

  for (let i = 0; i < text.length; i++) {
    pattern[i] = rail;
    rail += direction;

    if (rail === rails - 1 || rail === 0) {
      direction *= -1;
    }
  }

  const fence = Array(rails)
    .fill()
    .map(() => []);
  let index = 0;

  for (let r = 0; r < rails; r++) {
    for (let i = 0; i < text.length; i++) {
      if (pattern[i] === r) {
        fence[r].push(text[index++]);
      }
    }
  }

  rail = 0;
  direction = 1;
  let result = "";

  for (let i = 0; i < text.length; i++) {
    result += fence[rail].shift();
    rail += direction;

    if (rail === rails - 1 || rail === 0) {
      direction *= -1;
    }
  }

  return result;
}

function columnarEncrypt(text, key) {
  const keyArray = key.split(" ").map(Number);
  const numCols = keyArray.length;
  const numRows = Math.ceil(text.length / numCols);

  // Create grid
  const grid = Array(numRows)
    .fill()
    .map(() => Array(numCols).fill(""));

  for (let i = 0; i < text.length; i++) {
    const row = Math.floor(i / numCols);
    const col = i % numCols;
    grid[row][col] = text[i];
  }

  // Read columns in key order
  let result = "";
  for (let k = 1; k <= numCols; k++) {
    const colIndex = keyArray.indexOf(k);
    for (let row = 0; row < numRows; row++) {
      if (grid[row][colIndex]) {
        result += grid[row][colIndex];
      }
    }
  }

  return result;
}

function columnarDecrypt(text, key) {
  const keyArray = key.split(" ").map(Number);
  const numCols = keyArray.length;
  const numRows = Math.ceil(text.length / numCols);

  // Calculate column lengths
  const colLengths = Array(numCols).fill(Math.floor(text.length / numCols));
  const remainder = text.length % numCols;
  for (let i = 0; i < remainder; i++) {
    colLengths[i]++;
  }

  // Create grid
  const grid = Array(numRows)
    .fill()
    .map(() => Array(numCols).fill(""));
  let index = 0;

  // Fill columns in key order
  for (let k = 1; k <= numCols; k++) {
    const colIndex = keyArray.indexOf(k);
    for (let row = 0; row < colLengths[colIndex]; row++) {
      grid[row][colIndex] = text[index++];
    }
  }

  // Read row by row
  let result = "";
  for (let row = 0; row < numRows; row++) {
    for (let col = 0; col < numCols; col++) {
      if (grid[row][col]) {
        result += grid[row][col];
      }
    }
  }

  return result;
}

function encryptTransposition() {
  const input = document.getElementById("transpositionInput").value;

  if (transpositionMethod === "rail") {
    const encrypted = railFenceEncrypt(input, railCount);
    document.getElementById("transpositionOutput").value = encrypted;
  } else {
    const key = document.getElementById("columnKey").value;
    if (key) {
      const encrypted = columnarEncrypt(input, key);
      document.getElementById("transpositionOutput").value = encrypted;
    }
  }
}

function decryptTransposition() {
  const input = document.getElementById("transpositionInput").value;

  if (transpositionMethod === "rail") {
    const decrypted = railFenceDecrypt(input, railCount);
    document.getElementById("transpositionOutput").value = decrypted;
  } else {
    const key = document.getElementById("columnKey").value;
    if (key) {
      const decrypted = columnarDecrypt(input, key);
      document.getElementById("transpositionOutput").value = decrypted;
    }
  }
}

// RSA Functions - FIXED VERSION
let rsaKeys = {
  p: 61,
  q: 53,
  n: 3233,
  e: 17,
  d: 2753,
  phi: 3120,
};

function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function modInverseRSA(e, phi) {
  for (let d = 1; d < phi; d++) {
    if ((e * d) % phi === 1) {
      return d;
    }
  }
  return -1;
}

function generateRSAKeys() {
  const p = parseInt(document.getElementById("rsaP").value);
  const q = parseInt(document.getElementById("rsaQ").value);

  if (!isPrime(p) || !isPrime(q)) {
    alert("Please enter prime numbers only!");
    return;
  }

  if (p === q) {
    alert("p and q must be different prime numbers!");
    return;
  }

  const n = p * q;
  const phi = (p - 1) * (q - 1);

  // Choose e (commonly 65537, but using small numbers for demo)
  let e = 2;
  while (e < phi) {
    if (gcd(e, phi) === 1) {
      break;
    }
    e++;
  }

  // Calculate d (modular inverse of e mod phi)
  const d = modInverseRSA(e, phi);

  if (d === -1) {
    alert("Could not generate valid keys. Try different prime numbers.");
    return;
  }

  rsaKeys = { p, q, n, e, d, phi };

  document.getElementById("publicKey").textContent = `(${n}, ${e})`;
  document.getElementById("privateKey").textContent = `(${n}, ${d})`;

  // Show success message
  alert(
    "✅ Keys generated successfully!\n\nPublic Key: (" +
      n +
      ", " +
      e +
      ")\nPrivate Key: (" +
      n +
      ", " +
      d +
      ")",
  );
}

function modPow(base, exponent, modulus) {
  if (modulus === 1) return 0;
  let result = 1;
  base = base % modulus;
  while (exponent > 0) {
    if (exponent % 2 === 1) {
      result = (result * base) % modulus;
    }
    base = (base * base) % modulus;
    exponent = Math.floor(exponent / 2);
  }
  return result;
}

function encryptRSA() {
  const input = document.getElementById("rsaInput").value;
  const { n, e } = rsaKeys;

  if (!input) {
    alert("Please enter text to encrypt!");
    return;
  }

  // Check if input contains commas (might be trying to decrypt)
  if (input.includes(",")) {
    alert(
      "For encryption, please enter plain text without commas.\nFor decryption, use the Decrypt button.",
    );
    return;
  }

  // Convert text to numbers and encrypt
  const encryptedNumbers = [];

  for (let i = 0; i < input.length; i++) {
    const charCode = input.charCodeAt(i);

    // For larger numbers, we need to use modular exponentiation properly
    const encrypted = modPow(charCode, e, n);
    encryptedNumbers.push(encrypted);
  }

  document.getElementById("rsaOutput").value = encryptedNumbers.join(", ");
}

function decryptRSA() {
  const input = document.getElementById("rsaInput").value;
  const { n, d } = rsaKeys;

  if (!input) {
    alert("Please enter comma-separated numbers to decrypt!");
    return;
  }

  // Parse comma-separated numbers
  const numbers = input
    .split(",")
    .map((num) => {
      const trimmed = num.trim();
      return parseInt(trimmed);
    })
    .filter((num) => !isNaN(num));

  if (numbers.length === 0) {
    document.getElementById("rsaOutput").value =
      "Invalid input - please enter comma-separated numbers";
    return;
  }

  let result = "";
  for (const num of numbers) {
    // Use modPow for decryption
    const decrypted = modPow(num, d, n);
    result += String.fromCharCode(decrypted);
  }

  document.getElementById("rsaOutput").value = result;
}

// Copy to clipboard
function copyToClipboard(elementId) {
  const textarea = document.getElementById(elementId);
  textarea.select();
  textarea.setSelectionRange(0, 99999);
  document.execCommand("copy");

  // Visual feedback
  const button = event.target.closest("button");
  const originalHTML = button.innerHTML;
  button.innerHTML = '<i class="fas fa-check"></i>';
  button.classList.add("bg-green-500", "dark:bg-green-600");
  setTimeout(() => {
    button.innerHTML = originalHTML;
    button.classList.remove("bg-green-500", "dark:bg-green-600");
  }, 2000);
}

// Mobile Menu
document.getElementById("mobileMenuBtn").addEventListener("click", function () {
  document.getElementById("mobileMenu").classList.toggle("hidden");
});

// Close mobile menu when clicking links
document.querySelectorAll("#mobileMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("mobileMenu").classList.add("hidden");
  });
});

// Scroll animations
function checkVisibility() {
  const elements = document.querySelectorAll(".fade-in");
  elements.forEach((element) => {
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      element.classList.add("visible");
    }
  });
}

// Back to Top
function toggleBackToTop() {
  const button = document.getElementById("backToTop");
  if (window.pageYOffset > 300) {
    button.classList.remove("hidden");
  } else {
    button.classList.add("hidden");
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Scroll to section function
function scrollToSection(sectionId) {
  document.getElementById(sectionId).scrollIntoView({ behavior: "smooth" });
}

// Update active nav dot on scroll
window.addEventListener("scroll", function () {
  const sections = [
    "home",
    "history",
    "caesar",
    "affine",
    "transposition",
    "rsa",
    "about",
  ];
  const navItems = document.querySelectorAll(".floating-nav-item");

  let current = "";
  sections.forEach((section) => {
    const element = document.getElementById(section);
    if (element) {
      const rect = element.getBoundingClientRect();
      if (rect.top <= 100 && rect.bottom >= 100) {
        current = section;
      }
    }
  });

  navItems.forEach((item) => {
    item.classList.remove("active");
    if (item.getAttribute("onclick")?.includes(current)) {
      item.classList.add("active");
    }
  });

  toggleBackToTop();
  checkVisibility();
});

// Initialize event listeners
document.addEventListener("DOMContentLoaded", function () {
  // Initialize Caesar sliders
  document
    .getElementById("caesarShiftSlider")
    .addEventListener("input", function (e) {
      caesarShift = parseInt(e.target.value);
      document.getElementById("caesarShiftValue").textContent = caesarShift;
    });

  // Initialize Transposition buttons
  document.querySelectorAll(".method-btn").forEach((btn) => {
    btn.classList.remove(
      "active",
      "border-accent",
      "bg-accent/10",
      "text-accent",
    );
  });
  document
    .getElementById("railFenceBtn")
    .classList.add("active", "border-accent", "bg-accent/10", "text-accent");

  // Initial animations
  checkVisibility();

  // Add example text for demonstration
  document.getElementById("caesarInput").value = "HELLO";
  document.getElementById("affineInput").value = "HELLO";
  document.getElementById("transpositionInput").value = "HELLO WORLD";
  document.getElementById("rsaInput").value = "HELLO";

  // Initial encryption for Caesar
  setTimeout(() => {
    if (document.getElementById("caesarInput").value) {
      const encrypted = caesarCipher("HELLO", 3, true);
      document.getElementById("caesarOutput").value = encrypted;
    }
  }, 500);
});
