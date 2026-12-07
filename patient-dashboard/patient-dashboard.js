let myAppointments = JSON.parse(localStorage.getItem("appointments")) || [
  { id: 101, doctor: "Dr. Ahmed", specialty: "Cardiology", date: "2026-12-10", time: "09:00 AM", status: "Confirmed" },
  { id: 102, doctor: "Dr. Sara", specialty: "Dermatology", date: "2026-12-12", time: "10:30 AM", status: "Confirmed" },
  { id: 103, doctor: "Dr. Omar", specialty: "Pediatrics", date: "2026-12-14", time: "12:00 PM", status: "Confirmed" },
  { id: 104, doctor: "Dr. Nour", specialty: "Orthopedics", date: "2026-12-15", time: "01:30 PM", status: "Confirmed" },
  { id: 105, doctor: "Dr. Youssef", specialty: "Dentistry", date: "2026-12-16", time: "10:30 AM", status: "Cancelled" },
  { id: 106, doctor: "Dr. Mazen", specialty: "Cardiology", date: "2026-12-18", time: "01:30 PM", status: "Confirmed" }
];

const availableTimes = ["09:00 AM", "10:30 AM", "12:00 PM", "01:30 PM"];

function saveAppointments() {
  localStorage.setItem("appointments", JSON.stringify(myAppointments));
}

function updateStats() {
  document.getElementById("totalCount").textContent = myAppointments.length;
  document.getElementById("upcomingCount").textContent = myAppointments.filter(a => a.status === "Confirmed").length;
  document.getElementById("cancelledCount").textContent = myAppointments.filter(a => a.status === "Cancelled").length;
}

function renderAppointments() {
  const statusValue = document.getElementById("filterStatus").value;
  const tbody = document.getElementById("appointmentsList");

  const list = statusValue === "All"
    ? myAppointments
    : myAppointments.filter(a => a.status === statusValue);

  tbody.innerHTML = "";

  list.forEach(app => {
    const isCancelled = app.status === "Cancelled";
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>#${app.id}</td>
      <td>${app.doctor}</td>
      <td>${app.specialty}</td>
      <td>${app.date}</td>
      <td>${app.time}</td>
      <td><span class="${isCancelled ? "cancelled" : "confirmed"}">${app.status}</span></td>
      <td>
        <button class="small-btn reschedule-btn" onclick="rescheduleApp(${app.id})" ${isCancelled ? "disabled" : ""}>Reschedule</button>
        <button class="small-btn cancel-btn" onclick="cancelApp(${app.id})" ${isCancelled ? "disabled" : ""}>Cancel</button>
      </td>
    `;

    tbody.appendChild(row);
  });
}

function cancelApp(id) {
  const app = myAppointments.find(a => a.id === id);
  if (!app) return;

  if (confirm("Are you sure you want to cancel this appointment?")) {
    app.status = "Cancelled";
    saveAppointments();
    renderAppointments();
    updateStats();
  }
}

function rescheduleApp(id) {
  const app = myAppointments.find(a => a.id === id);
  if (!app) return;

  const newDate = prompt("Enter new date (YYYY-MM-DD):", app.date);
  if (!newDate) return;

  const newTime = prompt("Enter new time (09:00 AM, 10:30 AM, 12:00 PM, 01:30 PM):", app.time);
  if (!newTime || !availableTimes.includes(newTime)) {
    alert("Please enter a valid time slot.");
    return;
  }

  const conflict = myAppointments.some(
    a => a.id !== id && a.doctor === app.doctor && a.date === newDate && a.time === newTime && a.status === "Confirmed"
  );

  if (conflict) {
    alert("This time slot is already taken for this doctor.");
    return;
  }

  app.date = newDate;
  app.time = newTime;
  saveAppointments();
  renderAppointments();
}

document.getElementById("filterStatus").addEventListener("change", renderAppointments);

document.getElementById("logoutBtn").addEventListener("click", () => {
  window.location.href = "../index.html";
});

renderAppointments();
updateStats();