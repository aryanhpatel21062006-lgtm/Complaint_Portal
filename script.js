// script.js

/* =====================
   COMMON UTILITY
===================== */
function generateComplaintId() {
  return "C" + Math.floor(100000 + Math.random() * 900000);
}

document.addEventListener("DOMContentLoaded", () => {

  /* =====================
     SIGNUP VALIDATION
  ===================== */
  const signupForm = document.querySelector("form");

  if (signupForm && document.getElementById("confirm-password")) {
    signupForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const phone = document.getElementById("phone").value.trim();
      const password = document.getElementById("password").value;
      const confirmPassword = document.getElementById("confirm-password").value;

      if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      if (localStorage.getItem(email)) {
        alert("User already exists! Please login.");
        return;
      }

      const user = { name, email, phone, password };
      localStorage.setItem(email, JSON.stringify(user));

      alert("Signup successful! Please login.");
      window.location.href = "login.html";
    });
  }

  /* =====================
     LOGIN VALIDATION
  ===================== */
  const loginForm = document.querySelector("form");

  if (loginForm && document.querySelector(".loginButton")) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const email = document.querySelector('input[type="email"]').value.trim();
      const password = document.getElementById("password").value;

      const storedUser = localStorage.getItem(email);

      if (!storedUser) {
        alert("User not found! Please sign up.");
        return;
      }

      const user = JSON.parse(storedUser);

      if (user.password !== password) {
        alert("Invalid password!");
        return;
      }

      localStorage.setItem("loggedInUser", email);
      alert("Login successful!");
      window.location.href = "home.html";
    });
  }

  /* =====================
     COMPLAINT SUBMISSION
  ===================== */
  const complaintType = document.getElementById("complaint-type");

  if (complaintType) {
    const complaintForm = complaintType.closest("form");

    complaintForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const complaint = {
        id: generateComplaintId(),
        type: document.getElementById("complaint-type").value,
        location: document.getElementById("location").value,
        city: document.getElementById("city").value,
        description: document.getElementById("description").value,
        date: document.getElementById("date").value,
        status: "Pending"
      };

      localStorage.setItem(complaint.id, JSON.stringify(complaint));

      alert(`Complaint Submitted Successfully!\nYour Complaint ID: ${complaint.id}`);
      complaintForm.reset();
    });
  }

  /* =====================
     STATUS CHECK
  ===================== */
  const complaintIdInput = document.getElementById("complaint-id");

  if (complaintIdInput) {
    const statusForm = complaintIdInput.closest("form");

    statusForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const id = complaintIdInput.value.trim();
      const data = localStorage.getItem(id);

      if (!data) {
        alert("Complaint not found!");
        return;
      }

      const complaint = JSON.parse(data);

      alert(
        `Complaint ID: ${complaint.id}\n` +
        `Type: ${complaint.type}\n` +
        `Location: ${complaint.location}, ${complaint.city}\n` +
        `Date: ${complaint.date}\n` +
        `Status: ${complaint.status}`
      );
    });
  }

});
