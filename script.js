document.addEventListener("DOMContentLoaded", () => {

    /* --- 1. Particles.JS Initialization --- */
    if (typeof particlesJS !== "undefined") {
        particlesJS("particles-js", {
            "particles": {
                "number": {
                    "value": 55,
                    "density": { "enable": true, "value_area": 900 }
                },
                "color": { "value": ["#06b6d4", "#6366f1", "#ffffff"] },
                "shape": { "type": "circle" },
                "opacity": {
                    "value": 0.25,
                    "random": true,
                    "anim": { "enable": true, "speed": 1, "opacity_min": 0.05, "sync": false }
                },
                "size": {
                    "value": 3,
                    "random": true
                },
                "line_linked": {
                    "enable": true,
                    "distance": 160,
                    "color": "#6366f1",
                    "opacity": 0.15,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 1.2,
                    "direction": "none",
                    "random": true,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false
                }
            },
            "interactivity": {
                "detect_on": "window",
                "events": {
                    "onhover": { "enable": true, "mode": "grab" },
                    "onclick": { "enable": false },
                    "resize": true
                },
                "modes": {
                    "grab": { "distance": 180, "line_linked": { "opacity": 0.45 } }
                }
            },
            "retina_detect": true
        });
    }

    /* --- 2. Glass Navbar Scroll Effect --- */
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 60) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    /* --- 3. Mobile Menu Toggle Basic Hook --- */
    const menuBtn = document.getElementById("mobile-menu");
    const navList = document.querySelector(".nav-links");

    menuBtn.addEventListener("click", () => {
        const isDisplayed = navList.style.display === "flex";
        navList.style.display = isDisplayed ? "none" : "flex";
        if (!isDisplayed) {
            navList.style.position = "absolute";
            navList.style.top = "70px";
            navList.style.left = "0";
            navList.style.width = "100%";
            navList.style.background = "rgba(3, 7, 18, 0.95)";
            navList.style.backdropFilter = "blur(20px)";
            navList.style.flexDirection = "column";
            navList.style.padding = "2rem 0";
            navList.style.borderBottom = "1px solid rgba(255,255,255,0.1)";
        }
    });

});