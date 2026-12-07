const specialtySelect = document.getElementById("specialty");
const doctorSelect = document.getElementById("doctor");
const bookingForm = document.getElementById("booking-form");
const dateInput = document.getElementById("appointment-date");

const doctors = {
    cardiology: ["Dr. Mazen", "Dr. Ahmed"],
    dermatology: ["Dr. Sara"],
    Pediatrics: ["Dr. Omar"],
    Orthopedics: ["Dr. Nour"],
    Dentistry: ["Dr. Youssef"]
};

const doctorById = {
    1: { specialty: "cardiology", name: "Dr. Ahmed" },
    2: { specialty: "dermatology", name: "Dr. Sara" },
    3: { specialty: "Pediatrics", name: "Dr. Omar" },
    4: { specialty: "Orthopedics", name: "Dr. Nour" },
    5: { specialty: "Dentistry", name: "Dr. Youssef" },
    6: { specialty: "cardiology", name: "Dr. Mazen" }
};

const timeLabels = {
    "09:00": "09:00 AM",
    "10:30": "10:30 AM",
    "12:00": "12:00 PM",
    "01:30": "01:30 PM"
};

const defaultClinicAppointments = [{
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

const defaultDashboardAppointments = [
    { id: 101, doctor: "Dr. Ahmed", specialty: "Cardiology", date: "2026-12-10", time: "09:00 AM", status: "Confirmed" },
    { id: 102, doctor: "Dr. Sara", specialty: "Dermatology", date: "2026-12-12", time: "10:30 AM", status: "Confirmed" },
    { id: 103, doctor: "Dr. Omar", specialty: "Pediatrics", date: "2026-12-14", time: "12:00 PM", status: "Confirmed" },
    { id: 104, doctor: "Dr. Nour", specialty: "Orthopedics", date: "2026-12-15", time: "01:30 PM", status: "Confirmed" },
    { id: 105, doctor: "Dr. Youssef", specialty: "Dentistry", date: "2026-12-16", time: "10:30 AM", status: "Cancelled" },
    { id: 106, doctor: "Dr. Mazen", specialty: "Cardiology", date: "2026-12-18", time: "01:30 PM", status: "Confirmed" }
];

function populateDoctors(selectedSpecialty) {
    doctorSelect.innerHTML = '<option value="">Select doctor</option>';
    doctorSelect.disabled = !selectedSpecialty;

    if (!selectedSpecialty || !doctors[selectedSpecialty]) {
        doctorSelect.innerHTML = '<option value="">Select specialty first</option>';
        return;
    }

    doctors[selectedSpecialty].forEach(function (doctor) {
        const doctorOption = document.createElement("option");
        doctorOption.value = doctor;
        doctorOption.textContent = doctor;
        doctorSelect.appendChild(doctorOption);
    });
}

specialtySelect.addEventListener("change", function () {
    populateDoctors(specialtySelect.value);
});

window.addEventListener("DOMContentLoaded", function () {
    const params = new URLSearchParams(window.location.search);
    const doctorId = parseInt(params.get("doctorId"), 10);
    const matchedDoctor = doctorById[doctorId];

    if (matchedDoctor) {
        specialtySelect.value = matchedDoctor.specialty;
        populateDoctors(matchedDoctor.specialty);
        doctorSelect.value = matchedDoctor.name;
    }
});

bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const selectedSpecialty = specialtySelect.value;
    const selectedDoctor = doctorSelect.value;
    const selectedDate = dateInput.value;
    const selectedTimeInput = bookingForm.querySelector('input[name="time"]:checked');

    if (!selectedSpecialty) {
        alert("Please select a specialty.");
        return;
    }
    if (!selectedDoctor) {
        alert("Please select a doctor.");
        return;
    }
    if (!selectedDate) {
        alert("Please choose an appointment date.");
        return;
    }
    if (!selectedTimeInput) {
        alert("Please select an available time.");
        return;
    }

    const specialtyLabel = specialtySelect.options[specialtySelect.selectedIndex].textContent;
    const timeLabel = timeLabels[selectedTimeInput.value] || selectedTimeInput.value;

    const currentUser = JSON.parse(localStorage.getItem("currentUser")) || {
        name: "Guest Patient",
        email: "guest@om3peer.test",
        role: "Patient"
    };

    const savedClinic = JSON.parse(localStorage.getItem("clinicAppointments"));
    const clinicAppointments = (savedClinic && savedClinic.length)
        ? savedClinic
        : defaultClinicAppointments.slice();

    const savedDashboard = JSON.parse(localStorage.getItem("appointments"));
    const dashboardAppointments = (savedDashboard && savedDashboard.length)
        ? savedDashboard
        : defaultDashboardAppointments.slice();

    const hasConflict = dashboardAppointments.some(function (item) {
        return item.doctor === selectedDoctor &&
            item.date === selectedDate &&
            item.time === timeLabel &&
            item.status === "Confirmed";
    }) || clinicAppointments.some(function (item) {
        return item.doctor === selectedDoctor &&
            item.date === selectedDate &&
            item.time === timeLabel &&
            item.status === "Confirmed";
    });

    if (hasConflict) {
        alert("This time slot is already booked for this doctor. Please choose another time.");
        return;
    }

    const nextClinicNumber = String(clinicAppointments.length + 1).padStart(3, "0");
    clinicAppointments.push({
        id: "OM-2026-" + nextClinicNumber,
        specialty: specialtyLabel,
        doctor: selectedDoctor,
        patientName: currentUser.name || "Guest Patient",
        patientEmail: currentUser.email || "guest@om3peer.test",
        date: selectedDate,
        time: timeLabel,
        status: "Confirmed",
        details: specialtyLabel + " consultation with " + selectedDoctor + ". Please arrive 15 minutes before your appointment."
    });

    const maxDashboardId = dashboardAppointments.reduce(function (max, item) {
        return Math.max(max, Number(item.id) || 0);
    }, 100);

    dashboardAppointments.push({
        id: maxDashboardId + 1,
        doctor: selectedDoctor,
        specialty: specialtyLabel,
        date: selectedDate,
        time: timeLabel,
        status: "Confirmed"
    });

    localStorage.setItem("clinicAppointments", JSON.stringify(clinicAppointments));
    localStorage.setItem("appointments", JSON.stringify(dashboardAppointments));

    alert("Appointment booked successfully!");
    window.location.href = "my-appointment.html";
});
