// ==========================================
// SCROLL REVEAL
// ==========================================

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

            }

        });

    },
    {
        threshold: 0.12
    }
);


reveals.forEach((element) => {

    observer.observe(element);

});


// ==========================================
// MOBILE MENU
// ==========================================

const menuButton =
    document.querySelector(".menu-btn");

const mobileMenu =
    document.querySelector(".mobile-menu");


menuButton.addEventListener("click", () => {

    if (mobileMenu.style.display === "block") {

        mobileMenu.style.display = "none";

    } else {

        mobileMenu.style.display = "block";

    }

});


// Close mobile menu when clicking a link

const mobileLinks =
    document.querySelectorAll(".mobile-menu a");


mobileLinks.forEach((link) => {

    link.addEventListener("click", () => {

        mobileMenu.style.display = "none";

    });

});


// ==========================================
// NAVBAR SHADOW
// ==========================================

const navbar =
    document.querySelector(".navbar");


window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.boxShadow =
            "0 15px 40px rgba(0,0,0,.08)";

    } else {

        navbar.style.boxShadow =
            "none";

    }

});


// ==========================================
// MOUSE PARALLAX
// ==========================================

const codeCard =
    document.querySelector(".code-card");


document.addEventListener("mousemove", (event) => {

    if (window.innerWidth < 850) {
        return;
    }


    const x =
        (event.clientX /
            window.innerWidth -
            0.5) * 10;


    const y =
        (event.clientY /
            window.innerHeight -
            0.5) * 10;


    codeCard.style.transform =
        `rotateX(${-y}deg) rotateY(${x}deg)`;

});


// ==========================================
// SKILL CARD TILT
// ==========================================

const skillCards =
    document.querySelectorAll(".skill-card");


skillCards.forEach((card) => {

    card.addEventListener("mousemove", (event) => {

        if (window.innerWidth < 850) {
            return;
        }


        const rect =
            card.getBoundingClientRect();


        const x =
            event.clientX - rect.left;


        const y =
            event.clientY - rect.top;


        const rotateX =
            ((y / rect.height) - 0.5) * -4;


        const rotateY =
            ((x / rect.width) - 0.5) * 4;


        card.style.transform =
            `perspective(700px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-8px)`;

    });


    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});