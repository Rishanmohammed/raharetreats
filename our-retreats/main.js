const nav = document.querySelector("nav"),
  menu = document.querySelector("#menu"),
  modal = document.querySelector("dialog"),
  panel = document.querySelector("#panel");
menu.onclick = () =>
  menu.setAttribute("aria-expanded", nav.classList.toggle("open"));
nav.onclick = () => {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", false);
};
function popup(html) {
  nav.onclick();
  panel.innerHTML = html;
  if (!modal.open) modal.showModal();
}
function plan(choice = "") {
  popup(
    "<small>Personal enquiry</small><h2>Plan <em>your retreat</em></h2><form><label>I’m interested in<select>" +
      [
        "Help choosing a retreat",
        ...retreats.map((r) => "Raha " + r[0]),
        "A retreat with Kerala experiences",
        "Celebrate with Raha",
        "Signature by Raha",
      ]
        .map(
          (v) =>
            "<option " +
            (v === choice ? "selected" : "") +
            ">" +
            v +
            "</option>",
        )
        .join("") +
      '</select></label><label>Preferred travel dates (optional)<input placeholder="e.g. Early March, 7 nights" maxlength=90></label><label>Travelling with<select><option>Just me</option><option>My partner</option><option>Family</option><option>Friends</option></select></label><button class=btn>Continue to WhatsApp</button><p>Review your message before sending it to our Dubai team.</p></form>',
  );
  panel.querySelector("form").onsubmit = (e) => {
    e.preventDefault();
    let [type, date, group] = e.target.elements;
    window.open(
      "https://wa.me/971557396766?text=" +
        encodeURIComponent(
          "Hello Raha, I’d like to plan a holiday in Kerala. " +
            type.value +
            ". Travellers – " +
            group.value +
            ". " +
            date.value,
        ),
      "_blank",
      "noopener",
    );
  };
}
const retreats = [
  [
    "Unwind",
    "037.jpg",
    "3–7 nights",
    "A wellness holiday for you.",
    "unwind-kerala",
    "A long weekend by the sea, a little Ayurveda and plenty of time to discover Kerala or simply do nothing at all.",
    "First-time Ayurveda guests · Short breaks · Relaxation and discovery",
  ],
  [
    "Restore",
    "3.webp",
    "7–14 nights",
    "When your mind won’t switch off.",
    "restore-kerala",
    "Work follows you home. Your thoughts follow you to bed. Discover Ayurvedic programmes centred on relaxation, restful sleep and mental wellbeing.",
    "Everyday stress · Restless nights · Mental fatigue · Emotional exhaustion",
  ],
  [
    "Rejuvenate",
    "026.jpg",
    "7–21 nights",
    "Time to feel like yourself again.",
    "rejuvenate-kerala",
    "Feeling drained or struggling to maintain healthier habits? Give your physical wellbeing the attention it deserves with a more immersive Ayurvedic experience.",
    "Low energy · Skin care · Ayurvedic cleansing · Weight management",
  ],
];
const url = (i) => "/" + retreats[i][0].toLowerCase() + "/";
function browse() {
  popup(
    "<small>Our retreats</small>" +
      retreats
        .map(
          ([n], i) =>
            '<a class=option href="' + url(i) + '">Raha ' + n + " ↗</a>",
        )
        .join("") +
      "<br><small>The Raha Exclusive Collection</small>" +
      Array.from(
        document.querySelectorAll(".duo a"),
        (a) =>
          '<a class=option href="' +
          a.href +
          '">' +
          a.querySelector("h3").textContent +
          " ↗</a>",
      ).join(""),
  );
}
const tabs = [...document.querySelectorAll(".tabs a")];
function track() {
  const a =
    tabs
      .filter(
        (a) =>
          document.querySelector(a.hash).getBoundingClientRect().top <= 120,
      )
      .pop() || tabs[0];
  tabs.forEach((t) =>
    t.classList.toggle(
      "current",
      t === a ||
        (t === tabs[3] &&
          innerHeight + scrollY >= document.body.offsetHeight - 2),
    ),
  );
  if (innerHeight + scrollY >= document.body.offsetHeight - 2 && a !== tabs[3])
    a.classList.remove("current");
}
addEventListener("scroll", track, { passive: true });
track();
const rows = [...document.querySelectorAll("tbody tr")],
  m = document.querySelector("#mobile");
let pair = [0, 1];
function render() {
  m.innerHTML =
    pair
      .map(
        (k, i) =>
          '<select aria-label="Retreat ' +
          (i + 1) +
          '">' +
          rows
            .map(
              (r, j) =>
                '<option value="' +
                j +
                '" ' +
                (k === j ? "selected" : "") +
                ">" +
                r.cells[0].textContent.slice(0, -2) +
                "</option>",
            )
            .join("") +
          "</select>",
      )
      .join("") +
    ["Nights", "Best for", "Stay options"]
      .map(
        (l, j) =>
          "<b>" +
          l +
          "</b>" +
          pair
            .map((k) => "<div>" + rows[k].cells[j + 1].textContent + "</div>")
            .join(""),
      )
      .join("") +
    pair
      .map(
        (k) =>
          '<a href="' + rows[k].querySelector("a").href + '">Explore ↗</a>',
      )
      .join("");
}
m.onchange = (e) => {
  let i = [...m.querySelectorAll("select")].indexOf(e.target);
  if (pair[1 - i] == e.target.value) pair[1 - i] = pair[i];
  pair[i] = +e.target.value;
  render();
  m.querySelectorAll("select")[i].focus();
};
render();
