
// =========================================
// IGOR SOVILJ — PORTFOLIO
// Version 1.0
// =========================================





// RANDOMIZE PROJECT ORDER

function shuffleProjects(items) {

    const shuffled = [...items];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];

    }

    return shuffled;

}


// CREATE GALLERY ITEM

function createGalleryItem(project, index) {

    const link = document.createElement("a");

    link.className = "gallery-item";
    if (project.position) {
    link.classList.add("position-" + project.position);
}
    link.href = `project.html?id=${encodeURIComponent(project.id)}`;

    const image = document.createElement("img");

    image.src = project.image;
    image.style.width = project.size || "100%";
    if (project.align === "center") {
    image.style.marginInline = "auto";
}

if (project.align === "right") {
    image.style.marginLeft = `calc(100% - ${image.style.width})`;
}
    image.alt = project.title;
    image.loading = index < 2 ? "eager" : "lazy";
    image.decoding = "async";

  if (project.overlay === true) {

    const cover = document.createElement("div");
    cover.className = "gallery-cover-overlay";

    cover.style.width = image.style.width || "100%";
    cover.style.marginInline = image.style.marginInline;
    cover.style.marginLeft = image.style.marginLeft;

    image.style.width = "100%";
    image.style.marginInline = "0";
    image.style.marginLeft = "0";

    const overlay = document.createElement("div");
    overlay.className = "gallery-overlay-text";
    overlay.textContent = project.overlayText || project.title;
    overlay.dataset.position = project.overlayPosition || "center";

    overlay.style.color = project.overlayColor || "#ffffff";
    overlay.style.setProperty("--overlay-size", project.overlaySize || "48px");

    overlay.setAttribute("aria-hidden", "true");
      
// CIRCULAR TEXT OVERLAY

if (project.overlayStyle === "circle") {

    const ns = "http://www.w3.org/2000/svg";

    const label = project.overlayText || project.title;
    const repeat = Math.max(1, Math.min(12, Math.floor(project.overlayRepeat || 1)));

    const sentence = repeat > 1
        ? (label + " • ").repeat(repeat)
        : label;

    const letters = Array.from(sentence);

    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 240 240");
    svg.setAttribute("class", "gallery-circle-svg");

    const rotor = document.createElementNS(ns, "g");
    rotor.setAttribute("class", "gallery-circle-rotor");

    if (project.overlaySpin === true) {
        rotor.classList.add("is-spinning");
    }

    const fontSize = Math.min(
        project.overlayCircleFontSize || 22,
        565 / Math.max(letters.length, 1)
    );

    letters.forEach((letter, index) => {

        const character = document.createElementNS(ns, "text");
        const angle = index * 360 / letters.length;

        character.setAttribute("x", "120");
        character.setAttribute("y", "30");
        character.setAttribute("text-anchor", "middle");
        character.setAttribute("dominant-baseline", "middle");
        character.setAttribute("font-size", fontSize);
        character.setAttribute("transform", `rotate(${angle} 120 120)`);

        character.textContent = letter;

        rotor.appendChild(character);

    });

    svg.appendChild(rotor);

    overlay.textContent = "";
    overlay.classList.add("gallery-overlay-circle");

    overlay.style.setProperty("--circle-size", project.overlayCircleSize || "100%");
    overlay.style.setProperty("--circle-duration", `${project.overlaySpeed || 20}s`);

    overlay.appendChild(svg);

}
    cover.appendChild(image);
    cover.appendChild(overlay);
    link.appendChild(cover);

} else {

    const caption = document.createElement("div");
    caption.className = "gallery-caption";
    caption.textContent = project.title;

    caption.style.width = image.style.width;
    caption.style.marginInline = image.style.marginInline;
    caption.style.marginLeft = image.style.marginLeft;

    link.appendChild(image);
    link.appendChild(caption);

}
link.style.setProperty("--project-offset-y", `${project.offsetY ?? 0}px`);
    return link;

}


