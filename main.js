/* ========================================
   NAVIGATION AND MODAL
======================================== */

const nav = document.querySelector('nav');
const menu = document.querySelector('#menu');
const modal = document.querySelector('dialog');
const panel = document.querySelector('#panel');

menu.onclick = () => {
    menu.setAttribute(
        'aria-expanded',
        nav.classList.toggle('open')
    );
};

nav.onclick = () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', false);
};

function popup(html) {
    nav.onclick();
    panel.innerHTML = html;

    if (!modal.open) {
        modal.showModal();
    }
}


/* ========================================
   RETREAT DATA
======================================== */

const retreats = [
    [
        'Unwind',
        './assets/Raha_Unwind.webp',
        '3–7 nights',
        'A wellness holiday for you.',
        'unwind-kerala',
        'A long weekend by the sea, a little Ayurveda and plenty of time to discover Kerala or simply do nothing at all.',
        'First-time Ayurveda guests · Short breaks · Relaxation and discovery'
    ],
    [
        'Restore',
        './assets/Raha_restore.webp',
        '7–14 nights',
        'When your mind won’t switch off.',
        'restore-kerala',
        'Work follows you home. Your thoughts follow you to bed. Discover Ayurvedic programmes centred on relaxation, restful sleep and mental wellbeing.',
        'Everyday stress · Restless nights · Mental fatigue · Emotional exhaustion'
    ],
    [
        'Rejuvenate',
        './assets/Raha_rejuvinate.webp',
        '7–21 nights',
        'Time to feel like yourself again.',
        'rejuvenate-kerala',
        'Feeling drained or struggling to maintain healthier habits? Give your physical wellbeing the attention it deserves with a more immersive Ayurvedic experience.',
        'Low energy · Skin care · Ayurvedic cleansing · Weight management'
    ]
];


/* ========================================
   HELPER FUNCTIONS
======================================== */

const url = (i) => {
    return './' + retreats[i][0].toLowerCase() + '/';
};

const put = (className, html) => {
    document.querySelector('.' + className).innerHTML = html;
};


/* ========================================
   PERSONAL ENQUIRY
======================================== */

function plan(choice = '') {

    const options = [
        'Help choosing a retreat',
        ...retreats.map(r => 'Raha ' + r[0]),
        'A retreat with Kerala experiences',
        'Celebrate with Raha',
        'Signature by Raha'
    ];

    popup(`
        <small>Personal enquiry</small>

        <h2>Plan <em>your retreat</em></h2>

        <form>

            <label>
                I’m interested in

                <select>
                    ${options.map(value => `
                        <option ${value === choice ? 'selected' : ''}>
                            ${value}
                        </option>
                    `).join('')}
                </select>
            </label>

            <label>
                Preferred travel dates (optional)

                <input
                    placeholder="e.g. Early March, 7 nights"
                    maxlength="90"
                >
            </label>

            <label>
                Travelling with

                <select>
                    <option>Just me</option>
                    <option>My partner</option>
                    <option>Family</option>
                    <option>Friends</option>
                </select>
            </label>

            <button class="btn" type="submit">
                Continue to WhatsApp
            </button>

            <p>
                Review your message before sending it
                to our Dubai team.
            </p>

        </form>
    `);

    panel.querySelector('form').onsubmit = (event) => {

        event.preventDefault();

        const [type, date, group] = event.target.elements;

        const message =
            'Hello Raha, I’d like to plan a holiday in Kerala. ' +
            type.value + '. Travellers – ' +
            group.value + '. ' +
            date.value;

        window.open(
            'https://wa.me/971557396766?text=' +
            encodeURIComponent(message),
            '_blank',
            'noopener'
        );
    };
}


/* ========================================
   RETREAT CARDS
======================================== */

put(
    'cards',

    retreats.map(
        ([name, img, time, title, , copy, who], i) => `

            <a href="${url(i)}">

                <div class="photo">

                    <img
                        src="${img}"
                        alt="Raha ${name}"
                        loading="lazy"
                    >

                    <small>${time}</small>

                </div>

                <h3>Raha <em>${name}</em></h3>

                <i>${title}</i>

                <p>${copy}</p>

                <aside>
                    <small>Ideal for</small>
                    ${who}
                </aside>

                <span class="link">
                    Explore ${name} →
                </span>

            </a>

        `
    ).join('')
);


/* ========================================
   BROWSE RETREATS
======================================== */

function browse() {

    const wellnessRetreats = retreats.map(
        ([name], i) => `
            <a class="option" href="${url(i)}">
                Raha ${name} ↗
            </a>
        `
    ).join('');

    const exclusiveRetreats = Array.from(
        document.querySelectorAll('.duo a'),

        anchor => `
            <a class="option" href="${anchor.href}">
                ${anchor.querySelector('h3').textContent} ↗
            </a>
        `
    ).join('');

    popup(`
        <small>Our retreats</small>

        ${wellnessRetreats}

        <br>

        <small>The Raha Exclusive Collection</small>

        ${exclusiveRetreats}
    `);
}


/* ========================================
   SVG ICON PATHS
======================================== */

