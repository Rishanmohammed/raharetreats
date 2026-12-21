const RAHA_BASE = new URL('./', document.currentScript.src).href;
(() => {
  const bar = document.querySelector("raha-bar"),
    page = bar.dataset.page,
    end = document.querySelector("raha-end"),
    original = document.querySelector(".source-nav");
  const paths = {
    home: "/",
    "our-retreats": "/our-retreats/",
    unwind: "/unwind/",
    restore: "/restore/",
    rejuvenate: "/rejuvenate/",
    signature: "/signature/",
    celebrate: "/celebrate/",
    how: "/about/how-we-work.html",
    about: "/about/",
  };
  const labels = [
    "Home",
    "All retreats",
    "Raha Unwind",
    "Raha Restore",
    "Raha Rejuvenate",
    "Signature by Raha",
    "Celebrate with Raha",
    "How we work",
    "About us",
  ];
 const links = Object.keys(paths).map(
    (k, i) =>
        '<a href="' +
        new URL(paths[k].replace(/^\/+/, ""), RAHA_BASE).href +
        '" ' +
        (k === page ? 'aria-current="page"' : "") +
        ">" +
        labels[i] +
        "</a>"
);
  const messages = {
    home: "Hello Raha, I'd love to plan a wellness holiday in Kerala. Could you help me get started?",
    "our-retreats":
      "Hello Raha, I'm exploring your retreats and would like some help choosing the right one.",
    unwind:
      "Hello Raha, I'm interested in Raha Unwind. Could you help me personalise my holiday?",
    restore:
      "Hello Raha, I'd like to know more about Raha Restore and the programmes available.",
    rejuvenate:
      "Hello Raha, I'd like some guidance on choosing a Raha Rejuvenate programme.",
    signature:
      "Hello Raha, I'd like to discuss a private, personalised retreat in Kerala.",
    celebrate:
      "Hello Raha, I'm planning a special occasion and would love your help.",
    about:
      "Hello Raha, I'd love to speak to your team about a holiday in Kerala.",
    how: "Hello Raha, I'd like to understand how you plan a personalised retreat in Kerala.",
  };
  const wa = (m) => "https://wa.me/971557396766?text=" + encodeURIComponent(m);
  const contact = wa(messages[page]);
  const style =
    "<style>*{box-sizing:border-box}a,button{font:inherit;color:inherit;text-decoration:none;cursor:pointer}button{border:0;background:none;padding:0}a:focus-visible,button:focus-visible,summary:focus-visible{outline:2px solid #bf914a;outline-offset:3px} [hidden]{display:none!important} :host{font:14px/1.55 Arial,sans-serif;color:#183c30;letter-spacing:normal;text-align:left;text-transform:none} </style>";
  const head = bar.attachShadow({ mode: "open" }),
    foot = end.attachShadow({ mode: "open" });
  const sub = [
    "celebrate",
    "signature",
    "unwind",
    "restore",
    "rejuvenate",
  ].includes(page);
  const local = [...original.querySelectorAll("nav a")];
  head.innerHTML =
    style +
    `<style>
header{background:#fcfaf4;border-bottom:1px solid #14342e18}main{height:70px;max-width:1160px;margin:auto;padding:0 22px;display:flex;align-items:center;gap:24px;justify-content:space-between}
img{width:108px;display:block}nav,aside{display:flex;gap:30px;align-items:center}a:hover,button:hover,[aria-current]{color:#936e32}.plan{background:#173d30;padding:11px 20px;border-radius:32px;color:white;font-size:13px;white-space:nowrap}.plan:hover{background:#8b692f;color:white}aside{background:#f3efe5;justify-content:center;font-size:13px;padding:9px;overflow:auto;white-space:nowrap}aside a{padding:2px 5px}.hamb{display:none}
@media(max-width:800px){.hamb{display:block;width:32px;height:40px;font-size:22px}main{height:62px;padding:0 5%;gap:12px}img{width:90px}.plan{margin-left:auto;font-size:12px;padding:10px 13px}nav{display:none;position:absolute;top:62px;inset-inline:0;z-index:10;background:#fcfaf4;box-shadow:0 15px 22px #14271b22;padding:8px 5% 18px}nav.open{display:grid;gap:0}nav a{padding:12px;border-top:1px solid #153b311a}aside{gap:13px;justify-content:safe center;padding:8px 12px;font-size:12px;scrollbar-width:none}aside a{padding:4px}}
</style>
<header>
    <main>
        <a href="${RAHA_BASE}" aria-label="Raha Retreats home">
            <img src="${RAHA_BASE}logo.png" alt="Raha Retreats">
        </a>

        <nav id="pages" aria-label="Main">
            ${links[0] + links[1].replace("All retreats", "Our retreats") + links[7] + links[8]}
        </nav>

        <button class="plan">
            ${page === "signature"
                ? "Private enquiry"
                : page === "celebrate"
                ? "Plan my celebration"
                : sub
                ? "Plan my retreat"
                : "Plan my holiday"}　→
        </button>

        <button class="hamb"
            aria-label="Menu"
            aria-expanded="false"
            aria-controls="pages">
            ☰
        </button>
    </main>

    ${sub ? '<aside aria-label="On this page"></aside>' : ""}
</header>`;
  const nav = head.querySelector("nav"),
    hamb = head.querySelector(".hamb");
  function toggle(open) {
    nav.classList.toggle("open", open);
    hamb.setAttribute("aria-expanded", open);
    hamb.textContent = open ? "×" : "☰";
  }
  hamb.onclick = () => toggle(!nav.classList.contains("open"));
  document.addEventListener("click", (e) => {
    if (!e.composedPath().includes(hamb)) toggle(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") toggle(false);
  });
  head.querySelector(".plan").onclick = () =>
    original.querySelector(".btn").click();
  if (sub)
    local.forEach((a) => {
      let node = document.createElement("a");
      node.textContent = a.textContent;
      node.href = a.getAttribute("href");
      node.onclick = (e) => {
        e.preventDefault();
        a.click();
      };
      head.querySelector("aside").append(node);
    });
  const policies = {
    privacy: [
      "Privacy policy",
      "Enquiries are prepared in your browser. Opening WhatsApp passes your message to WhatsApp. You choose whether to send it to our Dubai team. Please leave medical information out of your initial travel enquiry.",
    ],
    terms: [
      "Terms & conditions",
      "Requesting a quote carries no obligation to book. Ask your advisor for the full booking terms, payment schedule and itemised AED quote before making a payment.",
    ],
    cancel: [
      "Booking & cancellation policy",
      "Ask your advisor for the cancellation deadlines and refund conditions for your chosen flights, resort and dates before booking.",
    ],
  };
  foot.innerHTML =
    style +
    `<style>
footer{background:#10352b;color:#faf6eb;font-size:13px;line-height:1.65;padding:42px max(6%,(100% - 1120px)/2) 25px}a:hover,summary:hover{color:#f1cd82}
.grid{display:grid;grid-template-columns:1.1fr 1.12fr 1.15fr .8fr;gap:4%}img{width:136px;display:block;margin:-8px 0 9px}i{font:italic 20px Georgia,serif;display:block;margin-bottom:9px}
h3,summary{font:bold 11px/1.6 Arial,sans-serif;letter-spacing:.18em;color:#e6c98c;text-transform:uppercase;margin:0 0 14px;list-style:none}summary::-webkit-details-marker{display:none}
p{margin:0 0 10px}address{font-style:normal;max-width:245px}b{font-weight:600}a{display:block;width:fit-content;padding:2px 0}.gold{color:#f1d69e;margin-top:9px}.muted{color:#cbd6ca}.talk p{margin-top:9px}.talk i{font-size:17px;line-height:1.4;color:#f3dbad;margin:0 0 10px}
.bottom{border-top:1px solid #d6b97066;margin-top:28px;padding-top:17px;font-size:12px;color:#d6dfd7}.policies{display:flex;gap:12px;align-items:center;flex-wrap:wrap;color:#f1dfb8;margin-bottom:11px}.policies span{color:#b49c6e}.bottom p{max-width:960px}.copy{font-size:11px;letter-spacing:.02em}
dialog{background:#fcfaf4;color:#153e2d;border:0;border-radius:7px;padding:28px;width:min(440px,90vw);font-size:15px}dialog::backdrop{background:#021a14ac}dialog h2{font:25px Georgia;margin:4px 0 12px}dialog button{float:right;font-size:24px;line-height:1}dialog a{margin-top:14px;border-bottom:1px solid}
@media(min-width:761px){summary{pointer-events:none}}
@media(max-width:990px) and (min-width:761px){footer{padding-inline:4%}.grid{gap:2%}.talk i{font-size:16px}}
@media(max-width:760px){footer{padding:30px 6% 86px}.grid{display:flex;flex-direction:column;gap:0}.grid>div,.grid>details{padding-block:16px;border-bottom:1px solid #ffffff26}.grid>div:first-child{padding-top:0}.grid>details{border:none}.talk{order:1}.visit{order:2}details{order:3}summary{cursor:pointer;margin:0}summary:after{content:'+';float:right;font-size:18px;line-height:1;margin-right:50px}details[open] summary:after{content:'−'}details[open] summary{margin-bottom:10px}details a{padding:6px 0}h3{margin-bottom:7px}.bottom{margin-top:0}.policies{display:grid;gap:6px}.policies span{display:none}.talk i{margin-bottom:5px}.talk p{margin-bottom:0}img{width:116px}address{max-width:285px}}
</style>
<footer><div class="grid">
<div>
    <a href="${RAHA_BASE}">
        <img src="${RAHA_BASE}ivory.png" alt="Raha Retreats">
    </a>

    <i>The luxury of slowing down.</i>

    <p class="muted">
        An initiative by<br>
        Skybound Travels, Dubai
    </p>
</div>
<div class="visit"><h3>Visit us</h3><address><b>Skybound Travel and Tourism LLC</b><br>9th floor, Royal Palm Business Center Tower<br>Next to Wafi City, Umm Hurair 2<br>Oud Metha, Dubai, United Arab Emirates</address><a class="gold" href="https://maps.app.goo.gl/GA6tcZooYrG2DrmE7" target="_blank" rel="noopener">Get directions →</a></div>
<div class="talk"><h3>Talk to us</h3><i>Prefer a conversation? We're here.</i><a href="${contact}" target="_blank" rel="noopener">WhatsApp · +971 55 739 6766</a><p class="muted">Arabic-speaking assistance available</p></div>
<details><summary>Explore</summary>${links.slice(1).join("")}</details></div>
<div class="bottom"><div class="policies">${Object.entries(policies)
      .map(([k, v]) => '<a href="#' + k + '">' + v[0] + "</a>")
      .join("<span>·</span>")}</div>
<p>Raha Retreats arranges travel and wellness holidays. Ayurvedic consultations and therapies are provided by qualified practitioners at our partner resorts. Programme suitability is determined by the resort's Ayurvedic doctor.</p>
<div class="copy">© 2026 SKYBOUND TRAVEL AND TOURISM L.L.C. All rights reserved.</div></div></footer>
<dialog aria-labelledby="policyName"><button aria-label="Close">×</button><h2 id="policyName"></h2><p></p><a target="_blank" rel="noopener">Ask a Raha advisor →</a></dialog>`;
  const mobile = matchMedia("(max-width:760px)"),
    explore = foot.querySelector("details");
  function adapt() {
    explore.open = !mobile.matches;
    explore.querySelector("summary").tabIndex = mobile.matches ? 0 : -1;
  }
  adapt();
  mobile.addEventListener("change", adapt);
  const policy = foot.querySelector("dialog");
  function policyOpen(key) {
    if (!Object.hasOwn(policies, key)) return;
    const [name, body] = policies[key];
    policy.querySelector("h2").textContent = name;
    policy.querySelector("p").textContent = body;
    policy.querySelector("a").href = wa(
      "Hello Raha, could you share your " + name.toLowerCase() + "?",
    );
    policy.showModal();
  }
  policy.querySelector("button").onclick = () => policy.close();
  document.addEventListener("click", (e) => {
    const target = e.composedPath().find((v) => v.tagName === "A");
    if (target && Object.hasOwn(policies, target.hash.slice(1))) {
      e.preventDefault();
      policyOpen(target.hash.slice(1));
    }
  });
  policyOpen(location.hash.slice(1));
  const dock = document.createElement("raha-contact"),
    root = dock.attachShadow({ mode: "open" });
  const icon =
    '<svg viewBox="0 0 32 32" aria-hidden="true" width="62%" height="62%"><path fill="none" stroke="white" stroke-width="2.1" d="M4.7 22.4a13 13 0 1 1 4.9 4.9L3 29z"/><path fill="white" d="M10 8c-1 .4-2.2 2-2.2 3.9 0 4 6.4 11.5 12.4 12 2.4.2 4.6-1.6 4.6-3.9 0-.5-.3-.7-1-1l-3.4-1.6c-.5-.2-.9-.1-1.2.4l-1.3 1.6c-.3.4-.7.4-1.2.2a12.4 12.4 0 0 1-5-4.6c-.2-.4-.2-.7.2-1.1l1.1-1.4c.3-.5.3-.8.1-1.3L11.9 8.5C11.6 7.9 10.7 7.9 10 8Z"/></svg>';
  root.innerHTML =
    style +
    `<style>
:host{position:fixed!important;inset:auto 23px calc(22px + env(safe-area-inset-bottom)) auto!important;overflow:visible!important;margin:0!important;padding:0!important;border:0!important;background:none!important;width:54px!important;height:54px!important;z-index:2147483646!important}
.wa,.up{display:grid;place-items:center;border-radius:50%;box-shadow:0 3px 18px #0d2e2029;transition:transform .22s}
.wa{width:100%;height:100%;background:#21bf60;border:1px solid #ffffff8c}
.up{position:absolute;bottom:calc(100% + 11px);right:6px;background:#133c32;color:#f2d695;border:1px solid #d4b97f;width:42px;height:42px;font:21px Georgia}
.wa:hover,.up:hover{transform:translateY(-2px)}
.invite{position:absolute;right:68px;bottom:0;padding:15px 30px 16px 18px;background:#fffdf6;color:#173b30;box-shadow:0 4px 25px #16382826;border-radius:10px;width:278px;font-size:13px;border:1px solid #dcd8c9}
.invite strong{display:block;font:18px Georgia;margin-bottom:5px}.invite button{position:absolute;top:2px;right:2px;width:30px;height:30px;font-size:19px}
@media(max-width:760px){:host{width:48px!important;height:48px!important;right:13px!important;bottom:calc(13px + env(safe-area-inset-bottom))!important}.up{width:38px;height:38px;right:5px}.invite{display:none}}
@media(prefers-reduced-motion:no-preference){.enter{animation:in .35s ease-out,pulse 1.1s .4s ease-out}.invite{animation:in .35s ease-out}@keyframes pulse{50%{box-shadow:0 0 0 8px #25d36640}}@keyframes in{from{opacity:0;transform:translateY(6px)}}}
</style><button class="up" aria-label="Back to top" hidden>↑</button><aside class="invite" hidden><button aria-label="Dismiss invitation">×</button><a href="${contact}" target="_blank" rel="noopener"><strong>Prefer to speak to someone?</strong>Your Raha advisor is just a message away.</a></aside><a class="wa enter" aria-label="Message a Raha advisor on WhatsApp" href="${contact}" target="_blank" rel="noopener">${icon}</a>`;
  const up = root.querySelector(".up"),
    bubble = root.querySelector(".invite"),
    button = root.querySelector(".wa");
  document.body.append(dock);
  button.addEventListener("animationend", (e) => {
    if (e.animationName === "pulse") button.classList.remove("enter");
  });
  function dismiss() {
    bubble.hidden = true;
  }
  bubble.querySelector("button").onclick = dismiss;
  button.onclick = dismiss;
  up.onclick = () =>
    window.scrollTo({
      top: 0,
      behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
        ? "instant"
        : "smooth",
    });
  let seen = false;
  try {
    seen = sessionStorage.getItem("rahaWelcome") === "1";
  } catch {}
  function invite() {
    if (
      seen ||
      mobile.matches ||
      document.hidden ||
      document.querySelector("dialog[open]") ||
      policy.open ||
      document.activeElement.closest("form")
    )
      return;
    seen = true;
    try {
      sessionStorage.setItem("rahaWelcome", "1");
    } catch {}
    bubble.hidden = false;
  }
  setTimeout(invite, 5200);
  const modal = document.querySelector("dialog");
  let active = null;
  function sync() {
    const dlg = policy.open ? policy : modal?.open ? modal : null;
    if (dlg !== active) {
      if (dock.matches(":popover-open")) dock.hidePopover();
      dock.removeAttribute("popover");
      if (dlg) {
        dismiss();
        dlg.append(dock);
        dock.setAttribute("popover", "manual");
        if (dock.showPopover) dock.showPopover();
      } else {
        document.body.append(dock);
        window.rahaPackage = null;
      }
      active = dlg;
    }
    let name = window.rahaPackage;
    if (name === true)
      name = modal?.querySelector("#popupTitle")?.textContent.trim();
    button.href =
      dlg && name
        ? wa(
            "Hello Raha, I'm interested in " +
              name +
              ". Could you share more details?",
          )
        : contact;
    position();
  }
  let frame;
  function position() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      up.hidden = !!active || scrollY < 420;
      const box = dock.getBoundingClientRect();
      let shift = 0;
      if (mobile.matches || active || innerWidth < 1280) {
        const bottom = box.bottom + (Number(dock.dataset.lift) || 0);
        const zones = [
          ...(active || document).querySelectorAll(
            'button,a,summary,input,select,textarea,[role="button"]',
          ),
        ]
          .map((n) => n.getBoundingClientRect())
          .filter(
            (r) =>
              r.width &&
              r.height &&
              r.right > box.left - 5 &&
              r.left < box.right + 4 &&
              r.top < bottom + 4 &&
              r.bottom > bottom - 195,
          );
        const blocks = (lift, h) =>
          zones.find(
            (r) =>
              r.bottom > bottom - lift - h - 5 && r.top < bottom - lift + 5,
          );
        for (let i = 0; i < 5; i++) {
          const hit = blocks(shift, box.height);
          if (!hit) break;
          shift = Math.ceil(bottom - hit.top + 6);
        }
        if (shift > 134) {
          shift = 0;
          dock.style.setProperty("translate", "0 0");
          dock.style.setProperty("inset-inline-end", "13px");
        }
        if (blocks(shift + box.height + 11, 42)) up.hidden = true;
      }
      dock.dataset.lift = shift;
      dock.style.transform = "translateY(-" + shift + "px)";
    });
  }
  for (const dlg of [modal, policy])
    if (dlg)
      new MutationObserver(sync).observe(dlg, {
        attributes: true,
        attributeFilter: ["open"],
      });
  if (modal)
    modal.addEventListener("close", () => {
      window.rahaPackage = null;
      sync();
    });
  addEventListener("scroll", position, { passive: true, capture: true });
  addEventListener("resize", position);
  document.addEventListener("focusin", (e) => {
    if (e.target.closest("form")) dismiss();
  });
  document.addEventListener("click", () => queueMicrotask(sync));
  document
    .querySelectorAll('a[href="https://wa.me/971557396766"]')
    .forEach((a) => (a.href = contact));
  sync();
})();
/* ========================================
   ANIMATED CUSTOM CURSOR
======================================== */

(() => {
  const supported = window.matchMedia(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  );

  if (!supported.matches) return;

  if (document.querySelector(".cursor-ring")) return;

  const dot = document.createElement("div");
  const ring = document.createElement("div");

  dot.className = "cursor-dot";
  ring.className = "cursor-ring";

  dot.setAttribute("aria-hidden", "true");
  ring.setAttribute("aria-hidden", "true");

  document.body.append(dot, ring);

  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;
  let visible = false;

  document.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;

    if (!visible) {
      ringX = mouseX;
      ringY = mouseY;
      visible = true;

      document.documentElement.classList.add("cursor-visible");
    }

    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;

    const interactive = event.target.closest(
      'a, button, input, textarea, select, summary, [role="button"]',
    );

    ring.classList.toggle("active", Boolean(interactive));
  });

  function animateCursor() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;

    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;

    requestAnimationFrame(animateCursor);
  }

  function hideCursor() {
    visible = false;

    document.documentElement.classList.remove("cursor-visible");
  }

  document.documentElement.addEventListener("mouseleave", hideCursor);

  window.addEventListener("blur", hideCursor);

  animateCursor();
})();
