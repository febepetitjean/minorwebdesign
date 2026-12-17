(function () {
    var SKEW = -11.5;
    var LAYERS = 4;
    var PITCH = 9.5;
    var LAYER_STEP = 1.9;
    var BASE = 2.4;
    var L = 17.3;
    var T = 2;

    var reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    var pile = document.getElementById("pile");
    var svg = document.getElementById("logo");
    var logoBars = svg.querySelectorAll(".lb");
    var running = [];

    function rnd(a, b) {
        return a + Math.random() * (b - a);
    }

    function dropFrames(fromY, bounce, transform) {
        return [
            { offset: 0, transform: transform(fromY), easing: "cubic-bezier(.55,0,.9,.6)" },
            { offset: .60, transform: transform(0), easing: "cubic-bezier(.2,.7,.4,1)" },
            { offset: .76, transform: transform(-bounce), easing: "cubic-bezier(.6,0,.9,.5)" },
            { offset: .88, transform: transform(0), easing: "cubic-bezier(.2,.7,.4,1)" },
            { offset: .94, transform: transform(-bounce * .26), easing: "cubic-bezier(.6,0,.9,.5)" },
            { offset: 1, transform: transform(0) }
        ];
    }

    function positionNavigation(u, H) {
        var rowGap = Math.max(6 * u, 42);

        var fries = [
            { id: "fry01", x: .15, bottom: 4.8 * u + rowGap, angle: -13 },
            { id: "fry02", x: .38, bottom: 6.5 * u + rowGap, angle: 12 },
            { id: "fry03", x: .62, bottom: 4.5 * u + rowGap, angle: -10 },
            { id: "fry04", x: .85, bottom: 6.1 * u + rowGap, angle: 10 },
            { id: "fry05", x: .25, bottom: 4.8 * u, angle: 10 },
            { id: "fry06", x: .50, bottom: 4.5 * u, angle: -12 },
            { id: "fry07", x: .75, bottom: 5.2 * u, angle: 11 }
        ];

        fries.forEach(function (item) {
            var el = document.getElementById(item.id);

            el.style.left = (item.x * 100) + "%";
            el.style.top = (H - item.bottom - (T / 2) * u) + "px";
            el.style.setProperty("--fry-length", (L * u) + "px");
            el.style.setProperty("--fry-thickness", (T * u) + "px");
            el.style.setProperty("--outline", (.22 * u) + "px");
            el.style.setProperty("--angle", item.angle + "deg");

            if (!reduced) {
                running.push(
                    el.animate(
                        dropFrames(-(H + L * u), .035 * H, function (y) {
                            return "translate(-50%, -50%) translateY(" + y + "px)";
                        }),
                        {
                            duration: 1650,
                            delay: 450,
                            fill: "both"
                        }
                    )
                );
            }
        });
    }

    function play() {
        running.forEach(function (animation) {
            animation.cancel();
        });

        running = [];
        pile.innerHTML = "";

        var W = window.innerWidth;
        var H = window.innerHeight;
        var rect = svg.getBoundingClientRect();
        var s = Math.min(rect.width / 2576, rect.height / 1449);
        var top0 = rect.top + (rect.height - 1449 * s) / 2;
        var u = s * 25.76;

        if (!reduced) {
            var from = -(top0 + 774 * s) / s - 60;

            logoBars.forEach(function (el, k) {
                running.push(
                    el.animate(
                        dropFrames(from, .035 * H / s, function (y) {
                            return "translateY(" + y + "px)";
                        }),
                        {
                            duration: 1500,
                            delay: k * 140,
                            fill: "both"
                        }
                    )
                );
            });
        }

        var perLayer = Math.ceil(W / (PITCH * u)) + 2;
        var n = 0;

        for (var r = 0; r < LAYERS; r++) {
            for (var i = 0; i < perLayer; i++) {
                var sign = ((i + r) % 2 === 0) ? 1 : -1;
                var tilt = sign * rnd(7, 17);

                var x = (
                    i * PITCH +
                    (r % 2 ? PITCH / 2 : 0) -
                    8 +
                    rnd(-1.2, 1.2)
                ) * u;

                var y = (BASE + r * LAYER_STEP + rnd(-.3, .3)) * u;
                var endRot = "rotate(" + (90 + tilt) + "deg) skewX(" + SKEW + "deg)";

                var slot = document.createElement("div");
                slot.className = "slot";
                slot.style.zIndex = n;
                slot.style.left = x + "px";
                slot.style.bottom = y + "px";
                slot.style.width = (L * u) + "px";
                slot.style.height = (T * u) + "px";

                var fry = document.createElement("div");
                fry.className = "b";
                fry.style.width = (T * u) + "px";
                fry.style.height = (L * u) + "px";
                fry.style.left = (((L - T) / 2) * u) + "px";
                fry.style.top = (((T - L) / 2) * u) + "px";
                fry.style.boxShadow = "0 0 0 " + (.22 * u) + "px #EF2F4E";
                fry.style.transform = endRot;

                slot.appendChild(fry);
                pile.appendChild(slot);

                if (!reduced) {
                    var delay = 80 + n * 45 + rnd(0, 120);
                    var duration = 1400 + rnd(0, 300);
                    var start =
                        "rotate(" + rnd(-14, 14).toFixed(1) + "deg) skewX(" + SKEW + "deg)";

                    running.push(
                        slot.animate(
                            dropFrames(
                                -(H + L * u + r * 40),
                                .035 * H,
                                function (positionY) {
                                    return "translateY(" + positionY + "px)";
                                }
                            ),
                            {
                                duration: duration,
                                delay: delay,
                                fill: "both"
                            }
                        )
                    );

                    running.push(
                        fry.animate(
                            [
                                { offset: 0, transform: start },
                                { offset: .30, transform: start, easing: "ease-in-out" },
                                { offset: .60, transform: endRot },
                                { offset: 1, transform: endRot }
                            ],
                            {
                                duration: duration,
                                delay: delay,
                                fill: "both"
                            }
                        )
                    );
                }

                n++;
            }
        }

        positionNavigation(u, H);
    }

    document.querySelector(".replay").addEventListener("click", play);

    var resizeTimer;

    window.addEventListener("resize", function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(play, 250);
    });

    (
        document.fonts && document.fonts.ready
            ? document.fonts.ready
            : Promise.resolve()
    ).then(play);
})();