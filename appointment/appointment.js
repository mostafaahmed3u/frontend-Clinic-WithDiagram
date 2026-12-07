const specialtySelect = document.getElementById("specialty");
const doctorSelect = document.getElementById("doctor");

const doctors = {
    cardiology: ["Dr. Mazen","Dr. Ahmed"],
    dermatology: ["Dr. Sara"],
    Pediatrics: ["Dr. Omar"],
    Orthopedics: ["Dr. Nour"],
    Dentistry: ["Dr. Youssef"]
};

specialtySelect.addEventListener("change", function () {
    const selectedSpecialty = specialtySelect.value;

    doctorSelect.innerHTML = '<option value="">Select doctor</option>';
    doctorSelect.disabled = !selectedSpecialty;

    if (!selectedSpecialty) {
        doctorSelect.innerHTML = '<option value="">Select specialty first</option>';
        return;
    }

    doctors[selectedSpecialty].forEach(function (doctor) {
        const doctorOption = document.createElement("option");

        doctorOption.value = doctor;
        doctorOption.textContent = doctor;
        doctorSelect.appendChild(doctorOption);
    });
});
