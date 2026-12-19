
const registrationForm = document.getElementById("registrationForm");

const password = document.getElementById("password");

const togglePassword = document.getElementById("togglePassword");

const successMessage = document.getElementById("successMessage");

// Show / Hide Password

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";

        togglePassword.classList.remove("bi-eye");

        togglePassword.classList.add("bi-eye-slash");

    } else {

        password.type = "password";

        togglePassword.classList.remove("bi-eye-slash");

        togglePassword.classList.add("bi-eye");

    }

});

// Form Submit

registrationForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const address = document.getElementById("address").value.trim();

    // Check empty values

    if (!name || !email || !password.value || !phone || !address) {

        alert("Please fill all the fields!");

        return;

    }

    // Check phone number

    if (!/^[0-9]{10}$/.test(phone)) {

        alert("Please enter a valid 10-digit phone number!");

        return;

    }

    // Check password

    if (password.value.length < 8) {

        alert("Password must contain at least 8 characters!");

        return;

    }

    // Success Message

    successMessage.classList.remove("d-none");

    successMessage.innerHTML =
        `Welcome ${name}! Your registration was successful.`;

    // Reset Form

    registrationForm.reset();

    password.type = "password";

    togglePassword.classList.remove("bi-eye-slash");

    togglePassword.classList.add("bi-eye");

});
