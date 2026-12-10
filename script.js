/* ==================================================
   01. MOBILE NAVIGATION
================================================== */

const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('header nav');

if (menu && nav) {
    menu.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');

        menu.setAttribute('aria-expanded', String(isOpen));
    });
}


/* ==================================================
   02. RETREAT FILTER SYSTEM
================================================== */

const filters = [
    ...document.querySelectorAll('[data-action="f.pick"]')
];

filters.forEach((button) => {
    button.setAttribute(
        'aria-pressed',
        String(button.textContent.trim() === 'All')
    );

    button.addEventListener('click', () => {
        const selectedFilter = button.textContent.trim();

        // Update filter button styles
        filters.forEach((filter) => {
            const isActive = filter === button;

            filter.setAttribute('aria-pressed', String(isActive));

            filter.style.background = isActive
                ? '#1E3B2C'
                : 'transparent';

            filter.style.color = isActive
                ? '#F8F0E3'
                : '#1E3B2C';
        });

        // Filter retreat cards
        document.querySelectorAll('[data-goals]').forEach((card) => {
            const goals = card.dataset.goals.split('|');

            card.hidden =
                selectedFilter !== 'All' &&
                !goals.includes(selectedFilter);
        });
    });
});


/* ==================================================
   03. FAQ ACCORDION
================================================== */

const faqs = [
    ...document.querySelectorAll('[data-action="q.toggle"]')
];


/* Update FAQ State */

function setFaq(button, isOpen) {
    button.setAttribute('aria-expanded', String(isOpen));

    const answer = button.nextElementSibling;
    const icon = button.querySelector('span');

    if (answer) {
        answer.hidden = !isOpen;
    }

    if (icon) {
        icon.textContent = isOpen ? '−' : '+';
    }
}


/* Initialize FAQ Accordion */

faqs.forEach((button) => {
    const isExpanded =
        button.getAttribute('aria-expanded') === 'true';

    setFaq(button, isExpanded);

    button.addEventListener('click', () => {
        const isOpen =
            button.getAttribute('aria-expanded') !== 'true';

        faqs.forEach((faq) => {
            setFaq(faq, faq === button && isOpen);
        });
    });
});


/* ==================================================
   04. ENQUIRY FORM
================================================== */

const enquiryForm = document.querySelector(
    'form[data-action="enquiry"]'
);

if (enquiryForm) {
    enquiryForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const formNote = document.querySelector('.form-note');

        if (formNote) {
            formNote.textContent =
                'Form validated successfully. No enquiry was sent: connect a backend before publishing.';
        }
    });
}


/* ==================================================
   05. SCROLL REVEAL ANIMATION
================================================== */

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal');

                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.05
        }
    );

    const animatedElements = document.querySelectorAll(
        'section:not(.hero)' 
    );

    animatedElements.forEach((element) => {
        observer.observe(element);
    });
}


/* ==================================================
   06. BACK TO TOP BUTTON
================================================== */

const backToTop = document.getElementById('backToTop');

if (backToTop) {

    /* Show or Hide Button on Scroll */

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });


    /* Smooth Scroll to Top */

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
// Shared contact configuration: use digits only, including country code.
const WHATSAPP_NUMBER = '971557396766';
const whatsappMessage = 'Hello, I would like to know more';
document.querySelectorAll('[data-whatsapp]').forEach(link => {
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;
});
const floatingWhatsApp = document.querySelector('.floating-whatsapp');
const siteHeader = document.querySelector('.site-header');
function updateScrollControls() {
    const y = window.scrollY;
    siteHeader?.classList.toggle('scrolled', y > 30);
    if (floatingWhatsApp) {
        const visible = y > 200;
        floatingWhatsApp.classList.toggle('show', visible);
        floatingWhatsApp.setAttribute('aria-hidden', String(!visible));
        floatingWhatsApp.tabIndex = visible ? 0 : -1;
    }
    backToTop?.classList.toggle('show', y > 300);
}
window.addEventListener('scroll', updateScrollControls, {passive:true});
updateScrollControls();
menu?.addEventListener('click', () => siteHeader?.classList.toggle('menu-open', nav.classList.contains('open')));
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav?.classList.contains('open')) {
        nav.classList.remove('open'); siteHeader?.classList.remove('menu-open');
        menu.setAttribute('aria-expanded','false'); menu.focus();
    }
});


/* ==================================================
   ANIMATED CUSTOM CURSOR
================================================== */

const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

if (
    cursorDot &&
    cursorRing &&
    window.matchMedia(
        '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    ).matches
) {
    let mouseX = 0;
    let mouseY = 0;

    let ringX = 0;
    let ringY = 0;

    // Track Mouse Movement

    document.addEventListener('mousemove', (e) => {

        mouseX = e.clientX;
        mouseY = e.clientY;

        if (!document.body.classList.contains('cursor-active')) {
            ringX = mouseX;
            ringY = mouseY;
        }

        document.body.classList.add('cursor-active');

        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;

    });

    // Smooth Circle Animation

    function animateCursor() {

        ringX += (mouseX - ringX) * 0.12;
        ringY += (mouseY - ringY) * 0.12;

        cursorRing.style.left = `${ringX}px`;
        cursorRing.style.top = `${ringY}px`;

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Expand Cursor on Hover

    document.querySelectorAll('a, button').forEach((element) => {

        element.addEventListener('mouseenter', () => {
            cursorRing.classList.add('cursor-hover');
        });

        element.addEventListener('mouseleave', () => {
            cursorRing.classList.remove('cursor-hover');
        });

    });

    // Hide Cursor When Leaving Website

    document.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-active');
    });

    window.addEventListener('blur', () => {
        document.body.classList.remove('cursor-active');
    });
}
