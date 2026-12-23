// HOMEPAGE — SELECTED WORKS

document.addEventListener("DOMContentLoaded", () => {

    const carousel = document.getElementById("home-carousel");

    if (!carousel) return;

    // SUPPORT OLD CATEGORY LINKS

    const params = new URLSearchParams(window.location.search);

    if (params.has("category")) {
        window.location.replace("work.html?" + params.toString());
        return;
    }

    // SELECT PROJECTS

    const available = projects.filter(project =>
        project.type !== "decoration" &&
        project.visibility !== "archive" &&
        project.image
    );

    const selected = available.filter(project =>
        project.homepage === true
    );

    const paintings = available.filter(project =>
        getProjectCategories(project).some(category =>
            ["painting", "drawing"].includes(category.toLowerCase())
        )
    );

    const slides = selected.length
        ? selected
        : (paintings.length ? paintings : available).slice(0, 5);

    if (!slides.length) {
        carousel.hidden = true;
        return;
    }

    let current = 0;

    const image = document.getElementById("home-image");
    const title = document.getElementById("home-title");
    const year = document.getElementById("home-year");

    const previous = document.getElementById("home-prev");
    const next = document.getElementById("home-next");
    const artwork = document.getElementById("home-artwork");
    image.addEventListener("load", () => {

    if (image.naturalWidth && image.naturalHeight) {

        artwork.style.setProperty(
            "--home-art-ratio",
            image.naturalWidth / image.naturalHeight
        );

    }

});

    // DISPLAY ARTWORK

    function showArtwork() {

        const project = slides[current];

        image.src = project.homepageImage || project.image;
        image.alt = project.title;

        title.textContent = project.title;

        title.href =
            `project.html?id=${encodeURIComponent(project.id)}`;

        year.textContent = project.year || "";

    }

    // NAVIGATION

   let transitioning = false;

async function navigate(direction) {

    if (transitioning) return;

    transitioning = true;

    try {

        const nextIndex =
            (current + direction + slides.length) % slides.length;

        const nextProject = slides[nextIndex];

        // PRELOAD THE NEXT ARTWORK

        const preload = new Image();

        preload.src =
            nextProject.homepageImage || nextProject.image;

        await preload.decode().catch(() => {});

        // RESPECT REDUCED MOTION

        if (
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) {

            current = nextIndex;
            showArtwork();

            return;

        }

        // FADE OUT

        const fadeOut = image.animate(
            [{ opacity: 1 }, { opacity: 0 }],
            {
                duration: 180,
                fill: "forwards"
            }
        );

        await fadeOut.finished;

        // CHANGE ARTWORK

        current = nextIndex;
        showArtwork();

        // FADE IN

        const fadeIn = image.animate(
            [{ opacity: 0 }, { opacity: 1 }],
            {
                duration: 300,
                easing: "ease-out",
                fill: "forwards"
            }
        );

        fadeOut.cancel();

        await fadeIn.finished;

        fadeIn.cancel();

    } finally {

        transitioning = false;

    }

}

    previous.addEventListener("click", () => navigate(-1));

    next.addEventListener("click", () => navigate(1));

    artwork.addEventListener("click", event => {

    const bounds = artwork.getBoundingClientRect();

    const middle = bounds.left + bounds.width / 2;

    navigate(
        event.detail !== 0 && event.clientX < middle
            ? -1
            : 1
    );

});

artwork.addEventListener("keydown", event => {

    if (event.key === "ArrowLeft") {
        event.preventDefault();
        navigate(-1);
    }

    if (event.key === "ArrowRight") {
        event.preventDefault();
        navigate(1);
    }

});

    if (slides.length === 1) {

        previous.hidden = true;
        next.hidden = true;
        artwork.disabled = true;

    }

    showArtwork();

});
// NEWS TICKER SETTINGS

const newsTickerSettings = {

    enabled: true,

    text: "STUDIO NEWS — PORTFOLIO IN PROGRESS",

    speed: 25

};

document.addEventListener("DOMContentLoaded", () => {

    const ticker = document.getElementById("news-ticker");

    const category = new URLSearchParams(
    window.location.search
).get("category");

if (!ticker || !newsTickerSettings.enabled || category) return;

    const track = document.createElement("div");

    track.className = "news-ticker-track";

    track.style.setProperty(
        "--ticker-speed",
        `${newsTickerSettings.speed}s`
    );

    track.setAttribute("aria-hidden", "true");

    for (let i = 0; i < 2; i++) {

        const group = document.createElement("div");

        group.className = "news-ticker-group";

        for (let j = 0; j < 4; j++) {

            const message = document.createElement("span");

            message.textContent =
                "◆　 " + newsTickerSettings.text;

            group.appendChild(message);

        }

        track.appendChild(group);

    }

    ticker.appendChild(track);

    ticker.setAttribute(
        "aria-label",
        "Pause scrolling news: " + newsTickerSettings.text
    );

    ticker.setAttribute("aria-pressed", "false");

    ticker.addEventListener("click", () => {

        const paused = ticker.classList.toggle("paused");

        ticker.setAttribute("aria-pressed", String(paused));

    });

    ticker.hidden = false;

});