// BUILD HOMEPAGE GALLERY

function buildGallery() {

    const gallery = document.getElementById("gallery");

    if (!gallery) return;

    const selectedCategory =
    new URLSearchParams(window.location.search).get("category");

const shuffled = selectedCategory
    ? projects.filter((project) =>
        project.type !== "decoration" &&
        project.visibility !== "archive" &&
        getProjectCategories(project).includes(selectedCategory)
    )
    : projects.filter((project) =>
        project.type === "decoration" ||
        !project.visibility ||
        project.visibility === "featured"
    );

    const sectionSize = 4;

    for (let i = 0; i < shuffled.length; i += sectionSize) {

        const section = document.createElement("div");

        section.className = "gallery-section";

        const sectionProjects =
            shuffled.slice(i, i + sectionSize);

        sectionProjects.forEach((project, index) => {

            section.appendChild(
                createGalleryItem(project, i + index)
            );

        });

        gallery.appendChild(section);

    }

}


// INITIALIZE WEBSITE

document.addEventListener("DOMContentLoaded", () => {

    buildGallery();

});

// =========================================
// INDIVIDUAL PROJECT PAGES
// =========================================


// TEMPORARY PROJECT CONTENT

projects.forEach((project) => {
        
    if (project.images?.length) return;

project.year = project.year || "2026";

project.details = project.details ||
    `${project.year}\nMaterials and dimensions\nAdditional project information`;

    project.description = project.description ||
        "This is a temporary project description. " +
        "The final text will introduce the artwork, its concept, " +
        "context and creative process.\n\n" +
        "Additional information can be added here without " +
        "affecting the position of the image gallery.";

    project.images = [
        project.image,
        `https://picsum.photos/seed/${project.id}-detail/1000/1200`,
        `https://picsum.photos/seed/${project.id}-view/1400/900`
    ];

    project.autoplay = true;

});


// PROJECT PAGE SETTINGS

const projectSettings = {
    carouselSpeed: 6000,
    homeLabel: "↖ Back",
    nextLabel: "Next project ↗"
};


// LOAD SELECTED PROJECT

function buildProjectPage() {

    const page = document.getElementById("project-page");

    if (!page) return;

    const params = new URLSearchParams(window.location.search);
    const projectId = params.get("id");

    const project = projects.find(
        item => item.id === projectId
    );

    if (!project) {

        document.getElementById("project-title").textContent =
            "Project not found";

        return;

    }
// NORMALIZE PROJECT TEXT

function normalizeProjectText(text) {
    return text
        .split(/\n\s*\n/)
        .map(paragraph => paragraph.replace(/\s+/g, " ").trim())
        .filter(Boolean)
        .join("\n\n");
}

if (typeof project.description === "string") {
    project.description = normalizeProjectText(project.description);
}

if (Array.isArray(project.content)) {
    project.content.forEach(block => {
        if (block.type === "text" && typeof block.text === "string") {
            block.text = normalizeProjectText(block.text);
        }
    });
}
    document.title = `${project.title} — Igor Sovilj`;

    document.getElementById("project-category").textContent =
        project.category;

    document.getElementById("project-title").textContent =
        project.title;

    document.getElementById("project-details").textContent =
        project.details || project.year || "";

    document.getElementById("project-description").textContent =
        project.description || "";

    
// OPTIONAL DESCRIPTION HEADING

const descriptionElement =
    document.getElementById("project-description");

if (descriptionElement) {
    descriptionElement.textContent =
        descriptionElement.textContent
        .split(/\n\s*\n/)
        .map(paragraph => paragraph.replace(/\s+/g, " ").trim())
        .join("\n\n");
}

 // PROJECT TEXT FORMATTING

queueMicrotask(() => {

    document.querySelectorAll(
        "#project-description, .editorial-text p"
    ).forEach(element => {

        const parts = element.textContent.split(
            /(\[[^\]\n]+\]\(https?:\/\/[^\s)]+\)|\*\*[^*\n]+\*\*|\*[^*\n]+\*)/g
        );

        element.replaceChildren(...parts.map((part, index) => {

            if (index % 2 === 0) {
                return document.createTextNode(part);
            }

            const linkMatch = part.match(
                /^\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)$/
            );

            if (linkMatch) {
                const link = document.createElement("a");
                link.textContent = linkMatch[1];
                link.href = linkMatch[2];
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                return link;
            }

            if (part.startsWith("**")) {
                const bold = document.createElement("strong");
                bold.textContent = part.slice(2, -2);
                return bold;
            }

            const italic = document.createElement("em");
            italic.textContent = part.slice(1, -1);
            return italic;

        }));

    });

});

