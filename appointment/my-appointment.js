const bookingsList = document.getElementById("bookings-list");
const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {
    name: "Guest Patient",
    email: "guest@om3peer.test",
    role: "Patient"
};
const savedAppointments = JSON.parse(localStorage.getItem("clinicAppointments")) || [];
const appointments = savedAppointments.length ? savedAppointments : [{
    id: "OM-2026-001",
    specialty: "Cardiology",
    doctor: "Dr. Mazen",
    patientName: "Guest Patient",
    patientEmail: "guest@om3peer.test",
    date: "2026-12-18",
    time: "10:30 AM",
    status: "Confirmed",
    details: "General cardiac consultation. Please arrive 15 minutes before your appointment."
}];

let doctorView = "mine";

function saveAppointments() {
    localStorage.setItem("clinicAppointments", JSON.stringify(appointments));
}

function formatDate(dateValue) {
    const date = new Date(dateValue + "T12:00:00");

    return date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

function isDoctorAppointment(appointment) {
    return appointment.doctor.toLowerCase() === currentUser.name.toLowerCase();
}

function getVisibleAppointments() {
    if (currentUser.role === "Doctor") {
        return doctorView === "clinic" ? appointments : appointments.filter(isDoctorAppointment);
    }

    if (currentUser.role === "Patient") {
        return appointments.filter(function (appointment) {
            return appointment.patientEmail.toLowerCase() === currentUser.email.toLowerCase();
        });
    }

    return appointments;
}

function getTimeOptions(currentTime) {
    const times = ["09:00 AM", "10:30 AM", "12:00 PM", "01:30 PM"];

    return times.map(function (time) {
        return `<option ${time === currentTime ? "selected" : ""}>${time}</option>`;
    }).join("");
}

function getActions(appointment) {
    let actions = `<button type="button" class="action-button" data-action="details" data-id="${appointment.id}">View details</button>`;

    if (currentUser.role === "Patient" && appointment.status === "Confirmed") {
        actions += `<button type="button" class="action-button" data-action="reschedule" data-id="${appointment.id}">Reschedule</button>`;
        actions += `<button type="button" class="action-button" data-action="cancel" data-id="${appointment.id}">Cancel appointment</button>`;
    }

    return actions;
}

function getDetails(appointment) {
    if (!appointment.showDetails) {
        return "";
    }

    return `
        <div class="details-box">
            <h3>Visit details</h3>
            <p>${appointment.details}</p>
        </div>
    `;
}

function getRescheduleBox(appointment, cardIndex) {
    if (!appointment.rescheduling) {
        return "";
    }

    return `
        <div class="reschedule-box">
            <h3>Choose a new appointment time</h3>
            <div class="reschedule-group">
                <label for="new-date-${cardIndex}">New date</label>
                <input class="new-date" type="date" id="new-date-${cardIndex}" value="${appointment.date}">
            </div>
            <div class="reschedule-group">
                <label for="new-time-${cardIndex}">New time</label>
                <select class="new-time" id="new-time-${cardIndex}">${getTimeOptions(appointment.time)}</select>
            </div>
            <div class="reschedule-actions">
                <button type="button" class="action-button" data-action="save" data-id="${appointment.id}" data-card-index="${cardIndex}">Save changes</button>
                <button type="button" class="action-button" data-action="close" data-id="${appointment.id}">Close</button>
            </div>
        </div>
    `;
}

function showViewSelector() {
    if (currentUser.role !== "Doctor") {
        return;
    }

    const selector = document.createElement("select");
    selector.innerHTML = '<option value="mine">My appointments</option><option value="clinic">All clinic appointments</option>';
    selector.value = doctorView;
    selector.addEventListener("change", function () {
        doctorView = selector.value;
        showAppointments();
    });
    bookingsList.before(selector);
}

function showAppointments() {
    const visibleAppointments = getVisibleAppointments();

    bookingsList.innerHTML = "";

    if (!visibleAppointments.length) {
        bookingsList.textContent = "No appointments to show yet.";
        return;
    }

    visibleAppointments.forEach(function (appointment, cardIndex) {
        const bookingCard = document.createElement("article");
        const patientInfo = currentUser.role === "Doctor"
            ? `<div class="booking-item"><span>Patient</span><strong>${appointment.patientName}</strong></div>`
            : "";

        bookingCard.className = "booking-card";
        bookingCard.innerHTML = `
            <div class="booking-head">
                <span class="booking-number">${cardIndex + 1}</span>
                <div>
                    <h2>${currentUser.role === "Doctor" ? "Clinic appointment" : "My appointment"}</h2>
                    <p>${appointment.specialty} with ${appointment.doctor}</p>
                </div>
            </div>
            <div class="booking-data">
                <div class="booking-item"><span>Appointment ID</span><strong>#${appointment.id}</strong></div>
                ${patientInfo}
                <div class="booking-item"><span>Doctor</span><strong>${appointment.doctor}</strong></div>
                <div class="booking-item"><span>Date and time</span><strong>${formatDate(appointment.date)}, ${appointment.time}</strong></div>
                <div class="booking-item"><span>Status</span><strong class="status-text">${appointment.status}</strong></div>
            </div>
            ${getDetails(appointment)}
            ${getRescheduleBox(appointment, cardIndex)}
            <div class="booking-actions">${getActions(appointment)}</div>
        `;

        bookingsList.appendChild(bookingCard);
    });
}

bookingsList.addEventListener("click", function (event) {
    const button = event.target.closest(".action-button");

    if (!button) {
        return;
    }

    const appointment = appointments.find(function (item) {
        return item.id === button.dataset.id;
    });

    if (!appointment) {
        return;
    }

    if (button.dataset.action === "details") {
        appointment.showDetails = !appointment.showDetails;
    }

    if (button.dataset.action === "reschedule") {
        appointment.rescheduling = true;
    }

    if (button.dataset.action === "close") {
        appointment.rescheduling = false;
    }

    if (button.dataset.action === "cancel") {
        appointment.status = "Cancelled";
        appointment.rescheduling = false;
    }

    if (button.dataset.action === "save") {
        appointment.date = document.getElementById(`new-date-${button.dataset.cardIndex}`).value;
        appointment.time = document.getElementById(`new-time-${button.dataset.cardIndex}`).value;
        appointment.rescheduling = false;
    }

    saveAppointments();
    showAppointments();
});

showViewSelector();
showAppointments();
