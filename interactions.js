// COLOUR PALETTE SETTINGS

const paletteColours = [
    { name: "White", colour: "#FFFFFF" },
    { name: "Warm Grey", colour: "#EFEEE8" },
    { name: "Neutral Grey", colour: "#E9E9E9" },

    { name: "Pink", colour: "#F8E8EC" },
    { name: "Green", colour: "#E8F0E3" },
    { name: "Yellow", colour: "#FAF5D9" },

    { name: "Blue", colour: "#E5EFF6" },
    { name: "Lilac", colour: "#EEE7F5" },
    { name: "Apricot", colour: "#F8EBDD" }
];

// BUILD COLOUR PALETTE

function buildColourPalette() {

    const homepage = document.getElementById("homepage");

    if (!homepage) return;

    const category = new URLSearchParams(
        window.location.search
    ).get("category");

    if (category) return;

    const palette = document.createElement("div");

    palette.id = "colour-palette";
    palette.setAttribute("role", "group");
    palette.setAttribute("aria-label", "Background colour");

    let selectedColour = "#FFFFFF";

    try {
        selectedColour = localStorage.getItem(
            "featured-background"
        ) || "#FFFFFF";
    } catch (error) {}

    if (!paletteColours.some(
        item => item.colour === selectedColour
    )) {
        selectedColour = "#FFFFFF";
    }

    document.body.style.backgroundColor = selectedColour;

    paletteColours.forEach(item => {

        const dot = document.createElement("button");

        dot.type = "button";
        dot.className = "palette-dot";
        dot.style.backgroundColor = item.colour;

        dot.setAttribute("aria-label", item.name);

        dot.setAttribute(
            "aria-pressed",
            String(item.colour === selectedColour)
        );

        dot.addEventListener("click", () => {

            document.body.style.backgroundColor = item.colour;

            palette.querySelectorAll("button").forEach(button => {
                button.setAttribute("aria-pressed", "false");
            });

            dot.setAttribute("aria-pressed", "true");

            try {
                localStorage.setItem(
                    "featured-background",
                    item.colour
                );
            } catch (error) {}

        });

        palette.appendChild(dot);

    });

    homepage.prepend(palette);

}

document.addEventListener(
    "DOMContentLoaded",
    buildColourPalette
);

// SCROLL WAVE SETTINGS

const waveSettings = {
    bars: 11,
    darkest: 26,
    lightest: 90,
    speed: 0.008
};

// SCROLL WAVE

function buildScrollWave() {
    const homepage = document.getElementById("homepage");

    if (!homepage) return;

    const category = new URLSearchParams(
        window.location.search
    ).get("category");

    if (category) return;

    const wave = document.createElement("div");
    wave.id = "scroll-wave";
    wave.setAttribute("aria-hidden", "true");

    const bars = [];

    for (let i = 0; i < waveSettings.bars; i++) {
        const bar = document.createElement("div");
        bar.className = "wave-bar";
        wave.appendChild(bar);
        bars.push(bar);
    }

    homepage.appendChild(wave);

    function updateWave() {
        const phase = window.scrollY * waveSettings.speed;

        bars.forEach((bar, i) => {
            const angle =
                i / waveSettings.bars * Math.PI * 2 - phase;

            const value = 0.5 + 0.5 * Math.sin(angle);

            const lightness =
                waveSettings.darkest +
                (waveSettings.lightest -
                waveSettings.darkest) * value;

            bar.style.backgroundColor =
                `hsl(0, 0%, ${lightness}%)`;
        });
    }

    updateWave();

    if (!window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) {
        window.addEventListener("scroll", updateWave, {
            passive: true
        });
    }
}

document.addEventListener(
    "DOMContentLoaded", buildScrollWave
);

// SCROLL LINES SETTINGS

const scrollLinesSettings = [
    {
        side: "right",
        position: 3000,
        length: "60%",
        thickness: 1.5,
        gap: 12,
        colour: "#171717",
        difference: 0.975,
        distance: 1000
    }
];

// SCROLL LINES

function buildScrollLines() {
    const homepage = document.getElementById("homepage");

    if (!homepage) return;

    const category = new URLSearchParams(
        window.location.search
    ).get("category");

    if (category) return;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    scrollLinesSettings.forEach(settings => {
        const element = document.createElement("div");

        element.className =
            "scroll-lines from-" + settings.side;

        element.setAttribute("aria-hidden", "true");

        element.style.top = settings.position + "px";
        element.style.width = settings.length;
        element.style.gap = settings.gap + "px";

        const lines = [];

        for (let i = 0; i < 2; i++) {
            const line = document.createElement("span");

            line.style.height = settings.thickness + "px";
            line.style.backgroundColor = settings.colour;

            if (i === 1) {
                line.style.width =
                    settings.difference * 100 + "%";
            }

            element.appendChild(line);
            lines.push(line);
        }

        homepage.appendChild(element);

        function updateLines() {
            const rect = element.getBoundingClientRect();

            const progress = reducedMotion ? 1 :
                Math.max(0, Math.min(1,
                    (window.innerHeight * 0.9 - rect.top)
                    / settings.distance
                ));

            lines.forEach(line => {
                line.style.transform =
                    `scaleX(${progress})`;
            });
        }

        updateLines();

        window.addEventListener("scroll", updateLines, {
            passive: true
        });

        window.addEventListener("resize", updateLines);
    });
}

document.addEventListener(
    "DOMContentLoaded", buildScrollLines
);

// WOLF INTERACTION

function buildWolfInteraction() {

    const homepage = document.getElementById("homepage");

    if (!homepage) return;

    const category = new URLSearchParams(
        window.location.search
    ).get("category");

    if (category) return;

    const wolf = document.createElement("iframe");

    wolf.id = "wolf-interaction";
    wolf.src = "wolf-interaction.html";
    wolf.title = "Interactive wolf animation";
    wolf.loading = "lazy";

    const firstSection = document.querySelector(".gallery-section");

    if (firstSection) {
        firstSection.after(wolf);
    } else {
        homepage.appendChild(wolf);
    }

}

document.addEventListener(
    "DOMContentLoaded",
    buildWolfInteraction
);