if (project.descriptionHeading && descriptionElement) {

    const heading = document.createElement("h2");

    heading.className = "project-description-heading";
    heading.textContent = project.descriptionHeading;

    descriptionElement.before(heading);

}

   // BOTTOM NAVIGATION

const returnPage = new URL(
    document.getElementById("project-back")?.href || "work.html",
    window.location.href
);

const returnCategory = returnPage.searchParams.get("category");
const pageName = returnPage.pathname.split("/").pop();

const availableProjects = projects.filter(
    item => item.type !== "decoration"
);

const featuredProjects = availableProjects.filter(
    item => !item.visibility || item.visibility === "featured"
);

let nextCollection = featuredProjects;


// ARCHIVE

if (pageName === "archive.html") {

    nextCollection = [...availableProjects].sort(
        (a, b) => (parseInt(b.year, 10) || 0) -
                  (parseInt(a.year, 10) || 0)
    );

}


// CATEGORY

else if (pageName === "work.html" && returnCategory) {

    nextCollection = availableProjects.filter(
        item => item.visibility !== "archive" &&
        getProjectCategories(item).includes(returnCategory)
    );

}


// HOMEPAGE

else if (pageName === "" || pageName === "index.html") {

    const homeProjects = availableProjects.filter(
        item => item.homepage === true &&
        item.visibility !== "archive"
    );

    nextCollection = homeProjects.length
        ? homeProjects
        : featuredProjects.filter(
            item => ["painting", "drawing"].includes(
                String(item.category).toLowerCase()
            )
        ).slice(0, 5);

}


// NEXT LINK

const currentIndex = nextCollection.indexOf(project);

const nextProject = nextCollection.length
    ? nextCollection[(currentIndex + 1) % nextCollection.length]
    : null;

const nextLink = document.getElementById("next-project");

if (nextProject && nextProject.id !== project.id) {

    nextLink.href =
        `project.html?id=${encodeURIComponent(nextProject.id)}`;

    nextLink.textContent = projectSettings.nextLabel;

} else {

    nextLink.style.display = "none";

}

document.querySelector(
    ".project-navigation a:first-child"
).textContent = projectSettings.homeLabel;


 
    // BUILD IMAGE CAROUSEL

    if (project.layout === "editorial") {

        document.getElementById("project-page")
            .classList.add("layout-editorial");

        const container = document.getElementById("project-images");

        const images = project.images?.length
            ? project.images
            : [project.image];

        if (project.content?.length) {

            project.content.forEach((block) => {

                const element = document.createElement("div");
                element.className = "editorial-block";
                element.style.width = block.size || "100%";

                element.style.alignSelf = {
                    left: "flex-start",
                    center: "center",
                    right: "flex-end"
                }[block.align] || "center";

                if (block.type === "image") {

                    element.appendChild(
                        createProjectFigure(block, project.title)
                    );

                }

                if (block.type === "row") {

                    element.classList.add("editorial-row");

                    block.images.forEach((source, index) => {

                        const figure = createProjectFigure(
                            source, project.title
                        );

                        figure.style.flex = block.widths?.[index] || 1;

                        element.appendChild(figure);

                    });

                }
if (block.type === "carousel" && block.images?.length) {

    element.classList.add("editorial-carousel");

    buildCarousel({
        title: project.title,
        images: block.images,
        autoplay: block.autoplay
    }, element);

}
                if (block.type === "text") {

                    element.classList.add("editorial-text");

                    if (block.heading) {

                        const heading = document.createElement("h2");
                        heading.textContent = block.heading;
                        element.appendChild(heading);

                    }

                    const text = document.createElement("p");
                    text.textContent = block.text;
                    element.appendChild(text);

                }

                container.appendChild(element);

            });

        } else {

            images.forEach((source) => {

                container.appendChild(
                    createProjectFigure(source, project.title)
                );

            });

        }

    } else {

        buildCarousel(project);

    }

}


