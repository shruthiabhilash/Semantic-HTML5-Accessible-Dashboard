
const userForm = document.getElementById("userForm");

if (userForm) {
    userForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const fullName = document.getElementById("fullName");
        const email = document.getElementById("email");
        const userRole = document.getElementById("userRole");

        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const formMessage = document.getElementById("formMessage");

        nameError.textContent = "";
        emailError.textContent = "";
        formMessage.textContent = "";

        let isValid = true;

        if (fullName.value.trim() === "") {
            nameError.textContent = "Please enter your full name.";
            isValid = false;
        }

        if (email.value.trim() === "") {
            emailError.textContent = "Please enter your email address.";
            isValid = false;
        } else if (!email.validity.valid) {
            emailError.textContent = "Please enter a valid email address.";
            isValid = false;
        }

        if (userRole.value === "") {
            userRole.setCustomValidity("Please select a user role.");
            userRole.reportValidity();
            isValid = false;
        } else {
            userRole.setCustomValidity("");
        }

        if (isValid) {
            formMessage.textContent = "User registration form submitted successfully!";
            userForm.reset();
        }
    });
}

