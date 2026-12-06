// القائمة الأساسية للمستخدمين (6 دكاترة + Admin + Patient)
let defaultUsers = [
    {
        name: "Dr. Mazen Mohamed",
        email: "mazen@clinic.com",
        password: "1234",
        role: "Doctor"
    },
    {
        name: "Dr. Ahmed Ali",
        email: "ahmed@clinic.com",
        password: "1234",
        role: "Doctor"
    },
    {
        name: "Dr. Sara Hassan",
        email: "sara@clinic.com",
        password: "1234",
        role: "Doctor"
    },
    {
        name: "Dr. Omar Khaled",
        email: "omar@clinic.com",
        password: "1234",
        role: "Doctor"
    },
    {
        name: "Dr. Nour Mahmoud",
        email: "nour@clinic.com",
        password: "1234",
        role: "Doctor"
    },
    {
        name: "Dr. Youssef Tarek",
        email: "youssef@clinic.com",
        password: "1234",
        role: "Doctor"
    },
    {
        name: "Admin",
        email: "admin@clinic.com",
        password: "1234",
        role: "Admin"
    },
    {
        name: "Patient",
        email: "patient@clinic.com",
        password: "1234",
        role: "Patient"
    }
];
// تحميل المستخدمين من localStorage أو استخدام القائمة الأساسية
let users = JSON.parse(localStorage.getItem("users")) || defaultUsers;
// ربط إيميل كل دكتور بصفحته الخاصة
const doctorPages = {
    "mazen@clinic.com": "doctor_mazen.html",
    "ahmed@clinic.com": "doctor_ahmed.html",
    "sara@clinic.com": "doctor_sara.html",
    "omar@clinic.com": "doctor_omar.html",
    "nour@clinic.com": "doctor_nour.html",
    "youssef@clinic.com": "doctor_youssef.html"
};
// Show Login
function showLogin() {
    document.getElementById("loginForm").style.display = "block";
    document.getElementById("registerForm").style.display = "none";
}
// Show Register
function showRegister() {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "block";
}
// Login
document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();
    let email = document.getElementById("loginEmail").value.trim().toLowerCase();
    let password = document.getElementById("loginPassword").value;
    let loginMessage = document.getElementById("loginMessage");
    loginMessage.textContent = "";
    let user = users.find(function(u) {
        return u.email.toLowerCase() === email && u.password === password;
    });
    if (user) {
        // حفظ بيانات المستخدم اللي سجل دخول
        localStorage.setItem("currentUser", JSON.stringify(user));
        if (user.role === "Doctor") {
            let targetPage = doctorPages[user.email.toLowerCase()];
            if (targetPage) {
                window.location.href = targetPage;
            } else {
                loginMessage.textContent = "This doctor email does not have a dedicated page yet.";
            }
        }
        else if (user.role === "Admin") {
            window.location.href = "Admin/admin.html";
        }
        else {
            window.location.href = "Patient/patient.html";
        }
    }
    else {
        loginMessage.textContent = "Invalid Email or Password";
    }
});
// Register
document.getElementById("registerForm").addEventListener("submit",function(event) {
    event.preventDefault();
    let name = document.getElementById("registerName").value.trim();
    let email = document.getElementById("registerEmail").value.trim().toLowerCase();
    let password = document.getElementById("registerPassword").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let role = document.getElementById("registerRole").value;
    let message = document.getElementById("registerMessage");
    message.textContent = "";
    if (password !== confirmPassword) {
        message.textContent = "Passwords do not match";
        return;
    }
    let existingUser = users.find(function(u) {
        return u.email.toLowerCase() === email;
    });
    if (existingUser) {
        message.textContent = "Email already exists";
        return;
    }
    let newUser = {
        name: name,
        email: email,
        password: password,
        role: role
    };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Account Created Successfully!");
    document.getElementById("registerForm").reset();
    showLogin();
});
// فتح تبويب التسجيل تلقائياً إذا تم تمرير ?tab=register في الرابط
window.addEventListener("DOMContentLoaded", function () {
    const params = new URLSearchParams(window.location.search);
    if (params.get("tab") === "register") {
        showRegister();
    }
});