// PROJECT IMAGE AND CAPTION

function normalizeProjectImage(source) {

    return typeof source === "string"
        ? { src: source, caption: "" }
        : source;

}

function createProjectFigure(source, title) {

    const data = normalizeProjectImage(source);

    const figure = document.createElement("figure");
    figure.className = "project-image-figure";

    const image = document.createElement("img");
    image.src = data.src;
    image.alt = data.alt || title;
    image.loading = "lazy";

    figure.appendChild(image);

    if (data.caption) {

        const caption = document.createElement("figcaption");
        caption.className = "project-image-caption";
        caption.textContent = data.caption;

        figure.appendChild(caption);

    }

    return figure;

}


// IMAGE CAROUSEL


    function buildCarousel(project, gallery = document.getElementById("project-images")) {

    const images = (
        project.images?.length
            ? project.images
            : [project.image]
    ).map(normalizeProjectImage);

    const stage = document.createElement("div");
    stage.className = "carousel-stage";

    gallery.appendChild(stage);

    let current = 0;
    let timer = null;
    let hovered = false;
    let focused = false;
    let lightboxOpen = false;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let playing =
        project.autoplay !== false && !reducedMotion;

    const slides = [];
    const dots = [];
    const captionSlides = [];

    let playButton = null;


    // CREATE IMAGES

    images.forEach((source, index) => {

        const image = document.createElement("img");

        image.src = source.src;
        image.alt = source.alt || `${project.title} — Image ${index + 1}`;

        image.classList.toggle("active", index === 0);
        image.tabIndex = index === 0 ? 0 : -1;

        image.setAttribute(
            "aria-hidden",
            String(index !== 0)
        );

        image.addEventListener("click", event => {

    const bounds = image.getBoundingClientRect();

    const middle = bounds.left + bounds.width / 2;

    navigate(
        event.clientX < middle ? current - 1 : current + 1
    );

});

        image.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();
                navigate(current + 1);
                slides[current].focus();

            }

        });

        stage.appendChild(image);
        slides.push(image);

    });


    // CREATE CAROUSEL CAPTIONS

    if (images.some(source => source.caption)) {

        const captions = document.createElement("div");
        captions.className = "project-image-caption carousel-caption";

        images.forEach((source, index) => {

            const caption = document.createElement("span");

            caption.textContent = source.caption || "";
            caption.classList.toggle("active", index === 0);

            captions.appendChild(caption);
            captionSlides.push(caption);

        });

        gallery.appendChild(captions);

    }


    // SWITCH IMAGE

    function showSlide(index) {

        current = (index + images.length) % images.length;

        slides.forEach((slide, i) => {

            slide.classList.toggle("active", i === current);
            slide.tabIndex = i === current ? 0 : -1;

            slide.setAttribute(
                "aria-hidden",
                String(i !== current)
            );

        });

        captionSlides.forEach((caption, i) => {

            caption.classList.toggle("active", i === current);

        });

        dots.forEach((dot, i) => {

            dot.classList.toggle("active", i === current);

            dot.setAttribute(
                "aria-pressed",
                String(i === current)
            );

        });

    }




    // AUTOMATIC PLAYBACK

    function stopAutoplay() {

        clearInterval(timer);
        timer = null;

    }

    function startAutoplay() {

        stopAutoplay();

        if (
            images.length < 2 ||
            !playing ||
            hovered ||
            focused ||
            lightboxOpen ||
            document.hidden
        ) return;

        timer = setInterval(() => {

            showSlide(current + 1);

        }, projectSettings.carouselSpeed);

    }

    function navigate(index) {

        showSlide(index);
        startAutoplay();

    }


    // FULLSCREEN IMAGE VIEWER

    function openLightbox(source, alt, trigger) {

        lightboxOpen = true;
        stopAutoplay();

        const overlay = document.createElement("div");

        overlay.className = "image-lightbox";

        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");
        overlay.setAttribute("aria-label", alt);

        const image = document.createElement("img");

        image.src = source;
        image.alt = alt;

        const close = document.createElement("button");

        close.className = "lightbox-close";
        close.textContent = "×";
        close.setAttribute("aria-label", "Close image");

        const previousOverflow = document.body.style.overflow;

        function closeLightbox() {

            overlay.remove();

            document.body.style.overflow = previousOverflow;

            document.removeEventListener(
                "keydown", handleEscape
            );

            lightboxOpen = false;

            trigger.focus();

            startAutoplay();

        }

        function handleEscape(event) {

            if (event.key === "Escape") {

                closeLightbox();

            }

            if (event.key === "Tab") {

                event.preventDefault();
                close.focus();

            }

        }

        close.addEventListener("click", closeLightbox);

        overlay.addEventListener("click", event => {

            if (event.target !== close) {

                closeLightbox();

            }

        });

        overlay.appendChild(image);
        overlay.appendChild(close);

        document.body.appendChild(overlay);

        document.body.style.overflow = "hidden";

        document.addEventListener(
            "keydown", handleEscape
        );

        close.focus();

    }


    // SINGLE IMAGE: NO CAROUSEL CONTROLS

    if (images.length < 2) return;


    // PREVIOUS AND NEXT ARROWS

    const previous = document.createElement("button");

    previous.className = "carousel-arrow carousel-prev";
    previous.textContent = "‹";

    previous.setAttribute("aria-label", "Previous image");

    previous.addEventListener("click", () => {

        navigate(current - 1);

    });

    const next = document.createElement("button");

    next.className = "carousel-arrow carousel-next";
    next.textContent = "›";

    next.setAttribute("aria-label", "Next image");

    next.addEventListener("click", () => {

        navigate(current + 1);

    });

    stage.appendChild(previous);
    stage.appendChild(next);


    // IMAGE INDICATORS

    const indicators = document.createElement("div");

    indicators.className = "carousel-dots";

    images.forEach((_, index) => {

        const dot = document.createElement("button");

        dot.className = "carousel-dot";

        dot.classList.toggle("active", index === 0);

        dot.setAttribute(
            "aria-label",
            `Show image ${index + 1}`
        );

        dot.setAttribute(
            "aria-pressed",
            String(index === 0)
        );

        dot.addEventListener("click", () => {

            navigate(index);

        });

        indicators.appendChild(dot);
        dots.push(dot);

    });


    // PLAY AND PAUSE BUTTON

    playButton = document.createElement("button");

    playButton.className = "carousel-play";

    function updatePlayButton() {

        playButton.textContent = playing ? "Ⅱ" : "▶";

        playButton.setAttribute(
            "aria-label",
            playing ? "Pause slideshow" : "Play slideshow"
        );

    }

    playButton.addEventListener("click", () => {

        playing = !playing;

        updatePlayButton();
        startAutoplay();

    });

    updatePlayButton();

    indicators.appendChild(playButton);

    gallery.appendChild(indicators);


    // PAUSE WHEN EXAMINING AN IMAGE

    gallery.addEventListener("mouseenter", () => {

        hovered = true;
        stopAutoplay();

    });

    gallery.addEventListener("mouseleave", () => {

        hovered = false;
        startAutoplay();

    });

    gallery.addEventListener("focusin", () => {

        focused = true;
        stopAutoplay();

    });

    gallery.addEventListener("focusout", event => {

        if (!gallery.contains(event.relatedTarget)) {

            focused = false;
            startAutoplay();

        }

    });


    // KEYBOARD NAVIGATION

    gallery.addEventListener("keydown", event => {

        if (lightboxOpen) return;

        if (event.key === "ArrowLeft") {

            event.preventDefault();
            navigate(current - 1);

        }

        if (event.key === "ArrowRight") {

            event.preventDefault();
            navigate(current + 1);

        }

    });


    // MOBILE SWIPE NAVIGATION

    let touchStartX = 0;
    let touchStartY = 0;

    stage.addEventListener("touchstart", event => {

        touchStartX = event.changedTouches[0].screenX;
        touchStartY = event.changedTouches[0].screenY;

    }, { passive: true });

    stage.addEventListener("touchend", event => {

        const differenceX =
            touchStartX - event.changedTouches[0].screenX;

        const differenceY =
            touchStartY - event.changedTouches[0].screenY;

        if (
            Math.abs(differenceX) > 50 &&
            Math.abs(differenceX) > Math.abs(differenceY)
        ) {

            navigate(current + (differenceX > 0 ? 1 : -1));

        }

    }, { passive: true });


    // PAUSE WHEN BROWSER TAB IS INACTIVE

    document.addEventListener("visibilitychange", () => {

        startAutoplay();

    });


    // START CAROUSEL

    startAutoplay();

}


