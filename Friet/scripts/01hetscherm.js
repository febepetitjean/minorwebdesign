const snacks = `curryworst|curryworst speciaal|lange hamburger|lange hamburger speciaal|viandel|viandel speciaal|boulet|boulet speciaal|sito|mexicano|kipcorn|cervela|cervela speciaal|rode cervela|witte cervela|lookworst|saté|kipsaté|kalkoensaté|ardeense saté|brochette|kipbrochette|zigeunerstick|berenpoot|berenhap|grizzly|mammoet|mammoet speciaal|kaaskroket|garnaalkroket|vleeskroket|goulashkroket|bitterballen|kippenboutjes|kipnuggets|chicken fingers|chicken wings|bicky burger|bicky cheese|bicky chicken|bicky crispy|bicky rib|bicky royal|bicky veggie|hamburger|cheeseburger|kipburger|visburger|ribster|ribburger|loempia|miniloempia|kiploempia|bamischijf|nasischijf|kaassoufflé|lucifer|pikanto|ragoezi|sito stick|taco|krokidel|smulrol|braadworst|boulette|gehaktbal|gehaktstaaf|frikandel|paardenworst|vleessaté|minisaté|kipspies|aardappelkroketten|kaashapjes|mozzarellasticks|ajuinringen|calamares|scampi|fishsticks|mini mexicano|mini curryworst|mini viandel|mini bouletjes|mini loempia's|mini snacks|bittergarnituur|julientje|rombautje|mitraillette`.split('|')
const main = document.querySelector('main'), wall = main.firstElementChild, out = document.querySelector('output'), word = out.lastElementChild
let order = '', timer, anchorPoint, animation
function draw() {
    cancel()
    const frame = document.createDocumentFragment()
    const size = parseFloat(getComputedStyle(wall).fontSize) || 17
    let i = Math.floor(Math.random() * snacks.length)
    for (let y = 0; y < innerHeight + 30; y += size * 1.44) {
        const row = document.createElement('div')
        let chars = 0
        while (chars < (innerWidth + 150) / (size * .42)) {
            const s = document.createElement('span')
            s.textContent = snacks[i++ % snacks.length]
            row.appendChild(s)
            chars += s.textContent.length + 1
        }
        row.style.setProperty('--time', chars * size * .51 / (35 + Math.random() * 40) + 's')
        row.style.animationDelay = -Math.random() * 10 + 's'
        row.innerHTML += row.innerHTML
        frame.appendChild(row)
    }
    wall.replaceChildren(frame)
    if (order) show(order)
}
function show(name, source) {
    order = name
    word.textContent = name
    word.style.fontSize = Math.min(innerHeight * .21, innerWidth * .16) + 'px'
    word.style.fontSize = parseFloat(word.style.fontSize) * Math.min(1, innerWidth * .9 / word.offsetWidth) + 'px'
    out.style.visibility = 'visible'
    main.classList.add('chosen')
    main.setAttribute('aria-label', 'Je bestelling van vandaag is ' + name + '. Tik om opnieuw te kiezen.')
    animation?.cancel()
    if (source) {
        const r = word.getBoundingClientRect()
        const dx = source.left + source.width / 2 - r.left - r.width / 2, dy = source.top + source.height / 2 - r.top - r.height / 2
        animation = word.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + source.height / r.height + ')' }, { transform: 'none' }], { duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 680, easing: 'cubic-bezier(.2,.8,.25,1)' })
    }
}
function cancel() {
    clearTimeout(timer)
    main.classList.remove("hold")
    anchorPoint?.ring?.remove()
    anchorPoint = null
}
function start(x, y, touch) {
    if (order || anchorPoint && Math.hypot(x - anchorPoint.x, y - anchorPoint.y) < (touch ? 14 : 7)) return
    cancel()
    anchorPoint = { x, y, effect: null }
    timer = setTimeout(() => {
        main.classList.add("hold")
        const s = document.elementFromPoint(x, y)
        if (s?.tagName !== 'SPAN') return cancel()
        const rect = s.getBoundingClientRect()
        const ring = document.createElement('div')
        ring.className = 'ring'
        ring.style.left = x + 'px'
        ring.style.top = y + 'px'
        ring.innerHTML = '<svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="22" pathLength="100"/></svg>'
        anchorPoint.ring = ring
        main.appendChild(ring)
        timer = setTimeout(() => { cancel(); show(s.textContent, rect) }, 1250)
    }, 250)
}
let resetting = null
function restart() {
    cancel()
    animation?.cancel()
    order = ''
    out.style.visibility = 'hidden'
    word.textContent = ''
    main.classList.remove('chosen')
    main.setAttribute('aria-label', 'Houd anderhalve seconde stil om te kiezen')
    draw()
}
main.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0) return
    if (order) {
        resetting = e.pointerId
        restart()
        return
    }
    start(e.clientX, e.clientY, e.pointerType !== 'mouse')
}
main.onpointermove = e => {
    if (!e.isPrimary || resetting === e.pointerId || order) return
    if (e.pointerType === 'mouse' || e.buttons) start(e.clientX, e.clientY, e.pointerType !== 'mouse')
}
function release(e) {
    if (resetting === e.pointerId) resetting = null
    if (e.pointerType !== 'mouse' || e.type === 'pointercancel') cancel()
}
window.addEventListener('pointerup', release)
window.addEventListener('pointercancel', release)
main.onpointerleave = cancel
window.onblur = () => { resetting = null; cancel() }
main.oncontextmenu = e => e.preventDefault()
main.onkeydown = e => {
    if (!['Enter', ' '].includes(e.key) || e.repeat) return
    e.preventDefault()
    if (order) restart()
    else start(innerWidth / 2, innerHeight / 2, false)
}
window.onresize = draw
document.onvisibilitychange = cancel
window.onpageshow = e => { if (e.persisted && order) location.reload() }
draw()