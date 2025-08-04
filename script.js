let inputSlider = document.getElementById("inputSlider");
let sliderValue = document.getElementById("sliderValue");
let passBox = document.getElementById("passBox");
let lowerCase = document.getElementById("lowercase");
let upperCase = document.getElementById("uppercase");
let numbers = document.getElementById("numbers");
let symbols = document.getElementById("symbols");
let genBtn = document.getElementById("genBtn");

// Display the initial slider value
sliderValue.textContent = inputSlider.value;

// Update value as the slider moves
inputSlider.addEventListener("input", () => {
  sliderValue.textContent = inputSlider.value;
});

// Generate password on button click
genBtn.addEventListener("click", () => {
  passBox.value = generatePassword();
});

let lowerChars = "abcdefghijklmnopqrstuvwxyz";
let upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let allNumbers = "0123456789";
let allSymbols = "~!@#$%^&*()-_=+[]{}|;:,.<>?/";

function generatePassword() {
  let genPassword = "";
  let allchars = "";

  allchars += lowerCase.checked ? lowerChars : "";
  allchars += upperCase.checked ? upperChars : "";
  allchars += numbers.checked ? allNumbers : "";
  allchars += symbols.checked ? allSymbols : "";

  if (allchars.length === 0) {
    return "Please select at least one option!";
  }

  for (let i = 1; i <= inputSlider.value; i++) {
    genPassword += allchars.charAt(Math.floor(Math.random() * allchars.length));
  }

  return genPassword;
}
