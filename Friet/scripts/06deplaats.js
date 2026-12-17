
// Elke regel bevat x | y | naam | straat.
const gegevens = `
1021|794|'t Blauw Kotje|Kortrijksesteenweg 681
1151|514|'t Friethoekje|Honoré Drubbelstraat
1011|940|'t Friethuisje|Zandvoordestraat 123
991|881|'t Lekkerbekje|Grotesteenweg-Noord 51
1013|516|'t Liefken|Industrieweg
1044|805|'t Pleintje|Zwijnaardsesteenweg 318
1151|504|'t Pleintje|Oostakkerdorp
1042|689|'t Puntzakje|Sint-Veerleplein
1043|812|Anadolu|Zwijnaardsesteenweg 458
1058|724|Bach|Lammerstraat 7
1047|738|Benji's|Sint-Kwintensberg 56;58
1065|630|Bollekesfrituur|Terneuzenlaan
1109|704|BXL|Dendermondsesteenweg
1034|747|Chasse Patat|IJzerlaan 9
1096|688|Dampoort|Pilorijnstraat
1137|541|De 3 zwaantjes|Gentstraat 137
1060|690|De Dulle Friet|Nieuwpoort
1122|615|De Frietfabriek|Sint-Bernadettestraat 191
1016|713|De Frietketel|Papegaaistraat 89
969|687|De Frietschap|Rooigemlaan 185
970|657|De Frietschap|Brugsesteenweg
1288|271|De Frietwinkel|Smishoekstraat
1012|813|De Fritoloog|Voskenslaan 413
1124|740|De Goeie Goeste|Kerkstraat
1053|751|De Gouden Saté|Sint-Pietersplein 28
1047|688|De Lange Friet|Langemunt 37
1029|716|De Papegaai|Stoppelstraat
1024|913|Dorpsfriet|Dorpsstraat 36
1050|785|Emily's|Zwijnaardsesteenweg 153
1140|787|Friet shop Fiki|Brusselsesteenweg 507
1246|414|Friet-Uur9042|Moleneinde 30
1012|728|Frietbar Gent|Martelaarslaan 307
1058|753|Frietcultuur|Kantienberg
1015|577|Friethuisje|Molenstraat 218
1075|721|Frietnes|Lange Violettestraat
1093|770|Frietshop Chen|Ledebergplein 2
1140|743|Frietshop Gentbrugge|Tweekapellenstraat
1150|839|Frietshop Merelbeke Station|Mellestraat 93
1058|724|FrietTime|Lammerstraat
1045|691|Frites Atelier|Groentenmarkt 20
1166|807|Fritstop|Brusselsesteenweg 753
892|569|Frituur 't Kwadraat|Speistraat
1062|593|Frituur 't Meuleke|Meulesteedsesteenweg 269
1038|836|Frituur 't Primeurke|Zwijnaardsesteenweg 708
1013|668|Frituur Artevelde|Wondelgemstraat 34
1057|691|Frituur Bij Sint-Jacobs|Walter De Buckplein
1095|786|Frituur Botermarkt|Hundelgemsesteenweg 10
1105|705|Frituur Cathy|Nijverheidstraat
950|641|Frituur Danny|Brugsesteenweg 328
1050|743|Frituur de Bunch|Sint-Amandstraat 24
1089|749|Frituur De Keizer|Brusselsepoortstraat
985|707|Frituur Einde Were|Einde Were 73
996|716|Frituur Ekkergem|Antonius Triestlaan 45
962|654|Frituur Fantasie Gent 9000|Brugsesteenweg 153
1042|692|Frituur Filip|Pensmarkt 8
976|666|Frituur Fonteintje|Fonteineplein 9A
1042|694|Frituur Frans Hooiaard|Hooiaard 2
1038|549|Frituur Frietkampioen|Vierweegsestraat
1017|693|Frituur Hakuna Patata|Hoogstraat 91
804|764|Frituur Happy Drongen|Deinsesteenweg
1055|770|Frituur HEUVELPOORT|Zwijnaardsesteenweg 1A
1113|706|Frituur La Patata|Heernisplein
1107|728|Frituur Lily|Vlaamsekaai
1046|735|Frituur Louiss|Sint-Kwintensberg 34
1063|752|Frituur Marcel|Ter Platen 4
1052|755|Frituur Oost|Overpoortstraat
1181|624|Frituur Oud Bareeltje|Antwerpsesteenweg 890
1010|555|Frituur Rudy|Botestraat
1116|665|Frituur Sint-Amands|Antwerpsesteenweg 396
1139|737|Frituur Smik & Smak|Emanuel Hielstraat
1100|774|Frituur Snackbar Luc|Langestraat 119
1051|685|Frituur Sympa|Vrijdagmarkt 6
1056|646|Frituur Tolpoort|Tolpoort
1013|621|Frituur Tolpoort|Edmond Van Beverenplein
1128|756|Frituur Vierweegs|Frederik Burvenichstraat 158;158C
1059|691|Frituur Vlasmarkt|Vlasmarkt
1068|702|Frituur Xantyp|Keizer Karelstraat 6
1067|719|Frituur Zuid|Pieter Vanderdoncktdoorgang
1012|688|Golden Friet|Begijnhoflaan 131
1153|590|Het Smulhoekje|Groenstraat
1111|706|La Patata|Heernisplein
904|825|Lina's Friethoek|Loofblommestraat 93
1052|750|Madfries|Sint-Pietersplein
1118|661|Meerakker|Antwerpsesteenweg
1014|768|Mister Friet|Koningin Maria Hendrikaplein 39-40
1044|731|Nederkouter|Sint-Kwintensberg
1146|790|New Frietshop|Schooldreef 3
1042|717|Olé Pistolet|Schouwburgstraat
1116|665|Pitta Can|Antwerpsesteenweg
986|668|Pitta Canan|Bevrijdingslaan 85
1011|628|Pitta Yasmin|Frans van Ryhovelaan 160;160A
1129|756|Pommes Appétit|Frederik Burvenichstraat
1068|619|Snack & Frituur Muide|Muidepoort 101
1103|759|Super Friet|Brusselsesteenweg 376
1058|691|Sympa|Walter De Buckplein
1059|687|Sympa Veggie|Beverhoutplein
1048|702|Tartaar Bar|Heilige-Geeststraat 3
1011|768|Tenderly|Koning Boudewijnstraat 10
1029|548|Uludag|Vierweegsestraat
871|713|Zero Six|Antoon Catriestraat 13
    `;

