/* =========================================================
   CHANDHU MOBILE HUB
   GLOBAL WEBSITE JAVASCRIPT
   ========================================================= */

"use strict";


/* =========================================================
   DOM READY
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    initLoader();

    initMobileNavigation();

    initHeaderScroll();

    initRevealAnimations();

    initSmoothScrolling();

    initParticles();

    initCustomCursor();

    initActiveNavigation();

    initImageProtection();

});


/* =========================================================
   PAGE LOADER
   ========================================================= */

function initLoader() {

    const loader =
        document.querySelector(".page-loader");

    if (!loader) {
        document.body.classList.remove("loading");
        return;
    }


    const hideLoader = () => {

        loader.classList.add("loaded");

        document.body.classList.remove("loading");

        setTimeout(() => {

            loader.style.display = "none";

        }, 800);

    };


    if (document.readyState === "complete") {

        setTimeout(hideLoader, 500);

    } else {

        window.addEventListener(
            "load",
            () => {

                setTimeout(
                    hideLoader,
                    500
                );

            },
            { once: true }
        );

    }


    /*
       Safety fallback.

       Even if an image or another resource
       fails to load, the loader will not remain
       permanently on the screen.
    */

    setTimeout(() => {

        if (
            !loader.classList.contains("loaded")
        ) {

            hideLoader();

        }

    }, 4000);

}


/* =========================================================
   MOBILE NAVIGATION
   ========================================================= */

function initMobileNavigation() {

    const menuButton =
        document.querySelector(
            ".mobile-menu-button"
        );

    const mobileNavigation =
        document.querySelector(
            ".mobile-navigation"
        );


    if (
        !menuButton ||
        !mobileNavigation
    ) {

        return;

    }


    const mobileLinks =
        mobileNavigation.querySelectorAll(
            "a"
        );


    const openMenu = () => {

        menuButton.classList.add("active");

        mobileNavigation.classList.add("active");

        document.body.classList.add(
            "menu-open"
        );

        menuButton.setAttribute(
            "aria-expanded",
            "true"
        );

    };


    const closeMenu = () => {

        menuButton.classList.remove(
            "active"
        );

        mobileNavigation.classList.remove(
            "active"
        );

        document.body.classList.remove(
            "menu-open"
        );

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );

    };


    menuButton.addEventListener(
        "click",
        () => {

            const isOpen =
                mobileNavigation.classList.contains(
                    "active"
                );


            if (isOpen) {

                closeMenu();

            } else {

                openMenu();

            }

        }
    );


    mobileLinks.forEach(link => {

        link.addEventListener(
            "click",
            () => {

                closeMenu();

            }
        );

    });


    document.addEventListener(
        "keydown",
        event => {

            if (event.key === "Escape") {

                closeMenu();

            }

        }
    );


    /*
       Close menu when clicking outside.
    */

    document.addEventListener(
        "click",
        event => {

            const clickedInsideHeader =
                event.target.closest(
                    ".site-header"
                );


            if (
                !clickedInsideHeader &&
                mobileNavigation.classList.contains(
                    "active"
                )
            ) {

                closeMenu();

            }

        }
    );


    /*
       Reset mobile menu when changing
       from mobile to desktop width.
    */

    window.addEventListener(
        "resize",
        () => {

            if (window.innerWidth > 900) {

                closeMenu();

            }

        }
    );

}


/* =========================================================
   HEADER SCROLL EFFECT
   ========================================================= */

function initHeaderScroll() {

    const header =
        document.querySelector(
            ".site-header"
        );


    if (!header) {
        return;
    }


    const updateHeader = () => {

        if (window.scrollY > 40) {

            header.classList.add(
                "scrolled"
            );

        } else {

            header.classList.remove(
                "scrolled"
            );

        }

    };


    updateHeader();


    window.addEventListener(
        "scroll",
        updateHeader,
        {
            passive: true
        }
    );

}


/* =========================================================
   REVEAL ANIMATIONS
   ========================================================= */

function initRevealAnimations() {

    const elements =
        document.querySelectorAll(
            ".reveal"
        );


    if (!elements.length) {
        return;
    }


    /*
       If browser does not support
       IntersectionObserver, show everything.
    */

    if (
        !("IntersectionObserver" in window)
    ) {

        elements.forEach(element => {

            element.classList.add(
                "visible"
            );

        });

        return;

    }


    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );


    elements.forEach(element => {

        observer.observe(element);

    });

}


/* =========================================================
   SMOOTH SCROLLING
   ========================================================= */