const paths = [

    // 0. Location
    'M12 22S4 14 4 10a8 8 0 1 1 16 0q0 4-8 12M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',

    // 1. Assistance
    'M3 4h18v13H9l-6 4ZM7 9h10M7 12h6',

    // 2. Documents
    'M4 6h16v15H4zM8 6V3h8v3M8 12h8M8 16h5',

    // 3. Insurance
    'M12 2l9 4q0 13-9 16Q3 19 3 6ZM8 12l3 3 5-6',

    // 4. Ayurveda
    'M3 21L20 4M7 17Q1 4 21 3q0 18-14 14',

    // 5. Accommodation
    'M2 21h20M5 21V8h14v13M2 8l10-6 10 6M9 21v-8h6v8',

    // 6. Wellness
    'M2 16q5-5 10 0t10 0M2 20q5-5 10 0t10 0M6 12a6 6 0 0 1 12 0M12 1v2',

    // 7. Flights
    'M2 12l8-3V4q2-5 4 0v5l8 3v2l-8-1v5l2 2v1l-4-1-4 1v-1l2-2v-5l-8 1Z',

    // 8. Transfers
    'M3 17V11l3-6h12l3 6v6ZM3 11h18M6 14h2m8 0h2M5 17v3m14-3v3',

    // 9. Meals
    'M1 18h22M3 16a9 9 0 0 1 18 0ZM12 7V4m-2 0h4M5 21h14',

    // 10. Therapies
    'M12 21Q2 20 2 10Q12 11 12 21Q12 11 22 10Q22 20 12 21M7 11Q7 7 12 2Q17 7 17 11'

];

const icon = (i) => `
    <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="${paths[i]}"/>
    </svg>
`;


/* ========================================
   THE RAHA DIFFERENCE
======================================== */

const benefits = [
    [
        1,
        'Arabic-speaking assistance',
        'In Kerala, you can request a female Arabic-speaking assistant.'
    ],
    [
        2,
        'One quote in AED',
        'One price covers flights, visa, insurance, transfers and your retreat.'
    ],
    [
        5,
        'Handpicked stays',
        'Resorts chosen for their Ayurveda, setting and hospitality.'
    ],
    [
        4,
        'Personalised programmes',
        'Choose a programme to suit your goals, dates and budget.'
    ],
    [
        6,
        'Kerala, your way',
        'We arrange outings around your interests and therapy times.'
    ],
    [
        0,
        'Support throughout',
        'Local help in Dubai before you fly and in Kerala during your stay.'
    ]
];

put(
    'benefits',

    benefits.map(([number, title, description]) => `

        <div>

            ${icon(number)}

            <h3>${title}</h3>

            <p>${description}</p>

        </div>

    `).join('')
);


/* ========================================
   THE RAHA EXPERIENCE - INCLUSIONS
======================================== */

const inclusions = [
    'All flights',
    'Visa arrangements',
    'Travel insurance',
    'Airport transfers',
    'Accommodation',
    'All meals',
    'Ayurvedic consultation',
    'Daily therapies',
    'Yoga and meditation',
    'Resort activities',
    'Travel assistance',
    'Arabic assistance on request'
];

const inclusionIcons = [
    7, 2, 3, 8, 5, 9, 1, 10, 6, 4, 0, 1
];

put(
    'icons',

    inclusions.map((value, i) => `

        <div>
            ${icon(inclusionIcons[i])}
            ${value}
        </div>

    `).join('')
);


/* ========================================
   RETREAT FINDER - QUESTIONS
======================================== */

const questions = [
    'What brings you here?',
    'How long can you stay?',
    'Who’s coming along?'
];

const answers = [

    // Question 1
    [
        'A short wellness holiday',
        'My first experience of Ayurveda',
        'Stress or restless nights',
        'More energy',
        'Skin care, weight or lifestyle',
        'A special occasion',
        'A private luxury escape',
        'I’d like guidance'
    ],

    // Question 2
    [
        '3–5 nights',
        '7 nights',
        '10–14 nights',
        '15 nights or more',
        'Flexible'
    ],

    // Question 3
    [
        'Just me',
        'My partner and I',
        'Family',
        'Friends'
    ]

];

const choices = [];


/* ========================================
   RETREAT FINDER - FUNCTIONALITY
======================================== */

function finder(i = 0) {

    choices.length = i;

    const step = i < 3
        ? `${i + 1} / 3`
        : 'Your answers';

    const heading = questions[i] || 'Ready to share?';

    let content = '';

    if (i < 3) {

        content = answers[i].map((value, k) => `

            <button
                class="option"
                onclick="choose(${i}, ${k})"
            >
                ${value} →
            </button>

        `).join('');

    } else {

        const message =
            'Hello Raha, please suggest a few holidays in Kerala. ' +
            choices.join(' · ');

        content = `
            <p>${choices.join('<br>')}</p>

            <a
                class="btn"
                target="_blank"
                rel="noopener"
                href="https://wa.me/971557396766?text=${encodeURIComponent(message)}"
            >
                Review on WhatsApp
            </a>
        `;
    }

    const backButton = i > 0
        ? `
            <br>

            <button
                class="link"
                onclick="finder(${i - 1})"
            >
                ← Back
            </button>
        `
        : '';

    popup(`
        <small>Retreat finder · ${step}</small>

        <h2>${heading}</h2>

        ${content}

        ${backButton}
    `);

    modal.scrollTop = 0;
}


/* ========================================
   RETREAT FINDER - SELECT ANSWER
======================================== */

function choose(i, k) {

    choices[i] = answers[i][k];

    finder(i + 1);
}