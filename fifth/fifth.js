const usernameRegex = /^[a-zA-Z0-9]{5,15}$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;
const phoneRegex = /^\+234\d{10}$/;

const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const phoneInput = document.getElementById("phone");

const usernameFeedback = document.getElementById("usernameFeedback");
const passwordFeedback = document.getElementById("passwordFeedback");
const phoneFeedback = document.getElementById("phoneFeedback");

function setFeedback(el, isValid, validMsg, invalidMsg) {
  if (isValid) {
    el.textContent = validMsg;
    el.className = "feedback valid";
  } else {
    el.textContent = invalidMsg;
    el.className = "feedback invalid";
  }
}

usernameInput.addEventListener("input", () => {
  setFeedback(usernameFeedback, usernameRegex.test(usernameInput.value), "Looks good", "5-15 characters, letters and numbers only");
});

passwordInput.addEventListener("input", () => {
  setFeedback(passwordFeedback, passwordRegex.test(passwordInput.value), "Strong password", "Needs 8+ chars, 1 uppercase, 1 number, 1 special character");
});

phoneInput.addEventListener("input", () => {
  setFeedback(phoneFeedback, phoneRegex.test(phoneInput.value), "Valid Nigerian number", "Format: +234 followed by 10 digits");
});

document.getElementById("regForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const allValid = usernameRegex.test(usernameInput.value) && passwordRegex.test(passwordInput.value) && phoneRegex.test(phoneInput.value);
  alert(allValid ? "Registration successful!" : "Please fix the errors before submitting.");
});