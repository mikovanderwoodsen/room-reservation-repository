const form = document.getElementById("reservationForm");
const errorBox = document.getElementById("errorBox");
const confirmationBox = document.getElementById("confirmationBox");
const emptyState = document.getElementById("emptyState");

function formatTime12Hour(timeString) {
  const [hourStr, minute] = timeString.split(":");
  let hour = parseInt(hourStr, 10);
  const ampm = hour >= 12 ? "PM" : "AM";
  hour = hour % 12 || 12;
  return `${hour}:${minute} ${ampm}`;
}

function showError(message) {
  errorBox.textContent = message;
  errorBox.classList.remove("hidden");
}

function clearError() {
  errorBox.textContent = "";
  errorBox.classList.add("hidden");
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const studentName = document.getElementById("studentName").value.trim();
  const studentId = document.getElementById("studentId").value.trim();
  const section = document.getElementById("section").value.trim();
  const room = document.getElementById("roomSelect").value;
  const reservationDate = document.getElementById("reservationDate").value;
  const timeIn = document.getElementById("timeIn").value;
  const timeOut = document.getElementById("timeOut").value;

  if (!studentName || !studentId || !section || !room || !reservationDate || !timeIn || !timeOut) {
    showError("Please fill out all required fields before submitting your reservation.");
    return;
  }
  const idPattern = /^\d{4}-\d{6,7}$/;
  if (!idPattern.test(studentId)) {
    showError("Invalid Student ID format. Use YYYY-XXXXXXX (for example: 2025-1030891).");
    return;
  }

  if (timeOut <= timeIn) {
    showError("Invalid schedule: Time Out must be later than Time In.");
    return;
  }

  clearError();
  emptyState.classList.add("hidden");

  const randomCode = Math.floor(1000 + Math.random() * 9000);
  document.getElementById("refNumber").textContent = `REQ-${randomCode}`;

  document.getElementById("outName").textContent = studentName;
  document.getElementById("outId").textContent = studentId;
  document.getElementById("outSection").textContent = section;
  document.getElementById("outRoom").textContent = room;
  document.getElementById("outDate").textContent = reservationDate;
  document.getElementById("outTime").textContent = `${formatTime12Hour(timeIn)} – ${formatTime12Hour(timeOut)}`;

  confirmationBox.classList.remove("hidden");
});