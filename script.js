// ===============================
// SELECT ELEMENTS
// ===============================

const toggleBtn = document.getElementById("toggleInfoBtn");
const overviewSection = document.getElementById("overview");

const contactForm = document.getElementById("contactForm");
const successMessage = document.getElementById("formSuccess");

// ===============================
// SHOW/HIDE WITH ANIMATION
// ===============================

if (toggleBtn && overviewSection) {
    toggleBtn.addEventListener("click", () => {

        if (overviewSection.style.display === "none") {

            overviewSection.style.display = "block";
            overviewSection.classList.remove("fade-out");
            overviewSection.classList.add("fade-in");
            toggleBtn.textContent = "Hide Company Overview";

        } else {

            overviewSection.classList.remove("fade-in");
            overviewSection.classList.add("fade-out");

            setTimeout(() => {
                overviewSection.style.display = "none";
            }, 400);

            toggleBtn.textContent = "Show Company Overview";
        }
    });
}

// ===============================
// REAL-TIME FORM VALIDATION
// ===============================

if (contactForm) {

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    function validateField(field) {
        if (field.value.trim() === "") {
            field.classList.add("error");
            return false;
        } else {
            field.classList.remove("error");
            return true;
        }
    }

    nameInput.addEventListener("input", () => validateField(nameInput));
    emailInput.addEventListener("input", () => validateField(emailInput));
    messageInput.addEventListener("input", () => validateField(messageInput));

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const isNameValid = validateField(nameInput);
        const isEmailValid = validateField(emailInput);
        const isMessageValid = validateField(messageInput);

        if (isNameValid && isEmailValid && isMessageValid) {

            successMessage.textContent = "Form submitted successfully! 💖";
            contactForm.reset();

        } else {

            successMessage.textContent = "";
        }
    });
}