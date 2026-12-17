
// =========================================
// IGOR SOVILJ — PORTFOLIO
// Version 1.0
// =========================================


// PROJECT COLLECTION

const projects = [
    {
        id: "project-01",
        title: "Project 01",
        category: "Painting",
        image: "https://picsum.photos/seed/art01/1000/1300"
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