function initSmoothScrolling() {

    const links =
        document.querySelectorAll(
            'a[href^="#"]'
        );


    links.forEach(link => {

        link.addEventListener(
            "click",
            event => {

                const href =
                    link.getAttribute(
                        "href"
                    );


                if (
                    !href ||
                    href === "#"
                ) {

                    return;

                }


                const target =
                    document.querySelector(
                        href
                    );


                if (!target) {

                    return;

                }


                event.preventDefault();


                const header =
                    document.querySelector(
                        ".site-header"
                    );


                const headerHeight =
                    header
                        ? header.offsetHeight
                        : 0;


                const targetPosition =
                    target.getBoundingClientRect()
                        .top +
                    window.scrollY -
                    headerHeight -
                    15;


                window.scrollTo({

                    top:
                        Math.max(
                            0,
                            targetPosition
                        ),

                    behavior: "smooth"

                });

            }
        );

    });

}


/* =========================================================
   PARTICLE SYSTEM
   ========================================================= */

function initParticles() {

    const container =
        document.querySelector(
            ".particles"
        );


    if (!container) {
        return;
    }


    /*
       Respect users who request reduced motion.
    */

    const reducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;


    if (reducedMotion) {

        return;

    }


    /*
       Prevent excessive particles
       on low-width devices.
    */

    const width =
        window.innerWidth;


    let particleCount = 18;


    if (width < 500) {

        particleCount = 8;

    } else if (width < 800) {

        particleCount = 12;

    }


    /*
       Do not create particles twice.
    */

    if (
        container.children.length > 0
    ) {

        return;

    }


    for (
        let i = 0;
        i < particleCount;
        i++
    ) {

        const particle =
            document.createElement(
                "span"
            );


        particle.className =
            "floating-particle";


        const size =
            Math.random() * 3 + 1;


        const left =
            Math.random() * 100;


        const delay =
            Math.random() * 8;


        const duration =
            Math.random() * 8 + 8;


        const opacity =
            Math.random() * 0.45 + 0.15;


        particle.style.width =
            `${size}px`;


        particle.style.height =
            `${size}px`;


        particle.style.left =
            `${left}%`;


        particle.style.animationDelay =
            `${delay}s`;


        particle.style.animationDuration =
            `${duration}s`;


        particle.style.opacity =
            `${opacity}`;


        container.appendChild(
            particle
        );

    }

}


/* =========================================================
   CUSTOM CURSOR
   ========================================================= */

function initCustomCursor() {

    const dot =
        document.querySelector(
            ".cursor-dot"
        );


    const outline =
        document.querySelector(
            ".cursor-outline"
        );


    /*
       Disable custom cursor on touch devices.
    */

    const isTouch =
        window.matchMedia(
            "(pointer: coarse)"
        ).matches;


    if (
        !dot ||
        !outline ||
        isTouch
    ) {

        if (dot) {
            dot.style.display = "none";
        }

        if (outline) {
            outline.style.display = "none";
        }

        return;

    }


    let mouseX = 0;
    let mouseY = 0;

    let outlineX = 0;
    let outlineY = 0;


    document.addEventListener(
        "mousemove",
        event => {

            mouseX =
                event.clientX;

            mouseY =
                event.clientY;


            dot.style.transform =
                `translate3d(
                    ${mouseX}px,
                    ${mouseY}px,
                    0
                )`;

        }
    );


    const animateCursor = () => {

        outlineX +=
            (mouseX - outlineX) * 0.16;

        outlineY +=
            (mouseY - outlineY) * 0.16;


        outline.style.transform =
            `translate3d(
                ${outlineX}px,
                ${outlineY}px,
                0
            )`;


        requestAnimationFrame(
            animateCursor
        );

    };


    animateCursor();


    /*
       Cursor hover effect.
    */

    const interactiveElements =
        document.querySelectorAll(
            "a, button, input, textarea, select, .contact-card, .gallery-item, .mobile-card"
        );


    interactiveElements.forEach(
        element => {

            element.addEventListener(
                "mouseenter",
                () => {

                    outline.classList.add(
                        "cursor-hover"
                    );

                }
            );


            element.addEventListener(
                "mouseleave",
                () => {

                    outline.classList.remove(
                        "cursor-hover"
                    );

                }
            );

        }
    );

}


/* =========================================================
   ACTIVE NAVIGATION
   ========================================================= */

function initActiveNavigation() {

    const currentPage =
        window.location.pathname
            .split("/")
            .pop()
            .toLowerCase();


    const page =
        currentPage || "index.html";


    const navigationLinks =
        document.querySelectorAll(
            ".nav-link, .mobile-nav-link"
        );


    navigationLinks.forEach(link => {

        const href =
            link.getAttribute(
                "href"
            );


        if (!href) {
            return;
        }


        const cleanHref =
            href
                .split("#")[0]
                .split("?")[0]
                .toLowerCase();


        link.classList.remove(
            "active"
        );


        if (
            cleanHref === page
        ) {

            link.classList.add(
                "active"
            );

        }


        /*
           Home page handling.
        */

        if (
            page === "" ||
            page === "index.html"
        ) {

            if (
                cleanHref ===
                "index.html"
            ) {

                link.classList.add(
                    "active"
                );

            }

        }

    });

}


