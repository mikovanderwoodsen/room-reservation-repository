const form = document.getElementById("reservationForm");
const errorMessage = document.getElementById("errorMessage");
const confirmationBox = document.getElementById("confirmationBox");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("studentName").value.trim();
  const id = document.getElementById("studentId").value.trim();
  const section = document.getElementById("section").value.trim();
  const room = document.getElementById("room").value;
  const date = document.getElementById("date").value;
  const timeIn = document.getElementById("timeIn").value;
  const timeOut = document.getElementById("timeOut").value;

  if (name === "" || id === "" || section === "" || room === "" || date === "" || timeIn === "" || timeOut === "") {
    errorMessage.textContent = "Please complete all fields before submitting your reservation.";
    errorMessage.style.display = "block";
    confirmationBox.style.display = "none";
    return;
  }

  if (timeOut <= timeIn) {
    errorMessage.textContent = "Time Out must be later than Time In. Please fix your schedule.";
    errorMessage.style.display = "block";
    confirmationBox.style.display = "none";
    return;
  }


  errorMessage.style.display = "none";

  document.getElementById("displayName").textContent = name;
  document.getElementById("displayId").textContent = id;
  document.getElementById("displaySection").textContent = section;
  document.getElementById("displayRoom").textContent = room;
  document.getElementById("displayDate").textContent = date;
  document.getElementById("displayTimeIn").textContent = timeIn;
  document.getElementById("displayTimeOut").textContent = timeOut;

  confirmationBox.style.display = "block";
});