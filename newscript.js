// =========================
// MENU TOGGLE
// =========================
const fixedMenu = document.querySelector(".fixed-menu");
const menuBtn = document.querySelector("#menuBtn");

menuBtn.addEventListener("click", () => {
    const isOpen = fixedMenu.style.top === "0%";
    fixedMenu.style.top = isOpen ? "-110%" : "0%";
});

// =========================
// CUSTOM POINTER
// =========================
const pointer = document.querySelector(".pointer");

window.addEventListener("mousemove", (e) => {
    pointer.style.left = e.clientX + "px";
    pointer.style.top = e.clientY + "px";
    pointer.style.transition = "linear 0.1s";
});

// =========================
// HERO VIDEO CURSOR
// =========================
const hero = document.querySelector(".hero");
const box = document.querySelector(".cursor-box");

hero.addEventListener("mousemove", (e) => {
    box.style.left = e.clientX + "px";
    box.style.top = e.clientY + "px";
    box.style.transition = "linear 0.3s";
    box.style.visibility = "visible";

    pointer.style.visibility = "hidden";
});

hero.addEventListener("mouseleave", () => {
    box.style.visibility = "hidden";
    pointer.style.visibility = "visible";
});

// =========================
// HIDE POINTER ON VIDEO
// =========================
const videoShell = document.querySelector(".videoshell");

videoShell.addEventListener("mouseenter", () => {
    pointer.style.visibility = "hidden";
});

videoShell.addEventListener("mouseleave", () => {
    pointer.style.visibility = "visible";
});

// =========================
// IMAGE STACK HOVER
// =========================
const triggers = document.querySelectorAll(".hover-trigger");

triggers.forEach((trigger) => {
    const cards = trigger.querySelectorAll(".stack-card");
    const rotation = [-8, 8, -6, 6];

    trigger.addEventListener("mouseenter", () => {
        cards.forEach((card, index) => {
            card.classList.add("show");
            card.style.transform = `rotate(${rotation[index]}deg)`;
        });
    });

    trigger.addEventListener("mouseleave", () => {
        cards.forEach((card) => {
            card.classList.remove("show");
            card.style.transform = "rotate(0deg)";
        });
    });
});

// =========================
// BOX CURSOR EFFECT
// =========================
const matera = document.querySelector(".box1");
const chance = document.querySelector(".box2");

function showCursorText(text) {
    pointer.textContent = text;

    pointer.style.width = "150px";
    pointer.style.height = "50px";
    pointer.style.padding = "10px";
    pointer.style.background = "blue";
    pointer.style.color = "white";
    pointer.style.fontFamily = "sans-serif";
    pointer.style.fontWeight = "700";
    pointer.style.fontSize = "24px";
    pointer.style.display = "flex";
    pointer.style.alignItems = "center";
    pointer.style.justifyContent = "center";
    pointer.style.borderRadius = "8px";
}

function resetCursor() {
    pointer.textContent = "";

    pointer.style.width = "20px";
    pointer.style.height = "20px";
    pointer.style.padding = "0";
    pointer.style.background = "blue";
    pointer.style.borderRadius = "50%";
}

matera.addEventListener("mouseenter", () => {
    showCursorText("MATERA");
});

matera.addEventListener("mouseleave", () => {
    resetCursor();
});

chance.addEventListener("mouseenter", () => {
    showCursorText("CHANCE");
});

chance.addEventListener("mouseleave", () => {
    resetCursor();
});


// =====================================================
// PROJECT CURSOR
// =====================================================

const projects = document.querySelectorAll(".project");

projects.forEach((project) => {

    project.addEventListener("mouseenter", () => {

        const name = project.dataset.name;

        pointer.textContent = name;

        pointer.style.width = "120px";
        pointer.style.height = "50px";

        pointer.style.borderRadius = "0";

        pointer.style.background = "blue";

        pointer.style.color = "white";

        pointer.style.fontFamily = "Arial, sans-serif";

        pointer.style.fontSize = "14px";

        pointer.style.fontWeight = "700";

        pointer.style.display = "flex";

        pointer.style.alignItems = "center";

        pointer.style.justifyContent = "center";

    });


    project.addEventListener("mouseleave", () => {

        resetCursor();

    });

});


// =====================================================
// SERVICES HOVER
// =====================================================

const serviceItems =
    document.querySelectorAll(".service-item");


serviceItems.forEach((item) => {

    item.addEventListener("mouseenter", () => {

        pointer.style.width = "18px";
        pointer.style.height = "18px";

        pointer.style.borderRadius = "50%";

        pointer.style.background = "blue";

        pointer.textContent = "";

    });

});