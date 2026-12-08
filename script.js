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
            threshold: 0.12
        }
    );

    const animatedElements = document.querySelectorAll(
        'article, .journey-grid'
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