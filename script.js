
// MENU NAVIGASI RESPONSIVE

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("open");

    if (navMenu.classList.contains("open")) {
        menuToggle.innerHTML = "✕";
    } else {
        menuToggle.innerHTML = "☰";
    }
});

// MENUTUP MENU SETELAH DIKLIK

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navMenu.classList.remove("open");
        menuToggle.innerHTML = "☰";

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

// TAHUN OTOMATIS PADA FOOTER

document.getElementById("year").textContent =
    new Date().getFullYear();

// ANIMASI SCROLL

const revealElements = document.querySelectorAll(
    ".about-grid, .facility-card, .gallery-item, .contact-content, .contact-box"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

function revealOnScroll() {
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 80) {
            element.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

// NAVBAR AKTIF BERDASARKAN SECTION

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function () {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});
