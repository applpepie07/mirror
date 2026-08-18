/* =====================================================
   MIRROR
   INTERACTIVE ACCESSIBILITY EXPERIENCE
===================================================== */


/* =====================================================
   GLOBAL VARIABLES
===================================================== */

let selectedPerspective = null;

let selectedEnvironment = null;

let currentScore = 0;

let originalScore = 0;

let appliedFixes = [];


/* =====================================================
   DATA
===================================================== */

const mirrorData = {


    /* =================================================
       WHEELCHAIR
    ================================================= */

    wheelchair: {

        name: "Wheelchair user",

        environments: {


            school: {

                name: "School",

                score: 42,

                objects: [

                    ["🚪", "Heavy entrance door"],

                    ["🪜", "Staircase"],

                    ["🛗", "Elevator"]

                ],

                barriers: [

                    {
                        icon: "🚪",

                        title: "Heavy entrance door",

                        text:
                        "A heavy door without an automatic opening mechanism can create a mobility barrier."
                    },

                    {
                        icon: "🪜",

                        title: "Stairs",

                        text:
                        "A staircase without an accessible alternative can prevent access to another floor."
                    },

                    {
                        icon: "🛗",

                        title: "Elevator access",

                        text:
                        "An elevator may be unavailable, difficult to find or too small."
                    }

                ],

                fixes: [

                    {
                        icon: "🚪",

                        title: "Automatic door",

                        text:
                        "Install an automatic or low-force entrance door.",

                        points: 15
                    },

                    {
                        icon: "♿",

                        title: "Add a ramp",

                        text:
                        "Provide a step-free route into the building.",

                        points: 25
                    },

                    {
                        icon: "🛗",

                        title: "Improve elevator",

                        text:
                        "Provide clearly marked accessible elevator access.",

                        points: 15
                    }

                ]

            },


            mall: {

                name: "Shopping mall",

                score: 48,

                objects: [

                    ["🚪", "Entrance"],

                    ["🛍️", "Crowded pathway"],

                    ["🛗", "Elevator"]

                ],

                barriers: [

                    {
                        icon: "🚪",

                        title: "Narrow entrance",

                        text:
                        "A narrow entrance can make entering difficult."
                    },

                    {
                        icon: "🛍️",

                        title: "Crowded pathways",

                        text:
                        "Displays and furniture can reduce usable pathway space."
                    },

                    {
                        icon: "🛗",

                        title: "Elevator dependency",

                        text:
                        "Accessible movement between floors may depend on elevator availability."
                    }

                ],

                fixes: [

                    {
                        icon: "🚪",

                        title: "Widen entrance",

                        text:
                        "Create a wider, step-free entrance.",

                        points: 18
                    },

                    {
                        icon: "↔️",

                        title: "Clear pathways",

                        text:
                        "Maintain enough clear space for movement.",

                        points: 18
                    },

                    {
                        icon: "🛗",

                        title: "Accessible elevator",

                        text:
                        "Improve elevator access and signage.",

                        points: 15
                    }

                ]

            },


            transport: {

                name: "Public transport",

                score: 38,

                objects: [

                    ["🚆", "Train"],

                    ["↔️", "Platform gap"],

                    ["♿", "Boarding"]

                ],

                barriers: [

                    {
                        icon: "↔️",

                        title: "Platform gap",

                        text:
                        "The gap between a platform and vehicle can make boarding difficult."
                    },

                    {
                        icon: "♿",

                        title: "No accessible boarding route",

                        text:
                        "A step-free route may not always be available."
                    },

                    {
                        icon: "🚪",

                        title: "Limited space",

                        text:
                        "Crowding can make movement difficult."
                    }

                ],

                fixes: [

                    {
                        icon: "↔️",

                        title: "Platform bridge",

                        text:
                        "Provide a safe step-free boarding solution.",

                        points: 25
                    },

                    {
                        icon: "♿",

                        title: "Accessible boarding",

                        text:
                        "Provide ramps or lifts where needed.",

                        points: 20
                    },

                    {
                        icon: "↔️",

                        title: "Clear priority area",

                        text:
                        "Keep designated mobility spaces unobstructed.",

                        points: 10
                    }

                ]

            },


            restaurant: {

                name: "Restaurant",

                score: 55,

                objects: [

                    ["🚪", "Entrance step"],

                    ["🪑", "Packed tables"],

                    ["🚻", "Restroom"]

                ],

                barriers: [

                    {
                        icon: "🚪",

                        title: "Entrance step",

                        text:
                        "Even a small step can create a significant barrier."
                    },

                    {
                        icon: "🪑",

                        title: "Furniture layout",

                        text:
                        "Closely packed tables can reduce maneuvering space."
                    },

                    {
                        icon: "🚻",

                        title: "Restroom access",

                        text:
                        "The restroom may not provide sufficient accessible space."
                    }

                ],

                fixes: [

                    {
                        icon: "♿",

                        title: "Add ramp",

                        text:
                        "Create a step-free entrance.",

                        points: 20
                    },

                    {
                        icon: "↔️",

                        title: "Rearrange tables",

                        text:
                        "Create wider accessible pathways.",

                        points: 15
                    },

                    {
                        icon: "🚻",

                        title: "Accessible restroom",

                        text:
                        "Provide an appropriately accessible restroom.",

                        points: 10
                    }

                ]

            }

        }

    },


    /* =================================================
       VISION
    ================================================= */

    vision: {

        name: "Blind / low vision person",

        environments: {


            school: {

                name: "School",

                score: 52,

                objects: [

                    ["🪧", "Visual signs"],

                    ["📚", "Printed materials"],

                    ["🚧", "Pathway obstacle"]

                ],

                barriers: [

                    {
                        icon: "🪧",

                        title: "Visual-only signs",

                        text:
                        "Important directions may only be available visually."
                    },

                    {
                        icon: "📚",

                        title: "Inaccessible materials",

                        text:
                        "Printed information may not be available in accessible formats."
                    },

                    {
                        icon: "🚧",

                        title: "Unmarked obstacles",

                        text:
                        "Objects placed in pathways can be difficult to detect."
                    }

                ],

                fixes: [

                    {
                        icon: "🔊",

                        title: "Audio directions",

                        text:
                        "Provide important information in audio formats.",

                        points: 15
                    },

                    {
                        icon: "📱",

                        title: "Accessible digital material",

                        text:
                        "Provide screen-reader-friendly information.",

                        points: 18
                    },

                    {
                        icon: "🟨",

                        title: "Tactile guidance",

                        text:
                        "Use tactile indicators where appropriate.",

                        points: 15
                    }

                ]

            },


            mall: {

                name: "Shopping mall",

                score: 45,

                objects: [

                    ["🪧", "Visual signs"],

                    ["🚧", "Display obstacle"],

                    ["🔊", "Announcements"]

                ],

                barriers: [

                    {
                        icon: "🪧",

                        title: "Visual navigation",

                        text:
                        "Finding stores can depend heavily on signs."
                    },

                    {
                        icon: "🚧",

                        title: "Unexpected obstacles",

                        text:
                        "Temporary displays can obstruct pathways."
                    },

                    {
                        icon: "🔊",

                        title: "Limited audio information",

                        text:
                        "Important announcements may not always be accessible."
                    }

                ],

                fixes: [

                    {
                        icon: "🔊",

                        title: "Audio navigation",

                        text:
                        "Offer accessible audio directions.",

                        points: 20
                    },

                    {
                        icon: "🚧",

                        title: "Clear pathways",

                        text:
                        "Keep walking routes free from obstacles.",

                        points: 18
                    },

                    {
                        icon: "📱",

                        title: "Accessible map",

                        text:
                        "Provide an accessible digital map.",

                        points: 15
                    }

                ]

            },


            transport: {

                name: "Public transport",

                score: 40,

                objects: [

                    ["🪧", "Departure board"],

                    ["🚧", "Platform obstacle"],

                    ["📢", "Announcement"]

                ],

                barriers: [

                    {
                        icon: "🪧",

                        title: "Visual departure boards",

                        text:
                        "Important schedule information may only appear visually."
                    },

                    {
                        icon: "🚧",

                        title: "Platform obstacles",

                        text:
                        "Unexpected objects can create navigation difficulties."
                    },

                    {
                        icon: "📢",

                        title: "Unclear announcements",

                        text:
                        "Audio announcements may be difficult to locate or understand."
                    }

                ],

                fixes: [

                    {
                        icon: "🔊",

                        title: "Audio schedules",

                        text:
                        "Provide accessible spoken information.",

                        points: 20
                    },

                    {
                        icon: "🟨",

                        title: "Tactile guidance",

                        text:
                        "Use tactile navigation indicators.",

                        points: 18
                    },

                    {
                        icon: "📱",

                        title: "Accessible journey app",

                        text:
                        "Provide accessible digital journey information.",

                        points: 15
                    }

                ]

            },


            restaurant: {

                name: "Restaurant",

                score: 58,

                objects: [

                    ["📖", "Printed menu"],

                    ["🪑", "Furniture"],

                    ["🪧", "Visual information"]

                ],

                barriers: [

                    {
                        icon: "📖",

                        title: "Inaccessible menu",

                        text:
                        "A printed menu may not be accessible."
                    },

                    {
                        icon: "🪑",

                        title: "Unpredictable furniture",

                        text:
                        "Tables and chairs may create unexpected obstacles."
                    },

                    {
                        icon: "🪧",

                        title: "Visual-only information",

                        text:
                        "Important information may rely entirely on signs."
                    }

                ],

                fixes: [

                    {
                        icon: "🔊",

                        title: "Audio menu",

                        text:
                        "Offer an accessible audio or digital menu.",

                        points: 15
                    },

                    {
                        icon: "🚶",

                        title: "Clear route",

                        text:
                        "Keep pathways clearly navigable.",

                        points: 15
                    },

                    {
                        icon: "📱",

                        title: "Accessible menu",

                        text:
                        "Provide a screen-reader-friendly digital menu.",

                        points: 12
                    }

                ]

            }

        }

    },


    /* =================================================
       SENSORY
    ================================================= */

    sensory: {

        name: "Person with sensory sensitivity",

        environments: {


            school: {

                name: "School",

                score: 48,

                objects: [

                    ["🔊", "Noise"],

                    ["💡", "Lighting"],

                    ["👥", "Crowds"]

                ],

                barriers: [

                    {
                        icon: "🔊",

                        title: "High noise levels",

                        text:
                        "Crowded classrooms and corridors can create overwhelming sound."
                    },

                    {
                        icon: "💡",

                        title: "Harsh lighting",

                        text:
                        "Bright or flickering lighting can be uncomfortable."
                    },

                    {
                        icon: "👥",

                        title: "Crowded spaces",

                        text:
                        "Unexpected crowding can increase sensory overload."
                    }

                ],

                fixes: [

                    {
                        icon: "🔇",

                        title: "Quiet zone",

                        text:
                        "Create a lower-stimulation area.",

                        points: 18
                    },

                    {
                        icon: "💡",

                        title: "Adjust lighting",

                        text:
                        "Use softer and more predictable lighting.",

                        points: 15
                    },

                    {
                        icon: "🚶",

                        title: "Calmer route",

                        text:
                        "Provide a less crowded route.",

                        points: 15
                    }

                ]

            },


            mall: {

                name: "Shopping mall",

                score: 35,

                objects: [

                    ["🔊", "Background noise"],

                    ["💡", "Bright lighting"],

                    ["👥", "Crowds"]

                ],

                barriers: [

                    {
                        icon: "🔊",

                        title: "Constant background noise",

                        text:
                        "Music, announcements and conversations overlap."
                    },

                    {
                        icon: "💡",

                        title: "Bright lighting",

                        text:
                        "Large spaces may use intense artificial lighting."
                    },

                    {
                        icon: "👥",

                        title: "Crowds",

                        text:
                        "High-density areas can become overwhelming."
                    }

                ],

                fixes: [

                    {
                        icon: "🔇",

                        title: "Quiet hours",

                        text:
                        "Provide lower-stimulation periods.",

                        points: 25
                    },

                    {
                        icon: "💡",

                        title: "Softer lighting",

                        text:
                        "Reduce harsh lighting where possible.",

                        points: 15
                    },

                    {
                        icon: "🧘",

                        title: "Calm room",

                        text:
                        "Provide a designated quiet space.",

                        points: 20
                    }

                ]

            },


            transport: {

                name: "Public transport",

                score: 42,

                objects: [

                    ["🔊", "Announcements"],

                    ["👥", "Crowding"],

                    ["⚡", "Unpredictability"]

                ],

                barriers: [

                    {
                        icon: "🔊",

                        title: "Announcements and noise",

                        text:
                        "Multiple sounds can happen simultaneously."
                    },

                    {
                        icon: "👥",

                        title: "Crowding",

                        text:
                        "Limited personal space can increase sensory pressure."
                    },

                    {
                        icon: "⚡",

                        title: "Unpredictability",

                        text:
                        "Delays and sudden changes can be difficult to anticipate."
                    }

                ],

                fixes: [

                    {
                        icon: "🔇",

                        title: "Quiet carriage",

                        text:
                        "Provide lower-noise travel options.",

                        points: 20
                    },

                    {
                        icon: "📱",

                        title: "Live updates",

                        text:
                        "Provide predictable digital updates.",

                        points: 15
                    },

                    {
                        icon: "🧘",

                        title: "Calm waiting area",

                        text:
                        "Provide a quieter waiting space.",

                        points: 15
                    }

                ]

            },


            restaurant: {

                name: "Restaurant",

                score: 44,

                objects: [

                    ["🎵", "Music"],

                    ["💡", "Lighting"],

                    ["👥", "Crowding"]

                ],

                barriers: [

                    {
                        icon: "🎵",

                        title: "Background music",

                        text:
                        "Music adds another layer of sound."
                    },

                    {
                        icon: "💡",

                        title: "Lighting",

                        text:
                        "Bright lighting may be uncomfortable."
                    },

                    {
                        icon: "👥",

                        title: "Crowded seating",

                        text:
                        "Busy spaces can create sensory overload."
                    }

                ],

                fixes: [

                    {
                        icon: "🔇",

                        title: "Quiet seating",

                        text:
                        "Offer a quieter seating area.",

                        points: 18
                    },

                    {
                        icon: "💡",

                        title: "Adjust lighting",

                        text:
                        "Use softer lighting where possible.",

                        points: 15
                    },

                    {
                        icon: "🧘",

                        title: "Low-stimulation area",

                        text:
                        "Create a calmer dining area.",

                        points: 18
                    }

                ]

            }

        }

    },


    /* =================================================
       HEARING
    ================================================= */

    hearing: {

        name: "Deaf / hard of hearing person",

        environments: {


            school: {

                name: "School",

                score: 55,

                objects: [

                    ["🗣️", "Spoken instructions"],

                    ["📢", "Announcements"],

                    ["👥", "Group discussion"]

                ],

                barriers: [

                    {
                        icon: "🗣️",

                        title: "Spoken-only instructions",

                        text:
                        "Important information may be communicated without a visual alternative."
                    },

                    {
                        icon: "📢",

                        title: "Audio announcements",

                        text:
                        "Changes may be announced only through speakers."
                    },

                    {
                        icon: "👥",

                        title: "Group conversations",

                        text:
                        "Following multiple people speaking can be difficult."
                    }

                ],

                fixes: [

                    {
                        icon: "📝",

                        title: "Written instructions",

                        text:
                        "Provide important instructions visually.",

                        points: 15
                    },

                    {
                        icon: "📺",

                        title: "Visual alerts",

                        text:
                        "Add visual alternatives to announcements.",

                        points: 20
                    },

                    {
                        icon: "💬",

                        title: "Live captions",

                        text:
                        "Provide captions for spoken content.",

                        points: 15
                    }

                ]

            },


            mall: {

                name: "Shopping mall",

                score: 50,

                objects: [

                    ["📢", "Announcements"],

                    ["🗣️", "Staff communication"],

                    ["🚨", "Audible alerts"]

                ],

                barriers: [

                    {
                        icon: "📢",

                        title: "Audio announcements",

                        text:
                        "Important updates may not appear visually."
                    },

                    {
                        icon: "🗣️",

                        title: "Communication",

                        text:
                        "Staff interactions may rely entirely on speech."
                    },

                    {
                        icon: "🚨",

                        title: "Audible alerts",

                        text:
                        "Some alerts may lack visual indicators."
                    }

                ],

                fixes: [

                    {
                        icon: "📺",

                        title: "Visual announcements",

                        text:
                        "Display important announcements visually.",

                        points: 18
                    },

                    {
                        icon: "💬",

                        title: "Text communication",

                        text:
                        "Offer written communication options.",

                        points: 15
                    },

                    {
                        icon: "🚨",

                        title: "Visual emergency alerts",

                        text:
                        "Pair audible alerts with visible signals.",

                        points: 20
                    }

                ]

            },


            transport: {

                name: "Public transport",

                score: 43,

                objects: [

                    ["📢", "Audio announcement"],

                    ["🚨", "Emergency alert"],

                    ["🚆", "Train information"]

                ],

                barriers: [

                    {
                        icon: "📢",

                        title: "Audio-only announcements",

                        text:
                        "Platform or route changes may be communicated through speakers."
                    },

                    {
                        icon: "🚨",

                        title: "Audible alerts",

                        text:
                        "Emergency information may lack visual alternatives."
                    },

                    {
                        icon: "🚆",

                        title: "Train information",

                        text:
                        "Important information may not always be displayed clearly."
                    }

                ],

                fixes: [

                    {
                        icon: "📺",

                        title: "Digital displays",

                        text:
                        "Display important travel information.",

                        points: 20
                    },

                    {
                        icon: "🚨",

                        title: "Visual alerts",

                        text:
                        "Pair emergency alerts with visual signals.",

                        points: 20
                    },

                    {
                        icon: "📱",

                        title: "Live travel updates",

                        text:
                        "Provide accessible mobile updates.",

                        points: 15
                    }

                ]

            },


            restaurant: {

                name: "Restaurant",

                score: 60,

                objects: [

                    ["🗣️", "Ordering"],

                    ["📢", "Announcements"],

                    ["👥", "Background conversation"]

                ],

                barriers: [

                    {
                        icon: "🗣️",

                        title: "Speech-dependent ordering",

                        text:
                        "Ordering may rely heavily on verbal communication."
                    },

                    {
                        icon: "📢",

                        title: "Audio announcements",

                        text:
                        "Changes may not be communicated visually."
                    },

                    {
                        icon: "👥",

                        title: "Background conversation",

                        text:
                        "Busy environments can make communication harder."
                    }

                ],

                fixes: [

                    {
                        icon: "📱",

                        title: "Digital ordering",

                        text:
                        "Provide accessible digital ordering.",

                        points: 15
                    },

                    {
                        icon: "📺",

                        title: "Visual information",

                        text:
                        "Display important information visually.",

                        points: 15
                    },

                    {
                        icon: "💬",

                        title: "Written communication",

                        text:
                        "Offer easy written communication.",

                        points: 12
                    }

                ]

            }

        }

    }

};


