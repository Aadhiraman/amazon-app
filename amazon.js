
const modal = document.getElementById("authModal");
const closeBtn = document.querySelector(".close");
const authBtn = document.getElementById("authBtn");
const switchToSignup = document.getElementById("switchToSignup");
const modalTitle = document.getElementById("modalTitle");
const signupFields = document.getElementById("signupFields");
const toggleForm = document.getElementById("toggleForm");

let isSignup = false;

document.querySelector(".navbar p:first-of-type").addEventListener("click", () => {
  modal.style.display = "block";
});


closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

switchToSignup.addEventListener("click", (e) => {
  e.preventDefault();
  isSignup = !isSignup;
  if (isSignup) {
    modalTitle.textContent = "Sign Up";
    authBtn.textContent = "Sign Up";
    signupFields.style.display = "block";
    toggleForm.innerHTML = `Already have an account? <a href="#" id="switchToSignup">Login</a>`;
  } else {
    modalTitle.textContent = "Login";
    authBtn.textContent = "Login";
    signupFields.style.display = "none";
    toggleForm.innerHTML = `Don't have an account? <a href="#" id="switchToSignup">Sign up</a>`;
  }
});

authBtn.addEventListener("click", () => {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (isSignup) {
    const name = document.getElementById("signupName").value.trim();
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }
    const user = { name, email, password };
    localStorage.setItem("amazonUser", JSON.stringify(user));
    alert("Signup successful! Please log in.");
    modal.style.display = "none";
  } else {
    const savedUser = JSON.parse(localStorage.getItem("amazonUser"));
    if (savedUser && savedUser.email === email && savedUser.password === password) {
      alert(`Welcome, ${savedUser.name}!`);
      document.querySelector(".navbar p:first-of-type").textContent = `Hello, ${savedUser.name}`;
      modal.style.display = "none";
    } else {
      alert("Invalid email or password");
    }
  }
});
    
window.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.style.display = "none";
  }
});
// amazon.js

document.addEventListener("DOMContentLoaded", function () {
  const loginBtn = document.getElementById("loginBtn");

  loginBtn.addEventListener("click", function (event) {
    event.preventDefault();

    let choice = confirm("Do you want to Sign Up instead of Sign In?");
    if (choice) {
      alert("Signup page will open soon!");
      // Later: redirect to signup.html or show popup
    } else {
      alert("Login page will open soon!");
      // Later: redirect to login.html or show popup
    }
  });
});
