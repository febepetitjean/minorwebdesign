const main = document.querySelector('main'), prop = document.querySelector('.prop');
const tickets = [...document.querySelectorAll('.bon')];
const small = matchMedia('(max-width: 900px), (pointer: coarse) and (hover: none)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let index = -1, drag = null, flight = null, gone = false;
try { index = Number(localStorage.getItem('ff03-bon') ?? -1) } catch { }
let version = 0, folding = [], ready = false;
let direction = 1;
function arrive(ticket, current) {
    if (reduced.matches || !ticket.animate) return;
    ticket.hidden = true;
    const image = prop.querySelector('img');
    function fly() {
        if (current !== version || !ticket.complete || !image.complete) return;
        ticket.removeEventListener('load', fly);
        image.removeEventListener('load', fly);
        ticket.hidden = false;
        prop.hidden = false;
        const d = direction;
        direction = 1;
        const options = { duration: 1800, fill: 'both' };
        const ball = prop.animate([
            { offset: 0, transform: pose(-d * innerWidth * .78, innerHeight * .09, -d * 330) + ' scale(.8)' },
            { offset: .13, transform: pose(-d * innerWidth * .28, -innerHeight * .085, -d * 135) + ' scale(1.18)' },
            { offset: .245, transform: pose(d * innerWidth * .035, innerHeight * .015, d * 16) + ' scale(1.37,1.15)' },
            { offset: .30, transform: pose(0, 0, 0) + ' scale(1.24)', opacity: 1 },
            { offset: .79, transform: pose(0, 0, 0) + ' scale(1.24)', opacity: 1 },
            { offset: .89, transform: pose(0, 0, -10) + ' scale(1.6,2)', opacity: 0 },
            { offset: 1, transform: pose(0, 0, 0), opacity: 0 }
        ], options);
        const open = ticket.animate([
            { offset: 0, opacity: 0, transform: 'scale(.21,.14)' },
            { offset: .79, opacity: 0, transform: 'rotate(-10deg) scale(.24,.16)' },
            { offset: .88, opacity: 1, transform: 'rotate(5deg) skewY(-6deg) scale(.72,.49)', filter: 'contrast(1.25)' },
            { offset: .955, transform: 'translateX(1.4%) rotate(-1deg) scale(.99,1.015)', filter: 'contrast(1)' },
            { offset: 1, opacity: 1, transform: 'translateX(1.4%)' }
        ], options);
        folding = [ball, open];
        open.onfinish = () => {
            if (current !== version) return;
            prop.hidden = true;
            folding.forEach(a => a.cancel());
            folding = [];
        };
    }
    if (!ticket.complete) ticket.addEventListener('load', fly, { once: true });
    if (!image.complete) image.addEventListener('load', fly, { once: true });
    fly();
}
function render() {
    const current = ++version;
    folding.forEach(a => a.cancel());
    folding = [];
    drag = null;
    if (flight) flight.cancel();
    flight = null;
    gone = false;
    ready = false;
    prop.disabled = true;
    prop.hidden = true;
    prop.style.transform = pose(0, 0, 0);
    tickets.forEach((img, i) => img.hidden = i !== index);
    const ticket = tickets[index];
    if (small.matches) return arrive(ticket, current);
    ticket.hidden = true;
    prop.hidden = false;
    prop.disabled = false;
    ready = true;
}
function recenter() {
    drag = null;
    prop.style.transform = pose(0, 0, 0);
}
function next() {
    index = (index + 1) % tickets.length;
    try { localStorage.setItem('ff03-bon', index) } catch { }
    render();
}
function pose(x, y, r) {
    return 'translate(-50%,-50%) translate(' + x + 'px,' + y + 'px) rotate(' + (r + [0, -22, 27][index]) + 'deg)';
}
function toss(x, y, vx, vy) {
    const speed = Math.hypot(vx, vy);
    if (speed < 0.35) { vx = x; vy = y }
    const distance = Math.hypot(innerWidth, innerHeight) + prop.offsetWidth;
    const scale = distance / Math.hypot(vx, vy);
    const spin = vx < 0 ? -1 : 1;
    direction = spin;
    gone = true;
    flight = prop.animate([0, .25, .5, .75, 1].map(t => ({
        transform: pose(x + t * vx * scale, y + t * vy * scale - 360 * t * (1 - t), x * .09 + spin * 350 * t)
    })), { duration: reduced.matches ? 0 : Math.max(390, 800 - speed * 95), fill: 'forwards' });
    flight.onfinish = () => { if (gone) prop.hidden = true };
}
prop.onpointerdown = e => {
    if (!ready || gone || !e.isPrimary || e.button !== 0) return;
    prop.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, samples: [[e.timeStamp, 0, 0]] };
};
function move(e) {
    if (!drag || drag.id !== e.pointerId) return;
    const x = e.clientX - drag.x, y = e.clientY - drag.y, q = drag.samples;
    q.push([e.timeStamp, x, y]);
    while (q.length > 1 && q[0][0] < e.timeStamp - 110) q.shift();
    prop.style.transform = pose(x, y, x * .09);
    return [x, y];
}
prop.onpointermove = move;
prop.onpointerup = e => {
    if (!drag || drag.id !== e.pointerId) return;
    const [x, y] = move(e), [time, a, b] = drag.samples[0];
    drag = null;
    const dt = Math.max(16, e.timeStamp - time);
    if (Math.hypot(x, y) > 12) toss(x, y, (x - a) / dt, (y - b) / dt);
    else recenter();
};
prop.onlostpointercapture = () => { if (drag) recenter() };
main.onclick = e => {
    if (e.target.closest('nav,.prop')) return;
    if (small.matches || gone) next();
};
document.onkeydown = e => {
    if (e.target.closest('nav') || e.repeat || !['Enter', ' '].includes(e.key)) return;
    e.preventDefault();
    if (small.matches || gone) next();
    else if (ready && !drag) toss(0, 0, 1, -.45);
};
small.addEventListener('change', () => {
    if (small.matches) render();
    else next();
});
next();