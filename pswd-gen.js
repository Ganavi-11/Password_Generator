// Select elements
const display = document.getElementById("password-display");
const genBtn = document.getElementById("generate-btn");
const copyBtn = document.getElementById("copy-btn");
const message = document.getElementById("message");

const lengthInput = document.getElementById("pwd-length");
const upper = document.getElementById("psw-upperCase");
const lower = document.getElementById("psw-lowerCase");
const number = document.getElementById("psw-number");
const symbol = document.getElementById("psw-symbols");

// Character setting
const upperSet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerSet = "abcdefghijklmnopqrstuvwxyz";
const numberSet = "0123456789";
const symbolSet = "!@#$%^&*()_+{}";

//  message fun
function showMessage(text) {
    message.textContent = text;
}

// Generate Password
genBtn.addEventListener("click", function () {
    //  password length
    let len = Number(lengthInput.value);
    // console.log(len);
    

    // Validate lengths
    if (len < 4 || len > 20) {
        showMessage("Password length must be between 4 and 20!");
        return;
    }

    // Checking  selected
    if (!upper.checked && !lower.checked && !number.checked && !symbol.checked) {
        showMessage("Select at least one option!");
        return;
    }


    let allChars = "";

    if (upper.checked) {
        allChars += upperSet;
    }
    if (lower.checked) {
        allChars += lowerSet;
    }
    if (number.checked) {
        allChars += numberSet;
    }
    if (symbol.checked) {
        allChars += symbolSet;
    }

    // Generate pswd variable
    let pwd = "";

    for (let i = 0; i < len; i++) {
        let randomIndex = Math.floor(Math.random() * allChars.length);
        pwd += allChars[randomIndex];
    }

    // Displaying password
    display.value = pwd;
    showMessage("Password generated!");
});

// Copy Password part
copyBtn.addEventListener("click", function () {
    if (!display.value) {
        showMessage("No password to copy!");
        return;
    }
    navigator.clipboard.writeText(display.value)
        .then(() => alert("Password copied"))
        .catch(() => alert("Failed to copy"));
});
