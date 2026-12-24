/* =========================================
   RAHA RETREATS — CENTRAL RESORT MANAGEMENT
========================================= */

window.RahaResorts = (() => {

    // Resolve the website root dynamically
    const BASE_URL = new URL("../", document.currentScript.src);

    const DATA_URL = new URL("data/resorts.json", BASE_URL);

    let resorts = null;

    /* Load resort data */

    async function load() {

        if (resorts !== null) {
            return resorts;
        }

        const response = await fetch(DATA_URL);

        if (!response.ok) {
            throw new Error(
                `Unable to load resort data: ${response.status}`
            );
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("Invalid resort JSON structure");
        }

        resorts = data;

        return resorts;
    }

    /* Get all active resorts */

    async function getAll() {

        const data = await load();

        return data.filter(resort => resort.active === true);
    }

    /* Get resorts assigned to a retreat */

    async function getByRetreat(retreat) {

        const data = await getAll();

        return data.filter(resort =>
            resort.retreats.includes(retreat)
        );
    }

    /* Get an individual active resort by ID */

    async function getById(id) {

        const data = await getAll();

        return data.find(resort => resort.id === id) || null;
    }

    /* Resolve image and video paths */

    function asset(path) {

        return new URL(path, BASE_URL).href;
    }
    /* Render resort cards */

    function createCard(resort) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "place";
        button.dataset.resortId = resort.id;
        const image = document.createElement("img");
        image.loading = "lazy";
        if (resort.images?.cover) image.src = asset(resort.images.cover);
        image.alt = resort.displayName || resort.name;
        button.append(image);
        function text(tag, value, className) {
            const node = document.createElement(tag);
            node.textContent = value;
            if (className) node.className = className;
            button.append(node);
        }
        text("b", resort.displayName || resort.name);
        text("span", `${resort.location} · ${resort.setting}`);
        if (resort.airport) {
            const {name, code, transferTime} = resort.airport;
            text("span", `${name} (${code}) · ${transferTime}${transferTime === "Time on request" ? "" : " by car"}`, "airline");
        }
        text("span", "View rooms & stay ↗", "openGallery");
        return button;
    }

    async function renderCards(containerId, retreat) {
        const container = document.getElementById(containerId);
        if (!container) return;
        try {
            const data = await getByRetreat(retreat);
            container.replaceChildren(...data.map(createCard));
            if (!data.length) container.textContent = "No resorts available.";
        } catch (error) {
            console.error("Resort rendering failed:", error);
            container.textContent = "Unable to load resorts.";
        }
    }

    /* Public functions */

    return {
    load,
    getAll,
    getByRetreat,
    getById,
    asset,
    renderCards,
    createCard
};

})();