// INITIALIZE PROJECT PAGE

document.addEventListener("DOMContentLoaded", () => {

    buildProjectPage();

});


// CATEGORY INDEX

function getProjectCategories(project) {
    return [
        ...new Set([
            project.category,
            ...(project.tags || [])
        ].filter(Boolean))
    ];
}

function buildWorkIndex() {
    const list = document.getElementById("category-list");
    const eyeShape = document.getElementById("eye-shape");
    const eyeImage = document.getElementById("eye-image");

    if (!list || !eyeShape || !eyeImage) return;

    const categories = new Map();

projects.forEach((project) => {
    if (
        project.type === "decoration" ||
        project.visibility === "archive"
    ) return;

        getProjectCategories(project).forEach((category) => {
            if (!categories.has(category)) {
                categories.set(category, project);
            }
        });
    });

    let openness = 0;
    let animationFrame;
    let activeCategory = null;

    const blinkSpeed = 350;

    function drawEye(value) {
        const top = 240 - 320 * value;
        const bottom = 240 + 320 * value;

        eyeShape.setAttribute("d",
            `M 0 240
             C 180 ${top}, 720 ${top}, 900 240
             C 720 ${bottom}, 180 ${bottom}, 0 240 Z`
        );
    }

    function animateEye(target, callback) {
        cancelAnimationFrame(animationFrame);

        const start = openness;
        const startTime = performance.now();

        function animate(now) {
            const progress = Math.min(
                (now - startTime) / blinkSpeed, 1
            );

            const eased = progress * progress *
                (3 - 2 * progress);

            openness = start + (target - start) * eased;

            drawEye(openness);

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            } else if (callback) {
                callback();
            }
        }

        animationFrame = requestAnimationFrame(animate);
    }

    function showPreview(category, project) {
        if (activeCategory === category) return;

        activeCategory = category;

        const source = project.categoryPreview || project.image;

        animateEye(0, () => {
            if (activeCategory !== category) return;

            eyeImage.setAttribute("href", source);

            animateEye(1);
        });
    }

    function hidePreview() {
        activeCategory = null;
        animateEye(0);
    }

    categories.forEach((project, category) => {
        const link = document.createElement("a");

        link.className = "category-link";
        link.textContent = category;

        link.href =
            `work.html?category=${encodeURIComponent(category)}`;

        link.addEventListener("mouseenter", () => {
            showPreview(category, project);
        });

        link.addEventListener("focus", () => {
            showPreview(category, project);
        });

        link.addEventListener("blur", hidePreview);

        list.appendChild(link);
    });

    list.addEventListener("mouseleave", hidePreview);
}

