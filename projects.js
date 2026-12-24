const projects = [
  // MARTYRS     
    {
        id: "martyrs",
        title: "Martyrs",
        category: "Painting",
        year: "2026",

        image: "images/martyrs/Martyrs.jpg",

        images: [
            "images/martyrs/Martyrs.jpg",
           {
        src: "images/martyrs/MartyrsCloseUp.jpg",
        caption: "Martyrs, 2026 — Detail"
    },
            "images/martyrs/MartyrsMockup.jpg"
        ],

        details: "2026\n150 × 100 × 4 cm\nAcrylic on canvas",

        
        description: `Hovering somewhere between a still life, a ritual, and an absurd theatrical performance, Martyrs depicts two flute players emerging from flower-filled vases, their legs transformed into the legs of a table. As they continue playing, the thorns of the roses pierce their skin, drawing blood. Yet the music never stops.

Blending beauty with cruelty, humor with suffering, the painting explores the uneasy relationship between devotion, sacrifice, and endurance. It leaves open whether the musicians are prisoners of their performance or willing participants in their own martyrdom.`,


        autoplay: true
    },

       // ALGORITHM
    {
        id: "algorithm",
        title: "Algorithm",
        category: "Painting",
        year: "2026",
        image: "images/algorithm/algorithm3.jpg",
       
       images: [
              "images/algorithm/algorithm.jpg",
               "images/algorithm/algorithm2.jpg",
               "images/algorithm/algorithm3.jpg"
              ],

      details: "2026\n150 × 200 × 4 cm\nAcrylic on canvas",

        
        description: `*Algorithm* takes us into a peculiar Garden of Eden, where a pale pink tree grows among winding black lines and geometric paths. Its roots spread across the ground like wandering limbs, while a network of patterned passages seems to follow a logic of its own.

                      Among the branches appears a solitary woman's face, belonging to the serpent. Inspired by medieval depictions of the biblical tempter, she seems both part of the garden and strangely trapped within it.

                      The garden is full of patterns, repetitions and connections, as though everything were following instructions written long before the story began. But who decides where the paths lead? Is the serpent following the rules, or does she know how to change them? And was the temptation ever really a choice?`,
    },

  
       // EVENING
    {
        id: "evening",
        title: "Evening",
        category: "Painting",
        year: "2026",
      
          image: "images/evening/evening.jpg",
       
       images: [
              "images/evening/evening.jpg",
               "images/evening/evening2.jpg",
               "images/evening/evening3.jpg"
              ]
    },
              // PROJECT4
    {
        id: "project-04",
        title: "Project 04",
        category: "Packaging",
        visibility: "portfolio",
        image: "https://picsum.photos/seed/packaging04/1200/900"
    },


       

  // ARCHIVE-EN-VALISE
{
    // General information

    id: "archive-en-valise",
    title: "Archive-en-Valise",
    category: "Conceptual",
    year: "2015",
    layout: "editorial",

    // Workpage cover

    image: "images/archiveenvalise/archiveenvalise1.jpg",
    overlay: true,
    overlayText: "Archive-en-Valise",
    overlayColor: "#ff5500",
    overlaySize: "160px",
    overlayPosition: "center",

    // Project page

    content: [
        {
            type: "image",
            src: "images/archiveenvalise/archiveenvalise1.jpg",
            caption: "prvi caption"
        },
        {
            type: "row",
            images: [
                {
                    src: "images/archiveenvalise/archiveenvalise2.jpg",
                    caption: "drugi caption"
                },
                "images/archiveenvalise/archiveenvalise3.jpg"
            ]
        },
        {
            type: "text",
            heading: "The creative process",
            text: `This is an additional text block.
                   I can place text anywhere between my images.`
        },
      {
            type: "row",
            images: [
                {
                    src: "images/archiveenvalise/archiveenvalise4.jpg",
                    caption: "drugi caption"
                },
                "images/archiveenvalise/archiveenvalise10.jpg"
            ]
        },

       {
            type: "text",
            text: `This is an additional text block.
                   it´s to continue explaining if needed.`
        },

      {
            type: "carousel",
            size: "60%",
            images: [
                {
                    src: "images/archiveenvalise/archiveenvalise6.jpg",
                    caption: "jel i ovo treci caption"
                },
               {
                    src: "images/archiveenvalise/archiveenvalise9.jpg",
                    caption: "onda je ovo cetvrti ili peti"
                },
               {
                    src: "images/archiveenvalise/archiveenvalise11.jpg",
                    caption: "peti ili sesti"
                },
               {
                    src: "images/archiveenvalise/archiveenvalise12.jpg",
                    caption: "peti ili sesti"
                },
                {
                    src: "images/archiveenvalise/archiveenvalise8.jpg",
                    caption: "peti ili sesti"
                },
            ]
        },

      
    ]
},


       
  // BLENDING IN 
    {
        id: "blendingin",
        title: "Blending In",
        category: "Painting",
        year: "2026", 
        image: "images/blendingin/blendingin3.jpg",

      images: [
              "images/blendingin/blendingin.jpg",
               "images/blendingin/blendingin2.jpg",
               "images/blendingin/blendingin3.jpg"
              ]
    },


  

    // NEITHER MIDWIVES
    {
        id: "neithermidwives",
        title: "Neither Midwives, nor Border Guards nor Undertaker",
        category: "Painting",
        image: "images/neithermidwives/neithermidwives1.jpg",

      images: [
              "images/neithermidwives/neithermidwives1.jpg",
               "images/neithermidwives/neithermidwives2.jpg",
               "images/neithermidwives/neithermidwives3.jpg",
               "images/neithermidwives/neithermidwives4.jpg"
              ],
      autoplay: true
    },

     // LOGOS
     {
        id: "logos",
        title: "Logos",
        category: "Design",
        year: "2023",
        image: "images/logos/logos1.jpg",

       // Circular text overlay
overlay: true,
overlayText: "HANDPAINTED LOGO ILLUSTRATIONS ",
overlayColor: "#FF5500",
overlayPosition: "center",
overlayStyle: "circle",
overlaySpin: true,
overlaySpeed: 20,
overlayCircleSize: "100%",
overlayCircleFontSize: 22,
overlayRepeat: 1,
       
       images: [
         "images/logos/logos1.jpg",
         "images/logos/logos2.jpg",
         "images/logos/logos3.jpg",
         "images/logos/logos4.jpg",
         "images/logos/logos5.jpg",
         "images/logos/logos6.jpg",
         "images/logos/logos7.jpg",
         "images/logos/logos8.jpg",
               
              ]
    },

    // AVAK KARTEN
{
    id: "avakkarten",
    title: "Collages X Menschenerfolg AG",
    category: "Illustration",
    year: "2020",

    details: "Digital collage",

    description: `Your project description goes here.`,

    // Homepage cover
    image: "images/avakkarten/avakkarten3.jpg",

    // Text overlay
    overlay: true,
    overlayText: "Collages x Menschenerfolg AG",
    overlayColor: "#ff5500",
    overlaySize: "160px",
    overlayPosition: "center",

    // Carousel
    images: [
        "images/avakkarten/avakkarten1.jpg",
        "images/avakkarten/avakkarten2.jpg",
        "images/avakkarten/avakkarten3.jpg",
        "images/avakkarten/avakkarten4.jpg",
        "images/avakkarten/avakkarten5.jpg",
        "images/avakkarten/avakkarten6.jpg",
        "images/avakkarten/avakkarten7.jpg",
        "images/avakkarten/avakkarten8.jpg"
    ],

    autoplay: true
},

  // KOLO
  {
        id: "kolo",
        title: "Kolo",
        category: "Illustration",
        image: "images/kolo/kolo2.jpg",

     // Carousel
     
     images: [
        "images/kolo/kolo1.jpg",
        "images/kolo/kolo2.jpg",
        "images/kolo/kolo3.jpg",
        "images/kolo/kolo4.jpg",
        "images/kolo/kolo5.jpg",
        "images/kolo/kolo6.jpg",
    ],
      autoplay: true
    },


  // NOT FOR DECO
    {
        id: "notfordeco",
        title: "Not for decorative purposes only",
        category: "Other Projects",
        year: "2025",
        image: "images/notfordeco/notfordeco4.jpg",

      images: [
        "images/notfordeco/notfordeco1.jpg",
        "images/notfordeco/notfordeco2.jpg",
        "images/notfordeco/notfordeco3.jpg",
        "images/notfordeco/notfordeco4.jpg",
        "images/notfordeco/notfordeco5.jpg",
        "images/notfordeco/notfordeco6.jpg",
        "images/notfordeco/notfordeco7.jpg"
    ],
      autoplay: true 
    },


  // WANDSCHMUCK
    {
        id: "wandschmuck",
        title: "Wandschmuck",
        category: "Curatorial",
        image: "images/wandschmuck/wandschmuck1.jpg",
      images: [
        "images/wandschmuck/wandschmuck1.jpg",
        "images/wandschmuck/wandschmuck2.jpg",
        "images/wandschmuck/wandschmuck3.jpg",
        "images/wandschmuck/wandschmuck4.jpg",
        "images/wandschmuck/wandschmuck5.jpg",
        "images/wandschmuck/wandschmuck6.jpg",
        "images/wandschmuck/wandschmuck7.jpg",
        "images/wandschmuck/wandschmuck8.jpg"
    ],
      autoplay: true, 
      
      overlay: true,
      overlayText: "Wandschmuck Exhibition",
      overlayColor: "#ffffff",
      overlaySize: "160px",
      overlayPosition: "center",
    },


  // WINES
   {
        id: "wines",
        title: "Label Art",
        category: "Design",
        image: "images/wine/wine1.jpg",
     images: [
        "images/wine/wine1.jpg",
        "images/wine/wine2.jpg",
        "images/wine/wine3.jpg",
        "images/wine/wine4.jpg",
        "images/wine/wine5.jpg",
        "images/wine/wine6.jpg",
        "images/wine/wine7.jpg",
        "images/wine/wine8.jpg",
        "images/wine/wine9.jpg",
        "images/wine/wine10.jpg",
        "images/wine/wine11.jpg"
    ],
      autoplay: true 
    },

  // TANTE AUS DE
  {
        id: "tad",
        title: "Collab with Mila Panic",
        category: "Design",
        tags: ["Illustration", "Packaging"],
        image: "images/tad/tad1.jpg",
        year:"2022", 

     // Carousel
     
     images: [
        "images/tad/tad1.jpg",
        "images/tad/tad2.jpg",
        "images/tad/tad3.jpg",
        "images/tad/tad4.jpg",
        "images/tad/tad5.jpg",
        "images/tad/tad6.jpg",
    ],
      autoplay: true
    },

     // WENEVER
  {
        id: "wenever",
        title: "We never hold hands in public",
        category: "Painting",
        image: "images/wenever/wenever1.jpg",
        year: "2024",

     // Carousel
     
     images: [
        "images/wenever/wenever1.jpg",
        "images/wenever/wenever2.jpg",
        "images/wenever/wenever3.jpg",
        
    ],
      autoplay: true
    },

  // WEDERENDUNGEN
{
    // General Information

    id: "wederendungen",
    title: "Wederendungen",
    category: "Illustration",
    year: "2021",
    layout: "editorial",

    // Homepage

    image: "images/wederendungen/wederendungen2.jpg",
  coverVideo: "images/wederendungen/Wurstschatztest.mp4",

    // PROJECT PAGE

    content: [
        {
            type: "image",
            src: "images/wederendungen/wederendungen6.jpg",
            caption: "dimensions 100x60cm"
        },
        {
            type: "row",
            images: [
                {
                    src: "images/wederendungen/wederendungen2.jpg",
                    caption: "drugi caption"
                },
                "images/wederendungen/wederendungen3.jpg"
            ]
        },
        {
            type: "text",
            heading: "The creative process",
            text: `This is an additional text block.
                   I can place text anywhere between my images.`
        },
      {
            type: "row",
            images: [
                {
                    src: "images/wederendungen/wederendungen4.jpg",
                    caption: "drugi caption"
                },
               "images/wederendungen/wederendungen5.jpg"
            ]
        },

       {
            type: "text",
            text: `This is an additional text block.
                   it´s to continue explaining if needed.`
        },
      {
            type: "image",
            src: "images/wederendungen/wederendungen1.jpg",
            caption: "Instagram page"
        },

      
             ]
    },

  // MAGNUS HIRSHFELD
  {
    // General information

    id: "hirschfeld",
    title: "Monument to the World´s First Homosexual Emancipation Movement",
    category: "Conceptual",
    year: "2015",
    layout: "editorial",

    // Workpage cover

    image: "images/hirschfeld/hirschfeld4.jpg",
    overlay: true,
    overlayText: "Monument to the World´s First Homosexual Emancipation Movement",
    overlayColor: "#ff5500",
    overlaySize: "160px",
    overlayPosition: "center",

    // Project page

    content: [
        
        {
            type: "row",
            images: [
                {
                    src: "images/hirschfeld/hirschfeld9.jpg",
                    caption: "drugi caption"
                },
                "images//hirschfeld/hirschfeld10.jpg"
            ]
        },
        {
            type: "text",
            heading: "The creative process",
            text: `This is an additional text block.
                   I can place text anywhere between my images.`
        },
   

       {
            type: "text",
            text: `This is an additional text block.
                   it´s to continue explaining if needed.`
        },

      {
            type: "carousel",
            size: "60%",
            images: [
                {
                    src: "images/hirschfeld/hirschfeld2.jpg",
                    caption: "jel i ovo treci caption"
                },
               {
                    src: "images/hirschfeld/hirschfeld3.jpg",
                    caption: "onda je ovo cetvrti ili peti"
                },
               {
                    src: "images/hirschfeld/hirschfeld4.jpg",
                    caption: "peti ili sesti"
                },
               {
                    src: "images/hirschfeld/hirschfeld5.jpg",
                    caption: "peti ili sesti"
                },
                {
                    src: "images/hirschfeld/hirschfeld6.jpg",
                    caption: "peti ili sesti"
                },
               {
                    src: "images/hirschfeld/hirschfeld7.jpg",
                    caption: "peti ili sesti"
                },
               {
                    src: "images/hirschfeld/hirschfeld8.jpg",
                    caption: "peti ili sesti"
                },
            ]
        },

      
    ]
},
];
