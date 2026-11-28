window.onload = function() {
    showPage("dashboard");
};
function showPage(pageName) {
    let pages = document.querySelectorAll(".page");
    pages.forEach(function(page) {
        page.classList.remove("active");
    });
    document.getElementById(pageName).classList.add("active");
}
// Add Prescription
document.getElementById("prescriptionForm")
.addEventListener("submit", function(event) {
    event.preventDefault();
    let patient = document.getElementById("patientName").value;
    let medicine = document.getElementById("medicine").value;
    let instructions = document.getElementById("instructions").value;
    let prescription = document.createElement("div");
    prescription.className = "box";
    let name = document.createElement("p");
    name.textContent = "Patient: " + patient;
    let med = document.createElement("p");
    med.textContent = "Medicine: " + medicine;
    let info = document.createElement("p");
    info.textContent = "Instructions: " + instructions;
    prescription.appendChild(name);
    prescription.appendChild(med);
    prescription.appendChild(info);
    document.getElementById("savedPrescriptions")
    .appendChild(prescription);
    document.getElementById("prescriptionForm").reset();
    alert("Prescription Saved Successfully!");
});