
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

const imageFallback = "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=85";
document.querySelectorAll("img").forEach(image => {
    image.addEventListener("error", () => {
        if (image.dataset.fallbackApplied) return;
        image.dataset.fallbackApplied = "true";
        image.src = imageFallback;
    });
});

function setMenuOpen(isOpen) {
    nav.classList.toggle("active", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
}

menuToggle.addEventListener("click", () => {
    setMenuOpen(!nav.classList.contains("active"));
});

document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("active")) {
        setMenuOpen(false);
        menuToggle.focus();
    }
});

const revealElements = document.querySelectorAll(
    ".service-card, .package-card, .why-card, .story-content, .contact-form"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });

    const style = document.createElement("style");
    style.textContent = `
    .reveal {
        opacity: 0;
        transform: translateY(25px);
        transition: opacity .7s ease, transform .7s ease;
    }
    .reveal.visible {
        opacity: 1;
        transform: translateY(0);
    }
    `;
    document.head.appendChild(style);
}

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const vehicle = document.getElementById("vehicle").value;
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value;

    const whatsappNumber = "27000000000";

    const text = `Hello Apex Auto Studio,

My name is ${name}.
Phone: ${phone}
Vehicle: ${vehicle}
Service: ${service}

Message: ${message}

I would like to make an enquiry.`;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");
});