/* =====================================================
   GO TO EXPERIENCE
===================================================== */

function goToExperience() {

    document
        .getElementById("experience")
        .scrollIntoView({
            behavior: "smooth"
        });

}


/* =====================================================
   SELECT PERSPECTIVE
===================================================== */

function choosePerspective(type, element) {

    selectedPerspective = type;

    document
        .querySelectorAll(".perspective-card")
        .forEach(card => {

            card.classList.remove("selected");

        });

    element.classList.add("selected");

}


/* =====================================================
   SELECT ENVIRONMENT
===================================================== */

function chooseEnvironment(type, element) {

    selectedEnvironment = type;

    document
        .querySelectorAll(".environment-card")
        .forEach(card => {

            card.classList.remove("selected");

        });

    element.classList.add("selected");

}


/* =====================================================
   BEGIN SIMULATION
===================================================== */

function beginSimulation() {


    if (!selectedPerspective) {

        alert(
            "Please choose a perspective first."
        );

        return;

    }


    if (!selectedEnvironment) {

        alert(
            "Please choose an environment first."
        );

        return;

    }


    const data =
        mirrorData[selectedPerspective]
        .environments[selectedEnvironment];


    originalScore = data.score;

    currentScore = data.score;

    appliedFixes = [];


    document
        .getElementById("simulationTitle")
        .textContent = data.name;


    renderScene(data);

    renderBarriers(data);

    renderFixes(data);


    document
        .getElementById("fixCount")
        .textContent = "0";


    document
        .getElementById("finalResult")
        .classList.remove("show");


    document
        .getElementById("simulation")
        .classList.add("show");


    updateScore();


    document
        .getElementById("simulation")
        .scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

}