const svgNS = "http://www.w3.org/2000/svg";
const kaart = document.querySelector("#kaart");
const bolletjes = document.querySelector("#bolletjes");
const basis = { x: 651.5, y: 118, w: 745, h: 910 };
const aanwijzers = new Map();
const markeringen = [];
let beeld = { ...basis };
let gesleept = false;

function maakCirkel(klasse, x, y) {
    const cirkel = document.createElementNS(svgNS, "circle");
    cirkel.setAttribute("class", klasse);
    cirkel.setAttribute("cx", x);
    cirkel.setAttribute("cy", y);
    return cirkel;
}

for (const regel of gegevens.trim().split("\n")) {
    const [x, y, naam, straat] = regel.split("|");
    const label = `${naam} · ${straat}, Gent`;
    const zoekterm = `${naam}, ${straat}, Gent, België`;

    const link = document.createElementNS(svgNS, "a");
    link.setAttribute("class", "frituur");
    link.setAttribute(
        "href",
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(zoekterm)}`
    );
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
    link.setAttribute("aria-label", label);

    const titel = document.createElementNS(svgNS, "title");
    titel.textContent = label;
    const tikvlak = maakCirkel("tikvlak", x, y);
    const bol = maakCirkel("bol", x, y);

    link.append(titel, tikvlak, bol);
    bolletjes.append(link);
    markeringen.push({ x: Number(x), y: Number(y), link, bol, tikvlak });
}

function teken() {
    kaart.setAttribute("viewBox", [beeld.x, beeld.y, beeld.w, beeld.h].join(" "));

    const zoom = basis.w / beeld.w;
    const zichtbareStraal = Math.min(12, 4 + 4 * Math.log2(zoom));
    const tikStraal = Math.min(22, 7 + 7.5 * Math.log2(zoom));
    const eenhedenPerPixel = beeld.w / Math.max(kaart.clientWidth, 1);

    for (const markering of markeringen) {
        markering.bol.setAttribute("r", zichtbareStraal * eenhedenPerPixel);
        markering.tikvlak.setAttribute("r", tikStraal * eenhedenPerPixel);
    }
}

function begrens(waarde, min, max) {
    return Math.max(min, Math.min(max, waarde));
}

function verplaats(van, naar, factor = 1) {
    const kader = kaart.getBoundingClientRect();
    if (!kader.width || !kader.height) return;

    const breedte = begrens(beeld.w / factor, basis.w / 20, basis.w);
    const hoogte = breedte * basis.h / basis.w;
    const x = beeld.x + (van.x - kader.left) * beeld.w / kader.width
        - (naar.x - kader.left) * breedte / kader.width;
    const y = beeld.y + (van.y - kader.top) * beeld.h / kader.height
        - (naar.y - kader.top) * hoogte / kader.height;

    beeld = {
        x: begrens(x, basis.x, basis.x + basis.w - breedte),
        y: begrens(y, basis.y, basis.y + basis.h - hoogte),
        w: breedte,
        h: hoogte
    };

    teken();
}

function positie(event) {
    return { x: event.clientX, y: event.clientY };
}

function midden(a, b) {
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

function afstand(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
}

kaart.addEventListener("wheel", event => {
    event.preventDefault();
    const punt = positie(event);
    const eenheid = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 600 : 1;
    const factor = Math.exp(begrens(-event.deltaY * eenheid * .0025, -.8, .8));
    verplaats(punt, punt, factor);
}, { passive: false });

// Safari kan zoomen op een trackpad als een gesture-event doorgeven.
let vorigeSchaal = 1;

kaart.addEventListener("gesturestart", event => {
    event.preventDefault();
    vorigeSchaal = 1;
}, { passive: false });

kaart.addEventListener("gesturechange", event => {
    event.preventDefault();
    const kader = kaart.getBoundingClientRect();
    const punt = {
        x: Number.isFinite(event.clientX) ? event.clientX : kader.left + kader.width / 2,
        y: Number.isFinite(event.clientY) ? event.clientY : kader.top + kader.height / 2
    };
    verplaats(punt, punt, event.scale / vorigeSchaal);
    vorigeSchaal = event.scale;
}, { passive: false });

kaart.addEventListener("pointerdown", event => {
    if (event.button !== 0 || aanwijzers.size >= 2) return;
    if (!aanwijzers.size) gesleept = false;

    aanwijzers.set(event.pointerId, positie(event));
    if (aanwijzers.size === 2) gesleept = true;
});

kaart.addEventListener("pointermove", event => {
    const vorige = aanwijzers.get(event.pointerId);
    if (!vorige) return;

    const huidige = positie(event);
    const andere = [...aanwijzers.entries()]
        .find(([id]) => id !== event.pointerId)?.[1];

    if (!gesleept && afstand(vorige, huidige) < 6) return;

    gesleept = true;
    if (!kaart.hasPointerCapture(event.pointerId)) {
        kaart.setPointerCapture(event.pointerId);
    }
    kaart.classList.add("slepen");
    aanwijzers.set(event.pointerId, huidige);

    if (andere) {
        const factor = Math.max(afstand(huidige, andere), 1)
            / Math.max(afstand(vorige, andere), 1);
        verplaats(midden(vorige, andere), midden(huidige, andere), factor);
    } else {
        verplaats(vorige, huidige);
    }
});

function stopSlepen(event) {
    aanwijzers.delete(event.pointerId);
    if (!aanwijzers.size) kaart.classList.remove("slepen");
}

window.addEventListener("pointerup", stopSlepen);
window.addEventListener("pointercancel", stopSlepen);

kaart.addEventListener("click", event => {
    if (!event.detail) return;
    if (gesleept) {
        event.preventDefault();
        return;
    }

    // Kies het dichtstbijzijnde bolletje als tikvlakken elkaar overlappen.
    const matrix = kaart.getScreenCTM();
    if (!matrix) return;

    const punt = new DOMPoint(event.clientX, event.clientY)
        .matrixTransform(matrix.inverse());

    let dichtste = null;
    let besteAfstand = Infinity;
    for (const markering of markeringen) {
        const verschil = afstand(punt, markering);
        if (verschil <= markering.tikvlak.r.baseVal.value && verschil < besteAfstand) {
            dichtste = markering;
            besteAfstand = verschil;
        }
    }

    const aangeklikteLink = event.target.closest("a.frituur");
    if (dichtste && dichtste.link !== aangeklikteLink) {
        event.preventDefault();
        window.open(dichtste.link.getAttribute("href"), "_blank", "noopener,noreferrer");
    }
}, true);

new ResizeObserver(teken).observe(kaart);
teken();