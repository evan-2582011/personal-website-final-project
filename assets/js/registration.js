const form = document.getElementById("registration-form");

const firstNameInput = document.getElementById("first-name");
const lastNameInput = document.getElementById("last-name");
const nimInput = document.getElementById("nim");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

function showError(input, errorId, message) {
  const errorText = document.getElementById(errorId);
  errorText.textContent = message;
  errorText.classList.remove("hidden");
  input.classList.remove("border-slate-300");
  input.classList.add("border-rose-400", "bg-rose-50");
}

function clearErrors() {
  const inputs = [firstNameInput, lastNameInput, nimInput, phoneInput, emailInput, passwordInput];
  const errorIds = [
    "error-first-name",
    "error-last-name",
    "error-nim",
    "error-phone",
    "error-email",
    "error-password"
  ];

  for (let i = 0; i < inputs.length; i++) {
    inputs[i].classList.remove("border-rose-400", "bg-rose-50");
    inputs[i].classList.add("border-slate-300");

    const errorText = document.getElementById(errorIds[i]);
    errorText.textContent = "";
    errorText.classList.add("hidden");
  }
}

function checkName(input, errorId, label) {
  const value = input.value.trim();

  if (value === "") {
    showError(input, errorId, label + " wajib diisi.");
    return false;
  }
  if (value.length > 40) {
    showError(input, errorId, label + " maksimal 40 karakter.");
    return false;
  }
  return true;
}

function checkNumber(input, errorId, label, maxLength) {
  const value = input.value;

  if (value === "") {
    showError(input, errorId, label + " wajib diisi.");
    return false;
  }
  if (!/^[0-9]+$/.test(value)) {
    showError(input, errorId, label + " hanya boleh berisi angka.");
    return false;
  }
  if (value.length > maxLength) {
    showError(input, errorId, label + " maksimal " + maxLength + " digit.");
    return false;
  }
  return true;
}

function checkEmail() {
  const value = emailInput.value;
  const emailPattern = /^[A-Za-z0-9]+(\.[A-Za-z0-9]+)*@unai\.edu$/;

  if (value === "") {
    showError(emailInput, "error-email", "Email wajib diisi.");
    return false;
  }
  if (!emailPattern.test(value)) {
    showError(emailInput, "error-email", "Gunakan email @unai.edu yang valid (huruf, angka, dan titik sebelum @).");
    return false;
  }
  return true;
}

function checkPassword() {
  const value = passwordInput.value;

  if (value === "") {
    showError(passwordInput, "error-password", "Kata sandi wajib diisi.");
    return false;
  }
  if (value.length < 8 || value.length > 16) {
    showError(passwordInput, "error-password", "Kata sandi harus 8 sampai 16 karakter.");
    return false;
  }
  if (!/^[A-Za-z0-9]+$/.test(value)) {
    showError(passwordInput, "error-password", "Kata sandi tidak boleh berisi spasi atau simbol.");
    return false;
  }
  if (!/[A-Z]/.test(value)) {
    showError(passwordInput, "error-password", "Kata sandi harus punya minimal 1 huruf besar.");
    return false;
  }
  if (!/[a-z]/.test(value)) {
    showError(passwordInput, "error-password", "Kata sandi harus punya minimal 1 huruf kecil.");
    return false;
  }
  if (!/[0-9]/.test(value)) {
    showError(passwordInput, "error-password", "Kata sandi harus punya minimal 1 angka.");
    return false;
  }
  return true;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  clearErrors();

  let valid = true;

  if (!checkName(firstNameInput, "error-first-name", "Nama depan")) valid = false;
  if (!checkName(lastNameInput, "error-last-name", "Nama belakang")) valid = false;
  if (!checkNumber(nimInput, "error-nim", "NIM", 7)) valid = false;
  if (!checkNumber(phoneInput, "error-phone", "Nomor telepon", 15)) valid = false;
  if (!checkEmail()) valid = false;
  if (!checkPassword()) valid = false;

  if (valid) {
    alert("Pendaftaran berhasil!");
    form.reset();
  }
});