/* =====================================================
   RENDER ENVIRONMENT
===================================================== */

function renderScene(data) {

    const container =
        document.getElementById("sceneContent");


    container.innerHTML = "";


    data.objects.forEach((object, index) => {


        const div =
            document.createElement("div");


        div.className =
            "scene-object";


        div.id =
            "scene-object-" + index;


        div.innerHTML = `

            <span>
                ${object[0]}
            </span>

            <strong>
                ${object[1]}
            </strong>

        `;


        container.appendChild(div);

    });

}


/* =====================================================
   RENDER BARRIERS
===================================================== */

function renderBarriers(data) {

    const container =
        document.getElementById("barrierGrid");


    container.innerHTML = "";


    data.barriers.forEach((barrier, index) => {


        const card =
            document.createElement("div");


        card.className =
            "barrier-card";


        card.id =
            "barrier-" + index;


        card.innerHTML = `

            <div class="barrier-icon">
                ${barrier.icon}
            </div>

            <h3>
                ${barrier.title}
            </h3>

            <p>
                ${barrier.text}
            </p>

        `;


        container.appendChild(card);

    });

}


/* =====================================================
   RENDER FIXES
===================================================== */

function renderFixes(data) {

    const container =
        document.getElementById("fixGrid");


    container.innerHTML = "";


    data.fixes.forEach((fix, index) => {


        const card =
            document.createElement("div");


        card.className =
            "fix-card";


        card.id =
            "fix-" + index;


        card.onclick = function() {

            applyFix(index);

        };


        card.innerHTML = `

            <div class="fix-icon">
                ${fix.icon}
            </div>

            <h3>
                ${fix.title}
            </h3>

            <p>
                ${fix.text}
            </p>

            <div class="fix-status">
                +${fix.points}% ACCESSIBILITY
            </div>

        `;


        container.appendChild(card);

    });

}


