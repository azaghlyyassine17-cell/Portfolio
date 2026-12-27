
// =========================================
// 1. INITIALISATION
// =========================================

document.documentElement.classList.add("js");

const body = document.body;
const themeButton = document.getElementById("theme-toggle");
const menuButton = document.getElementById("menu");
const nav = document.getElementById("navigation");


// =========================================
// 2. DARK MODE / LIGHT MODE
// =========================================

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    body.classList.add("light-theme");
}

function updateThemeButton() {
    const isLight = body.classList.contains("light-theme");

    themeButton.textContent = isLight ? "☾" : "☀";

    themeButton.setAttribute(
        "aria-label",
        isLight ? "Activer le mode sombre" : "Activer le mode clair"
    );

    document.querySelector('meta[name="theme-color"]')
        ?.setAttribute("content", isLight ? "#f5f8ff" : "#080d1b");
}

updateThemeButton();

themeButton.addEventListener("click", () => {

    body.classList.toggle("light-theme");

    const theme = body.classList.contains("light-theme")
        ? "light"
        : "dark";

    localStorage.setItem("portfolio-theme", theme);

    updateThemeButton();
});


// =========================================
// 3. MENU MOBILE
// =========================================

menuButton.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("ouvert");

    menuButton.textContent = isOpen ? "✕" : "☰";

    menuButton.setAttribute("aria-expanded", String(isOpen));

    menuButton.setAttribute(
        "aria-label",
        isOpen ? "Fermer le menu" : "Ouvrir le menu"
    );

});

nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("ouvert");

        menuButton.textContent = "☰";

        menuButton.setAttribute("aria-expanded", "false");

    });

});


// =========================================
// 4. TEXTE ANIMÉ
// =========================================

const mots = [
    "Machine Learning",
    "Intelligence Artificielle",
    "Développement Python",
    "Développement Web"
];

const cible = document.getElementById("typed");

let motIndex = 0;
let lettreIndex = 0;
let suppression = false;

function ecrireTexte() {

    const mot = mots[motIndex];

    if (!suppression) {

        cible.textContent = mot.substring(0, lettreIndex + 1);

        lettreIndex++;

        if (lettreIndex === mot.length) {
            suppression = true;

            setTimeout(ecrireTexte, 1500);
            return;
        }

    } else {

        cible.textContent = mot.substring(0, lettreIndex - 1);

        lettreIndex--;

        if (lettreIndex === 0) {
            suppression = false;

            motIndex = (motIndex + 1) % mots.length;
        }

    }

    const vitesse = suppression ? 40 : 80;

    setTimeout(ecrireTexte, vitesse);
}

if (cible) {
    ecrireTexte();
}


// =========================================
// 5. ANIMATION AU SCROLL
// =========================================

const elements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);

elements.forEach(element => observer.observe(element));


// =========================================
// 6. PARTICULES EN ARRIERE-PLAN
// =========================================

const canvas = document.getElementById("fond");
const ctx = canvas.getContext("2d");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

let points = [];
let animationFrame;

function taille() {

    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    points = Array.from({ length: 45 }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vitesse: 0.2 + Math.random() * 0.4,
        rayon: 1 + Math.random() * 1.5
    }));

}

taille();

window.addEventListener("resize", taille);

function dessiner() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    const couleur = body.classList.contains("light-theme")
        ? "rgba(22, 119, 200, 0.35)"
        : "rgba(56, 189, 248, 0.5)";

    ctx.fillStyle = couleur;

    points.forEach(point => {

        point.y -= point.vitesse;

        if (point.y < 0) {
            point.y = window.innerHeight;
            point.x = Math.random() * window.innerWidth;
        }

        ctx.beginPath();

        ctx.arc(
            point.x,
            point.y,
            point.rayon,
            0,
            Math.PI * 2
        );

        ctx.fill();

    });

    animationFrame = requestAnimationFrame(dessiner);

}

if (!prefersReducedMotion) {
    dessiner();
}


// =========================================
// 7. BOUTON RETOUR EN HAUT
// =========================================

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 450) {
        backToTop.classList.add("visible");
    } else {
        backToTop.classList.remove("visible");
    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =========================================
// 8. ANNEE AUTOMATIQUE
// =========================================

document.getElementById("annee").textContent =
    new Date().getFullYear();
