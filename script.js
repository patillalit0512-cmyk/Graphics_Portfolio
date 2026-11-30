// ================= MOBILE MENU =================

const menuButton = document.getElementById("menuButton");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {

    navLinks.classList.toggle("mobile-active");

});


// ================= CLOSE MENU ON CLICK =================

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("mobile-active");

    });

});


// ================= NAVBAR SCROLL EFFECT =================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        navbar.style.background = "rgba(8,8,8,0.95)";

    } else {

        navbar.style.background = "rgba(8,8,8,0.82)";

    }

});


// ================= PROJECT IMAGE FALLBACK =================

document.querySelectorAll(".project-card img").forEach(image => {

    image.addEventListener("error", () => {

        image.style.display = "none";

        image.parentElement.style.background =
            "linear-gradient(135deg, #6f42c1, #17102b)";

    });

});


// ================= REVEAL ANIMATION =================

const revealElements = document.querySelectorAll(
    ".project-card, .service-card, .experience-row, .skill-item"
);

const revealObserver = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {
        threshold: 0.12
    }

);

revealElements.forEach(element => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});


// ================= CURSOR PARALLAX HERO =================

const heroVisual = document.querySelector(".hero-visual");

if (heroVisual) {

    heroVisual.addEventListener("mousemove", event => {

        const rect = heroVisual.getBoundingClientRect();

        const x =
            (event.clientX - rect.left - rect.width / 2) / 30;

        const y =
            (event.clientY - rect.top - rect.height / 2) / 30;

        const card =
            document.querySelector(".designer-card");

        if (card) {

            card.style.transform =
                `rotate(${4 + x * 0.15}deg) translate(${x}px, ${y}px)`;

        }

    });

    heroVisual.addEventListener("mouseleave", () => {

        const card =
            document.querySelector(".designer-card");

        if (card) {

            card.style.transform =
                "rotate(4deg)";

        }

    });

}