document.addEventListener("DOMContentLoaded", buildWorkIndex);


// ARCHIVE — AUTOMATIC PROJECT REGISTER

function buildArchive() {
    const records = document.getElementById("archive-records");
    const count = document.getElementById("archive-count");

    if (!records || !count) return;

    const archiveProjects = projects
        .filter(project => project.type !== "decoration")
        .sort((a, b) => (parseInt(b.year) || 0) - (parseInt(a.year) || 0));

    let currentYear = null;

    archiveProjects.forEach((project, index) => {

        const year = project.year || "Undated";
        const number = String(archiveProjects.length - index).padStart(3, "0");
        const url = `project.html?id=${encodeURIComponent(project.id)}`;

        // YEAR SEPARATOR

        if (year !== currentYear) {
            const yearRow = document.createElement("tr");
            yearRow.className = "archive-year";

            const yearCell = document.createElement("td");
            yearCell.colSpan = 7;
            yearCell.textContent = year;

            yearRow.appendChild(yearCell);
            records.appendChild(yearRow);

            currentYear = year;
        }

        // PROJECT RECORD

        const row = document.createElement("tr");
        row.className = "archive-record";

        function addCell(text, className) {
            const cell = document.createElement("td");
            cell.className = className;
            cell.textContent = text;
            row.appendChild(cell);
            return cell;
        }

        // NUMBER

        addCell(number, "archive-number");

        // THUMBNAIL

        const previewCell = addCell("", "archive-preview");
        const previewLink = document.createElement("a");
        previewLink.href = url;

        const image = document.createElement("img");
        image.src = project.thumbnail || project.image;
        image.alt = project.title;
        image.loading = "lazy";

        previewLink.appendChild(image);
        previewCell.appendChild(previewLink);

        // YEAR

        addCell(year, "archive-date");

        // TITLE

        const titleCell = addCell("", "archive-title");
        const titleLink = document.createElement("a");

        titleLink.href = url;
        titleLink.textContent = project.title;
        titleCell.appendChild(titleLink);

        // MEDIUM

        addCell(
            project.medium || project.category || "—",
            "archive-medium"
        );

        // SHORT DESCRIPTION

        const description = project.description || "";

        const intro = project.intro || (
            description.length > 120
                ? description.slice(0, 120).trim() + "…"
                : description
        );

        addCell(intro || "—", "archive-description");

        // REFERENCE LINK

        const referenceCell = addCell("", "archive-reference");
        const referenceLink = document.createElement("a");

        referenceLink.href = url;
        referenceLink.textContent = "View ↗";

        referenceCell.appendChild(referenceLink);
        records.appendChild(row);
    });

    count.textContent =
        String(archiveProjects.length).padStart(3, "0") + " records";
}

