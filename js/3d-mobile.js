/* =========================================================
   CHANDHU MOBILE HUB
   3D MOBILE ASSEMBLY / DISASSEMBLY ENGINE
   File: js/3d-mobile.js
========================================================= */

"use strict";


/* =========================================================
   01. INITIALIZATION
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        init3DMobile();

    }
);


/* =========================================================
   02. MAIN FUNCTION
========================================================= */

function init3DMobile() {

    const scene =
        document.querySelector(
            ".mobile-3d-scene"
        );


    const phone =
        document.querySelector(
            ".phone-3d"
        );


    if (
        !scene ||
        !phone
    ) {

        return;

    }


    const parts =
        phone.querySelectorAll(
            "[data-phone-part]"
        );


    const assemblyButton =
        document.querySelector(
            "[data-assembly-toggle]"
        );


    const rotateButton =
        document.querySelector(
            "[data-rotate-toggle]"
        );


    const resetButton =
        document.querySelector(
            "[data-3d-reset]"
        );


    let isAssembled = true;

    let isAutoRotating = true;

    let rotationX = -8;

    let rotationY = 0;

    let animationFrame;


    /* =====================================================
       03. PHONE STATE
    ===================================================== */

    function updatePhoneState() {

        if (isAssembled) {

            phone.classList.remove(
                "phone-disassembled"
            );

            phone.classList.add(
                "phone-assembled"
            );

        } else {

            phone.classList.remove(
                "phone-assembled"
            );

            phone.classList.add(
                "phone-disassembled"
            );

        }


        if (assemblyButton) {

            assemblyButton.textContent =
                isAssembled
                    ? "DISASSEMBLE"
                    : "ASSEMBLE";

        }

    }


    /* =====================================================
       04. ASSEMBLY BUTTON
    ===================================================== */

    if (assemblyButton) {

        assemblyButton.addEventListener(
            "click",
            () => {

                isAssembled =
                    !isAssembled;

                updatePhoneState();

            }
        );

    }


    /* =====================================================
       05. ROTATION BUTTON
    ===================================================== */

    if (rotateButton) {

        rotateButton.addEventListener(
            "click",
            () => {

                isAutoRotating =
                    !isAutoRotating;


                rotateButton.textContent =
                    isAutoRotating
                        ? "PAUSE ROTATION"
                        : "ROTATE PHONE";

            }
        );

    }


    /* =====================================================
       06. RESET BUTTON
    ===================================================== */

    if (resetButton) {

        resetButton.addEventListener(
            "click",
            () => {

                isAssembled = true;

                isAutoRotating = true;

                rotationX = -8;

                rotationY = 0;


                updatePhoneState();


                if (rotateButton) {

                    rotateButton.textContent =
                        "PAUSE ROTATION";

                }

            }
        );

    }


    /* =====================================================
       07. AUTOMATIC ROTATION
    ===================================================== */

    function animatePhone() {

        if (isAutoRotating) {

            rotationY += 0.18;

        }


        phone.style.transform =
            `rotateX(${rotationX}deg)
             rotateY(${rotationY}deg)`;


        animationFrame =
            requestAnimationFrame(
                animatePhone
            );

    }


    animatePhone();


    /* =====================================================
       08. MOUSE INTERACTION
    ===================================================== */

    const canInteract =
        window.matchMedia(
            "(pointer: fine)"
        ).matches;


    if (canInteract) {

        scene.addEventListener(
            "mousemove",
            (event) => {

                const rect =
                    scene.getBoundingClientRect();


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


                const mouseRotationX =
                    ((y - centerY) /
                    centerY) *
                    -5;


                const mouseRotationY =
                    ((x - centerX) /
                    centerX) *
                    8;


                if (
                    !isAutoRotating
                ) {

                    rotationX =
                        -8 +
                        mouseRotationX;

                    rotationY =
                        mouseRotationY;

                }

            }
        );


        scene.addEventListener(
            "mouseleave",
            () => {

                if (
                    !isAutoRotating
                ) {

                    rotationX = -8;

                }

            }
        );

    }


    /* =====================================================
       09. TOUCH / SWIPE ROTATION
    ===================================================== */

    let touchStartX = 0;

    let touchStartY = 0;


    scene.addEventListener(
        "touchstart",
        (event) => {

            if (
                !event.touches.length
            ) {

                return;

            }


            touchStartX =
                event.touches[0].clientX;

            touchStartY =
                event.touches[0].clientY;

        },
        {
            passive: true
        }
    );


    scene.addEventListener(
        "touchmove",
        (event) => {

            if (
                !event.touches.length ||
                isAutoRotating
            ) {

                return;

            }


            const currentX =
                event.touches[0].clientX;


            const currentY =
                event.touches[0].clientY;


            const deltaX =
                currentX -
                touchStartX;


            const deltaY =
                currentY -
                touchStartY;


            rotationY +=
                deltaX * 0.12;


            rotationX +=
                deltaY * -0.08;


            rotationX =
                Math.max(
                    -35,
                    Math.min(
                        35,
                        rotationX
                    )
                );


            touchStartX =
                currentX;

            touchStartY =
                currentY;

        },
        {
            passive: true
        }
    );


    /* =====================================================
       10. PART HOVER INTERACTION
    ===================================================== */

    parts.forEach(
        (part) => {

            part.addEventListener(
                "mouseenter",
                () => {

                    part.classList.add(
                        "part-highlight"
                    );

                }
            );


            part.addEventListener(
                "mouseleave",
                () => {

                    part.classList.remove(
                        "part-highlight"
                    );

                }
            );

        }
    );


    /* =====================================================
       11. INITIAL STATE
    ===================================================== */

    updatePhoneState();


    /* =====================================================
       12. CLEANUP
    ===================================================== */

    window.addEventListener(
        "pagehide",
        () => {

            if (animationFrame) {

                cancelAnimationFrame(
                    animationFrame
                );

            }

        }
    );

}


/* =========================================================
   13. OPTIONAL PHONE STATUS
========================================================= */

function updatePhoneStatus(
    message
) {

    const status =
        document.querySelector(
            "[data-phone-status]"
        );


    if (!status) {

        return;

    }


    status.textContent =
        message;

}


/* =========================================================
   14. EXTERNAL CONTROL API
   Allows buttons or other scripts to control
   the animation safely.
========================================================= */

window.Chandhu3D = {

    status(message) {

        updatePhoneStatus(
            message
        );

    }

};


/* =========================================================
   END OF 3D MOBILE ENGINE
========================================================= */