/* =====================================================
   APPLY FIX
===================================================== */

function applyFix(index) {


    if (appliedFixes.includes(index)) {

        return;

    }


    const data =
        mirrorData[selectedPerspective]
        .environments[selectedEnvironment];


    const fix =
        data.fixes[index];


    appliedFixes.push(index);


    currentScore =
        Math.min(
            98,
            currentScore + fix.points
        );


    const card =
        document.getElementById(
            "fix-" + index
        );


    card.classList.add("applied");


    const status =
        card.querySelector(".fix-status");


    status.textContent =
        "✓ APPLIED";


    const sceneObject =
        document.getElementById(
            "scene-object-" + index
        );


    if (sceneObject) {

        sceneObject.classList.add("fixed");

    }


    const barrier =
        document.getElementById(
            "barrier-" + index
        );


    if (barrier) {

        barrier.classList.add("fixed");

    }


    document
        .getElementById("fixCount")
        .textContent =
        appliedFixes.length;


    updateScore();


    checkComplete();

}


/* =====================================================
   UPDATE SCORE
===================================================== */

function updateScore() {


    const score =
        document.getElementById("score");


    const fill =
        document.getElementById("scoreFill");


    animateNumber(
        Number(score.textContent) || 0,
        currentScore,
        score
    );


    fill.style.width =
        currentScore + "%";

}


