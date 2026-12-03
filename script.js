/* ============================
   PEOTECH INITIATIVE - MAIN JS
============================ */

document.addEventListener("DOMContentLoaded", function () {

    /* Preview escape hatch: add ?motion to a URL to force motion on
       even when the OS asks for reduced motion. Default stays accessible. */
    const forceMotion = new URLSearchParams(window.location.search).has("motion");
    if (forceMotion) {
        document.documentElement.classList.add("force-motion");
    }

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
       MORPHING NAV INDICATOR
    ============================ */
    const navLinks = document.querySelectorAll(".nav-links .nav-link");
    const navList = document.getElementById("navList");
    const navUnderline = document.getElementById("navUnderline");

    function moveNavUnderline(target) {
        if (!navUnderline) return;
        if (!target || window.innerWidth < 992) {
            navUnderline.classList.remove("is-visible");
            return;
        }
        const left = target.offsetLeft + 14;
        const width = Math.max(0, target.offsetWidth - 28);
        navUnderline.style.width = width + "px";
        navUnderline.style.transform = "translateX(" + left + "px)";
        navUnderline.style.top = (target.offsetTop + target.offsetHeight - 13) + "px";
        navUnderline.classList.add("is-visible");
    }

    navLinks.forEach(link => {
        link.addEventListener("mouseenter", () => moveNavUnderline(link));
        link.addEventListener("focus", () => moveNavUnderline(link));
    });

    if (navList) {
        navList.addEventListener("mouseleave", () => {
            moveNavUnderline(document.querySelector(".nav-links .nav-link.active"));
        });
    }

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

        let activeLink = null;
        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
                activeLink = link;
            }
        });

        if (!document.querySelector(".nav-links .nav-link:hover")) {
            moveNavUnderline(activeLink);
        }
    });

    window.addEventListener("load", () => {
        moveNavUnderline(document.querySelector(".nav-links .nav-link.active"));
    });
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
            moveNavUnderline(document.querySelector(".nav-links .nav-link.active"));
        });
    }
    window.addEventListener("resize", () => {
        moveNavUnderline(document.querySelector(".nav-links .nav-link.active"));
    });

    /* ============================
       LAYERED DRAWER
    ============================ */
    const drawer = document.getElementById("siteDrawer");
    const menuToggle = document.getElementById("menuToggle");
    const drawerPanel = drawer ? drawer.querySelector(".drawer-panel") : null;
    const drawerViews = drawer ? Array.from(drawer.querySelectorAll("[data-drawer-view]")) : [];
    const rootView = drawer ? drawer.querySelector('[data-drawer-view="root"]') : null;
    let drawerReturnFocus = null;

    function setDrawerView(name) {
        if (!drawer) return;
        drawerViews.forEach(view => {
            const isRoot = view === rootView;
            const active = view.getAttribute("data-drawer-view") === name;
            view.classList.toggle("is-active", active);
            if (isRoot) view.classList.toggle("is-behind", name !== "root");
            view.setAttribute("aria-hidden", active ? "false" : "true");
            if (active) {
                view.removeAttribute("inert");
            } else {
                view.setAttribute("inert", "");
            }
        });
    }

    function openDrawer() {
        if (!drawer) return;
        drawerReturnFocus = menuToggle || document.activeElement;
        setDrawerView("root");
        drawer.removeAttribute("inert");
        drawer.classList.add("is-open");
        drawer.setAttribute("aria-hidden", "false");
        document.body.classList.add("drawer-open");
        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "true");
            menuToggle.setAttribute("aria-label", "Close menu");
        }
        window.setTimeout(() => {
            if (drawerPanel) drawerPanel.focus();
        }, 80);
    }

    function closeDrawer(restoreFocus = true) {
        if (!drawer || !drawer.classList.contains("is-open")) return;
        drawer.classList.remove("is-open");
        drawer.setAttribute("aria-hidden", "true");
        document.body.classList.remove("drawer-open");
        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open menu");
        }
        // Restore focus before the drawer becomes inert, so keyboard users
        // are never left focused inside a hidden subtree.
        if (restoreFocus && drawerReturnFocus && typeof drawerReturnFocus.focus === "function") {
            drawerReturnFocus.focus();
        }
        // Deferred so the click default (e.g. an in-drawer #anchor) still runs.
        window.setTimeout(() => drawer.setAttribute("inert", ""), 0);
        window.setTimeout(() => setDrawerView("root"), 380);
    }

    if (drawer) {
        // Starts inert so its links can't be tabbed while the drawer is closed.
        drawer.setAttribute("inert", "");
        setDrawerView("root");

        drawer.querySelectorAll("[data-drawer-close]").forEach(el => {
            el.addEventListener("click", () => closeDrawer());
        });
        drawer.querySelectorAll("[data-drawer-go]").forEach(btn => {
            btn.addEventListener("click", () => setDrawerView(btn.getAttribute("data-drawer-go")));
        });
        drawer.querySelectorAll("[data-drawer-back]").forEach(btn => {
            btn.addEventListener("click", () => setDrawerView("root"));
        });
        drawer.querySelectorAll(".drawer-view a[href^='#']").forEach(link => {
            link.addEventListener("click", () => closeDrawer());
        });

        drawer.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                event.preventDefault();
                closeDrawer();
                return;
            }
            if (event.key !== "Tab") return;
            const focusable = Array.from(drawer.querySelectorAll("a[href], button:not([disabled])"))
                .filter(el => el.closest("[inert]") === null && el.getClientRects().length);
            if (!focusable.length) return;
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        });
    }

    if (menuToggle) {
        menuToggle.addEventListener("click", () => {
            if (drawer && drawer.classList.contains("is-open")) {
                closeDrawer();
            } else {
                openDrawer();
            }
        });
    }

    window.addEventListener("resize", () => {
        if (window.innerWidth >= 992 && drawer && drawer.classList.contains("is-open")) {
            closeDrawer(false);
        }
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
       SCROLL PROGRESS + SECTION REVEALS
    ============================ */
    const progressBar = document.getElementById("scrollProgress");

    const updateScrollProgress = () => {
        if (!progressBar) return;
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const value = max > 0 ? Math.min(doc.scrollTop / max, 1) : 0;
        progressBar.style.transform = `scaleX(${value})`;
    };

    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress);
    updateScrollProgress();

    const sectionTitles = document.querySelectorAll(".section-title");
    if (sectionTitles.length) {
        if ("IntersectionObserver" in window) {
            const titleObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-inview");
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.6 });
            sectionTitles.forEach(title => titleObserver.observe(title));
        } else {
            sectionTitles.forEach(title => title.classList.add("is-inview"));
        }
    }

    /* ============================
       HERO BACKGROUND SLIDESHOW
    ============================ */
    const heroSlides = document.getElementById("heroSlides");
    if (heroSlides) {
        const slides = heroSlides.querySelectorAll(".hero-slide");
        if (slides.length > 1) {
            let current = 0;
            window.setInterval(() => {
                if (document.hidden) return;
                const next = (current + 1) % slides.length;
                // Flip the travel direction on every swap for a left/right hand-off
                heroSlides.style.setProperty("--slide-x", current % 2 === 0 ? "-9%" : "9%");
                slides[current].classList.remove("is-active");
                slides[next].classList.add("is-active");
                current = next;
            }, 6000);
        }
    }

    /* ============================
       CARD SPOTLIGHT + HERO PARALLAX
    ============================ */
    if (document.querySelector(".project-card, .news-card, #heroStage")) {
        document.querySelectorAll(".project-card, .news-card").forEach(card => {
            card.classList.add("spotlight");
            card.addEventListener("pointermove", event => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
                card.style.setProperty("--my", `${event.clientY - rect.top}px`);
            });
        });

        const heroStage = document.getElementById("heroStage");
        if (heroStage) {
            let heroTick = false;
            const updateHeroParallax = () => {
                if (window.innerWidth >= 992) {
                    const offset = Math.min(window.scrollY, window.innerHeight) * 0.06;
                    heroStage.style.transform = `translate3d(0, ${offset}px, 0)`;
                } else {
                    heroStage.style.transform = "";
                }
                heroTick = false;
            };
            window.addEventListener("scroll", () => {
                if (!heroTick) {
                    window.requestAnimationFrame(updateHeroParallax);
                    heroTick = true;
                }
            }, { passive: true });
            window.addEventListener("resize", updateHeroParallax);
            updateHeroParallax();
        }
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
                const details = card.getAttribute('data-details') || '';
                const icon = card.getAttribute('data-icon') || 'i-code';
                const tone = card.getAttribute('data-tone') || 'media-navy';
                const tag = card.getAttribute('data-tag') || 'Project';

                document.getElementById('projectModalTitle').innerText = title;
                document.getElementById('projectModalShort').innerText = short;
                document.getElementById('projectModalDetails').innerHTML = details;
                document.getElementById('projectModalTag').innerHTML = tag;
                document.getElementById('projectModalMedia').className = 'modal-media ' + tone;
                document.getElementById('projectModalIcon').setAttribute('href', '#' + icon);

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
                    const offsetTop = target.offsetTop - 84;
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
