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
