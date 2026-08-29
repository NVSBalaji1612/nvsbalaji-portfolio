document.addEventListener("DOMContentLoaded", () => {

    const heroContent = document.querySelector(".hero-content");
    const heroVisual = document.querySelector(".hero-visual");

    heroContent.style.opacity = "0";
    heroContent.style.transform = "translateY(30px)";

    heroVisual.style.opacity = "0";
    heroVisual.style.transform = "translateY(30px)";

    setTimeout(() => {

        heroContent.style.transition =
            "all 1s ease";

        heroContent.style.opacity = "1";
        heroContent.style.transform =
            "translateY(0)";

    }, 200);


    setTimeout(() => {

        heroVisual.style.transition =
            "all 1s ease";

        heroVisual.style.opacity = "1";
        heroVisual.style.transform =
            "translateY(0)";

    }, 500);

});
/* =================================
   CERTIFICATE MODAL
================================= */

const certificateItems =
    document.querySelectorAll(".certificate-item");

const certificateModal =
    document.getElementById("certificateModal");

const certificateImage =
    document.getElementById("certificateImage");

const modalClose =
    document.getElementById("modalClose");


certificateItems.forEach((item) => {

    item.addEventListener("click", () => {

        const certificatePath =
            item.getAttribute("data-certificate");

        certificateImage.src =
            certificatePath;

        certificateModal.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


/* CLOSE BUTTON */

modalClose.addEventListener("click", () => {

    certificateModal.classList.remove("active");

    document.body.style.overflow = "auto";

});


/* CLICK OUTSIDE IMAGE TO CLOSE */

certificateModal.addEventListener("click", (event) => {

    if (event.target === certificateModal) {

        certificateModal.classList.remove("active");

        document.body.style.overflow = "auto";

    }

});


/* ESCAPE KEY TO CLOSE */

document.addEventListener("keydown", (event) => {

    if (
        event.key === "Escape" &&
        certificateModal.classList.contains("active")
    ) {

        certificateModal.classList.remove("active");

        document.body.style.overflow = "auto";

    }

});


/* =================================
   SMOOTH SCROLLING
================================= */

const navLinks = document.querySelectorAll(
    '.nav-links a, .footer a[href^="#"]'
);

navLinks.forEach((link) => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (
            targetId &&
            targetId.startsWith("#")
        ) {

            const target =
                document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        }

    });

});


/* =================================
   NAVBAR SCROLL EFFECT
================================= */

const navbar =
    document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});


/* =================================
   ACTIVE NAVIGATION LINK
================================= */

const sections =
    document.querySelectorAll("section[id]");

const navigationLinks =
    document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navigationLinks.forEach((link) => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

});


/* =================================
   SCROLL REVEAL ANIMATION
================================= */

const revealElements =
    document.querySelectorAll(
        ".section-title, " +
        ".section-label, " +
        ".achievement-card, " +
        ".achievement-featured, " +
        ".certificate-item, " +
        ".timeline-item, " +
        ".contact-title, " +
        ".contact-description, " +
        ".contact-actions, " +
        ".contact-info"
    );


revealElements.forEach((element) => {

    element.classList.add("reveal");

});


const revealObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "show"
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach((element) => {

    revealObserver.observe(element);

});


/* =================================
   ANIMATED COUNTERS
================================= */

const statNumbers =
    document.querySelectorAll(".stat h3");


const animateCounter = (element) => {

    const text =
        element.innerText.trim();

    const number =
        parseFloat(
            text.replace(/[^0-9.]/g, "")
        );

    if (isNaN(number)) return;


    const suffix =
        text.replace(/[0-9.]/g, "");


    const decimalPlaces =
        number.toString().includes(".")
            ? number.toString()
                .split(".")[1].length
            : 0;


    let current = 0;

    const duration = 1500;

    const increment =
        number /
        (duration / 16);


    const counter =
        setInterval(() => {

            current += increment;

            if (current >= number) {

                element.innerText =
                    number.toFixed(decimalPlaces) +
                    suffix;

                clearInterval(counter);

            } else {

                element.innerText =
                    current.toFixed(decimalPlaces) +
                    suffix;

            }

        }, 16);

};


const statsObserver =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (
                    entry.isIntersecting &&
                    !entry.target.dataset.animated
                ) {

                    animateCounter(entry.target);

                    entry.target.dataset.animated =
                        "true";

                }

            });

        },
        {
            threshold: 0.7
        }
    );


statNumbers.forEach((stat) => {

    statsObserver.observe(stat);

});


/* =================================
   ACHIEVEMENT IMAGE GALLERY
================================= */

const galleryItems =
    document.querySelectorAll(
        ".journey-gallery .gallery-item"
    );

const galleryModal =
    document.getElementById("galleryModal");

const galleryImage =
    document.getElementById("galleryImage");

const galleryClose =
    document.getElementById("galleryClose");


galleryItems.forEach((item) => {

    item.addEventListener("click", () => {

        const image =
            item.querySelector("img");

        if (image) {

            galleryImage.src =
                image.src;

            galleryImage.alt =
                image.alt;

            galleryModal.classList.add(
                "active"
            );

            document.body.style.overflow =
                "hidden";

        }

    });

});


function closeGallery() {

    galleryModal.classList.remove(
        "active"
    );

    document.body.style.overflow =
        "auto";

}


if (galleryClose) {

    galleryClose.addEventListener(
        "click",
        closeGallery
    );

}


if (galleryModal) {

    galleryModal.addEventListener(
        "click",
        (event) => {

            if (
                event.target ===
                galleryModal
            ) {

                closeGallery();

            }

        }
    );

}


/* ESC KEY */

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape" &&
            galleryModal &&
            galleryModal.classList.contains(
                "active"
            )
        ) {

            closeGallery();

        }

    }
);



/* =================================
   MOBILE NAVIGATION
================================= */

const menuToggle =
    document.querySelector(".menu-toggle");

const navMenu =
    document.querySelector(".nav-links");


if (menuToggle && navMenu) {

    menuToggle.addEventListener(
        "click",
        () => {

            navMenu.classList.toggle("active");

            const icon =
                menuToggle.querySelector("i");


            if (
                navMenu.classList.contains("active")
            ) {

                icon.classList.remove(
                    "fa-bars"
                );

                icon.classList.add(
                    "fa-xmark"
                );

            } else {

                icon.classList.remove(
                    "fa-xmark"
                );

                icon.classList.add(
                    "fa-bars"
                );

            }

        }
    );


    /* CLOSE MENU AFTER CLICKING LINK */

    navMenu
        .querySelectorAll("a")
        .forEach((link) => {

            link.addEventListener(
                "click",
                () => {

                    navMenu.classList.remove(
                        "active"
                    );

                    const icon =
                        menuToggle.querySelector("i");

                    icon.classList.remove(
                        "fa-xmark"
                    );

                    icon.classList.add(
                        "fa-bars"
                    );

                }
            );

        });

}