(() => {
    const $ = (s) => document.querySelector(s),
        all = (s) => [...document.querySelectorAll(s)];

    /* ========================================
       HEADER SCROLL EFFECT
    ======================================== */

    const bar = $("header"),
        menu = $(".menu"),
        nav = $("nav");

    if (bar) {
        function scrollBar() {
            bar.classList.toggle("solid", scrollY > 45);
        }

        scrollBar();

        addEventListener("scroll", scrollBar, {
            passive: true,
        });
    }

    /* ========================================
       MOBILE NAVIGATION
    ======================================== */

    if (menu && nav) {
        function toggle(open) {
            menu.setAttribute("aria-expanded", open);
            nav.classList.toggle("open", open);
        }

        menu.onclick = () => {
            toggle(!nav.classList.contains("open"));
        };

        document.addEventListener("click", (e) => {
            if (!menu.contains(e.target)) {
                toggle(false);
            }
        });

        document.addEventListener("keydown", (e) => {
            if (
                e.key === "Escape" &&
                nav.classList.contains("open")
            ) {
                toggle(false);
                menu.focus();
            }
        });
    }

    /* ========================================
       SCROLL REVEAL ANIMATION
    ======================================== */

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) =>
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add("in");
                        observer.unobserve(e.target);
                    }
                }),
            {
                rootMargin: "0px 0px 25px",
            }
        );

        all("main .wrap").forEach((el) => {
            if (el.getBoundingClientRect().top > innerHeight) {
                el.classList.add("reveal");
                observer.observe(el);
            }
        });
    }
})();