/* =====================================================
   ANIMATE NUMBER
===================================================== */

function animateNumber(start, end, element) {


    const difference =
        end - start;


    const duration =
        500;


    const startTime =
        performance.now();


    function update(time) {


        const progress =
            Math.min(
                (time - startTime) / duration,
                1
            );


        const value =
            Math.round(
                start + difference * progress
            );


        element.textContent =
            value;


        if (progress < 1) {

            requestAnimationFrame(update);

        }

    }


    requestAnimationFrame(update);

}


/* =====================================================
   CHECK COMPLETION
===================================================== */

function checkComplete() {


    const data =
        mirrorData[selectedPerspective]
        .environments[selectedEnvironment];


    if (
        appliedFixes.length ===
        data.fixes.length
    ) {


        document
            .getElementById("finalTitle")
            .textContent =
            "You changed the environment.";


        document
            .getElementById("finalText")
            .textContent =

            `Accessibility improved from ${originalScore}% to ${currentScore}%. You identified ${appliedFixes.length} barriers and applied a solution to each one.`;



        document
            .getElementById("finalResult")
            .classList.add("show");

    }

}


/* =====================================================
   IMAGE PREVIEW
===================================================== */

function previewImage(event) {


    const file =
        event.target.files[0];


    if (!file) {

        return;

    }


    const preview =
        document.getElementById(
            "imagePreview"
        );


    const analysis =
        document.getElementById(
            "analysisText"
        );


    const reader =
        new FileReader();


    reader.onload =
        function(e) {


            preview.innerHTML = `

                <img
                    src="${e.target.result}"
                    alt="Uploaded environment"
                >

            `;


            analysis.textContent =

                "Image loaded. In the full AI version, computer vision would analyze the image for potential barriers such as stairs, narrow pathways, missing ramps, inaccessible signs and other environmental obstacles.";

        };


    reader.readAsDataURL(file);

}


