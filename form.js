document.getElementById('myform').addEventListener('submit', function (e) {
    e.preventDefault();

    // Values
    const firstname = document.getElementById('firstname').value.trim();
    const lastname = document.getElementById('lastname').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const phoneno = document.getElementById('phoneno').value.trim();
    const age = document.getElementById('age').value.trim();
    const gender = document.getElementById('gender').value;
    const eventtype = document.getElementById('eventtype').value;

    // Error Elements
    const firstname_error = document.getElementById('firstname-error');
    const lastname_error = document.getElementById('lastname-error');
    const email_error = document.getElementById('email-error');
    const password_error = document.getElementById('password-error');
    const phoneno_error = document.getElementById('phoneno-error');
    const age_error = document.getElementById('age-error');
    const gender_error = document.getElementById('gender-error');
    const eventtype_error = document.getElementById('eventtype-error');

    // Clear previous errors
    [firstname_error, lastname_error, email_error, password_error,
     phoneno_error, age_error, gender_error, eventtype_error].forEach(err => {
        err.textContent = "";
        err.style.display = "none";
    });

    let isValid = true;

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const phonePattern = /^\d{10}$/;
    const namePattern = /^[A-Za-z]+$/;

    // First name validation
    if (firstname === "") {
        firstname_error.textContent = "First name is required!";
        firstname_error.style.display = "block";
        isValid = false;
    } else if (firstname.length < 2 || firstname.length > 50 || !namePattern.test(firstname)) {
        firstname_error.textContent = "First name must be letters only and 2–50 characters long.";
        firstname_error.style.display = "block";
        isValid = false;
    }

    // Last name validation
    if (lastname === "") {
        lastname_error.textContent = "Last name is required!";
        lastname_error.style.display = "block";
        isValid = false;
    } else if (lastname.length > 50 || !namePattern.test(lastname)) {
        lastname_error.textContent = "Last name must be letters only and less than 50 characters.";
        lastname_error.style.display = "block";
        isValid = false;
    }

    // Email validation
    if (email === "") {
        email_error.textContent = "Email is required!";
        email_error.style.display = "block";
        isValid = false;
    } else if (!emailPattern.test(email)) {
        email_error.textContent = "Email format is not valid!";
        email_error.style.display = "block";
        isValid = false;
    }

    // Password validation
    if (password === "") {
        password_error.textContent = "Password is required!";
        password_error.style.display = "block";
        isValid = false;
    } else if (password.length < 8) {
        password_error.textContent = "Password must be at least 8 characters long.";
        password_error.style.display = "block";
        isValid = false;
    }

    // Phone number validation
    if (phoneno === "") {
        phoneno_error.textContent = "Phone number is required!";
        phoneno_error.style.display = "block";
        isValid = false;
    } else if (!phonePattern.test(phoneno)) {
        phoneno_error.textContent = "Phone number must be 10 digits only.";
        phoneno_error.style.display = "block";
        isValid = false;
    }

    // Age validation
    if (age === "") {
        age_error.textContent = "Age is required!";
        age_error.style.display = "block";
        isValid = false;
    } else if (isNaN(age) || Number(age) <= 18) {
        age_error.textContent = "Age must be a number greater than 18.";
        age_error.style.display = "block";
        isValid = false;
    }

    // Gender validation
    if (gender === "") {
        gender_error.textContent = "Please select your gender.";
        gender_error.style.display = "block";
        isValid = false;
    }

    // Event type validation
    if (eventtype === "") {
        eventtype_error.textContent = "Please select an event type.";
        eventtype_error.style.display = "block";
        isValid = false;
    }

    if (isValid) {
        alert("Form submitted successfully!");
        // You can send data or reset the form here
    }
});
