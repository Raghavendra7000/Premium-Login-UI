const loginTab = document.getElementById("login-tab");
const signupTab = document.getElementById("signup-tab");

const loginForm = document.querySelector(".login-form");
const signupForm = document.querySelector(".signup-form");

const slider = document.querySelector(".slider");
loginForm.style.display = "block";
signupForm.style.display = "none";
loginTab.addEventListener("click", () => {
  loginTab.classList.add("active");
  signupTab.classList.remove("active");

  slider.style.left = "0";

  loginForm.style.display = "block";
  signupForm.style.display = "none";
});

signupTab.addEventListener("click", () => {
  signupTab.classList.add("active");
  loginTab.classList.remove("active");

  slider.style.left = "50%";

  loginForm.style.display = "none";
  signupForm.style.display = "block";
});
document.querySelectorAll(".eye").forEach((eye) => {
  eye.addEventListener("click", () => {
    const input = eye.previousElementSibling;
    const icon = eye.querySelector("i");

    if (input.type === "password") {
      input.type = "text";

      icon.classList.remove("fa-eye");
      icon.classList.add("fa-eye-slash");
    } else {
      input.type = "password";

      icon.classList.remove("fa-eye-slash");
      icon.classList.add("fa-eye");
    }
  });
});
function validEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return pattern.test(email);
}

document.getElementById("loginBtn").addEventListener("click", () => {
  const email = document.getElementById("loginEmail").value.trim();

  const password = document.getElementById("loginPassword").value;

  if (email === "") {
    alert("Please enter email.");

    return;
  }

  if (!validEmail(email)) {
    alert("Invalid email address.");

    return;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters.");

    return;
  }

  alert("Login Successful ✅");
});

document.getElementById("signupBtn").addEventListener("click", () => {
  const name = document.getElementById("signupName").value.trim();

  const email = document.getElementById("signupEmail").value.trim();

  const password = document.getElementById("signupPassword").value;

  const agree = document.getElementById("agree");

  if (name === "") {
    alert("Enter your full name.");

    return;
  }

  if (name.length < 3) {
    alert("Name should contain at least 3 letters.");

    return;
  }

  if (email === "") {
    alert("Please enter email.");

    return;
  }

  if (!validEmail(email)) {
    alert("Invalid email address.");

    return;
  }

  if (password.length < 8) {
    alert("Password must contain at least 8 characters.");

    return;
  }

  if (!agree.checked) {
    alert("Please accept Terms & Conditions.");

    return;
  }

  alert("Account Created Successfully 🎉");
});