document.addEventListener("DOMContentLoaded", buildArchive);

// CUSTOM INTERACTIVE CURSOR

function buildCustomCursor() {

    if (!window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches) return;

    const cursor = document.createElement("div");

    cursor.className = "custom-cursor";
    cursor.setAttribute("aria-hidden", "true");
    cursor.style.opacity = "0";

    document.body.appendChild(cursor);

    document.addEventListener("pointermove", event => {

        if (event.pointerType === "touch") return;

        document.body.classList.add("custom-cursor-active");

        cursor.style.left = event.clientX + "px";
        cursor.style.top = event.clientY + "px";
        cursor.style.opacity = "1";

        const clickable = event.target.closest(
            "a, button, .carousel-stage img.active"
        );

        cursor.classList.toggle(
            "is-hovering",
            Boolean(clickable)
        );

        const carouselImage = event.target.closest(
    ".carousel-stage img.active"
);

const carouselBounds = carouselImage?.getBoundingClientRect();

const goBack = carouselBounds &&
    event.clientX < carouselBounds.left + carouselBounds.width / 2;

cursor.textContent = carouselImage
    ? (goBack ? "←" : "→")
    : clickable
        ? "↗"
        : "";

    });

    document.documentElement.addEventListener("pointerleave", () => {

        cursor.style.opacity = "0";
        document.body.classList.remove("custom-cursor-active");

    });

    window.addEventListener("blur", () => {

        cursor.style.opacity = "0";
        document.body.classList.remove("custom-cursor-active");

    });

}

