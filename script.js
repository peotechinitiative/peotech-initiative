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
       MORPHING NAV + SHARED ACTIVE STATE
    ============================ */
    const navLinks = document.querySelectorAll(".nav-links .nav-link");
    const navList = document.getElementById("navList");
    const navUnderline = document.getElementById("navUnderline");
    const sections = document.querySelectorAll("section[id]");
    const navTargets = document.querySelectorAll("[data-nav-section]");
    const programCards = document.querySelectorAll(".program-card[id]");
    const programLinks = document.querySelectorAll("[data-program-link]");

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
            moveNavUnderline(document.querySelector(".nav-links .nav-link.is-current"));
        });
    }

    /* One scroll-spy feeds the desktop nav, the drawer and the footer. */
    function getCurrentSection() {
        let current = "";
        const marker = window.scrollY + 120;
        sections.forEach(section => {
            if (marker >= section.offsetTop) current = section.id;
        });
        return current;
    }

    function getActiveProgram(sectionId) {
        if (sectionId !== "programs" || !programCards.length) return "";
        let active = programCards[0].id;
        programCards.forEach(card => {
            if (card.getBoundingClientRect().top <= 150) active = card.id;
        });
        return active;
    }

    function syncNav() {
        const current = getCurrentSection();
        const activeProgram = getActiveProgram(current);

        navTargets.forEach(link => {
            const match = link.getAttribute("data-nav-section") === current;
            link.classList.toggle("is-current", match);
            if (match) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });

        programLinks.forEach(link => {
            const match = link.getAttribute("data-program-link") === activeProgram;
            link.classList.toggle("is-current", match);
            if (match) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });

        if (!document.querySelector(".nav-links .nav-link:hover, .nav-links .nav-link:focus-visible")) {
            moveNavUnderline(document.querySelector(".nav-links .nav-link.is-current"));
        }
    }

    window.addEventListener("scroll", syncNav, { passive: true });
    window.addEventListener("load", syncNav);
    window.addEventListener("resize", syncNav);
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(syncNav);
    }
    syncNav();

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
       3D ORBITAL HERO CAROUSEL
    ============================ */
    const orbitCarousel = document.getElementById("orbitCarousel");
    if (orbitCarousel) {
        const orbitRing = document.getElementById("orbitRing");
        const orbitViewport = document.getElementById("orbitViewport");
        const orbitStatus = document.getElementById("orbitStatus");
        const orbitIndex = document.getElementById("orbitIndex");
        const orbitTotal = document.getElementById("orbitTotal");
        const orbitSlides = Array.from(orbitRing.querySelectorAll(".orbit-slide"));
        const orbitDots = Array.from(orbitCarousel.querySelectorAll(".orbit-dot"));
        const orbitNext = orbitCarousel.querySelector(".orbit-control--next");
        const orbitPrev = orbitCarousel.querySelector(".orbit-control--prev");
        const slideCount = orbitSlides.length;
        const step = 360 / slideCount;
        let activeIndex = 0;
        let rotation = 0;
        let hoverTimer = null;

        orbitCarousel.style.setProperty("--orbit-step", step + "deg");
        if (orbitTotal) orbitTotal.textContent = String(slideCount).padStart(2, "0");

        // Keep the ring radius proportional to the card width. This stops
        // neighbouring cards from cutting through the front frame while still
        // letting them peek in from the sides at every viewport size.
        // Measure the viewport rather than the slide: the reduced-motion
        // fallback stretches slides to 100%, which would inflate the radius.
        function syncOrbitRadius() {
            if (!orbitViewport) return;
            const viewportWidth = orbitViewport.clientWidth;
            if (!viewportWidth) return;
            const cardWidth = viewportWidth * 0.68;
            orbitCarousel.style.setProperty("--orbit-radius", Math.round(cardWidth * 0.87) + "px");
        }
        syncOrbitRadius();

        let resizeTick = false;
        window.addEventListener("resize", () => {
            if (resizeTick) return;
            resizeTick = true;
            window.requestAnimationFrame(() => {
                syncOrbitRadius();
                resizeTick = false;
            });
        });

        const normalise = value => ((value % slideCount) + slideCount) % slideCount;
        const pad = value => String(value).padStart(2, "0");

        function render(announce) {
            orbitRing.style.setProperty("--orbit-rot", rotation + "deg");

            orbitSlides.forEach((slide, i) => {
                const front = i === activeIndex;
                let distance = i - activeIndex;
                if (distance > slideCount / 2) distance -= slideCount;
                if (distance < -slideCount / 2) distance += slideCount;

                slide.classList.toggle("is-front", front);
                // Keep the front frame above its neighbours and the nearest
                // neighbours above the ones that have already curved away.
                slide.style.zIndex = String(60 - Math.abs(distance) * 10);
                if (front) {
                    slide.removeAttribute("aria-hidden");
                } else {
                    slide.setAttribute("aria-hidden", "true");
                }
            });

            orbitDots.forEach((dot, i) => {
                const front = i === activeIndex;
                dot.classList.toggle("is-active", front);
                dot.setAttribute("aria-pressed", front ? "true" : "false");
            });

            if (orbitIndex) orbitIndex.textContent = pad(activeIndex + 1);

            if (announce && orbitStatus) {
                const caption = orbitSlides[activeIndex].getAttribute("data-caption") || "";
                orbitStatus.textContent = "Image " + (activeIndex + 1) + " of " + slideCount + ": " + caption;
            }
        }

        function goTo(targetIndex, direction, announce) {
            if (!slideCount) return;
            const target = normalise(targetIndex);
            let delta;

            if (direction === "next") {
                delta = 1;
            } else if (direction === "prev") {
                delta = -1;
            } else {
                delta = target - activeIndex;
                const half = slideCount / 2;
                if (delta > half) delta -= slideCount;
                if (delta < -half) delta += slideCount;
                if (delta === 0) return;
            }

            // The ring turns the opposite way to the travel direction, so the
            // current frame curves left as the next one arrives from the right.
            rotation -= delta * step;
            activeIndex = normalise(activeIndex + delta);
            render(announce !== false);
        }

        function nextImage() { goTo(activeIndex + 1, "next"); }
        function prevImage() { goTo(activeIndex - 1, "prev"); }

        function stopHover() {
            if (hoverTimer !== null) {
                window.clearInterval(hoverTimer);
                hoverTimer = null;
            }
        }

        function startHover() {
            if (hoverTimer !== null) return;
            // Give the first frame a nudge, then keep a slow orbit while the
            // pointer stays over the image. Moving away stops it immediately.
            nextImage();
            hoverTimer = window.setInterval(() => {
                if (document.hidden) return;
                nextImage();
            }, 3200);
        }

        if (orbitNext) orbitNext.addEventListener("click", nextImage);
        if (orbitPrev) orbitPrev.addEventListener("click", prevImage);

        orbitDots.forEach(dot => {
            dot.addEventListener("click", () => {
                const target = parseInt(dot.getAttribute("data-orbit-to"), 10);
                if (!Number.isNaN(target)) goTo(target);
            });
        });

        if (orbitViewport) {
            orbitViewport.addEventListener("pointerenter", event => {
                if (event.pointerType === "mouse") startHover();
            });
            orbitViewport.addEventListener("pointerleave", event => {
                if (event.pointerType === "mouse") stopHover();
            });

            // Touch/pen: horizontal swipe changes frame; a tap advances.
            let swipeStartX = 0;
            let swipeStartY = 0;
            let swipeStartTime = 0;
            let swipePointerId = null;

            orbitViewport.addEventListener("pointerdown", event => {
                if (event.pointerType === "mouse") return;
                stopHover();
                swipeStartX = event.clientX;
                swipeStartY = event.clientY;
                swipeStartTime = performance.now();
                swipePointerId = event.pointerId;
            });

            const endSwipe = event => {
                if (swipePointerId === null || event.pointerId !== swipePointerId) return;
                const dx = event.clientX - swipeStartX;
                const dy = event.clientY - swipeStartY;
                const elapsed = performance.now() - swipeStartTime;
                swipePointerId = null;

                if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
                    if (dx < 0) nextImage();
                    else prevImage();
                } else if (Math.abs(dx) < 12 && Math.abs(dy) < 12 && elapsed < 650) {
                    nextImage();
                }
            };

            orbitViewport.addEventListener("pointerup", endSwipe);
            orbitViewport.addEventListener("pointercancel", () => { swipePointerId = null; });
        }

        orbitCarousel.addEventListener("keydown", event => {
            if (event.key === "ArrowRight") {
                event.preventDefault();
                stopHover();
                nextImage();
            } else if (event.key === "ArrowLeft") {
                event.preventDefault();
                stopHover();
                prevImage();
            } else if (event.key === "Home") {
                event.preventDefault();
                stopHover();
                goTo(0);
            } else if (event.key === "End") {
                event.preventDefault();
                stopHover();
                goTo(slideCount - 1);
            }
        });

        orbitCarousel.addEventListener("focusin", stopHover);
        document.addEventListener("visibilitychange", () => {
            if (document.hidden) stopHover();
        });
        render(false);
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
       WHO WE ARE — DIAGONAL SCROLL
    ============================ */
    const aboutDiagonal = document.getElementById("about");
    if (aboutDiagonal && aboutDiagonal.classList.contains("about-diagonal")) {
        const aboutMedia = aboutDiagonal.querySelector(".about-media");

        function updateAboutMotion() {
            const rect = aboutDiagonal.getBoundingClientRect();
            const vh = window.innerHeight || 1;
            const progress = Math.max(0, Math.min(1, (vh - rect.top) / (vh + rect.height)));
            aboutDiagonal.style.setProperty("--about-p", progress);

            // The diagonal outline sweeps with scroll — from a broad cut to a tight one.
            const cutPct = Math.max(12, Math.min(34, 32 - 22 * progress));
            aboutDiagonal.style.setProperty("--about-cut", cutPct + "%");

            // Match the gold edge to the current diagonal cut.
            if (aboutMedia) {
                const w = aboutMedia.clientWidth;
                const h = aboutMedia.clientHeight;
                if (w && h) {
                    const angle = Math.atan2((w * cutPct) / 100, h) * 180 / Math.PI;
                    aboutDiagonal.style.setProperty("--about-edge-angle", angle.toFixed(2) + "deg");
                }
            }
        }

        let aboutTick = false;
        function queueAboutMotion() {
            if (aboutTick) return;
            aboutTick = true;
            window.requestAnimationFrame(() => {
                updateAboutMotion();
                aboutTick = false;
            });
        }

        window.addEventListener("scroll", queueAboutMotion, { passive: true });
        window.addEventListener("resize", queueAboutMotion);
        updateAboutMotion();

        if ("IntersectionObserver" in window) {
            const aboutObserver = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    aboutDiagonal.classList.add("is-revealed");
                    aboutObserver.unobserve(aboutDiagonal);
                });
            }, { threshold: 0.18 });
            aboutObserver.observe(aboutDiagonal);
        } else {
            aboutDiagonal.classList.add("is-revealed");
        }
    }

    /* ============================
       MISSION & VISION — 3D NETWORK SPHERE
    ============================ */
    const mission3dSceneEl = document.getElementById("mission3d");
    const mission3dCanvasEl = document.getElementById("mission3dCanvas");

    if (mission3dCanvasEl && mission3dSceneEl) {
        const mission3dCtx = mission3dCanvasEl.getContext("2d");
        let mission3dW = 0;
        let mission3dH = 0;
        let mission3dRadius = 0;
        let mission3dRotX = 0;
        let mission3dRotY = 0;
        let mission3dTiltX = 0;
        let mission3dTiltY = 0;
        let mission3dTargetX = 0;
        let mission3dTargetY = 0;
        let mission3dRaf = null;
        let mission3dLast = 0;
        let mission3dRunning = false;
        const mission3dReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const MISSION3D_COLORS = ["#0e7c86", "#10b981", "#22d3ee", "#e9a23b"];

        function mission3dResize() {
            const rect = mission3dSceneEl.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            mission3dW = Math.max(1, Math.round(rect.width * dpr));
            mission3dH = Math.max(1, Math.round(rect.height * dpr));
            mission3dCanvasEl.width = mission3dW;
            mission3dCanvasEl.height = mission3dH;
            mission3dCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
            mission3dRadius = Math.max(20, Math.min(mission3dW, mission3dH) / 2 * 0.78);
        }

        function mission3dProject(p, cx, cy) {
            const cy2 = Math.cos(mission3dRotY), sy2 = Math.sin(mission3dRotY);
            const x1 = p.x * cy2 + p.z * sy2;
            const z1 = -p.x * sy2 + p.z * cy2;
            const cx2 = Math.cos(mission3dRotX), sx2 = Math.sin(mission3dRotX);
            const y1 = p.y * cx2 - z1 * sx2;
            const z2 = p.y * sx2 + z1 * cx2;
            const f = 1 / (1 + z2 / (mission3dRadius * 1.8));
            return { x: cx + x1 * mission3dRadius * f, y: cy + y1 * mission3dRadius * f, z: z2 * f };
        }

        function mission3dDraw(now) {
            const t = now / 1000;
            const cx = mission3dW / 2;
            const cy = mission3dH / 2 + Math.sin(t * 0.5) * mission3dH * 0.012;
            const steps = 20;
            const steps2 = 28;

            mission3dCtx.clearRect(0, 0, mission3dW, mission3dH);

            const project = (u, v) => {
                const p = {
                    x: Math.cos(v) * Math.sin(u),
                    y: Math.cos(v) * Math.cos(u),
                    z: Math.sin(v)
                };
                return mission3dProject(p, cx, cy);
            };

            mission3dCtx.lineWidth = 1;
            mission3dCtx.strokeStyle = "rgba(14, 124, 134, 0.55)";
            mission3dCtx.beginPath();
            for (let i = 0; i <= steps; i++) {
                const v = -Math.PI / 2 + (i / steps) * Math.PI;
                let first = true;
                for (let j = 0; j <= steps2; j++) {
                    const u = -Math.PI + (j / steps2) * Math.PI * 2;
                    const pt = project(u, v);
                    if (first) { mission3dCtx.moveTo(pt.x, pt.y); first = false; }
                    else mission3dCtx.lineTo(pt.x, pt.y);
                }
            }
            mission3dCtx.stroke();

            mission3dCtx.strokeStyle = "rgba(34, 211, 238, 0.4)";
            mission3dCtx.beginPath();
            for (let i = 0; i <= steps; i++) {
                const u = -Math.PI + (i / steps) * Math.PI * 2;
                let first = true;
                for (let j = 0; j <= steps; j++) {
                    const v = -Math.PI / 2 + (j / steps) * Math.PI;
                    const pt = project(u, v);
                    if (first) { mission3dCtx.moveTo(pt.x, pt.y); first = false; }
                    else mission3dCtx.lineTo(pt.x, pt.y);
                }
            }
            mission3dCtx.stroke();

            // Interconnected glowing nodes on the sphere.
            const nodeAngles = [
                { u: 0.4, v: 0.5 }, { u: 2.2, v: 0.35 }, { u: 4.0, v: -0.45 },
                { u: 5.4, v: 0.55 }, { u: 1.4, v: -0.6 }, { u: 3.2, v: -0.1 },
                { u: 5.9, v: -0.35 }
            ];
            const nodePts = nodeAngles.map(a => project(a.u, a.v));
            for (let i = 0; i < nodePts.length; i++) {
                for (let j = i + 1; j < nodePts.length; j++) {
                    const dx = nodePts[i].x - nodePts[j].x;
                    const dy = nodePts[i].y - nodePts[j].y;
                    const dd = Math.sqrt(dx * dx + dy * dy);
                    if (dd < mission3dRadius * 0.55) {
                        mission3dCtx.beginPath();
                        mission3dCtx.moveTo(nodePts[i].x, nodePts[i].y);
                        mission3dCtx.lineTo(nodePts[j].x, nodePts[j].y);
                        mission3dCtx.strokeStyle = "rgba(16, 185, 129, 0.5)";
                        mission3dCtx.lineWidth = 1.2;
                        mission3dCtx.stroke();
                    }
                }
            }
            nodePts.forEach((p, i) => {
                mission3dCtx.beginPath();
                mission3dCtx.arc(p.x, p.y, 2.4, 0, Math.PI * 2);
                mission3dCtx.fillStyle = MISSION3D_COLORS[i % MISSION3D_COLORS.length];
                mission3dCtx.shadowColor = MISSION3D_COLORS[i % MISSION3D_COLORS.length];
                mission3dCtx.shadowBlur = 10;
                mission3dCtx.fill();
                mission3dCtx.shadowBlur = 0;
            });

            // Drifting particles.
            mission3dCtx.fillStyle = "rgba(34, 211, 238, 0.55)";
            for (let i = 0; i < 26; i++) {
                const px = mission3dW / 2 + Math.cos(i * 1.7 + t * 0.25) * (mission3dRadius * 1.15);
                const py = mission3dH / 2 + Math.sin(i * 2.3 + t * 0.4) * (mission3dRadius * 0.85);
                mission3dCtx.beginPath();
                mission3dCtx.arc(px, py, 1.2, 0, Math.PI * 2);
                mission3dCtx.fill();
            }
        }

        function mission3dFrame(now) {
            if (!mission3dRunning) return;
            mission3dRaf = requestAnimationFrame(mission3dFrame);
            const dt = Math.min(0.05, (now - mission3dLast) / 1000);
            mission3dLast = now;
            mission3dRotY += dt * 0.14;
            mission3dTiltX += (mission3dTargetX - mission3dTiltX) * Math.min(1, dt * 4);
            mission3dTiltY += (mission3dTargetY - mission3dTiltY) * Math.min(1, dt * 4);
            mission3dRotX = mission3dTiltX;
            mission3dDraw(now);
        }

        function mission3dStart() {
            if (mission3dRAF || mission3dReduced) return;
            mission3dLast = performance.now();
            mission3dRunning = true;
            mission3dRaf = requestAnimationFrame(mission3dFrame);
        }

        function mission3dStop() {
            if (mission3dRAF) cancelAnimationFrame(mission3dRAF);
            mission3dRaf = null;
            mission3dRunning = false;
        }

        function mission3dPointerMove(e) {
            if (e.pointerType && e.pointerType !== "mouse") return;
            const rect = mission3dSceneEl.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / (rect.width || 1) - 0.5;
            const ny = (e.clientY - rect.top) / (rect.height || 1) - 0.5;
            mission3dTargetX = Math.max(-0.6, Math.min(0.6, ny * 0.9));
            mission3dTargetY = Math.max(-0.9, Math.min(0.9, nx * 1.1));
        }

        function mission3dPointerLeave() {
            mission3dTargetX = 0;
            mission3dTargetY = 0;
        }

        mission3dResize();
        if (mission3dReduced) {
            // Static frame for reduced-motion preferences — no continuous animation.
            mission3dDraw(performance.now());
        } else {
            mission3dStart();
        }

        const missionTextCol = document.querySelector("#mission .row > .col-lg-7");
        if (missionTextCol && "IntersectionObserver" in window) {
            const missionTextObserver = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    missionTextCol.classList.add("is-revealed");
                    missionTextObserver.unobserve(missionTextCol);
                });
            }, { threshold: 0.2 });
            missionTextObserver.observe(missionTextCol);
        } else if (missionTextCol) {
            missionTextCol.classList.add("is-revealed");
        }

        mission3dSceneEl.addEventListener("pointermove", mission3dPointerMove);
        mission3dSceneEl.addEventListener("pointerleave", mission3dPointerLeave);
        window.addEventListener("resize", mission3dResize);
        window.addEventListener("orientationchange", mission3dResize);

        const mission3dOnVisibility = () => {
            if (document.hidden) mission3dStop();
            else if (!mission3dReduced) mission3dStart();
        };
        document.addEventListener("visibilitychange", mission3dOnVisibility);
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
       NEWS STORY MODAL
    ============================ */
    const newsModalEl = document.getElementById('newsModal');
    const newsCards = document.querySelectorAll('.news-card[data-news-title]');

    if (newsModalEl && newsCards.length > 0) {
        const newsModal = new bootstrap.Modal(newsModalEl);
        const setNewsText = (id, value) => {
            const el = document.getElementById(id);
            if (el) el.textContent = value || '';
        };

        newsCards.forEach(card => {
            const openStory = (event) => {
                event.preventDefault();

                setNewsText('newsModalTitle', card.getAttribute('data-news-title'));
                setNewsText('newsModalDate', card.getAttribute('data-news-date'));
                setNewsText('newsModalCat', card.getAttribute('data-news-cat') || 'News');
                setNewsText('newsModalLead', card.getAttribute('data-news-lead'));
                setNewsText('newsModalBody', card.getAttribute('data-news-body'));

                const image = document.getElementById('newsModalImage');
                if (image) {
                    image.src = card.getAttribute('data-news-image') || 'images/news-workshop.jpg';
                    image.alt = card.getAttribute('data-news-alt') || '';
                }

                newsModal.show();
            };

            card.querySelectorAll('[data-news-open]').forEach(link => {
                link.addEventListener('click', openStory);
            });
        });
    }

    /* ============================
       SMOOTH SCROLL FOR ANCHORS
    ============================ */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const href = this.getAttribute("href");
            if (href === "#") return;
            const target = document.querySelector(href);
            if (!target) return;

            e.preventDefault();

            const navbar = document.querySelector(".navbar");
            const navHeight = navbar ? navbar.getBoundingClientRect().height : 80;
            const offset = navHeight + 18;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;

            window.scrollTo({
                top: Math.max(0, top),
                behavior: "smooth"
            });

            // Keep the address bar shareable without triggering a second jump.
            try {
                history.pushState(null, "", href);
            } catch (err) {
                /* file:// previews can block pushState; ignoring is harmless */
            }
        });
    });

    /* ============================
       FORMS → EMAIL HANDOFF
       No backend yet, so each form opens the visitor's
       email app with a fully composed message.
    ============================ */
    const CONTACT_EMAIL = "info@peotechinitiative.org";

    document.querySelectorAll("form").forEach(form => {
        const status = form.querySelector(".form-status") ||
            form.parentElement.querySelector(".form-status");
        const btn = form.querySelector("button[type='submit']");
        const buttonLabel = btn ? btn.textContent.trim() : "";

        form.addEventListener("submit", function (e) {
            e.preventDefault();

            if (!form.checkValidity()) {
                form.reportValidity();
                if (status) {
                    status.dataset.state = "error";
                    status.textContent = "Please fill in the required fields before sending.";
                }
                return;
            }

            const data = new FormData(form);
            const field = (name) => (data.get(name) || "").toString().trim();
            const isNewsletter = form.classList.contains("input-group");
            const email = isNewsletter ? field("newsletter-email") : field("email");

            let subject;
            let body;

            if (isNewsletter) {
                subject = "Newsletter subscription request";
                body = "Hello PeoTech Initiative,\n\n" +
                    "Please add this address to your newsletter:\n" +
                    email + "\n\nThank you.";
            } else {
                subject = "[Website] " + (field("subject") || "New message");
                body = field("message") + "\n\n—\n" +
                    "Name: " + field("name") + "\n" +
                    "Email: " + email;
            }

            const mailto = "mailto:" + CONTACT_EMAIL +
                "?subject=" + encodeURIComponent(subject) +
                "&body=" + encodeURIComponent(body);

            window.location.href = mailto;

            if (status) {
                status.dataset.state = "ok";
                status.textContent = isNewsletter
                    ? "Opening your email app — send the message to finish subscribing."
                    : "Opening your email app with your message ready to send.";
            }

            if (btn) {
                btn.textContent = "Opening email…";
                window.setTimeout(() => {
                    btn.textContent = buttonLabel;
                }, 2600);
            }
        });
    });

}); // End DOMContentLoaded
