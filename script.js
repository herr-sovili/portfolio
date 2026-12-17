
// =========================================
// IGOR SOVILJ — PORTFOLIO
// Version 1.0
// =========================================


// PROJECT COLLECTION

const projects = [
    {
       
    {
        id: "martyrs",
        title: "Martyrs",
        category: "Painting",
        year: "2026",

        image: "images/martyrs/Flötenspieler heller.jpg",

        images: [
            "images/martyrs/Flötenspieler heller.jpg",
            "images/martyrs/MartyrsCloseUp.jpg",
            "images/martyrs/MartyrsMockup.jpg"
        ],

        details: "2026\n150 × 100 × 4 cm",

        description: "Hovering somewhere between a still life, a ritual, and an absurd theatrical performance, 
        *Martyrs* depicts two flute players emerging from flower-filled vases, their legs transformed into the legs of a table. 
        As they continue playing, the thorns of the roses pierce their skin, drawing blood. Yet the music never stops.Blending beauty with cruelty, 
    humor with suffering, the painting explores the uneasy relationship between devotion, sacrifice, and endurance. It leaves open whether the musicians 
    are prisoners of their performance or willing participants in their own martyrdom.",

        autoplay: true
    },

    },
    {
        id: "project-02",
        title: "Project 02",
        category: "Graphic Design",
        image: "https://picsum.photos/seed/design02/1200/800"
    },
    {
        id: "project-03",
        title: "Project 03",
        category: "Illustration",
        image: "https://picsum.photos/seed/illustration03/900/900"
    },
    {
        id: "project-04",
        title: "Project 04",
        category: "Packaging",
        image: "https://picsum.photos/seed/packaging04/1200/900"
    },
    {
        id: "project-05",
        title: "Project 05",
        category: "Drawing",
        image: "https://picsum.photos/seed/drawing05/800/1200"
    },
    {
        id: "project-06",
        title: "Project 06",
        category: "Painting",
        image: "https://picsum.photos/seed/art06/1400/1000"
    },
    {
        id: "project-07",
        title: "Project 07",
        category: "Photography",
        image: "https://picsum.photos/seed/photo07/1200/800"
    },
    {
        id: "project-08",
        title: "Project 08",
        category: "Graphic Design",
        image: "https://picsum.photos/seed/design08/900/1300"
    },
    {
        id: "project-09",
        title: "Project 09",
        category: "Painting",
        image: "https://picsum.photos/seed/art09/1200/1200"
    },
    {
        id: "project-10",
        title: "Project 10",
        category: "Other Projects",
        image: "https://picsum.photos/seed/other10/1400/800"
    },
    {
        id: "project-11",
        title: "Project 11",
        category: "Illustration",
        image: "https://picsum.photos/seed/illustration11/800/1100"
    },
    {
        id: "project-12",
        title: "Project 12",
        category: "Packaging",
        image: "https://picsum.photos/seed/packaging12/1200/1000"
    }
];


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
    link.href = `project.html?id=${encodeURIComponent(project.id)}`;

    const image = document.createElement("img");

    image.src = project.image;
    image.alt = project.title;
    image.loading = index < 2 ? "eager" : "lazy";
    image.decoding = "async";

    const caption = document.createElement("div");

    caption.className = "gallery-caption";
    caption.textContent = project.title;

    link.appendChild(image);
    link.appendChild(caption);

    return link;

}


// BUILD HOMEPAGE GALLERY

function buildGallery() {

    const gallery = document.getElementById("gallery");

    if (!gallery) return;

    const shuffled = shuffleProjects(projects);

    const sectionSize = 6;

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

    project.year = "2026";

    project.details =
        "2026\nMaterials and dimensions\nAdditional project information";

    project.description =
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
    homeLabel: "← Back to home",
    nextLabel: "Next project →"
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

    document.title = `${project.title} — Igor Sovilj`;

    document.getElementById("project-category").textContent =
        project.category;

    document.getElementById("project-title").textContent =
        project.title;

    document.getElementById("project-details").textContent =
        project.details || project.year || "";

    document.getElementById("project-description").textContent =
        project.description || "";


    // BOTTOM NAVIGATION

    const currentIndex = projects.indexOf(project);

    const nextProject =
        projects[(currentIndex + 1) % projects.length];

    const nextLink = document.getElementById("next-project");

    nextLink.href =
        `project.html?id=${encodeURIComponent(nextProject.id)}`;

    nextLink.textContent = projectSettings.nextLabel;

    document.querySelector(
        ".project-navigation a:first-child"
    ).textContent = projectSettings.homeLabel;


    // BUILD IMAGE CAROUSEL

    buildCarousel(project);

}


// IMAGE CAROUSEL

function buildCarousel(project) {

    const gallery = document.getElementById("project-images");

    const images = project.images?.length
        ? project.images
        : [project.image];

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

    let playButton = null;


    // CREATE IMAGES

    images.forEach((source, index) => {

        const image = document.createElement("img");

        image.src = source;
        image.alt = `${project.title} — Image ${index + 1}`;

        image.classList.toggle("active", index === 0);

        image.tabIndex = index === 0 ? 0 : -1;

        image.setAttribute(
            "aria-hidden",
            String(index !== 0)
        );

        image.addEventListener("click", () => {
            openLightbox(source, image.alt, image);
        });

        image.addEventListener("keydown", event => {

            if (event.key === "Enter" || event.key === " ") {

                event.preventDefault();

                openLightbox(source, image.alt, image);

            }

        });

        stage.appendChild(image);
        slides.push(image);

    });


    // SWITCH IMAGE

    function showSlide(index) {

        current =
            (index + images.length) % images.length;

        slides.forEach((slide, i) => {

            slide.classList.toggle("active", i === current);

            slide.tabIndex = i === current ? 0 : -1;

            slide.setAttribute(
                "aria-hidden",
                String(i !== current)
            );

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