document.addEventListener(
    "DOMContentLoaded",
    buildCustomCursor
);

// EDITORIAL ROWS — EQUAL IMAGE HEIGHT

document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll(".editorial-row").forEach(row => {

        const figures = [...row.querySelectorAll(".project-image-figure")];

        const images = figures.map(figure => figure.querySelector("img"));

        const weights = figures.map(figure =>
            parseFloat(figure.style.flexGrow) || 1
        );

        function resizeRow() {

            if (images.length < 2 ||
                images.some(img => !img || !img.naturalWidth || !img.naturalHeight)) return;

            const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
            const available = row.clientWidth - gap * (images.length - 1);

            if (available <= 0) return;

            const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);

            const ratios = images.map(img =>
                img.naturalWidth / img.naturalHeight
            );

            const height = Math.min(...ratios.map((ratio, i) =>
                (available * weights[i] / totalWeight) / ratio
            ));

            figures.forEach((figure, i) => {
                figure.style.setProperty(
                    "--matched-width",
                    `${height * ratios[i]}px`
                );
            });

            row.classList.add("equal-height-row");
        }

        images.forEach(img => {
            if (img) img.addEventListener("load", resizeRow);
        });

        const observer = new ResizeObserver(resizeRow);
        observer.observe(row);

        resizeRow();

    });

});
// ADD WORK TO MAIN NAVIGATION

document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll(".navigation").forEach(nav => {

        if (nav.querySelector('a[href="work.html"]')) return;

        const link = document.createElement("a");

        link.href = "work.html";
        link.textContent = "Work";

        nav.prepend(link);

    });

});
// ACTIVE NAVIGATION PAGE

document.addEventListener("DOMContentLoaded", () => {

    const page =
        window.location.pathname.split("/").pop() || "index.html";

    const category = new URLSearchParams(
        window.location.search
    ).get("category");

    const categoryPage = page === "work.html" && category;

    const activePage = categoryPage
        ? "index-of-work.html"
        : page;

    document.querySelectorAll(".navigation a").forEach(link => {

        const destination =
            new URL(link.href).pathname.split("/").pop();

        if (destination === activePage) {

            link.setAttribute(
                "aria-current",
                categoryPage ? "location" : "page"
            );

        }

    });

});
// ========================================
// SHARED WEBSITE FOOTER
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    let footer = document.querySelector(".site-footer");

    if (!footer) {
        footer = document.createElement("footer");
        document.body.appendChild(footer);
    }

    footer.classList.add("site-footer", "portfolio-footer");

    footer.innerHTML = `
        <div class="footer-main">
            <div class="footer-identity">
                <a class="footer-name" href="./">Igor Sovilj</a>
                <span>Visual Artist &amp; Designer</span>
                <a href="mailto:hello@igorsovilj.com">hello@igorsovilj.com</a>
                <a href="https://www.instagram.com/igorsbetrieb"
                   target="_blank" rel="noopener noreferrer">Instagram ↗</a>
            </div>

            <nav class="footer-menu" aria-label="Footer navigation">
                <a href="./">Home</a>
                <a href="work.html">Work</a>
                <a href="index-of-work.html">Index</a>
                <a href="archive.html">Archive</a>
                <a href="about.html">About</a>
                <a href="contact.html">Contact</a>
            </nav>
        </div>

        <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} Igor Sovilj</span>

            <div class="footer-legal">
                <a href="impressum.html">Impressum</a>
                <a href="privacy.html">Privacy Policy</a>
            </div>
        </div>
    `;
});
