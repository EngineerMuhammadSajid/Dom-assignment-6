const form = document.querySelector("#registration-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const message = document.querySelector("#form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  if (name.length === 0) {
    showMessage("Name is required", "error");
    nameInput.focus();
    return;
  }

  if (!email.includes("@")) {
    showMessage("Invalid Email", "error");
    emailInput.focus();
    return;
  }

  if (password.length < 6) {
    showMessage("Password must be at least 6 characters", "error");
    passwordInput.focus();
    return;
  }

  showMessage("Form Submitted Successfully", "success");
});

form.addEventListener("input", () => {
  if (message.textContent) {
    message.textContent = "";
    message.className = "message";
  }
});

form.addEventListener("reset", () => {
  message.textContent = "";
  message.className = "message";
});

function showMessage(text, type) {
  message.textContent = text;
  message.className = `message ${type}`;
}
