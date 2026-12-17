const frames = [
    { center: [184.5, 158], title: "Een hele patat" },
    { center: [185, 415.5], title: "Een patat onder de kraan" },
    { center: [186.5, 689], title: "Een patat wordt in frietjes gesneden" },
    { center: [184.5, 932.5], title: "Rauwe frietjes op een rooster" },
    { center: [175.5, 1200.5], title: "Frietjes tijdens de eerste bakbeurt" },
    { center: [175.5, 1487], title: "Frietjes tijdens de tweede bakbeurt" },
    { center: [192, 1795], title: "Frietjes in een gestreepte puntzak" }
];

const illustration = document.querySelector("#illustration");
const title = document.querySelector("#illustration-title");
let activeFrame = -1;
let scheduled = false;

function update() {
    scheduled = false;

    const distance = document.documentElement.scrollHeight - window.innerHeight;
    const progress = distance > 0
        ? Math.max(0, Math.min(1, window.scrollY / distance))
        : 0;

    const index = Math.round(progress * (frames.length - 1));
    if (index === activeFrame) return;

    const frame = frames[index];
    const [x, y] = frame.center;

    illustration.setAttribute(
        "viewBox",
        `${Math.floor(x - 112)} ${Math.floor(y - 112)} 224 224`
    );
    title.textContent = frame.title;
    activeFrame = index;
}

function scheduleUpdate() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(update);
}

window.addEventListener("scroll", scheduleUpdate, { passive: true });
window.addEventListener("resize", scheduleUpdate);
window.addEventListener("pageshow", scheduleUpdate);

scheduleUpdate();