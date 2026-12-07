const defaultAppointments = [
  { id: 101, doctor: "Dr. Ahmed", specialty: "Cardiology", date: "2026-12-10", time: "09:00 AM", status: "Confirmed" },
  { id: 102, doctor: "Dr. Sara", specialty: "Dermatology", date: "2026-12-12", time: "10:30 AM", status: "Confirmed" },
  { id: 103, doctor: "Dr. Omar", specialty: "Pediatrics", date: "2026-12-14", time: "12:00 PM", status: "Confirmed" },
  { id: 104, doctor: "Dr. Nour", specialty: "Orthopedics", date: "2026-12-15", time: "01:30 PM", status: "Confirmed" },
  { id: 105, doctor: "Dr. Youssef", specialty: "Dentistry", date: "2026-12-16", time: "10:30 AM", status: "Cancelled" },
  { id: 106, doctor: "Dr. Mazen", specialty: "Cardiology", date: "2026-12-18", time: "01:30 PM", status: "Confirmed" }
];

let myAppointments = JSON.parse(localStorage.getItem("appointments")) || defaultAppointments;
let activeRescheduleId = null;

const availableTimes = ["09:00 AM", "10:30 AM", "12:00 PM", "01:30 PM"];
const appointmentsListEl = document.getElementById("appointmentsList");

const rescheduleModal = document.getElementById("rescheduleModal");
const rescheduleForm = document.getElementById("rescheduleForm");
const rescheduleDateEl = document.getElementById("rescheduleDate");
const rescheduleTimeEl = document.getElementById("rescheduleTime");
const rescheduleInfoEl = document.getElementById("rescheduleInfo");
const rescheduleErrorEl = document.getElementById("rescheduleError");

function saveAppointments() {
  localStorage.setItem("appointments", JSON.stringify(myAppointments));
}

function updateStats() {
  document.getElementById("totalCount").textContent = myAppointments.length;
  document.getElementById("upcomingCount").textContent =
    myAppointments.filter(a => a.status === "Confirmed").length;
  document.getElementById("cancelledCount").textContent =
    myAppointments.filter(a => a.status === "Cancelled").length;
}

function renderAppointments() {
  appointmentsListEl.innerHTML = "";

  if (myAppointments.length === 0) {
    const emptyRow = document.createElement("tr");
    const emptyCell = document.createElement("td");
    emptyCell.colSpan = 7;
    emptyCell.className = "empty-state";
    emptyCell.textContent = "No booked appointments yet.";
    emptyRow.appendChild(emptyCell);
    appointmentsListEl.appendChild(emptyRow);
    return;
  }

  myAppointments.forEach(app => {
    const isCancelled = app.status === "Cancelled";
    const row = document.createElement("tr");

    const idCell = document.createElement("td");
    idCell.textContent = `#${app.id}`;

    const doctorCell = document.createElement("td");
    doctorCell.textContent = app.doctor;

    const specialtyCell = document.createElement("td");
    specialtyCell.textContent = app.specialty;

    const dateCell = document.createElement("td");
    dateCell.textContent = app.date;

    const timeCell = document.createElement("td");
    timeCell.textContent = app.time;

    const statusCell = document.createElement("td");
    const statusBadge = document.createElement("span");
    statusBadge.className = isCancelled ? "cancelled" : "confirmed";
    statusBadge.textContent = app.status;
    statusCell.appendChild(statusBadge);

    const actionCell = document.createElement("td");
    if (isCancelled) {
      const closedLabel = document.createElement("span");
      closedLabel.className = "no-action";
      closedLabel.textContent = "No actions";
      actionCell.appendChild(closedLabel);
    } else {
      const actionGroup = document.createElement("div");
      actionGroup.className = "action-group";

      const rescheduleBtn = document.createElement("button");
      rescheduleBtn.type = "button";
      rescheduleBtn.className = "small-btn reschedule-btn";
      rescheduleBtn.textContent = "Reschedule";
      rescheduleBtn.addEventListener("click", () => openRescheduleModal(app.id));

      const cancelBtn = document.createElement("button");
      cancelBtn.type = "button";
      cancelBtn.className = "small-btn cancel-btn";
      cancelBtn.textContent = "Cancel";
      cancelBtn.addEventListener("click", () => cancelApp(app.id));

      actionGroup.appendChild(rescheduleBtn);
      actionGroup.appendChild(cancelBtn);
      actionCell.appendChild(actionGroup);
    }

    row.append(idCell, doctorCell, specialtyCell, dateCell, timeCell, statusCell, actionCell);
    appointmentsListEl.appendChild(row);
  });
}

function cancelApp(id) {
  const app = myAppointments.find(a => a.id === id);
  if (!app || app.status === "Cancelled") return;

  if (confirm(`Cancel appointment #${app.id} with ${app.doctor}?`)) {
    app.status = "Cancelled";
    saveAppointments();
    renderAppointments();
    updateStats();
  }
}

function openRescheduleModal(id) {
  const app = myAppointments.find(a => a.id === id);
  if (!app || app.status === "Cancelled") return;

  activeRescheduleId = id;
  rescheduleInfoEl.textContent = `Appointment #${app.id} with ${app.doctor} (${app.specialty})`;
  rescheduleDateEl.value = app.date;
  rescheduleTimeEl.value = availableTimes.includes(app.time) ? app.time : availableTimes[0];
  rescheduleErrorEl.textContent = "";

  rescheduleModal.classList.add("open");
  rescheduleModal.setAttribute("aria-hidden", "false");
  rescheduleDateEl.focus();
}

function closeRescheduleModal() {
  activeRescheduleId = null;
  rescheduleErrorEl.textContent = "";
  rescheduleModal.classList.remove("open");
  rescheduleModal.setAttribute("aria-hidden", "true");
}

rescheduleForm.addEventListener("submit", event => {
  event.preventDefault();
  if (activeRescheduleId === null) return;

  const app = myAppointments.find(a => a.id === activeRescheduleId);
  if (!app) {
    closeRescheduleModal();
    return;
  }

  const newDate = rescheduleDateEl.value;
  const newTime = rescheduleTimeEl.value;

  if (!newDate) {
    rescheduleErrorEl.textContent = "Please choose a valid date.";
    return;
  }

  if (!availableTimes.includes(newTime)) {
    rescheduleErrorEl.textContent = "Please select a valid time slot.";
    return;
  }

  const conflict = myAppointments.some(
    a =>
      a.id !== app.id &&
      a.doctor === app.doctor &&
      a.date === newDate &&
      a.time === newTime &&
      a.status === "Confirmed"
  );

  if (conflict) {
    rescheduleErrorEl.textContent = "This time slot is already booked for this doctor.";
    return;
  }

  app.date = newDate;
  app.time = newTime;
  saveAppointments();
  renderAppointments();
  updateStats();
  closeRescheduleModal();
});

document.getElementById("closeModalBtn").addEventListener("click", closeRescheduleModal);
document.getElementById("cancelRescheduleBtn").addEventListener("click", closeRescheduleModal);
document.getElementById("modalBackdrop").addEventListener("click", closeRescheduleModal);

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && rescheduleModal.classList.contains("open")) {
    closeRescheduleModal();
  }
});

document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("currentUser");
  window.location.href = "../index.html";
});

renderAppointments();
updateStats();
