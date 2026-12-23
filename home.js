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

    function navigate(direction) {

        current =
            (current + direction + slides.length) % slides.length;

        showArtwork();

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