/* =========================================================
   IMAGE PROTECTION
   ========================================================= */

function initImageProtection() {

    const images =
        document.querySelectorAll(
            "img"
        );


    images.forEach(image => {

        image.addEventListener(
            "error",
            () => {

                /*
                   Do not let broken images
                   create large empty spaces.
                */

                image.classList.add(
                    "image-error"
                );

            }
        );


        /*
           Prevent accidental dragging.
        */

        image.setAttribute(
            "draggable",
            "false"
        );

    });

}


/* =========================================================
   BUTTON RIPPLE EFFECT
   ========================================================= */

document.addEventListener(
    "click",
    event => {

        const button =
            event.target.closest(
                ".button"
            );


        if (!button) {
            return;
        }


        /*
           Do not interfere with links
           that navigate normally.
        */

        const ripple =
            document.createElement(
                "span"
            );


        ripple.className =
            "button-ripple";


        const rect =
            button.getBoundingClientRect();


        const x =
            event.clientX -
            rect.left;


        const y =
            event.clientY -
            rect.top;


        ripple.style.left =
            `${x}px`;


        ripple.style.top =
            `${y}px`;


        button.appendChild(
            ripple
        );


        setTimeout(() => {

            ripple.remove();

        }, 650);

    }
);


/* =========================================================
   TILT EFFECT
   ========================================================= */

function initTiltCards() {

    const cards =
        document.querySelectorAll(
            ".tilt-card"
        );


    const isTouch =
        window.matchMedia(
            "(pointer: coarse)"
        ).matches;


    if (
        isTouch ||
        !cards.length
    ) {

        return;

    }


    cards.forEach(card => {

        card.addEventListener(
            "mousemove",
            event => {

                const rect =
                    card.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;


                const y =
                    event.clientY -
                    rect.top;


                const centerX =
                    rect.width / 2;


                const centerY =
                    rect.height / 2;


                const rotateX =
                    (
                        (y - centerY) /
                        centerY
                    ) * -3;


                const rotateY =
                    (
                        (x - centerX) /
                        centerX
                    ) * 3;


                card.style.transform =
                    `perspective(900px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-4px)`;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform =
                    "";

            }
        );

    });

}


initTiltCards();


/* =========================================================
   NUMBER COUNTERS
   ========================================================= */

function initCounters() {

    const counters =
        document.querySelectorAll(
            "[data-counter]"
        );


    if (!counters.length) {
        return;
    }


    if (
        !("IntersectionObserver" in window)
    ) {

        counters.forEach(
            counter => {

                counter.textContent =
                    counter.dataset.counter;

            }
        );

        return;

    }


    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(
                    entry => {

                        if (
                            !entry.isIntersecting
                        ) {

                            return;

                        }


                        const counter =
                            entry.target;


                        const target =
                            parseInt(
                                counter.dataset.counter,
                                10
                            );


                        if (
                            Number.isNaN(
                                target
                            )
                        ) {

                            return;

                        }


                        let current = 0;


                        const duration = 1400;


                        const start =
                            performance.now();


                        const update =
                            timestamp => {

                                const progress =
                                    Math.min(
                                        (
                                            timestamp -
                                            start
                                        ) /
                                        duration,
                                        1
                                    );


                                const eased =
                                    1 -
                                    Math.pow(
                                        1 - progress,
                                        3
                                    );


                                current =
                                    Math.floor(
                                        target *
                                        eased
                                    );


                                counter.textContent =
                                    current.toLocaleString();


                                if (
                                    progress < 1
                                ) {

                                    requestAnimationFrame(
                                        update
                                    );

                                } else {

                                    counter.textContent =
                                        target.toLocaleString();

                                }

                            };


                        requestAnimationFrame(
                            update
                        );


                        observer.unobserve(
                            counter
                        );

                    }
                );

            },
            {
                threshold: 0.7
            }
        );


    counters.forEach(
        counter => {

            observer.observe(
                counter
            );

        }
    );

}


initCounters();


/* =========================================================
   BACK TO TOP
   ========================================================= */

function initBackToTop() {

    const button =
        document.querySelector(
            ".back-to-top"
        );


    if (!button) {
        return;
    }


    const update =
        () => {

            if (
                window.scrollY > 500
            ) {

                button.classList.add(
                    "show"
                );

            } else {

                button.classList.remove(
                    "show"
                );

            }

        };


    window.addEventListener(
        "scroll",
        update,
        {
            passive: true
        }
    );


    button.addEventListener(
        "click",
        () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );


    update();

}