/* =====================================================
   RESET
===================================================== */

function resetSimulation() {


    selectedPerspective = null;

    selectedEnvironment = null;

    currentScore = 0;

    originalScore = 0;

    appliedFixes = [];


    document
        .querySelectorAll(
            ".perspective-card, .environment-card"
        )
        .forEach(card => {

            card.classList.remove("selected");

        });


    document
        .getElementById("simulation")
        .classList.remove("show");


    document
        .getElementById("finalResult")
        .classList.remove("show");


    document
        .getElementById("score")
        .textContent = "0";


    document
        .getElementById("scoreFill")
        .style.width = "0%";


    goToExperience();

}

/* =====================================================
   PWA INSTALLATION
===================================================== */

if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker
            .register("./sw.js")
            .then(() => {

                console.log(
                    "MIRROR service worker registered."
                );

            })
            .catch(error => {

                console.log(
                    "Service worker registration failed:",
                    error
                );

            });

    });

}


/* =====================================================
   INSTALL APP BUTTON
===================================================== */

let deferredPrompt = null;


window.addEventListener(
    "beforeinstallprompt",
    event => {

        event.preventDefault();

        deferredPrompt = event;

        createInstallButton();

    }
);


function createInstallButton() {

    if (
        document.getElementById(
            "installAppButton"
        )
    ) {

        return;

    }


    const button =
        document.createElement("button");


    button.id =
        "installAppButton";


    button.innerHTML =
        "📱 Install MIRROR";


    button.style.position =
        "fixed";


    button.style.bottom =
        "20px";


    button.style.right =
        "20px";


    button.style.zIndex =
        "9999";


    button.style.padding =
        "14px 20px";


    button.style.border =
        "none";


    button.style.borderRadius =
        "30px";


    button.style.background =
        "#161616";


    button.style.color =
        "white";


    button.style.fontFamily =
        "DM Sans, sans-serif";


    button.style.fontWeight =
        "600";


    button.style.cursor =
        "pointer";


    button.onclick = async () => {


        if (!deferredPrompt) {

            return;

        }


        deferredPrompt.prompt();


        const result =
            await deferredPrompt.userChoice;


        console.log(
            "Installation:",
            result.outcome
        );


        deferredPrompt = null;


        button.remove();

    };


    document.body.appendChild(button);

}


window.addEventListener(
    "appinstalled",
    () => {

        console.log(
            "MIRROR was installed!"
        );

        const button =
            document.getElementById(
                "installAppButton"
            );

        if (button) {

            button.remove();

        }

    }
);