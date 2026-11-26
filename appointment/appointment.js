const specialtySelect = document.getElementById("specialty");
const doctorSelect = document.getElementById("doctor");

const doctors = {
    general: ["Dr. Ahmed", "Dr. Mona"],
    cardiology: ["Dr. Hassan", "Dr. Mahmoud"],
    dermatology: ["Dr. Ali", "Dr. Salma"]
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
