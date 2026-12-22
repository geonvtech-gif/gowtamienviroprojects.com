/* =========================================================
   GOWTAMI ENVIRO PROJECTS
   FINAL WEBSITE JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    "use strict";

    const prefersReducedMotion =
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;


    /* =====================================================
       1. MOBILE NAVIGATION
       ===================================================== */

    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.querySelector(".main-nav");

    function closeMobileMenu() {

        if (!menuToggle || !mainNav) {
            return;
        }

        mainNav.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        menuToggle.innerHTML = "☰";

    }

    function openMobileMenu() {

        if (!menuToggle || !mainNav) {
            return;
        }

        mainNav.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");

        menuToggle.innerHTML = "✕";

    }

    if (menuToggle && mainNav) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", function () {

            const isOpen = mainNav.classList.contains("active");

            if (isOpen) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }

        });


        /* Close menu after selecting a navigation link */

        const navLinks = mainNav.querySelectorAll("a");

        navLinks.forEach(function (link) {

            link.addEventListener("click", closeMobileMenu);

        });


        /* Close menu when clicking outside the navigation */

        document.addEventListener("click", function (event) {

            if (!mainNav.classList.contains("active")) {
                return;
            }

            if (
                !mainNav.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMobileMenu();
            }

        });


        /* Close menu when pressing Escape */

        document.addEventListener("keydown", function (event) {

            if (
                event.key === "Escape" &&
                mainNav.classList.contains("active")
            ) {

                closeMobileMenu();
                menuToggle.focus();

            }

        });

    }


    /* =====================================================
       2. HEADER SCROLL EFFECT
       ===================================================== */

    const header = document.querySelector(".site-header");

    function updateHeader() {

        if (!header) {
            return;
        }

        if (window.scrollY > 30) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    /* =====================================================
       3. SMOOTH INTERNAL NAVIGATION
       ===================================================== */

    const internalLinks = document.querySelectorAll('a[href^="#"]');

    internalLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            let target = null;

            try {

                target = document.querySelector(targetId);

            } catch (error) {

                return;

            }

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: prefersReducedMotion ? "auto" : "smooth",
                    block: "start"
                });

                if (targetId.length > 1) {
                    history.replaceState(null, "", targetId);
                }

            }

        });

    });


    /* =====================================================
       4. SCROLL REVEAL ANIMATIONS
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

    if (
        !prefersReducedMotion &&
        "IntersectionObserver" in window
    ) {

        const revealObserver = new IntersectionObserver(

            function (entries, observerInstance) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.style.opacity = "1";

                        entry.target.style.transform =
                            "translateY(0)";

                        observerInstance.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12
            }

        );


        revealElements.forEach(function (element) {

            element.style.opacity = "0";

            element.style.transform = "translateY(25px)";

            element.style.transition =
                "opacity 0.7s ease, transform 0.7s ease";

            revealObserver.observe(element);

        });

    }


    /* =====================================================
       5. ANIMATED STATISTICS
       ===================================================== */

    const statNumbers = document.querySelectorAll(
        ".stat-card strong, .experience-box strong"
    );

    function animateNumber(element) {

        const originalText = element.textContent.trim();

        const numberMatch = originalText.match(/[\d.]+/);

        if (!numberMatch) {
            return;
        }

        const targetNumber = parseFloat(numberMatch[0]);

        if (!Number.isFinite(targetNumber)) {
            return;
        }

        const suffix = originalText.replace(numberMatch[0], "");

        const duration = 1400;

        const startTime = performance.now();

        function updateNumber(currentTime) {

            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const easedProgress =
                1 - Math.pow(1 - progress, 3);

            const currentValue =
                targetNumber * easedProgress;

            if (Number.isInteger(targetNumber)) {

                element.textContent =
                    Math.floor(currentValue) + suffix;

            } else {

                element.textContent =
                    currentValue.toFixed(1) + suffix;

            }

            if (progress < 1) {

                requestAnimationFrame(updateNumber);

            } else {

                element.textContent = originalText;

            }

        }

        requestAnimationFrame(updateNumber);

    }


    if (
        !prefersReducedMotion &&
        "IntersectionObserver" in window
    ) {

        const statsObserver = new IntersectionObserver(

            function (entries, observerInstance) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        animateNumber(entry.target);

                        observerInstance.unobserve(entry.target);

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
       6. CLOSE MOBILE MENU ON DESKTOP RESIZE
       ===================================================== */

    window.addEventListener("resize", function () {

        if (window.innerWidth > 900) {

            closeMobileMenu();

        }

    });


    /* =====================================================
       7. CONTACT FORM
       ===================================================== */

    /*
       IMPORTANT:

       Do not prevent the normal form submission here.

       Netlify Forms must receive the form submission
       directly from the browser.

       The HTML form must contain the correct Netlify
       form attributes, including:

       data-netlify="true"
       name="contact"

       The form fields must have matching name attributes.

       Form submission and notifications must also be
       configured and tested in the Netlify dashboard.
    */


    /* =====================================================
       8. AUTOMATIC FOOTER YEAR
       ===================================================== */

    const currentYear = document.querySelectorAll(".current-year");

    currentYear.forEach(function (element) {

        element.textContent = new Date().getFullYear();

    });


    /* =====================================================
       9. IMAGE ERROR HANDLING
       ===================================================== */

    const images = document.querySelectorAll("img");

    images.forEach(function (image) {

        image.addEventListener("error", function () {

            console.warn(
                "Image could not be loaded:",
                image.getAttribute("src")
            );

        });

    });


    /* =====================================================
       10. INITIALIZE COMPLETE
       ===================================================== */

});
