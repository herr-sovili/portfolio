// WORK — MASONRY GALLERY

document.addEventListener("DOMContentLoaded", () => {

    const gallery = document.getElementById("work-gallery");

    if (!gallery) return;

    const category = new URLSearchParams(
        window.location.search
    ).get("category");

    const collection = projects.filter(project => {

        if (project.type === "decoration") return false;

        if (category) {
            return project.visibility !== "archive" &&
                getProjectCategories(project).includes(category);
        }

        return !project.visibility ||
            project.visibility === "featured";

    });

   // INTERACTION SETTINGS

const interactionBricks = [

    {
        interaction: "palette",
        after: 5,
        ratio: "3 / 1",
        enabled: true
    },

    {
        interaction: "wave",
        size:"50%",
        after: 12,
        ratio: "3 / 1",
        enabled: false
    },

    {
        interaction: "wolf",
        after: 10,
        ratio: "4 / 1",
        enabled: false
    },

    {
        interaction: "lines",
        after: 10,
        ratio: "4 / 1",
        enabled: true
    }

];

const entries = [...collection];

if (!category) {

    let inserted = 0;

    interactionBricks
        .filter(item => item.enabled)
        .sort((a, b) => a.after - b.after)
        .forEach(item => {

            const position = Math.max(
                0,
                Math.min(collection.length, item.after)
            );

            entries.splice(position + inserted, 0, item);
            inserted++;

        });

}

const tiles = [];

entries.forEach((project, index) => {

    // INTERACTIVE MASONRY BRICK

    if (project.interaction) {

        const tile = document.createElement("div");

        tile.className = "work-brick interaction-brick";

        tile.dataset.interaction = project.interaction;

        tile.style.setProperty(
            "--interaction-ratio",
            project.ratio || "1 / 1"
        );

        gallery.appendChild(tile);
        tiles.push(tile);

        return;

    }

        const textOnly = project.coverType === "text";

        const settings = {
            ...project,
            size: "100%",
            position: undefined,
            align: undefined,
            offsetY: 0
        };

        // TEXT-ONLY COVER

        if (textOnly) {

            settings.image =
                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'/%3E";

            settings.overlay = true;
            settings.overlayColor = project.overlayColor || "#171717";
            settings.overlaySize = project.overlaySize || "80px";

        }

        if (
            project.overlayStyle === "vertical" ||
            project.overlayStyle === "vertical-up"
        ) {
            settings.overlay = true;
        }

        const item = createGalleryItem(settings, index);

        item.setAttribute("aria-label", project.title);

        let image = item.querySelector("img");

// VIDEO COVER

if (project.coverVideo && !textOnly && image) {

    const video = document.createElement("video");

    video.poster = project.image;
    video.loop = true;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.preload = "none";

    video.style.cssText = image.style.cssText;

    image.replaceWith(video);
    image = video;

    const videoObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (
                entry.isIntersecting &&
                !window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches
            ) {

                if (!video.src) {
                    video.src = project.coverVideo;
                }

                video.play().catch(() => {});

            } else {

                video.pause();

            }

        });

    }, { threshold: 0.1 });

    videoObserver.observe(video);

}

        const cover = item.querySelector(
            ".gallery-cover-overlay"
        );

        const overlay = item.querySelector(
            ".gallery-overlay-text"
        );

        if (textOnly && cover && image) {

            cover.classList.add("work-text-cover");

            cover.style.backgroundColor =
                project.coverBackground || "transparent";

            image.style.aspectRatio =
                project.coverRatio || "1 / 1";

        }

        // TYPOGRAPHY OPTIONS

        if (overlay) {

            overlay.dataset.style =
                project.overlayStyle || "default";

            overlay.dataset.animation =
                project.overlayAnimation || "none";

            overlay.style.setProperty(
                "--text-duration",
                `${project.overlaySpeed || 6}s`
            );

        }

        // CUSTOM COVER SHAPES

        const frame = cover || image;

        if (frame) {

            frame.classList.add("work-cover-frame");

            frame.dataset.shape =
                project.coverShape || "default";

            frame.style.setProperty(
                "--cover-radius",
                project.coverRadius || "24px"
            );

            frame.style.setProperty(
                "--cover-bevel",
                project.coverBevel || "12%"
            );

        }

        // MASONRY BRICK

        const tile = document.createElement("div");

        tile.className = "work-brick";

        tile.appendChild(item);
        gallery.appendChild(tile);

        tiles.push(tile);

    });

    // AUTOMATIC MASONRY HEIGHTS

    function resizeMasonry() {

        const style = getComputedStyle(gallery);

        const gap = parseFloat(
            style.getPropertyValue("--work-row-gap")
        ) || 0;

        const unit = parseFloat(style.gridAutoRows) || 4;

        const heights = tiles.map(tile =>
            tile.getBoundingClientRect().height
        );

        tiles.forEach((tile, index) => {

            const span = Math.max(
                1,
                Math.ceil((heights[index] + gap) / unit)
            );

            tile.style.gridRowEnd = `span ${span}`;

        });

    }

    let pending = false;

    const observer = new ResizeObserver(() => {

        if (pending) return;

        pending = true;

        requestAnimationFrame(() => {

            resizeMasonry();
            pending = false;

        });

    });

    tiles.forEach(tile => observer.observe(tile));

    resizeMasonry();

});
