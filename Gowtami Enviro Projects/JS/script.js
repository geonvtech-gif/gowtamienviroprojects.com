/* =========================================================
   GOWTAMI ENVIRO PROJECTS
   FINAL WEBSITE JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {


    /* =====================================================
       MOBILE MENU
       ===================================================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.querySelector(".main-nav");


    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", function () {

            const isOpen = mainNav.classList.toggle("active");


            menuToggle.setAttribute(
                "aria-expanded",
                isOpen ? "true" : "false"
            );


            menuToggle.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
            );


            menuToggle.innerHTML = isOpen ? "✕" : "☰";

        });


        /* Close menu after clicking navigation link */

        const navLinks = mainNav.querySelectorAll("a");


        navLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                mainNav.classList.remove("active");


                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );


                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );


                menuToggle.innerHTML = "☰";

            });

        });

    }



    /* =====================================================
       HEADER SCROLL EFFECT
       ===================================================== */

    const header = document.querySelector(".site-header");


    function updateHeader() {

        if (!header) {
            return;
        }


        if (window.scrollY > 30) {

            header.classList.add("scrolled");


            header.style.boxShadow =
                "0 8px 30px rgba(5, 45, 34, 0.10)";

        } else {

            header.classList.remove("scrolled");


            header.style.boxShadow = "none";

        }

    }


    window.addEventListener(
        "scroll",
        updateHeader
    );


    updateHeader();



    /* =====================================================
       SMOOTH INTERNAL LINKS
       ===================================================== */

    const internalLinks = document.querySelectorAll(
        'a[href^="#"]'
    );


    internalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId =
                this.getAttribute("href");


            if (
                !targetId ||
                targetId === "#" ||
                targetId.length < 2
            ) {
                return;
            }


            const target =
                document.querySelector(targetId);


            if (target) {

                event.preventDefault();


                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });



    /* =====================================================
       SCROLL REVEAL ANIMATION
       ===================================================== */

    const revealElements = document.querySelectorAll(
        ".service-card, " +
        ".technology-card, " +
        ".industry-card, " +
        ".why-card, " +
        ".experience-box, " +
        ".stat-card, " +
        ".highlight-box, " +
        ".green-highlight"
    );


    if ("IntersectionObserver" in window) {

        const observer =
            new IntersectionObserver(
                function (
                    entries,
                    observerInstance
                ) {

                    entries.forEach(function (entry) {

                        if (entry.isIntersecting) {

                            entry.target.style.opacity = "1";

                            entry.target.style.transform =
                                "translateY(0)";


                            observerInstance.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: 0.12
                }
            );


        revealElements.forEach(function (element) {

            element.style.opacity = "0";


            element.style.transform =
                "translateY(25px)";


            element.style.transition =
                "opacity 0.7s ease, transform 0.7s ease";


            observer.observe(element);

        });

    }



    /* =====================================================
       ANIMATED STATISTICS
       ===================================================== */

    const statNumbers =
        document.querySelectorAll(
            ".stat-card strong, .experience-box strong"
        );


    function animateNumber(element) {

        const originalText =
            element.textContent.trim();


        const numberMatch =
            originalText.match(/[\d.]+/);


        if (!numberMatch) {
            return;
        }


        const targetNumber =
            parseFloat(numberMatch[0]);


        if (isNaN(targetNumber)) {
            return;
        }


        const suffix =
            originalText.replace(
                numberMatch[0],
                ""
            );


        const duration = 1400;


        const startTime =
            performance.now();


        function updateNumber(currentTime) {

            const progress =
                Math.min(
                    (currentTime - startTime) /
                    duration,
                    1
                );


            const easedProgress =
                1 - Math.pow(
                    1 - progress,
                    3
                );


            const currentValue =
                targetNumber *
                easedProgress;


            if (targetNumber % 1 === 0) {

                element.textContent =
                    Math.floor(currentValue) +
                    suffix;

            } else {

                element.textContent =
                    currentValue.toFixed(1) +
                    suffix;

            }


            if (progress < 1) {

                requestAnimationFrame(
                    updateNumber
                );

            } else {

                element.textContent =
                    originalText;

            }

        }


        requestAnimationFrame(
            updateNumber
        );

    }



    if ("IntersectionObserver" in window) {

        const statsObserver =
            new IntersectionObserver(
                function (
                    entries,
                    observerInstance
                ) {

                    entries.forEach(function (entry) {

                        if (entry.isIntersecting) {

                            animateNumber(
                                entry.target
                            );


                            observerInstance.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: 0.6
                }
            );


        statNumbers.forEach(function (stat) {

            statsObserver.observe(stat);

        });

    }



    /* =====================================================
       CLOSE MOBILE MENU ON DESKTOP RESIZE
       ===================================================== */

    window.addEventListener(
        "resize",
        function () {

            if (
                window.innerWidth > 900 &&
                mainNav &&
                menuToggle
            ) {

                mainNav.classList.remove(
                    "active"
                );


                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );


                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );


                menuToggle.innerHTML = "☰";

            }

        }
    );



    /* =====================================================
       CONTACT FORM
       ===================================================== */

    const contactForm =
        document.querySelector(
            ".contact-form"
        );


    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            function (event) {

                /*
                 The website is currently static.
                 There is no server-side form service yet.

                 Therefore we prevent the blank page reload
                 and validate the required information.
                */


                event.preventDefault();


                const name =
                    contactForm.querySelector(
                        'input[name="name"]'
                    );


                const email =
                    contactForm.querySelector(
                        'input[name="email"]'
                    );


                const phone =
                    contactForm.querySelector(
                        'input[name="phone"]'
                    );


                if (
                    name &&
                    phone &&
                    name.value.trim() !== "" &&
                    phone.value.trim() !== ""
                ) {

                    alert(
                        "Thank you for contacting Gowtami Enviro Projects. " +
                        "Your enquiry details have been received on this page. " +
                        "Please contact us directly through WhatsApp, phone or email " +
                        "until the website enquiry system is connected."
                    );


                    contactForm.reset();

                } else {

                    alert(
                        "Please fill in your Name and Phone Number before submitting."
                    );

                }

            }
        );

    }



    /* =====================================================
       CURRENT YEAR IN FOOTER
       ===================================================== */

    const currentYear =
        document.querySelector(
            ".current-year"
        );


    if (currentYear) {

        currentYear.textContent =
            new Date().getFullYear();

    }



    /* =====================================================
       IMAGE ERROR HANDLING
       ===================================================== */

    const images =
        document.querySelectorAll("img");


    images.forEach(function (image) {

        image.addEventListener(
            "error",
            function () {

                console.warn(
                    "Image could not be loaded:",
                    image.getAttribute("src")
                );

            }
        );

    });



    /* =====================================================
       ESCAPE KEY CLOSES MOBILE MENU
       ===================================================== */

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape" &&
                mainNav &&
                mainNav.classList.contains("active")
            ) {

                mainNav.classList.remove(
                    "active"
                );


                if (menuToggle) {

                    menuToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );


                    menuToggle.setAttribute(
                        "aria-label",
                        "Open navigation menu"
                    );


                    menuToggle.innerHTML =
                        "☰";

                }

            }

        }
    );


});