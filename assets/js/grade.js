const form = document.getElementById("grade-form");
const resetButton = document.getElementById("reset-button");
const feedback = document.getElementById("feedback");

const nameInput = document.getElementById("student-name");
const nimInput = document.getElementById("student-nim");
const score1Input = document.getElementById("score1");
const score2Input = document.getElementById("score2");
const score3Input = document.getElementById("score3");

const resultBox = document.getElementById("result");
const resultEmpty = document.getElementById("result-empty");
const historyBody = document.getElementById("history-body");
const historyTable = document.getElementById("history-table");
const historyEmpty = document.getElementById("history-empty");

function convertGrade(score) {
  if (score >= 96) {
    return { letter: "A", point: 4.00 };
  } else if (score >= 90) {
    return { letter: "A-", point: 3.67 };
  } else if (score >= 86) {
    return { letter: "B+", point: 3.33 };
  } else if (score >= 80) {
    return { letter: "B", point: 3.00 };
  } else if (score >= 76) {
    return { letter: "B-", point: 2.67 };
  } else if (score >= 70) {
    return { letter: "C+", point: 2.33 };
  } else if (score >= 65) {
    return { letter: "C", point: 2.00 };
  } else if (score >= 60) {
    return { letter: "C-", point: 1.67 };
  } else if (score >= 55) {
    return { letter: "D+", point: 1.33 };
  } else if (score >= 50) {
    return { letter: "D", point: 1.00 };
  } else {
    return { letter: "F", point: 0.00 };
  }
}

function showError(input, errorId, message) {
  const errorText = document.getElementById(errorId);
  errorText.textContent = message;
  errorText.classList.remove("hidden");
  input.classList.remove("border-slate-300");
  input.classList.add("border-rose-400", "bg-rose-50");
}

function clearErrors() {
  const inputs = [nameInput, nimInput, score1Input, score2Input, score3Input];
  const errorIds = ["error-name", "error-nim", "error-score1", "error-score2", "error-score3"];

  for (let i = 0; i < inputs.length; i++) {
    inputs[i].classList.remove("border-rose-400", "bg-rose-50");
    inputs[i].classList.add("border-slate-300");

    const errorText = document.getElementById(errorIds[i]);
    errorText.textContent = "";
    errorText.classList.add("hidden");
  }
}

function showFeedback(message, isSuccess) {
  feedback.textContent = message;
  feedback.classList.remove("hidden", "bg-emerald-100", "text-emerald-800", "bg-rose-100", "text-rose-800");

  if (isSuccess) {
    feedback.classList.add("bg-emerald-100", "text-emerald-800");
  } else {
    feedback.classList.add("bg-rose-100", "text-rose-800");
  }
}

function checkScore(input, errorId) {
  const text = input.value.trim();
  const num = Number(text);

  if (text === "") {
    showError(input, errorId, "Nilai wajib diisi.");
    return false;
  }
  if (isNaN(num)) {
    showError(input, errorId, "Nilai harus berupa angka.");
    return false;
  }
  if (num < 0 || num > 100) {
    showError(input, errorId, "Nilai harus antara 0 sampai 100.");
    return false;
  }
  return true;
}

function validateForm() {
  let valid = true;
  clearErrors();

  const name = nameInput.value.trim();
  const nim = nimInput.value.trim();

  if (name === "") {
    showError(nameInput, "error-name", "Nama mahasiswa wajib diisi.");
    valid = false;
  }

  if (nim === "") {
    showError(nimInput, "error-nim", "NIM wajib diisi.");
    valid = false;
  } else if (!/^[0-9]+$/.test(nim)) {
    showError(nimInput, "error-nim", "NIM hanya boleh berisi angka.");
    valid = false;
  }

  if (!checkScore(score1Input, "error-score1")) valid = false;
  if (!checkScore(score2Input, "error-score2")) valid = false;
  if (!checkScore(score3Input, "error-score3")) valid = false;

  return valid;
}

function addHistory(name, nim, average, letter, point) {
  const row = document.createElement("tr");
  row.className = "border-b border-slate-200 hover:bg-slate-50";

  const values = [name, nim, average.toFixed(2), letter, point.toFixed(2)];
  for (let i = 0; i < values.length; i++) {
    const cell = document.createElement("td");
    cell.className = i === 3 ? "px-3 py-2 font-semibold text-indigo-700" : "px-3 py-2";
    cell.textContent = values[i];
    row.appendChild(cell);
  }

  historyBody.prepend(row);
  historyTable.classList.remove("hidden");
  historyEmpty.classList.add("hidden");
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!validateForm()) {
    showFeedback("Perhitungan gagal. Periksa kembali input yang salah.", false);
    return;
  }

  const name = nameInput.value.trim();
  const nim = nimInput.value.trim();
  const s1 = Number(score1Input.value.trim());
  const s2 = Number(score2Input.value.trim());
  const s3 = Number(score3Input.value.trim());

  const average = (s1 + s2 + s3) / 3;
  const grade = convertGrade(Math.round(average));

  document.getElementById("out-name").textContent = name;
  document.getElementById("out-nim").textContent = nim;
  document.getElementById("out-average").textContent = average.toFixed(2);
  document.getElementById("out-letter").textContent = grade.letter;
  document.getElementById("out-point").textContent = grade.point.toFixed(2);

  resultEmpty.classList.add("hidden");
  resultBox.classList.remove("hidden");

  addHistory(name, nim, average, grade.letter, grade.point);
  showFeedback("Nilai berhasil dihitung!", true);
});

resetButton.addEventListener("click", function () {
  form.reset();
  clearErrors();
  feedback.classList.add("hidden");
  resultBox.classList.add("hidden");
  resultEmpty.classList.remove("hidden");
});