initBackToTop();


/* =========================================================
   CURRENT YEAR
   ========================================================= */

function initCurrentYear() {

    const yearElements =
        document.querySelectorAll(
            "[data-current-year]"
        );


    const year =
        new Date().getFullYear();


    yearElements.forEach(
        element => {

            element.textContent =
                year;

        }
    );

}


initCurrentYear();


/* =========================================================
   PAGE TRANSITION
   ========================================================= */

function initPageTransitions() {

    const internalLinks =
        document.querySelectorAll(
            'a[href]:not([target="_blank"]):not([href^="#"]):not([href^="tel:"]):not([href^="mailto:"]):not([href^="https://wa.me"])'
        );


    internalLinks.forEach(link => {

        link.addEventListener(
            "click",
            event => {

                const href =
                    link.getAttribute(
                        "href"
                    );


                if (
                    !href ||
                    href.startsWith(
                        "javascript:"
                    )
                ) {

                    return;

                }


                /*
                   Do not animate external URLs.
                */

                if (
                    href.startsWith(
                        "http://"
                    ) ||
                    href.startsWith(
                        "https://"
                    )
                ) {

                    return;

                }


                event.preventDefault();


                const loader =
                    document.querySelector(
                        ".page-loader"
                    );


                if (loader) {

                    loader.style.display =
                        "flex";

                    loader.classList.remove(
                        "loaded"
                    );

                }


                document.body.classList.add(
                    "loading"
                );


                setTimeout(
                    () => {

                        window.location.href =
                            href;

                    },
                    300
                );

            }
        );

    });

}


initPageTransitions();


/* =========================================================
   PREVENT MENU BODY SCROLL
   ========================================================= */

const menuStyle =
    document.createElement(
        "style"
    );


menuStyle.textContent = `

    body.menu-open {
        overflow: hidden;
    }

    .page-loader {
        opacity: 1;
        visibility: visible;
    }

    .page-loader.loaded {
        opacity: 0;
        visibility: hidden;
        pointer-events: none;
    }

    .floating-particle {
        position: absolute;
        display: block;
        border-radius: 50%;
        background: rgba(214,168,79,0.55);
        box-shadow: 0 0 8px rgba(214,168,79,0.25);
        animation-name: floatingParticle;
        animation-timing-function: linear;
        animation-iteration-count: infinite;
        pointer-events: none;
    }

    @keyframes floatingParticle {

        0% {
            transform: translate3d(0, 110vh, 0);
            opacity: 0;
        }

        10% {
            opacity: 0.6;
        }

        50% {
            transform: translate3d(25px, 45vh, 0);
        }

        90% {
            opacity: 0.3;
        }

        100% {
            transform: translate3d(-20px, -10vh, 0);
            opacity: 0;
        }

    }

    .button {
        position: relative;
        overflow: hidden;
    }

    .button-ripple {
        position: absolute;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: rgba(255,255,255,0.30);
        transform: translate(-50%, -50%);
        pointer-events: none;
        animation: buttonRipple 0.65s ease-out forwards;
    }

    @keyframes buttonRipple {

        from {
            width: 10px;
            height: 10px;
            opacity: 0.8;
        }

        to {
            width: 400px;
            height: 400px;
            opacity: 0;
        }

    }

    .cursor-dot,
    .cursor-outline {
        position: fixed;
        left: 0;
        top: 0;
        z-index: 99999;
        pointer-events: none;
    }

    .cursor-dot {
        width: 5px;
        height: 5px;
        margin-left: -2.5px;
        margin-top: -2.5px;
        border-radius: 50%;
        background: #d6a84f;
    }

    .cursor-outline {
        width: 28px;
        height: 28px;
        margin-left: -14px;
        margin-top: -14px;
        border: 1px solid rgba(214,168,79,0.45);
        border-radius: 50%;
        transition:
            width 0.25s ease,
            height 0.25s ease,
            margin 0.25s ease,
            border-color 0.25s ease;
    }

    .cursor-outline.cursor-hover {
        width: 42px;
        height: 42px;
        margin-left: -21px;
        margin-top: -21px;
        border-color: rgba(214,168,79,0.80);
    }

    .image-error {
        opacity: 0;
    }

    @media (pointer: coarse) {

        .cursor-dot,
        .cursor-outline {
            display: none !important;
        }

    }

`;


document.head.appendChild(
    menuStyle
);


/* =========================================================
   FINAL SAFETY CHECK
   ========================================================= */

window.addEventListener(
    "pageshow",
    () => {

        document.body.classList.remove(
            "loading"
        );


        const loader =
            document.querySelector(
                ".page-loader"
            );


        if (loader) {

            loader.classList.add(
                "loaded"
            );

        }

    }
);