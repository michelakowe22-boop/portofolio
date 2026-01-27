


/* ============================
   ANIMATION BARRES DE COMPÉTENCES
============================ */
const skillBars = document.querySelectorAll(".progress-bar");

function animateSkills() {
    skillBars.forEach(bar => {
        const level = bar.getAttribute("data-level");
        bar.style.width = level + "%";
    });
}

window.addEventListener("load", animateSkills);


/* ===============================
   ANIMATION DES BARRES AU SCROLL
================================ */
const skillsSection = document.querySelector("#competences");
const progressBars = document.querySelectorAll(".skill-progress");

function animateSkills() {
    const sectionTop = skillsSection.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (sectionTop < windowHeight - 150) {
        progressBars.forEach(bar => {
            const value = bar.getAttribute("data-value");
            bar.style.width = value + "%";
        });
        window.removeEventListener("scroll", animateSkills);
    }
}

window.addEventListener("scroll", animateSkills);

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".skill-progress").forEach(bar => {
        bar.style.width = bar.dataset.value + "%";
    });
});

/* ===============================
   VALIDATION FORMULAIRE CONTACT
================================ */
const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;
    successMessage.textContent = "";

    // Champs
    const prenom = document.getElementById("prenom");
    const nom = document.getElementById("nom");
    const sujet = document.getElementById("sujet");
    const message = document.getElementById("message");

    // Regex lettres
    const lettersOnly = /^[A-Za-zÀ-ÿ\s-]{2,}$/;

    // Validation champ par champ
    isValid &= validateField(prenom, lettersOnly, "Le prénom doit contenir au moins 2 lettres.");
    isValid &= validateField(nom, lettersOnly, "Le nom doit contenir au moins 2 lettres.");
    isValid &= validateLength(sujet, 5, "Le sujet doit contenir au moins 5 caractères.");
    isValid &= validateLength(message, 10, "Le message doit contenir au moins 10 caractères.");

    if (isValid) {
        successMessage.textContent = "✅ Votre message a été envoyé avec succès.";
        form.reset();
    }
});

// Fonctions de validation
function validateField(input, regex, message) {
    const error = input.nextElementSibling;
    if (!regex.test(input.value.trim())) {
        error.textContent = message;
        return false;
    }
    error.textContent = "";
    return true;
}

function validateLength(input, min, message) {
    const error = input.nextElementSibling;
    if (input.value.trim().length < min) {
        error.textContent = message;
        return false;
    }
    error.textContent = "";
    return true;
}
