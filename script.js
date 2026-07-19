/* ============================
   PEOTECH INITIATIVE - MAIN JS
============================ */

document.addEventListener("DOMContentLoaded", function () {

    /* ============================
       AOS INITIALIZATION
    ============================ */
    if (typeof AOS !== "undefined") {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100,
            easing: "ease-out-cubic"
        });
    }

    /* ============================
       NAVBAR SCROLL EFFECT
    ============================ */
    const navbar = document.querySelector(".navbar");

    if (navbar) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 50) {
                navbar.classList.add("scrolled");
            } else {
                navbar.classList.remove("scrolled");
            }
        });
    }

    /* ============================
       CLOSE MOBILE MENU ON LINK CLICK
    ============================ */
    const navLinks = document.querySelectorAll(".nav-link");
    const navbarCollapse = document.querySelector(".navbar-collapse");

    navLinks.forEach(link => {
        link.addEventListener("click", function () {
            if (navbarCollapse && navbarCollapse.classList.contains("show")) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse) {
                    bsCollapse.hide();
                }
            }
        });
    });

    /* ============================
       ACTIVE NAV LINK HIGHLIGHTING
    ============================ */
    const sections = document.querySelectorAll("section[id]");

    window.addEventListener("scroll", function () {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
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

    /* ============================
       COUNTER ANIMATION
       (with Intersection Observer)
    ============================ */
    const counters = document.querySelectorAll(".counter");

    if (counters.length > 0) {
        const animateCounter = (counter) => {
            const target = parseInt(counter.getAttribute("data-target"), 10);
            const duration = 2000; // 2 seconds
            const startTime = performance.now();

            const updateCounter = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // Easing function for smooth deceleration
                const easeOutQuart = 1 - Math.pow(1 - progress, 4);
                const currentCount = Math.floor(easeOutQuart * target);

                counter.innerText = currentCount;

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target + "+";
                }
            };

            requestAnimationFrame(updateCounter);
        };

        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    animateCounter(counter);
                    observer.unobserve(counter);
                }
            });
        }, {
            threshold: 0.5
        });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }

    /* ============================
       SCROLL TO TOP BUTTON
    ============================ */
    const topBtn = document.getElementById("topBtn");

    if (topBtn) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 300) {
                topBtn.style.display = "flex";
            } else {
                topBtn.style.display = "none";
            }
        });

        topBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    /* ============================
       PROJECT DETAIL MODAL
    ============================ */
    const projectOpens = document.querySelectorAll('.project-open');
    const projectModalEl = document.getElementById('projectModal');
    if (projectModalEl && projectOpens.length > 0) {
        const projectModal = new bootstrap.Modal(projectModalEl);
        projectOpens.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const card = btn.closest('.project-card');
                if (!card) return;
                const title = card.getAttribute('data-title') || '';
                const short = card.getAttribute('data-short') || '';
                const img = card.getAttribute('data-image') || '';
                const details = card.getAttribute('data-details') || '';

                document.getElementById('projectModalTitle').innerText = title;
                const imgEl = document.getElementById('projectModalImage');
                imgEl.src = img;
                imgEl.alt = title;
                document.getElementById('projectModalShort').innerText = short;
                document.getElementById('projectModalDetails').innerHTML = details;

                projectModal.show();
            });
        });
    }

    // Keyboard support: open project modal with Enter when a .project-card is focused
    const projectCards = document.querySelectorAll('.project-card[tabindex]');
    projectCards.forEach(card => {
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const openBtn = card.querySelector('.project-open');
                if (openBtn) openBtn.click();
            }
        });
    });

    /* ============================
       SMOOTH SCROLL FOR ANCHORS
    ============================ */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const href = this.getAttribute("href");
            if (href !== "#") {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const offsetTop = target.offsetTop - 70;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: "smooth"
                    });
                }
            }
        });
    });

    /* ============================
       FORM SUBMISSION PREVENTION
       (Placeholder for backend)
    ============================ */
    document.querySelectorAll("form").forEach(form => {
        form.addEventListener("submit", function (e) {
            // Prevent actual submission since there's no backend yet
            e.preventDefault();

            // Simple visual feedback
            const btn = this.querySelector("button[type='submit']");
            const originalText = btn.innerText;

            btn.innerText = "Sending...";
            btn.disabled = true;

            setTimeout(() => {
                btn.innerText = "Sent Successfully!";
                btn.classList.remove("btn-primary", "btn-warning");
                btn.classList.add("btn-success");

                setTimeout(() => {
                    btn.innerText = originalText;
                    btn.disabled = false;
                    btn.classList.remove("btn-success");
                    btn.classList.add(btn.closest(".newsletter") ? "btn-warning" : "btn-primary");
                    this.reset();
                }, 2000);
            }, 1500);
        });
    });

}); // End DOMContentLoaded
