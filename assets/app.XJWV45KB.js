import {
    a as _i,
    d as ji
} from "./chunk.5TOUWVK3.js";
import {
    d as Vi
} from "./chunk.AHF4LLHY.js";
import {
    d as Wi
} from "./chunk.HPB7NZ2Z.js";
import "./chunk.SO7B44UJ.js";
var So = {
        daily: ji,
        custom: Vi,
        party: Wi
    },
    Ki = "daily",
    Sr = () => So[Ki].getDescentAudio();
(() => {
    "use strict";
    let n = e => document.getElementById(e),
        L = {
            krillion: {
                label: "One in a krillion",
                color: "#ffd166",
                quip: "Nobody else was going to say that."
            },
            deepcut: {
                label: "Deep cut",
                color: "#9d7bff",
                quip: "Seriously obscure. Well played."
            },
            rare: {
                label: "Rare",
                color: "#ff5d6c",
                quip: "Down past where most people stop."
            },
            schooler: {
                label: "Schooler",
                color: "#4da8ff",
                quip: "Deeper than the obvious pick."
            },
            plankton: {
                label: "Plankton",
                color: "#3fbf8a",
                quip: "Correct, but everyone said it."
            },
            tooclever: {
                label: "Too clever",
                color: "#ff9f43",
                quip: "Technically right. Annoyingly right."
            }
        },
        ae = Object.fromEntries(Object.entries(L).map(([e, t]) => [e, t.label])),
        Ae = {
            krillion: 100,
            deepcut: 85,
            rare: 60,
            schooler: 30,
            plankton: 10,
            tooclever: 15
        },
        Eo = e => e >= 100 ? "krillion" : e >= 85 ? "deepcut" : e >= 60 ? "rare" : e >= 30 ? "schooler" : "plankton",
        Lo = {
            krillion: "#ffd166",
            deepcut: "#9d7bff",
            rare: "#ff5252",
            schooler: "#4de3ff",
            plankton: "#8fa3c4",
            tooclever: "#ff9f43"
        },
        To = e => e >= 1e9 ? (e / 1e9).toFixed(e % 1e9 ? 1 : 0) + "B" : e >= 1e6 ? (e / 1e6).toFixed(e % 1e6 ? 1 : 0) + "M" : e >= 1e3 ? (e / 1e3).toFixed(e % 1e3 ? 1 : 0) + "k" : String(e),
        dt = !0;

    function ut(e, t) {
        Object.keys(L).forEach(o => {
            L[o].custom && delete L[o]
        }), Object.keys(ae).forEach(o => {
            L[o].label = t && t[o] && t[o].name || ae[o]
        }), window.__dsTierSet = t ? Object.fromEntries(Object.keys(ae).filter(o => t[o] && (t[o].name || t[o].points)).map(o => [o, { ...t[o].name ? {
                name: t[o].name
            } : {},
            ...t[o].points ? {
                score: t[o].points
            } : {}
        }])) : null, (dt && Array.isArray(e) ? e : []).forEach(o => {
            if (!/^x[1-3]$/.test(o.id)) return;
            let i = pt.includes(o.anim) ? o.anim : "krillion";
            L[o.id] = {
                label: o.name,
                color: o.color,
                points: o.points,
                base: i,
                sprite: wn.includes(o.sprite) || De(o.sprite) ? o.sprite : i,
                keep: !!o.keep,
                custom: !0,
                quip: o.desc || (o.odds ? `A 1 in ${To(o.odds)} find.` : "A rarity made for this dive.")
            }
        }), Re = null, Ve = null, $e = null, V && (V(), V = null), En = null, window.__dsHit = null, window.__dsGlow = null, window.__dsRarGold = null, document.body.classList.remove("rar-tint"), We(), Qi()
    }
    let pt = ["krillion", "deepcut", "rare", "schooler", "plankton"],
        ke = {
            glonk: "Glonk"
        },
        wn = [...pt, ...Object.keys(ke)],
        De = e => typeof e == "string" && /^e:./u.test(e) && e.length <= 30,
        Cn = {};

    function Ji(e) {
        if (Cn[e]) return Cn[e];
        let t = 22,
            o = 132,
            i = document.createElement("canvas");
        i.width = i.height = t;
        let a = i.getContext("2d");
        a.textAlign = "center", a.textBaseline = "middle", a.font = `${t-3}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`, a.fillText(e, t / 2, t / 2 + 1);
        let s = a.getImageData(0, 0, t, t);
        for (let d = 3; d < s.data.length; d += 4) s.data[d] = s.data[d] > 110 ? 255 : 0;
        a.putImageData(s, 0, 0);
        let c = document.createElement("canvas");
        c.width = c.height = o;
        let l = c.getContext("2d");
        return l.imageSmoothingEnabled = !1, l.drawImage(i, 0, 0, o, o), Cn[e] = c.toDataURL("image/png")
    }
    let xn = e => De(e) ? Ji(e.slice(2)) : `/tiers/${e==="krillion"?"krillion-gold":e}.png`,
        Sn = e => !!ke[e] || De(e),
        Mo = [
            ["Sea", "\u{1F419} \u{1F991} \u{1F990} \u{1F99E} \u{1F980} \u{1F421} \u{1F420} \u{1F41F} \u{1F42C} \u{1F433} \u{1F40B} \u{1F988} \u{1F9AD} \u{1F41A} \u{1FAB8} \u{1FABC} \u{1F30A} \u{1F422} \u{1F40A} \u{1F9DC} \u{1F3DD}\uFE0F \u2693 \u{1F6DF} \u{1FAE7}"],
            ["Animals", "\u{1F436} \u{1F431} \u{1F42D} \u{1F439} \u{1F430} \u{1F98A} \u{1F43B} \u{1F43C} \u{1F428} \u{1F42F} \u{1F981} \u{1F42E} \u{1F437} \u{1F438} \u{1F435} \u{1F414} \u{1F427} \u{1F426} \u{1F986} \u{1F989} \u{1F987} \u{1F43A} \u{1F417} \u{1F434} \u{1F984} \u{1F41D} \u{1F41B} \u{1F98B} \u{1F40C} \u{1F41E} \u{1F41C} \u{1F577}\uFE0F \u{1F982} \u{1F40D} \u{1F98E} \u{1F996} \u{1F995} \u{1F418} \u{1F992} \u{1F993} \u{1F994} \u{1F9A5} \u{1F9A6} \u{1F9A9} \u{1F99A} \u{1F409}"],
            ["Faces", "\u{1F600} \u{1F60E} \u{1F913} \u{1F973} \u{1F608} \u{1F47F} \u{1F480} \u2620\uFE0F \u{1F47B} \u{1F47D} \u{1F916} \u{1F383} \u{1F921} \u{1F479} \u{1F631} \u{1F92F} \u{1F976} \u{1F975} \u{1F634} \u{1F920} \u{1F978} \u{1F9D0} \u{1F607} \u{1F911}"],
            ["Food", "\u{1F355} \u{1F354} \u{1F35F} \u{1F32D} \u{1F32E} \u{1F363} \u{1F359} \u{1F369} \u{1F36A} \u{1F382} \u{1F370} \u{1F366} \u{1F36B} \u{1F36C} \u{1F36D} \u{1F34E} \u{1F34C} \u{1F349} \u{1F347} \u{1F353} \u{1F352} \u{1F951} \u{1F336}\uFE0F \u{1F955} \u{1F33D} \u{1F344} \u{1F9C0} \u{1F95A}"],
            ["Things", "\u{1F48E} \u{1F451} \u{1F3C6} \u{1F947} \u{1F381} \u{1F388} \u{1F52E} \u{1F9FF} \u{1FA84} \u{1F5DD}\uFE0F \u{1F4B0} \u{1FA99} \u{1F4E6} \u{1F9F2} \u{1F4A3} \u{1F525} \u26A1 \u{1F308} \u2B50 \u{1F31F} \u2728 \u{1F319} \u2600\uFE0F \u2604\uFE0F \u{1FA90} \u{1F30D} \u2744\uFE0F \u{1F340} \u{1F338} \u{1F335} \u{1F334} \u{1F3B8} \u{1F3AE} \u{1F579}\uFE0F \u{1F3B2} \u{1F9E9} \u{1F680} \u{1F6F8} \u26BD \u{1F3C0}"],
            ["Symbols", "\u2764\uFE0F \u{1F9E1} \u{1F49B} \u{1F49A} \u{1F499} \u{1F49C} \u{1F5A4} \u{1F90D} \u{1F4AF} \u2757 \u2753 \u{1F4A4} \u{1F4A2} \u{1F4A5} \u{1F4AB} \u{1F534} \u{1F7E0} \u{1F7E1} \u{1F7E2} \u{1F535} \u{1F7E3} \u26AB \u26AA \u{1F53A} \u{1F537} \u2660\uFE0F \u2665\uFE0F \u2666\uFE0F \u2663\uFE0F \u{1F3F3}\uFE0F\u200D\u{1F308}"],
            ["Custom", "@glonk"]
        ],
        Qi = () => {
            window.__dsExtra = Object.keys(L).filter(e => L[e].custom).map(e => ({
                id: e,
                name: L[e].label,
                score: L[e].points,
                color: L[e].color,
                sprite: te(e),
                filter: qe(e)
            }))
        };
    window.__dsTierColor = { ...Lo
    };
    let Ui = e => e && L[e] && L[e].base || e;

    function Ao(e) {
        let t = parseInt(String(e).slice(1), 16),
            o = (t >> 16) / 255,
            i = (t >> 8 & 255) / 255,
            a = (t & 255) / 255,
            s = Math.max(o, i, a),
            c = Math.min(o, i, a),
            l = s - c;
        return l ? ((s === o ? (i - a) / l % 6 : s === i ? (a - o) / l + 2 : (o - i) / l + 4) * 60 + 360) % 360 : 0
    }

    function Do(e) {
        let t = parseInt(String(e).slice(1), 16),
            o = ((t >> 16 & 255) * .3 + (t >> 8 & 255) * .59 + (t & 255) * .11) / 255;
        return `sepia(1) saturate(5) hue-rotate(${Math.round(Ao(e)-38)}deg) brightness(${(.75+o*.5).toFixed(2)}) drop-shadow(0 0 6px ${e})`
    }

    function qe(e) {
        let t = L[e];
        return !t || !t.custom || Sn(t.sprite) ? "" : Do(t.color)
    }

    function qo(e) {
        if (Ve && L[Ve]) {
            let f = Ve,
                g = L[f];
            if (Ve = null, g.custom && !g.keep) {
                let h = document.querySelector(".ds-mascot-sprite img"),
                    y = h && h.closest(".ds-mascot");
                $e = f, Ro = !!(y && y.classList.contains("gold")), setTimeout(() => {
                    $e === f && ($e = null, Re = f, We())
                }, 1100)
            } else setTimeout(() => {
                f === "krillion" && (Re = null), We()
            }, 1100)
        }
        let t = p.live ? be() : null,
            o = t ? [...(t.history || []).map((f, g) => ({
                tier: f,
                a: (t.said || [])[g]
            })), ...p.myHit ? [{
                tier: p.myHit.tier,
                a: p.myHit.answer
            }] : []] : M && M.log;
        if (!o) return;
        let i = e.querySelector(".tans");
        if (!i) return;
        let a = i.textContent.replace(/^“|”$/g, "").trim().toLowerCase(),
            s = o.slice().reverse().find(f => String(f.a || "").trim().toLowerCase() === a);
        if (!s || !s.tier || !L[s.tier] || !L[s.tier].custom) return;
        let c = L[s.tier];
        e.style.setProperty("--tc", c.color);
        let l = e.querySelector(".tname");
        l && (l.textContent = c.label.toUpperCase());
        let d = e.querySelector("img.icon");
        d && (d.src.endsWith(te(s.tier)) || (d.src = te(s.tier)), d.style.filter = qe(s.tier));
        let u = e.querySelector(".tsub");
        u && !u.dataset.c && (u.dataset.c = "1", u.textContent = c.quip)
    }
    new MutationObserver(e => e.forEach(t => t.addedNodes.forEach(o => {
        o.nodeType === 1 && (o.classList.contains("ds-landed") && qo(o), o.querySelectorAll && o.querySelectorAll(".ds-landed").forEach(qo))
    }))).observe(document.body, {
        childList: !0,
        subtree: !0
    });
    let V = null,
        En = null,
        Re = null,
        Ve = null,
        $e = null,
        Ro = !1;

    function We() {
        let e = document.querySelector(".ds-mascot-sprite img");
        if (!e) return;
        let t = e.closest(".ds-mascot"),
            o = /gold/.test(e.getAttribute("src") || "") || t && t.classList.contains("gold") || e.dataset.rar;
        $e && !Ro && t && t.classList.contains("gold") && (Re = $e, $e = null);
        let i = Re && L[Re] ? Re : null;
        if (i) {
            let a = te(i);
            e.dataset.rar = "1", e.getAttribute("src") !== a && (e.setAttribute("src", a), t && (t.classList.add("gilding"), setTimeout(() => t.classList.remove("gilding"), 1100))), t && (t.style.getPropertyValue("--rar-c") !== L[i].color && t.style.setProperty("--rar-c", L[i].color), t.classList.contains("rar-on") || t.classList.add("rar-on"));
            let s = () => e.classList.remove("ds-source-pending");
            if (e.complete && e.naturalWidth ? s() : e.addEventListener("load", s, {
                    once: !0
                }), e.style.filter = qe(i), t && t.classList.toggle("rar-own", Sn(L[i].sprite)), window.__dsPokeColor = L[i].color, t) {
                t._glowBack || (t._glowBack = ["--dsm-glow", "--dsm-shadow", "--dsm-color"].map(d => [d, t.style.getPropertyValue(d)]));
                let c = parseInt(L[i].color.slice(1), 16),
                    l = d => `rgba(${c>>16},${c>>8&255},${c&255},${d})`;
                t.style.setProperty("--dsm-color", L[i].color), t.style.setProperty("--dsm-glow", l(.7)), t.style.setProperty("--dsm-shadow", l(.45))
            }
        } else e.dataset.rar && (delete e.dataset.rar, e.style.filter = "", window.__dsPokeColor = "", t && t._glowBack && (t._glowBack.forEach(([a, s]) => s ? t.style.setProperty(a, s) : t.style.removeProperty(a)), t._glowBack = null), t && t.classList.remove("rar-own", "rar-on"), e.setAttribute("src", t && t.classList.contains("gold") ? "/tiers/krillion-gold.png" : "/tiers/krillion.png"), Ce())
    }
    new MutationObserver(() => {
        let e = document.querySelector(".ds-mascot-sprite img");
        if (e && !e._rarObs) {
            e._rarObs = 1, new MutationObserver(We).observe(e, {
                attributes: !0,
                attributeFilter: ["src"]
            });
            let t = e.closest(".ds-mascot");
            t && new MutationObserver(We).observe(t, {
                attributes: !0,
                attributeFilter: ["class"]
            })
        }
    }).observe(document.documentElement, {
        childList: !0,
        subtree: !0
    });

    function Ln(e) {
        V && (V(), V = null), k.opts && M && !p.live && (k.opts.tooclever = !!(M.prompts[M.log.length - 1] || {}).tc), L[e] && L[e].custom && !L[e].keep ? window.__dsRarGold = L[e].color : e === "krillion" && (window.__dsRarGold = null), En = null, Ve = e, window.__dsHit = e, We(), document.body.classList.remove("rar-tint"), window.__dsGlow = null;
        let t = L[e];
        if (!t || !t.custom) return;
        En = e, document.body.classList.add("rar-tint"), document.body.style.setProperty("--rar-c", t.color), window.__dsGlow = t.color + "59";
        let o = "--tier-" + t.base,
            i = document.documentElement,
            a = i.style.getPropertyValue(o);
        i.style.setProperty(o, t.color), V = () => {
            a ? i.style.setProperty(o, a) : i.style.removeProperty(o)
        }
    }
    let Rt = ["no echo. try again", "nothing down there. try again", "the sonar heard nothing. again", "not in these waters. try again"],
        C = {
            get(e, t) {
                try {
                    let o = localStorage.getItem(e);
                    return o === null ? t : o
                } catch {
                    return t
                }
            },
            set(e, t) {
                try {
                    localStorage.setItem(e, t)
                } catch {}
            }
        };

    function r(e, t, o) {
        let i = document.createElement(e);
        return t && (i.className = t), o != null && (i.textContent = o), i
    }
    let ht = null,
        $t = null;
    async function Yi() {
        if (ht === null) try {
            ht = (await (await fetch("/api/config")).json()).turnstile || ""
        } catch {
            ht = ""
        }
        return ht ? ($t || ($t = new Promise((e, t) => {
            let o = document.createElement("script");
            o.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", o.async = !0, o.onload = e, o.onerror = () => {
                $t = null, t(new Error("Couldn't load the human check. Check your connection and try again."))
            }, document.head.appendChild(o)
        })), await $t, new Promise((e, t) => {
            let o = n("tsBox");
            o.hidden = !1, o.textContent = "";
            let i = s => {
                    o.hidden = !0, setTimeout(() => {
                        try {
                            window.turnstile.remove(a)
                        } catch {}
                    }, 0), s()
                },
                a = window.turnstile.render(o, {
                    sitekey: ht,
                    appearance: "interaction-only",
                    theme: "dark",
                    callback: s => i(() => e(s)),
                    "error-callback": () => i(() => t(new Error("The human check failed. Please try again."))),
                    "expired-callback": () => i(() => t(new Error("The human check timed out. Please try again.")))
                })
        })) : ""
    }
    async function A(e, t, o) {
        let i = {
            "x-kd": F()
        };
        if (o) {
            let l = await Yi();
            l && (i["x-human"] = l)
        }
        let a = t ? {
                method: "POST",
                headers: {
                    "content-type": "application/json",
                    ...i
                },
                body: JSON.stringify(t)
            } : {
                headers: i
            },
            s = await fetch(e, a),
            c = null;
        try {
            c = await s.json()
        } catch {}
        if (s.status === 429) {
            let l = new Error(c && c.error && !/^slow down/i.test(c.error) && c.error || "too fast for the sonar. give it a second.");
            throw l.status = 429, l.data = {}, l
        }
        if (!s.ok) {
            let l = new Error(c && c.error || "Something went wrong (" + s.status + ")");
            throw l.status = s.status, l.data = c || {}, l
        }
        return c
    }
    let Tn;
    history.scrollRestoration = "manual";
    let Mn = [],
        re = !1,
        $o, Ne = "",
        Nt = "",
        Pt = !1;

    function I(e, t) {
        let o = n("banner");
        o.textContent = e, o.hidden = !1, o.classList.toggle("info", !!t), o.classList.remove("show", "out"), o.offsetWidth, o.classList.add("show"), clearTimeout(Tn), Tn = setTimeout(() => {
            o.classList.add("out"), Tn = setTimeout(() => {
                o.hidden = !0, o.classList.remove("out")
            }, 300)
        }, 3500)
    }

    function me(e) {
        D.blocked(), I("\u26A0  " + e)
    }
    let se = "\u26A0  Keep it clean, diver. That word isn't allowed here.",
        An = e => {
            try {
                Sr().eventFromGesture(e)
            } catch {}
        },
        D = (() => {
            let e = null,
                t = C.get("krillion.muted", "0") === "1",
                o = () => e || (e = new(window.AudioContext || window.webkitAudioContext));

            function i(s, c, l, d = "square", u = .07, f = null) {
                let g = document.body.classList;
                if (!(t || g.contains("ds-on") && !g.contains("party-live"))) try {
                    let h = o(),
                        y = h.currentTime + c,
                        w = h.createOscillator(),
                        v = h.createGain();
                    w.type = d, w.frequency.setValueAtTime(s, y), f && w.frequency.exponentialRampToValueAtTime(f, y + l), v.gain.setValueAtTime(u, y), v.gain.exponentialRampToValueAtTime(1e-4, y + l), w.connect(v).connect(h.destination), w.start(y), w.stop(y + l + .02)
                } catch {}
            }
            let a = (s, c, l = .09, d) => s.forEach((u, f) => i(u, f * l, l * 1.6, c, d));
            return {
                get muted() {
                    return t
                },
                toggle() {
                    return t = !t, C.set("krillion.muted", t ? "1" : "0"), t
                },
                unlock() {
                    try {
                        t || o().resume()
                    } catch {}
                },
                dive() {
                    i(660, 0, .5, "triangle", .1, 110), i(220, .05, .4, "square", .04, 70)
                },
                count() {
                    i(440, 0, .08, "square", .04)
                },
                go() {
                    i(880, 0, .12, "square", .05)
                },
                tick() {
                    i(1200, 0, .05, "square", .035)
                },
                sink() {
                    i(520, 0, .12, "square", .05, 260)
                },
                echo() {
                    i(300, 0, .25, "sine", .08, 180), i(300, .28, .25, "sine", .03, 180)
                },
                timeout() {
                    a([330, 247, 196], "sawtooth", .12, .05)
                },
                blocked() {
                    a([160, 160], "square", .08, .06)
                },
                podium(s) {
                    if (s === 3) i(196, 0, .35, "triangle", .12), i(98, 0, .3, "square", .04);
                    else if (s === 2) i(262, 0, .35, "triangle", .12), i(330, .12, .35, "triangle", .1), i(131, 0, .3, "square", .04);
                    else if (s === 0)
                        for (let c = 0; c < 18; c++) i(110 + c % 2 * 6, c * .055, .05, "square", .02 + c * .002);
                    else a([523, 659, 784], "square", .11, .05), i(1047, .33, .9, "square", .06), i(784, .33, .9, "triangle", .07), i(523, .33, .9, "triangle", .07), i(262, .33, .9, "sawtooth", .03)
                },
                tier(s) {
                    s >= 100 ? (a([523, 659, 784, 1047, 1319, 1568], "square", .08, .07), setTimeout(() => a([1047, 1319, 1568, 2093], "triangle", .1, .06), 600)) : s >= 85 ? a([440, 554, 659, 880], "square", .08, .06) : s >= 60 ? a([392, 494, 587], "square", .09, .06) : s >= 30 ? a([349, 440], "triangle", .1, .09) : a([294], "triangle", .12, .09)
                },
                finish() {
                    a([262, 330, 392, 523, 392, 523], "triangle", .11, .1)
                }
            }
        })(),
        zi = '<svg viewBox="0 0 12 5" shape-rendering="crispEdges"><path d="M0 1h1v1h1V1h1V0h6v1h2v1h1v1h-1v1H9v1H3V4H2V3H1v1H0z" fill="#0b2238"/></svg>';
    (function() {
        let t = n("fishes");
        for (let o = 0; o < 11; o++) {
            let i = r("div", "fish" + (o % 3 === 2 ? " rev" : ""));
            i.innerHTML = zi;
            let a = o % 4 === 0;
            i.style.top = 6 + Math.random() * 80 + "%", i.style.setProperty("--x", Math.random() * 85 + "%"), i.style.width = (a ? 32 : 20) + "px", i.style.height = (a ? 13 : 8) + "px", i.style.animationDuration = 22 + Math.random() * 30 + "s", i.style.animationDelay = -Math.random() * 40 + "s", i.style.opacity = String(.5 + Math.random() * .4), t.appendChild(i)
        }
    })();
    let ft = 7e3,
        No = 0,
        Po = () => window.innerHeight * (window.innerWidth <= 640 ? .2 : .24),
        Dn = () => Math.max(1.2, window.innerHeight / 450),
        Gi = () => window.innerHeight * .45 - Po(),
        Pe = e => Po() + e * Dn(),
        Xi = e => Math.max(0, e * Dn() - Gi()),
        Zi = [
            [60, "sunlight begins to fade"],
            [200, "the twilight zone begins"],
            [332, "deepest scuba dive on record"],
            [530, "emperor penguins dive this deep"],
            [1e3, "the midnight zone. no light at all"],
            [1500, "sperm whales hunt down here"],
            [2e3, "giant squid territory"],
            [3e3, "beaked whales dive this far"],
            [3800, "the Titanic rests near here"],
            [4e3, "the abyssal plain"],
            [5e3, "anglerfish lanterns"],
            [6e3, "the hadal zone. trench country"],
            [7e3, "deeper than most mountains are tall"]
        ];

    function Ot() {
        let e = n("ruler");
        e.textContent = "";
        let t = Dn(),
            o = ft + 600;
        e.style.height = o * t + "px";
        for (let a = 0; a <= o; a += 50) {
            let s = r("div", "t" + (a === 0 ? " top" : a % 100 ? " minor" : ""));
            s.appendChild(r("span", "", a === 0 ? "0m" : "-" + a + "m")), s.style.top = a * t + "px", e.appendChild(s)
        }
        let i = n("marks");
        i.textContent = "", Zi.filter(([a]) => a <= o).forEach(([a, s], c) => {
            let l = r("div", "mark " + (c % 2 ? "r" : "l"), s);
            l.style.top = Pe(a) + "px", i.appendChild(l)
        })
    }

    function Ke(e, t) {
        let o = n("world"),
            i = n("krill");
        o.classList.toggle("instant", !!t), No = e;
        let a = Xi(e);
        o.style.transform = `translateY(${-a}px)`, i.style.top = Pe(e) - a - 20 + "px", n("shade").style.opacity = String(Math.min(1, e / 7e3) * .7), n("depthLbl").textContent = Math.round(e).toLocaleString() + "m", t && requestAnimationFrame(() => requestAnimationFrame(() => o.classList.remove("instant")))
    }

    function Bt() {
        n("ladder").textContent = "", n("descend").hidden = !0
    }

    function ea(e, t, o, i) {
        let a = n("ladder");
        a.textContent = "";
        let s = ["plankton", "schooler", "rare", "deepcut", "krillion"],
            c = {
                plankton: 10,
                schooler: 30,
                rare: 60,
                deepcut: 85,
                krillion: 100
            };
        s.forEach((d, u) => {
            let f = r("div", "rung");
            f.dataset.tier = d, f.style.top = Pe(e + c[d] * 10) + "px", f.appendChild(r("span", "", `${L[d].label} \xB7 ${c[d]}`)), a.appendChild(f), setTimeout(() => f.classList.add("on"), 80 * u)
        });
        let l = r("div", "tag panel", `\u201C${o}\u201D \u25BC`);
        l.style.top = Pe(e) + "px", a.appendChild(l);
        for (let d = 0; d < 14; d++) {
            let u = r("div", "wbub"),
                f = 3 + Math.random() * 8;
            u.style.width = u.style.height = f + "px", u.style.left = `calc(50% + ${Math.random()*160-80}px)`, u.style.top = Pe(e + (t - e) * (d / 14)) + "px", u.style.setProperty("--dx", Math.random() * 30 - 15 + "px"), u.style.animationDelay = 1.8 * d / 14 + "s", a.appendChild(u)
        }
        requestAnimationFrame(() => requestAnimationFrame(() => l.style.top = Pe(t) + "px")), setTimeout(() => {
            let d = a.querySelector(`.rung[data-tier="${i}"]`);
            d && (d.classList.add("hit"), d.style.color = L[i].color, d.style.top = Pe(t) + "px"), L[i] && (l.style.setProperty("--tc", L[i].color), l.classList.add("landed"))
        }, 1800)
    }
    window.addEventListener("resize", () => {
        Ot(), Ke(No, !0)
    });
    let Je = ["homeCard", "promptCard", "introCard", "createCard", "sharedCard", "resultsCard", "archiveCard", "lbCard", "howCard", "classCard", "codeCard", "accountCard", "partyCard"]; {
        let e = document.createElement("div");
        e.id = "vig", e.setAttribute("aria-hidden", "true"), document.body.appendChild(e)
    }

    function ta() {
        let e = document.body.dataset.card || "";
        return e === "partyCard" ? "multiplayer" : e === "createCard" ? "create" : e === "homeCard" ? "home" : M && (e === "promptCard" || e === "resultsCard" || e === "introCard") ? M.mode === "custom" ? "custom" : M.mode === "daily" ? M.latest ? "daily" : re ? "unlimited" : "archive" : "browse" : e === "archiveCard" ? re ? "unlimited" : "archive" : e === "introCard" || e === "sharedCard" || e === "codeCard" ? "custom" : "browse"
    }

    function na() {
        if (Math.random() >= .1) return;
        let e = Math.random().toString(36).slice(2, 12).padEnd(10, "0"),
            t = () => {
                document.visibilityState === "visible" && fetch("/api/party/here?s=" + e + "&a=" + ta(), {
                    method: "POST",
                    keepalive: !0
                }).catch(() => {})
            };
        setTimeout(t, 5e3 + Math.random() * 1e4), setInterval(t, 12e4), document.addEventListener("visibilitychange", () => {
            document.visibilityState === "visible" && t()
        })
    }

    function qn() {
        document.querySelectorAll(".corner").forEach(e => {
            e.style.top = getComputedStyle(e).top
        }), clearTimeout(k.cornerT), k.cornerT = setTimeout(Oo, 3e3)
    }

    function Oo() {
        clearTimeout(k.cornerT), document.querySelectorAll(".corner").forEach(e => {
            e.style.top = ""
        })
    }

    function Bo() {
        let e = 0;
        return Je.forEach(t => {
            let o = n(t);
            !o || o.hidden || (e++, o.classList.add("ds-leaving"), setTimeout(() => {
                o.classList.remove("ds-leaving"), document.body.dataset.card !== t && (o.hidden = !0)
            }, 330))
        }), e
    }

    function O(e) {
        e !== "resultsCard" && document.body.classList.contains("ds-res") && (document.body.classList.remove("ds-res"), e !== "promptCard" && mt(!1)), Je.forEach(o => {
            let i = n(o);
            i && (i.hidden = o !== e, i.classList.remove("fade-out", "ds-leaving"))
        }), It(e !== "promptCard" && !document.body.classList.contains("ds-on")), document.body.dataset.card = e, requestAnimationFrame(() => {
            let o = n(e),
                i = o && getComputedStyle(o).position === "fixed" ? o.offsetWidth - o.clientWidth : 0;
            document.body.style.setProperty("--sb", i + "px")
        });
        let t = n(e);
        t && (t.dataset.shownAt = String(performance.now())), t && e !== "homeCard" && e !== "promptCard" && (t.classList.remove("rise"), t.offsetWidth, t.classList.add("rise"))
    }

    function mt(e) {
        Rn(e), n("hud").hidden = !e, n("bar").hidden = !e, e || (n("pill").hidden = !0, n("verdict").hidden = !0, Bt())
    }
    let k = {
            root: null,
            mount: null,
            eng: null,
            pill: null,
            pillN: null,
            rej: null,
            dock: null,
            digits: null,
            sweep: null,
            fuse: null,
            next: null,
            nextBtn: null
        },
        _ = () => !!k.eng;

    function oa() {
        if (k.root) return;
        let e = k.root = r("div", "ds-root");
        e.id = "dsRoot", e.hidden = !0, k.mount = r("div", "ds-mount"), k.pill = r("div", "ds-preview-pill ds-px"), k.pill.append("descending \xB7 the clock starts in ", k.pillN = r("b")), k.rej = r("div", "ds-reject"), k.rej.setAttribute("aria-live", "polite"), k.rej.hidden = !0;
        let t = k.dock = r("form", "ds-dock");
        t.autocomplete = "off";
        let o = r("div", "ds-dock-inner"),
            i = r("div", "ds-sonar-wrap"),
            a = r("div", "ds-sonar-scope");
        a.append(k.sweep = r("div", "ds-sweep")), i.append(a, k.digits = r("div", "ds-time-digits"));
        let s = r("div", "ds-input-col"),
            c = r("div", "ds-fuse");
        c.append(k.fuse = r("div", "ds-fuse-fill"));
        let l = n("answer");
        l.classList.add("ds-input"), l.placeholder = "type one answer\u2026", l.setAttribute("enterkeyhint", "send"), k.ad = r("div", "ds-ad", "krillion.ca/create"), k.ad.hidden = !0, s.append(k.ad, l, c);
        let d = r("button", "ds-dive-btn", "DIVE");
        d.type = "submit", d.addEventListener("mousedown", u => u.preventDefault()), o.append(i, s, d), t.append(o), t.addEventListener("submit", u => {
            u.preventDefault(), p.live ? Si(l.value) : Pn(l.value)
        }), l.addEventListener("input", () => {
            if (!k.eng) return;
            let u = l.getBoundingClientRect();
            k.eng.typeFx(u.left + 14 + Math.min(11 * l.value.length, u.width - 28), u.top)
        }), k.next = r("div", "ds-next-wrap"), k.next.hidden = !0, k.nextBtn = r("button", "ds-next-btn"), k.nextBtn.type = "button", k.next.append(k.nextBtn), k.nextBtn.onclick = () => {
            k.next.hidden = !0, n("descend").onclick()
        }, document.addEventListener("keydown", u => {
            if (u.key !== "Enter" || u.repeat || u.ctrlKey || u.altKey || u.metaKey || k.next.hidden || !k.next.isConnected) return;
            let f = u.target;
            f && f !== k.nextBtn && !k.root.contains(f) && f.closest("input, textarea, select, [contenteditable], button, a") || (u.preventDefault(), k.nextBtn.click())
        }), e.append(k.mount, k.pill, k.rej, t, k.next), document.body.prepend(e), new MutationObserver(() => {
            let u = n("feedback").textContent;
            k.rej.hidden = !u, k.rej.textContent = u, k.rej.classList.remove("ds-reject-shake"), k.rej.offsetWidth, u && k.rej.classList.add("ds-reject-shake")
        }).observe(n("feedback"), {
            childList: !0,
            characterData: !0,
            subtree: !0
        })
    }

    function ee(e) {
        if (k.root) {
            if (k.hold) {
                k.pend = e;
                return
            }
            if (k.root.dataset.phase = e, e === "preview" || e === "answering") {
                let t = k.root.querySelector(".ds-dim");
                t && t.classList.remove("on")
            }
            k.pill.hidden = e !== "preview", e !== "answering" ? k.rej.hidden = !0 : k.mount && (k.mount.classList.remove("ds-nudge"), k.mount.offsetWidth, k.mount.classList.add("ds-nudge"))
        }
    }

    function Rn(e) {
        if (oa(), document.body.classList.toggle("ds-on", e), e && k.root.hidden) {
            k.root.dataset.phase = "boot", k.hold = !0, k.pend = "preview";
            let i = () => {
                k.hold && (k.hold = !1, ee(k.pend), Oo())
            };
            requestAnimationFrame(() => requestAnimationFrame(i)), setTimeout(i, 60), document.body.classList.add("ui-in"), clearTimeout(k.uiT), k.uiT = setTimeout(() => document.body.classList.remove("ui-in"), 900)
        }
        let t = e && k.root.hidden;
        if (k.root.hidden = !e, e && t && de.eng) {
            k.root.style.visibility = "hidden", k.revealing = !0;
            let i = 0,
                a = () => {
                    let s = k.root.querySelector(".ds-world");
                    if (++i < 20 && !(s && getComputedStyle(s).transform !== "none")) return requestAnimationFrame(a);
                    k.root.style.visibility = "", k.revealing = !1, It(!1)
                };
            requestAnimationFrame(a), setTimeout(() => {
                k.revealing && (k.root.style.visibility = "", k.revealing = !1, It(!1))
            }, 1200)
        } else e && It(!1);
        let o = k.wantParty ? "party" : M && M.mode === "custom" ? "custom" : "daily";
        e && k.eng && k.kind !== o && (k.eng.destroy(), k.eng = null), e && !k.eng ? (ee("preview"), k.kind = Ki = o, ao(), k.eng = So[o].createDescentEngine(k.mount, k.opts = {
            subline: "rarer answers sink deeper",
            total: M ?.prompts ?.length || 7
        })) : !e && k.eng && (k.eng.destroy(), k.eng = null, k.next.hidden = !0)
    }
    let de = {
        root: null,
        eng: null
    };

    function It(e) {
        if (!(!e && k.revealing))
            if (e && !de.eng) {
                let t = de.root = r("div", "ds-root ds-backdrop");
                t.dataset.phase = "intro", t.setAttribute("aria-hidden", "true");
                let o = r("div", "ds-mount");
                t.append(o), document.body.prepend(t);
                try {
                    de.eng = _i(o, {
                        subline: "",
                        total: 7
                    }), document.body.classList.add("bg-art")
                } catch {
                    t.remove(), de.root = null
                }
            } else !e && de.eng ? (de.eng.destroy(), de.eng = null, de.root.remove(), de.root = null, document.body.classList.remove("bg-art")) : e || document.body.classList.remove("bg-art")
    }
    let Qe = e => ({
            answerText: e.tier ? String(e.a || "") : "",
            tier: e.tier && L[e.tier] ? Ui(e.tier) : null,
            sprite: e.tier && L[e.tier] && (L[e.tier].custom || e.tier === "tooclever") ? te(e.tier) : void 0,
            points: e.score || 0,
            sub: e.tier ? L[e.tier].quip : "the clock beat you to it."
        }),
        te = e => e === "krillion" ? "/tiers/krillion-gold.png" : e === "tooclever" ? /gold/.test((n("krill") || {}).src || "") ? "/tiers/krillion-gold.png" : "/tiers/krillion.png" : L[e] && L[e].custom ? xn(L[e].sprite) : `/tiers/${e}.png`,
        M = null;

    function Ft() {
        let e = n("giveUp");
        e && (e.hidden = !0), M && (clearInterval(M.timer), clearInterval(M.countTimer), clearTimeout(M.nextTimer))
    }
    let $n = e => e && e.mode === "custom" && e.secs != null ? Number(e.secs) : 25,
        ia = e => e.secs === 0 ? "no time limit" : `${e.secs||25} seconds each`;

    function Ht(e) {
        Ne = "", Ft(), D.unlock(), ut(e.mode === "custom" ? e.rarities : [], e.mode === "custom" ? e.tiers : null), M = { ...e,
            round: 0,
            depth: 0,
            points: 0,
            log: [],
            finals: [],
            entry: [],
            timer: 0,
            countTimer: 0,
            nextTimer: 0,
            busy: !1,
            open: !1
        }, document.body.dataset.mode = e.mode || "", ft = e.prompts.length * 10 * Math.max(100, ...e.mode === "custom" && Array.isArray(e.rarities) ? e.rarities.map(o => o.points || 0) : []), Ye(M), Ot(), Ke(0), n("krill").src = "/tiers/krillion.png", Ce(), n("scoreLbl").textContent = "0";
        let t = n("squares");
        t.textContent = "", e.prompts.forEach(() => t.appendChild(r("span", "sq"))), mt(!0), _() ? An("begin") : D.dive(), k.opts && (k.opts.total = e.prompts.length), _() && k.eng.intro(), Nn()
    }

    function Nn() {
        let e = M;
        if (e.round >= e.prompts.length) return Uo();
        let t = e.prompts.length,
            o = e.prompts[e.round];
        if ([...n("squares").children].forEach((a, s) => a.classList.toggle("cur", s === e.round)), n("roundLbl").textContent = `PROMPT ${e.round+1} OF ${t}`, n("promptEyebrow").textContent = `PROMPT ${e.round+1} OF ${t}`, n("promptText").textContent = o.text, k.ad) {
            let a = p.live && e.round === 0;
            k.ad.textContent = a ? "krillion.ca/party" : "krillion.ca/create", k.ad.hidden = !(a || e.mode === "custom" && e.round === 0 && !p.live)
        }
        e.seen = e.round, e.endsAt = $n(e) ? Date.now() + 3 * 800 + $n(e) * 1e3 : 0, Ye(e), n("verdict").hidden = !0, Bt(), O("promptCard"), n("feedback").textContent = "", n("answer").value = "", n("answer").disabled = !0, n("bar").hidden = !0, e.open = !1, e.tries = [], e.lastTry = "";
        let i = 3;
        _() && (k.next.hidden = !0, k.rej.hidden = !0, k.pillN.textContent = i, ee("preview"), k.eng.descendToRound(e.round, o.text, 3 * 800)), n("pillN").textContent = i, n("pill").hidden = !1, D.count(), e.countTimer = setInterval(() => {
            if (i--, i > 0) {
                n("pillN").textContent = i, _() && (k.pillN.textContent = i), D.count();
                return
            }
            clearInterval(e.countTimer), n("pill").hidden = !0, n("bar").hidden = !1, _() && ee("answering"), Io()
        }, 800)
    }

    function Io() {
        let e = M;
        e.open = !0;
        let t = n("answer");
        t.disabled = !1, t.focus({
            preventScroll: !0
        }), D.go();
        let o = $n(e);
        if (!o) {
            n("sonarRing").style.strokeDashoffset = "0", n("timeBar").style.transform = "scaleX(1)", n("timeLbl").textContent = "\u221E", _() && (k.fuse.style.transform = "scaleX(1)", k.digits.textContent = "\u221E", k.eng.setUrgency(0));
            let f = n("giveUp");
            f || (f = r("button", "ds-dive-btn give-up", "PASS"), f.id = "giveUp", f.type = "button", f.addEventListener("mousedown", h => h.preventDefault()));
            let g = (_() && k.root ? k.root : document).querySelector(".ds-dive-btn:not(.give-up)") || n("answer");
            f.previousElementSibling !== g && g.after(f), f.hidden = !1, f.onclick = () => {
                f.hidden = !0, M === e && e.open && Fo(e)
            };
            return
        }
        let i = e.endsAt && e.endsAt > Date.now() ? e.endsAt : Date.now() + o * 1e3,
            a = o + 1,
            s = n("sonarRing"),
            c = n("timeBar"),
            l = n("timeLbl"),
            d = n("sonar"),
            u = () => {
                let f = Math.max(0, i - Date.now()),
                    g = f / (o * 1e3),
                    h = Math.ceil(f / 1e3);
                if (s.style.strokeDashoffset = String(169.6 * (1 - g)), c.style.transform = `scaleX(${g})`, _()) {
                    let y = f <= 3050;
                    k.fuse.style.transform = `scaleX(${g})`, k.digits.textContent = h, k.dock.classList.toggle("hot", y), k.sweep.classList.toggle("hot", y), k.digits.classList.toggle("hot", y), k.eng.setUrgency(1 - g)
                }
                h !== a && (a = h, l.textContent = h, d.classList.toggle("low", h <= 5), h <= 5 && h > 0 && !_() && D.tick()), f <= 0 && (clearInterval(e.timer), Fo(e))
            };
        u(), e.timer = setInterval(u, 50)
    }
    async function Fo(e) {
        let t = n("answer"),
            o = t.value.trim();
        for (t.disabled = !0; e.busy && M === e && e.open;) await new Promise(i => setTimeout(i, 50));
        M !== e || !e.open || (o && !e.tries.includes(o.toLowerCase()) && await Pn(o), M === e && e.open && _o(null, ""))
    }

    function aa() {
        let e = n("answer").getBoundingClientRect();
        for (let t = 0; t < 16; t++) {
            let o = r("div", "bubble"),
                i = 4 + Math.random() * 9;
            o.style.width = o.style.height = i + "px", o.style.left = e.left + Math.random() * e.width + "px", o.style.top = e.top - 4 - Math.random() * 16 + "px", o.style.setProperty("--dx", Math.random() * 40 - 20 + "px"), o.style.animationDelay = Math.random() * .3 + "s", document.body.appendChild(o), setTimeout(() => o.remove(), 1900)
        }
    }
    let Ho = e => String(e || "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, "");

    function Oe(e, t) {
        let o = n("fixTip");
        o || (o = r("div", "fix-tip ds-px"), o.id = "fixTip", o.setAttribute("aria-live", "polite"), document.body.appendChild(o)), o.textContent = "", o.append(r("div", "fix-row", ""), r("div", "fix-sub", "submit again to confirm \xB7 or edit")), o.firstChild.append(r("span", "fix-from", `\u201C${e}\u201D`), " \u2192 ", r("span", "fix-to", `\u201C${t}\u201D`)), o.hidden = !1;
        let i = n("answer").getBoundingClientRect();
        o.style.left = i.left + i.width / 2 + "px", o.style.top = i.top - 14 + "px", clearTimeout(Oe.t), Oe.t = setTimeout(() => {
            o.hidden = !0
        }, 6e3), clearInterval(Oe.w), Oe.w = setInterval(() => {
            let a = n("bar"),
                s = n("answer");
            (o.hidden || a.hidden || s.disabled || s.value !== t) && (o.hidden = !0, clearInterval(Oe.w))
        }, 200), n("answer").addEventListener("input", () => {
            o.hidden = !0
        }, {
            once: !0
        })
    }
    async function Pn(e) {
        n("fixTip") && (n("fixTip").hidden = !0);
        let t = M,
            o = e.trim();
        if (!t || !t.open || t.busy || !o) return;
        let i = o.toLowerCase();
        if (t.tries.includes(i)) {
            n("feedback").textContent = `"${o}": already tried that one`;
            return
        }
        t.busy = !0, _() ? k.eng.submitFx(n("answer").getBoundingClientRect()) : D.sink();
        let a;
        try {
            let c = t.prompts[t.round],
                l = new URLSearchParams({
                    p: c.id,
                    a: o
                });
            t.mode === "daily" && l.set("date", t.date), a = await A((t.mode === "daily" ? "/api/check?" : `/api/dives/${t.diveId}/check?`) + l)
        } catch (c) {
            a = {
                error: c.message,
                status: c.status
            }
        }
        if (t.busy = !1, M !== t || !t.open) return;
        let s = n("answer");
        if (a.error) {
            n("feedback").textContent = a.status === 429 ? a.error : "sonar glitch. try again";
            return
        }
        if (a.blocked) {
            D.blocked(), I(se), s.value = "", s.classList.remove("shake"), s.offsetWidth, s.classList.add("shake");
            return
        }
        if (!a.score && a.suggest && Ho(a.suggest) !== Ho(o)) {
            s.value = a.suggest, n("feedback").textContent = "", Oe(o, a.suggest), s.focus({
                preventScroll: !0
            }), s.setSelectionRange(s.value.length, s.value.length);
            return
        }
        if (!a.score) {
            t.tries.push(i), t.lastTry = o, _() ? k.eng.rejectFx() : (D.echo(), aa()), n("feedback").textContent = `"${o}": ${Rt[Math.floor(Math.random()*Rt.length)]}`, s.select();
            return
        }
        _o(a, o)
    }

    function _o(e, t) {
        let o = M;
        if (!o.open) return;
        o.open = !1; {
            let d = n("giveUp");
            d && (d.hidden = !0)
        }
        clearInterval(o.timer), n("answer").disabled = !0, _() && (k.eng.setUrgency(0), k.dock.classList.remove("hot"));
        let i = e ? Math.max(0, Math.min(100, Number(e.score) || 0)) : 0,
            a = e && L[e.tier] ? e.tier : null,
            s = o.depth;
        o.points += i, o.depth += i * 10, o.finals.push(i ? t : ""), (o.entry = o.entry || []).push(va()), (o.away = o.away || []).push(ba()), queueMicrotask(() => Ye(o)), o.log.push({
            q: o.prompts[o.round].text,
            a: i ? e.answer || t : o.lastTry ? `"${o.lastTry}"` : "\u2014",
            score: i,
            tier: a
        });
        let c = n("squares").children[o.round];
        c.classList.remove("cur"), c.style.background = a ? L[a].color : "#33465f", n("bar").hidden = !0, n("promptCard").hidden = !0, o.round++;
        let l = () => {
            if (M !== o) return;
            n("scoreLbl").textContent = o.points;
            let d = n("verdict"),
                u = n("vImg");
            a ? (u.hidden = !1, u.src = te(a)) : u.hidden = !0, n("vTier").textContent = a ? e.label || L[a].label : "Out of time", n("vTier").style.color = a ? L[a].color : "#ff9f43", n("vWord").textContent = a ? `\u201C${e.answer||t}\u201D` : o.lastTry ? `last try: \u201C${o.lastTry}\u201D` : "", d.style.setProperty("--tc", a ? L[a].color : "#ff9f43"), n("vPts").textContent = "+0 PTS";
            let f = performance.now(),
                g = y => {
                    let w = Math.min(1, (y - f - 350) / 600);
                    n("vPts").textContent = `+${Math.round(i*Math.max(0,w))} PTS`, w < 1 && M === o && requestAnimationFrame(g)
                };
            requestAnimationFrame(g), n("vSink").textContent = i ? `sink ${(i*10).toLocaleString()}m` : "stayed put", n("vQuip").textContent = a ? e.quip || L[a].quip : "The clock ran dry.", n("vAns").textContent = "", d.hidden = !1;
            let h = n("krill").getBoundingClientRect().bottom;
            d.style.top = Math.max(70, Math.min(h + 30, window.innerHeight - 96 - d.offsetHeight)) + "px", d.classList.remove("pop"), d.offsetWidth, d.classList.add("pop"), n("descend").textContent = o.round >= o.prompts.length ? "Surface \u25B2" : "Descend \u25BC", n("descend").hidden = !1, n("descend").focus()
        };
        if (_()) {
            ee("feedback"), k.rej.hidden = !0;
            let d = o.log[o.log.length - 1];
            Ln(d.tier), k.eng.plunge({ ...Qe(d),
                answerText: a ? e.answer || t : o.lastTry || "",
                newScore: o.points,
                sub: a ? e.quip || L[a].quip : o.lastTry ? "never made it onto the reef." : "the clock beat you to it."
            }, () => {
                V && (V(), V = null), M === o && (l(), k.nextBtn.textContent = o.round >= o.prompts.length ? "SURFACE \u25B2" : "DESCEND \u25BC", k.next.hidden = !1, k.nextBtn.focus())
            });
            return
        }
        if (!e) return D.timeout(), l();
        ea(s, o.depth, e.answer || t, a), Ke(o.depth), o.nextTimer = setTimeout(() => {
            i >= 100 ? (ra(), o.nextTimer = setTimeout(l, 3e3)) : (D.tier(i), l())
        }, 1850)
    }
    n("descend").onclick = () => {
        let e = M;
        !e || e.open || n("descend").hidden || (e.round < e.prompts.length && (_() ? An("descend") : D.dive()), n("descend").hidden = !0, Nn())
    }, (() => {
        let e = n("krill"),
            t = [];
        e.addEventListener("pointerdown", o => {
            let i = e.src.includes("gold");
            for (let s = 0; s < 10; s++) {
                let c = r("div", "poke"),
                    l = Math.random() * Math.PI * 2,
                    d = 20 + Math.random() * 40;
                c.style.left = o.clientX + "px", c.style.top = o.clientY + "px", c.style.background = i ? "#ffd166" : s % 2 ? "#ff3d6e" : "#ffb3c6", c.style.setProperty("--x", Math.cos(l) * d + "px"), c.style.setProperty("--y", Math.sin(l) * d + "px"), document.body.appendChild(c), setTimeout(() => c.remove(), 650)
            }
            let a = performance.now();
            if (t = t.filter(s => a - s < 1500), t.push(a), e.classList.remove("boop"), e.offsetWidth, e.classList.add("boop"), t.length >= 3) {
                let s = e.getBoundingClientRect(),
                    [c = 0, l = 0] = (e.style.translate || "0 0").split(" ").map(parseFloat),
                    d = s.left - c,
                    u = s.top - l,
                    f = 30 + Math.random() * (innerWidth - 100),
                    g = 70 + Math.random() * (innerHeight - 140);
                e.style.translate = `${f-d}px ${g-u}px`, clearTimeout(e._back), e._back = setTimeout(() => e.style.translate = "0 0", 2200)
            }
        })
    })();

    function ra() {
        D.tier(100);
        let e = n("krillionFx");
        e.textContent = "", e.appendChild(r("div", "flash"));
        let t = r("div", "big"),
            o = r("img");
        o.src = "/tiers/krillion-gold.png", o.alt = "", n("krill").src = "/tiers/krillion-gold.png", t.appendChild(o), t.appendChild(r("h3", "", "One in a krillion")), e.appendChild(t);
        for (let i = 0; i < 40; i++) {
            let a = r("div", "spark"),
                s = Math.random() * Math.PI * 2,
                c = 160 + Math.random() * 380;
            a.style.setProperty("--x", Math.cos(s) * c + "px"), a.style.setProperty("--y", Math.sin(s) * c + "px"), i % 3 === 0 && (a.style.background = "#ff5d8f"), i % 5 === 0 && (a.style.background = "#4de3ff"), a.style.animationDelay = Math.random() * .25 + "s", e.appendChild(a)
        }
        n("verdict").hidden = !0, e.hidden = !1, setTimeout(() => {
            e.hidden = !0, e.textContent = ""
        }, 3100)
    }
    let sa = {
            krillion: "\u{1F7E8}",
            deepcut: "\u{1F7EA}",
            rare: "\u{1F7E5}",
            schooler: "\u{1F7E6}",
            plankton: "\u{1F7E9}"
        },
        la = [
            ["plankton", 0, 150, "Plankton. Plenty of ocean left down there."],
            ["schooler", 151, 250, "Schooler. Swimming with the school."],
            ["rare", 251, 350, "Rare. Below the thermocline. Nice."],
            ["deepcut", 351, 449, "Deep cut. Seriously deep dive."],
            ["krillion", 450, 1 / 0, "One in a krillion. Trench dweller. Absurd."]
        ],
        ca = "http://www.w3.org/2000/svg";

    function ne(e, t, o) {
        let i = document.createElementNS(ca, e);
        for (let [a, s] of Object.entries(t)) i.setAttribute(a, s);
        return o && o.appendChild(i), i
    }
    let Ue = 0;

    function da(e, t) {
        let o = t / 7,
            i = -1;
        return la.map(([a, s, c, l]) => {
            let d = i + 1,
                u = c === 1 / 0 ? 1 / 0 : Math.max(d, Math.round(c * o));
            return i = u, [a, d, u, l]
        })
    }

    function On(e, t, o, i = 700) {
        let a = n("dist");
        a.textContent = "", n("distBox").classList.remove("loading");
        let s = 450,
            c = 130,
            l = 112,
            d = e.map((m, E) => {
                let x = 0,
                    S = 0;
                for (let T = -8; T <= 8; T++) {
                    let q = e[E + T];
                    if (q != null) {
                        let P = Math.exp(-(T * T) / 18);
                        x += q * P, S += P
                    }
                }
                return x / S
            }),
            u = Math.max(...d, 1e-4),
            f = m => m / (e.length - 1) * s,
            g = m => l - m / u * (l - 14),
            h = `M0 ${l}`;
        d.forEach((m, E) => h += ` L${f(E).toFixed(1)} ${g(m).toFixed(1)}`), ne("path", {
            d: h + ` L${s} ${l} Z`,
            fill: "rgba(77,227,255,.1)"
        }, a), ne("path", {
            d: h.replace(`M0 ${l} L`, "M"),
            fill: "none",
            stroke: "#4de3ff",
            "stroke-width": 2
        }, a), ne("line", {
            x1: 0,
            x2: s,
            y1: l,
            y2: l,
            stroke: "#22324a",
            "stroke-width": 2
        }, a);
        let y = Math.min(e.length - 1, Math.floor(t / i * (e.length - 1))),
            w = g(d[y]);
        ne("line", {
            x1: f(y),
            x2: f(y),
            y1: w,
            y2: l,
            stroke: "#ff5d8f",
            "stroke-width": 2
        }, a), ne("rect", {
            x: f(y) - 4,
            y: w - 4,
            width: 8,
            height: 8,
            fill: "#ff5d8f"
        }, a);
        let v = ne("text", {
            x: Math.min(s - 24, Math.max(4, f(y) - 12)),
            y: c - 2,
            fill: "#ff5d8f",
            "font-size": 14,
            "font-family": "VT323, monospace"
        }, a);
        v.textContent = "YOU";
        let b = n("distAxis");
        b.textContent = "";
        for (let m = 0; m <= 7; m++) b.appendChild(r("span", "", String(Math.round(i * m / 7))))
    }

    function ua(e) {
        let t = n("diveLog");
        t.textContent = "";
        let o = 450,
            i = 16,
            a = 220,
            s = 34,
            c = e.length,
            l = Math.max(100, ...e.map(g => g.score || 0)),
            d = l > 100 ? 50 : 25,
            u = [];
        [...Array(Math.floor(l / d) + 1).keys()].map(g => g * d).forEach(g => {
            let h = i + g / l * (a - i);
            ne("line", {
                x1: s,
                x2: o,
                y1: h,
                y2: h,
                stroke: "#16243a",
                "stroke-dasharray": "2 6"
            }, t);
            let y = ne("text", {
                x: 0,
                y: h + 4,
                fill: "#4f6784",
                "font-size": 12,
                "font-family": "VT323, monospace"
            }, t);
            y.textContent = g ? "-" + g : "0"
        }), e.forEach((g, h) => {
            let y = s + (h + .5) / c * (o - s),
                w = i + g.score / l * (a - i),
                v = ne("text", {
                    x: y - 3,
                    y: a + 30,
                    fill: "#4f6784",
                    "font-size": 13,
                    "font-family": "VT323, monospace"
                }, t);
            if (v.textContent = String(h + 1), !g.tier) {
                ne("circle", {
                    cx: y,
                    cy: i,
                    r: 3,
                    fill: "none",
                    stroke: "#3a4f6c",
                    "stroke-width": 1.5
                }, t);
                return
            }
            let b = ne("line", {
                    x1: y,
                    x2: y,
                    y1: i,
                    y2: i,
                    stroke: L[g.tier].color,
                    "stroke-width": 1.5,
                    opacity: .7
                }, t),
                m = ne("image", {
                    href: te(g.tier),
                    x: y - 11,
                    y: i - 11,
                    width: 22,
                    height: 22
                }, t);
            L[g.tier].custom && (m.style.filter = qe(g.tier)), u.push(E => {
                let x = E + 150 + h * 140,
                    S = 600 + (w - i) * 2,
                    T = q => {
                        let P = Math.min(1, Math.max(0, (q - x) / S)),
                            H = 1 - Math.pow(1 - P, 3),
                            R = i + (w - i) * H;
                        b.setAttribute("y2", R), m.setAttribute("y", R - 11), P < 1 && b.isConnected && requestAnimationFrame(T)
                    };
                requestAnimationFrame(T)
            })
        });
        let f = new IntersectionObserver(g => {
            if (!g.some(y => y.isIntersecting)) return;
            f.disconnect();
            let h = () => {
                let y = n("resultsCard");
                if (y && y.classList.contains("res-wait")) return setTimeout(h, 100);
                let w = performance.now() + 350;
                u.forEach(v => v(w))
            };
            h()
        }, {
            threshold: .4
        });
        f.observe(t)
    }
    document.addEventListener("click", e => {
        let t = n("resultsCard");
        if (!t || e.target !== t) return;
        let o = document.querySelector(".ds-mascot");
        if (!o) return;
        let i = o.getBoundingClientRect();
        e.clientX >= i.left && e.clientX <= i.right && e.clientY >= i.top && e.clientY <= i.bottom && o.click()
    });

    function pa(e, t, o) {
        let i = ["plankton", "schooler", "rare", "deepcut", "krillion"],
            a = (o || []).reduce((l, d) => {
                if (!d.tier || !L[d.tier]) return l;
                let u = L[d.tier].custom ? Eo(L[d.tier].points) : d.tier;
                return i.indexOf(u) > i.indexOf(l) ? u : l
            }, null),
            s = n("bearing");
        s.textContent = "";
        let c = new Set((o || []).map(l => l.tier));
        da(e, t).forEach(([l, d, u, f]) => {
            let g = u === 1 / 0 ? d + "+" : `${d}-${u}`,
                h = Object.keys(L).filter(E => L[E].custom && Eo(L[E].points) === l),
                y = l === a && (c.has(l) || !h.some(E => c.has(E))),
                w = r("div", y ? "on" : ""),
                v = r("img");
            v.src = te(l), v.alt = "";
            let b = r("b", "", g);
            b.style.color = L[l].color;
            let m = L[l].label && L[l].label !== ae[l] ? L[l].label : "";
            w.append(v, b, r("span", "", m ? /[.!?]$/.test(m) ? m : m + "." : f)), s.appendChild(w), h.forEach(E => {
                let x = L[E],
                    S = r("div", l === a && c.has(E) ? "on" : ""),
                    T = r("img");
                T.src = te(E), T.alt = "", T.style.filter = qe(E);
                let q = r("b", "", g);
                q.style.color = x.color, S.append(T, q, r("span", "", x.label + ".")), s.appendChild(S)
            })
        })
    }

    function Bn(e, t, o, i) {
        let a = n("resLog");
        a.textContent = "", e.log.forEach((s, c) => {
            let l = t ? t[c] : null,
                d = r("div", "round"),
                u = r("button", "head");
            if (u.type = "button", u.appendChild(r("span", "num", String(c + 1))), s.tier) {
                let h = r("img");
                h.src = te(s.tier), h.alt = "", h.style.filter = qe(s.tier), u.appendChild(h)
            } else u.appendChild(r("span", "ring"));
            let f = r("span");
            if (f.style.flex = "1 1 auto", f.style.minWidth = "0", f.appendChild(r("span", "qt", s.q)), f.appendChild(r("span", "an", s.a)), l && l.count != null) {
                let h = r("span", "popc"),
                    y = r("b", "", l.count.toLocaleString());
                h.append(y, document.createTextNode(l.count === 1 ? " other player chose this" : " other players chose this")), f.appendChild(h)
            } else !t && s.tier && f.appendChild(r("span", "popc dim", "counting picks\u2026"));
            u.appendChild(f);
            let g = r("span", "sc", (s.score || 0) + (o || i ? "  +" : ""));
            if (g.style.flex = "0 0 auto", s.tier && (g.style.color = L[s.tier].color), u.appendChild(g), d.appendChild(u), o || i && i[c]) {
                let h = null;
                u.onclick = () => {
                    if (h) {
                        h.remove(), h = null;
                        return
                    }
                    h = o ? fa(o, e.prompts[c].id) : ha(i[c]), d.appendChild(h)
                }
            }
            a.appendChild(d)
        })
    }

    function ha(e) {
        let t = r("div", "browse"),
            o = r("div", "chips"),
            i = r("div", "ans-list"),
            a = r("input", "field");
        a.placeholder = "Search all answers\u2026", a.maxLength = 60, t.append(o, a, i);
        let s = "",
            c = e.slice().sort((d, u) => u.score - d.score || u.chose - d.chose || d.answer.localeCompare(u.answer)),
            l = () => {
                i.textContent = "";
                let d = a.value.trim().toLowerCase(),
                    u = c.filter(f => (!s || f.tier === s) && (!d || f.answer.toLowerCase().includes(d)));
                u.forEach(f => {
                    let g = r("div"),
                        h = r("img");
                    h.src = te(f.tier), h.alt = "", h.style.filter = qe(f.tier);
                    let y = r("span", "", f.answer);
                    y.appendChild(r("small", "", f.chose ? `${f.chose.toLocaleString()} diver${f.chose===1?"":"s"} chose this` : "nobody yet"));
                    let w = r("i", "", "+" + f.score);
                    w.style.color = L[f.tier] ?.color || "", g.append(h, y, w), i.appendChild(g)
                }), u.length || i.appendChild(r("div", "small nomatch", "No answers match."))
            };
        return [
            ["", "All", e.length], ...["plankton", "tooclever", "schooler", "rare", "deepcut", "krillion", ...Object.keys(L).filter(d => L[d].custom).sort((d, u) => L[d].points - L[u].points)].map(d => [d, L[d].label.replace("One in a krillion", "Krillion"), e.filter(u => u.tier === d).length])
        ].forEach(([d, u, f]) => {
            if (d && !f) return;
            let g = r("button", "chip" + (d === s ? " on" : ""), `${u} ${f}`);
            g.type = "button", d && (g.style.color = L[d].color), g.onclick = () => {
                s = d, [...o.children].forEach(h => h.classList.toggle("on", h === g)), l()
            }, o.appendChild(g)
        }), a.oninput = l, l(), t
    }

    function fa(e, t) {
        let o = r("div", "browse"),
            i = r("div", "chips"),
            a = r("input", "field");
        a.placeholder = "Search all answers\u2026", a.maxLength = 60;
        let s = r("div", "ans-list"),
            c = r("button", "more", "Load more");
        c.type = "button", c.hidden = !0, o.append(i, a, s, c);
        let l = "",
            d = 0,
            u = "",
            f = 0,
            g = 0;
        async function h(y) {
            y && (d = 0, s.textContent = "");
            let w = ++g,
                v = new URLSearchParams({
                    run: e,
                    p: t,
                    offset: String(d)
                });
            l && v.set("tier", l), u && v.set("q", u);
            let b;
            try {
                b = await A("/api/reveal?" + v)
            } catch (m) {
                s.textContent = m.message;
                return
            }
            w === g && (i.children.length || [
                ["", "All", b.counts.all], ...Object.keys(L).map(m => [m, L[m].label.replace("One in a krillion", "Krillion"), b.counts[m] || 0])
            ].forEach(([m, E, x]) => {
                if (m === "tooclever" && !x) return;
                let S = r("button", "chip" + (m === l ? " on" : ""), `${E} ${x.toLocaleString()}`);
                S.type = "button", m && (S.style.color = L[m].color), S.onclick = () => {
                    l = m, [...i.children].forEach(T => T.classList.toggle("on", T === S)), h(!0)
                }, i.appendChild(S)
            }), b.items.forEach(m => {
                if (m.quip === "") return;
                let E = r("div"),
                    x = r("img");
                x.src = te(m.tier), x.alt = "";
                let S = r("span", "", m.answer);
                m.quip && S.appendChild(r("small", "", m.quip));
                let T = r("i", "", "+" + m.score);
                T.style.color = L[m.tier] ?.color || "", E.append(x, S, T), s.appendChild(E)
            }), d += b.items.length, c.hidden = d >= b.total, b.total || s.appendChild(r("div", "small nomatch", "No answers match.")))
        }
        return c.onclick = () => h(!1), a.oninput = () => {
            clearTimeout(f), f = setTimeout(() => {
                u = a.value.trim(), h(!0)
            }, 250)
        }, h(!0), o
    }

    function ma(e, t, o) {
        let i = {};
        try {
            i = JSON.parse(C.get("krillion.log", "{}")) || {}
        } catch {}
        if (o && !(e in i) && (i[e] = t, C.set("krillion.log", JSON.stringify(i))), !o) {
            let u = {};
            try {
                u = JSON.parse(C.get("krillion.archlog", "{}")) || {}
            } catch {}
            u[e] = Math.max(t, u[e] || 0), C.set("krillion.archlog", JSON.stringify(u))
        }
        let a = Object.values(i),
            s = 0;
        for (let u = new Date(e + "T12:00:00Z"); u.toISOString().slice(0, 10) in i; u.setUTCDate(u.getUTCDate() - 1)) s++;
        let c = a.length ? Math.max(...a) : 0,
            l = a.length ? Math.round(a.reduce((u, f) => u + f, 0) / a.length) : 0,
            d = n("logbook");
        d.textContent = "", [
            ["STREAK", s],
            ["PLAYED", a.length],
            ["AVG", l],
            ["BEST", c]
        ].forEach(([u, f], g) => {
            g && d.appendChild(document.createTextNode("  \xB7  ")), d.appendChild(document.createTextNode(u + " ")), d.appendChild(r("b", "", String(f)))
        }), c && C.set("krillion.best", String(c * 10))
    }

    function ya(e) {
        clearInterval(Ue);
        let t = n("nextDive");
        if (!e) {
            t.textContent = "";
            return
        }
        let o = () => {
            let i = Date.parse(e) - Date.now();
            if (t.textContent = "", i <= 0) {
                clearInterval(Ue), t.appendChild(r("b", "", "The new dive is surfacing\u2026 checking every 30 seconds."));
                let l = async () => {
                    if (!document.hidden) try {
                        let {
                            dates: d
                        } = await A("/api/archive?fresh=" + Date.now()), u = Be();
                        if (d && d[0] && (!u || d[0] > u.date)) {
                            clearInterval(Ue), t.textContent = "";
                            let f = r("a", "btn pink", "\u25BC Play the new dive \u25BC");
                            f.href = "/daily", t.append(r("b", "", "A new dive is up. "), f)
                        }
                    } catch {}
                };
                Ue = setInterval(l, 55e3 + Math.random() * 1e4), l();
                return
            }
            let a = Math.floor(i / 36e5),
                s = Math.floor(i / 6e4) % 60,
                c = Math.floor(i / 1e3) % 60;
            t.appendChild(document.createTextNode("NEXT DIVE IN ")), t.appendChild(r("b", "", [a, s, c].map(l => String(l).padStart(2, "0")).join(":")))
        };
        o(), Ue = setInterval(o, 1e3)
    }

    function ga(e) {
        let t = e.mode === "custom" ? `Krillion \xB7 ${e.title}` : `Krillion #${e.dayNumber||""}${e.latest?"":" (archive)"}`,
            o = e.log.map(a => a.tier ? sa[a.tier] : "\u2B1B").join(""),
            i = (e.mode === "custom" ? `${location.origin}/d/${e.diveId}` : location.origin + "/") + "?ref=share";
        return `${t}
${e.points} pts \xB7 -${e.depth.toLocaleString()}m
${o}
${i}`
    }
    n("copyResult").addEventListener("click", async () => {
        if (!M) return;
        let e = ga(M);
        if (navigator.share && matchMedia("(pointer:coarse)").matches) try {
            await navigator.share({
                text: e
            });
            return
        } catch (t) {
            if (t.name === "AbortError") return
        }
        try {
            await navigator.clipboard.writeText(e), n("copyResult").textContent = "Copied!"
        } catch {
            n("copyResult").textContent = "Couldn't copy"
        }
        setTimeout(() => n("copyResult").textContent = "Share result", 1600)
    });
    async function _t(e, t, o, i) {
        if (!t) return;
        let a = prompt(e === "player" ? "What did they do? (bad name, cheating, trolling, being rude\u2026)" : e === "room" ? "What's wrong with this room? (prompts, names, spam\u2026)" : "What's wrong with it? (optional)");
        if (a !== null) try {
            await A("/api/report", {
                kind: e,
                target: t.trim(),
                reason: a,
                ...i || {}
            }), o.textContent = "Reported. Thanks!", o.disabled = !0
        } catch (s) {
            o.textContent = s.message || "Couldn't send"
        }
    }
    n("reportDive").onclick = () => {
        let e = he().match(/^#\/d\/([a-z0-9]{8})$/);
        e && _t("dive", e[1], n("reportDive"))
    }, n("reportName").onclick = () => {
        let e = prompt("Which name are you reporting?");
        e && e.trim() && _t("name", e, n("reportName"))
    };
    let jt = "krillion.daily";

    function Be() {
        try {
            return JSON.parse(C.get(jt, "null"))
        } catch {
            return null
        }
    }
    let yt = {
            k: 0,
            p: 0
        },
        jo = e => e && e.matches && e.matches("input.ds-input, #answer");
    document.addEventListener("keydown", e => {
        jo(e.target) && e.key.length === 1 && !e.ctrlKey && !e.metaKey && yt.k++
    }, !0), ["paste", "drop"].forEach(e => document.addEventListener(e, t => {
        jo(t.target) && yt.p++
    }, !0));

    function va() {
        let {
            k: e,
            p: t
        } = yt;
        return yt.k = yt.p = 0, t ? e ? "mixed" : "pasted" : e ? "typed" : "none"
    }
    let ue = {
        at: 0,
        hit: !1
    };
    document.addEventListener("visibilitychange", () => {
        document.hidden ? M && M.open && (ue.at = Date.now()) : ue.at && (Date.now() - ue.at >= 3e3 && (ue.hit = !0), ue.at = 0)
    });

    function ba() {
        let e = ue.hit || ue.at && Date.now() - ue.at >= 3e3;
        return ue.hit = !1, ue.at = 0, e ? 1 : 0
    }

    function Ye(e) {
        if (e.mode !== "daily" || !e.latest) return;
        let {
            date: t,
            dayNumber: o,
            resetsAt: i,
            latest: a,
            title: s,
            prompts: c,
            log: l,
            finals: d,
            entry: u,
            away: f,
            points: g,
            depth: h,
            result: y,
            seen: w,
            done: v,
            endsAt: b
        } = e;
        C.set(jt, JSON.stringify({
            date: t,
            dayNumber: o,
            resetsAt: i,
            latest: a,
            title: s,
            prompts: c,
            log: l,
            finals: d,
            entry: u || [],
            away: f || [],
            points: g,
            depth: h,
            seen: w ?? -1,
            endsAt: b || 0,
            done: !!v,
            result: y || null,
            mode: "daily"
        }))
    }
    let In = e => e.done || e.result || e.log.length >= e.prompts.length;
    (function() {
        let t = "2026-11-24",
            o = "krillion.retry." + t;
        try {
            if (C.get(o, "")) return;
            let i = JSON.parse(C.get(jt, "null"));
            if (i && i.date === t && (!i.result || !i.result.run || !i.points)) {
                C.set(jt, "null");
                let a = {};
                try {
                    a = JSON.parse(C.get("krillion.log", "{}")) || {}
                } catch {}(a[t] === 0 || i && !i.points) && (delete a[t], C.set("krillion.log", JSON.stringify(a))), C.get("krillion.posted", "") === t && C.set("krillion.posted", ""), String(C.get("krillion.refused", "")).startsWith(t) && C.set("krillion.refused", "")
            }
            C.set(o, "1")
        } catch {}
    })();

    function Vo(e) {
        if (Ft(), !In(e)) return ka(e);
        let t = { ...e,
            restored: !0
        };
        for (ut(t.mode === "custom" ? t.rarities : [], t.mode === "custom" ? t.tiers : null); t.log.length < t.prompts.length;) t.log.push({
            q: t.prompts[t.log.length].text,
            a: "\u2014",
            score: 0,
            tier: null
        }), t.finals.push(""), (t.entry = t.entry || []).push(""), (t.away = t.away || []).push(0);
        M = t, ft = t.prompts.length * 1e3, Uo()
    }

    function ka(e) {
        let t = { ...e,
                timer: 0,
                countTimer: 0,
                nextTimer: 0,
                busy: !1,
                open: !1,
                tries: [],
                lastTry: ""
            },
            o = t.seen === t.log.length && t.log.length < t.prompts.length && t.endsAt && Date.now() < t.endsAt - 1500;
        !o && (t.seen ?? t.log.length) >= t.log.length && t.log.length < t.prompts.length && (t.log.push({
            q: t.prompts[t.log.length].text,
            a: "\u2014",
            score: 0,
            tier: null
        }), t.finals.push(""), (t.entry = t.entry || []).push(""), (t.away = t.away || []).push(0)), t.round = t.log.length, M = t, D.unlock(), ft = t.prompts.length * 1e3, Ot(), Ke(t.depth, !0), n("krill").src = t.log.some(s => s.tier === "krillion") ? "/tiers/krillion-gold.png" : "/tiers/krillion.png", Ce(), n("scoreLbl").textContent = t.points;
        let i = n("squares");
        if (i.textContent = "", t.prompts.forEach((s, c) => {
                let l = r("span", "sq"),
                    d = t.log[c];
                d && (l.style.background = d.tier && L[d.tier] ? L[d.tier].color : "#33465f"), i.appendChild(l)
            }), Ye(t), mt(!0), o) return wa(t);
        if (!_() || !t.log.length) return Nn();
        let a = t.log[t.log.length - 1];
        k.eng.restore(t.log.length - 1, null, t.log.slice(0, -1).map(Qe)), ee("feedback"), Ln(a.tier), k.eng.plunge({ ...Qe(a),
            newScore: t.points
        }, () => {
            V && (V(), V = null), M === t && (n("scoreLbl").textContent = t.points, n("descend").hidden = !1, k.nextBtn.textContent = t.round >= t.prompts.length ? "SURFACE \u25B2" : "DESCEND \u25BC", k.next.hidden = !1, k.nextBtn.focus())
        })
    }

    function wa(e) {
        let t = e.prompts.length,
            o = e.prompts[e.round];
        if ([...n("squares").children].forEach((i, a) => i.classList.toggle("cur", a === e.round)), n("roundLbl").textContent = `PROMPT ${e.round+1} OF ${t}`, n("promptEyebrow").textContent = `PROMPT ${e.round+1} OF ${t}`, n("promptText").textContent = o.text, k.ad) {
            let i = p.live && e.round === 0;
            k.ad.textContent = i ? "krillion.ca/party" : "krillion.ca/create", k.ad.hidden = !(i || e.mode === "custom" && e.round === 0 && !p.live)
        }
        n("verdict").hidden = !0, Bt(), O("promptCard"), n("feedback").textContent = "", n("answer").value = "", n("pill").hidden = !0, n("bar").hidden = !1, _() && (k.next.hidden = !0, k.rej.hidden = !0, k.eng.restore(e.round, o.text, e.log.map(Qe)), ee("answering"), An("descend")), Io()
    }
    let Ca = [
            ["friend", "A friend"],
            ["tiktok", "TikTok"],
            ["instagram", "Instagram"],
            ["youtube", "YouTube"],
            ["reddit", "Reddit"],
            ["discord", "Discord"],
            ["search", "Search engine"]
        ],
        we = [
            ["krill", "The Krill", "/tiers/krillion.png", 0],
            ["schooler", "Schooler", "/tiers/schooler.png", 5],
            ["rare", "Rare Squid", "/tiers/rare.png", 14],
            ["deepcut", "Deep Cut Angler", "/tiers/deepcut.png", 30],
            ["evil-krill", "Evil Krill", "/tiers/evil-krill-white-v2.png", 45],
            ["hackmanite", "Hackmanite", "/tiers/hackmanite-v2.png", 60],
            ["fossil-krill", "Fossil Krill", "/tiers/fossil-krill.png", 75],
            ["mantis-shrimp", "Mantis Shrimp", "/tiers/tiger-mantis.png", 100],
            ["leviathan", "Leviathan", "/tiers/leviathan.png", 150]
        ],
        ye = "krillion.lbname";
    n("accNameForm").addEventListener("submit", e => {
        e.preventDefault();
        let t = n("accName").value.trim().slice(0, 20);
        if (!t) {
            n("accNameMsg").textContent = "Type a name first.";
            return
        }
        if (t === C.get(ye, "")) {
            n("accNameMsg").textContent = "That's already your name.";
            return
        }
        let o = n("accNameForm").querySelector("button");
        o.disabled = !0, n("accNameMsg").textContent = "Saving\u2026";
        let i = C.get(ye, "");
        A("/api/name", {
            player: F(),
            name: t
        }).then(a => {
            C.set(ye, t), C.set("krillion.name", t);
            let s = i ? `${i} \u2192 ${t}` : t;
            n("accNameMsg").textContent = a.updated ? `Saved: ${s}. Your leaderboard entries are updated. You can change it again tomorrow.` : `Saved: ${s}. You can change it again tomorrow.`
        }).catch(a => {
            a.data && a.data.blocked && (I(se), D.blocked()), n("accNameMsg").textContent = a.message || "Couldn't save that. Try again."
        }).finally(() => {
            o.disabled = !1
        })
    });

    function Wo() {
        let e = {};
        try {
            e = JSON.parse(C.get("krillion.log", "{}")) || {}
        } catch {}
        C.get("krillion.retry.2026-11-24", "") && !("2026-11-24" in e) && (e["2026-11-24"] = 0);
        let t = Object.keys(e).filter(f => /^\d{4}-\d{2}-\d{2}$/.test(f)).sort(),
            o = f => Math.round(Date.parse(f + "T12:00:00Z") / 864e5),
            i = 0,
            a = 0;
        t.forEach((f, g) => {
            a = g && o(f) - o(t[g - 1]) === 1 ? a + 1 : 1, i = Math.max(i, a)
        });
        let s = o(new Date().toISOString().slice(0, 10)),
            c = t.length ? o(t[t.length - 1]) : -9,
            l = s - c <= 1 ? a : 0,
            d = t.length ? Math.max(...t.map(f => Number(e[f]) || 0)) : 0,
            u = Number(C.get("krillion.bestStreak", "0")) || 0;
        return i > u && C.set("krillion.bestStreak", String(i)), {
            cur: l,
            best: Math.max(i, u),
            count: t.length,
            top: d * 10
        }
    }
    let gt = null,
        Ko = Promise.resolve(),
        Vt = () => gt ?? 0,
        Fn = e => (we.find(t => t[0] === e) || [0, 0, 0, 0])[3];

    function xa() {
        Ko = fetch("/api/streak?player=" + F(), {
            headers: {
                "x-kd": F()
            }
        }).then(e => e.json()).then(e => {
            typeof e.best == "number" && (gt = e.best, Fn(C.get("krillion-character", "krill")) > gt && C.set("krillion-character", "krill"), Ce(), document.body.dataset.card === "accountCard" && Qo(), n("pJoin").hidden || lo())
        }).catch(() => {})
    }
    let ze = () => {
        let e = C.get("krillion-character", "krill");
        return we.some(t => t[0] === e) && Fn(e) <= Vt() ? e : "krill"
    };

    function Ce() {
        let e = we.find(o => o[0] === ze()),
            t = n("krill");
        t && e && !/gold/.test(t.src) && (t.src = e[2]), t && t.classList.toggle("alt", !!e && e[0] !== "krill" && !/gold/.test(t.src))
    }

    function vt() {
        try {
            let e = JSON.parse(C.get("krillion.party", "{}")) || {};
            return {
                wins: e.wins | 0,
                played: e.played | 0,
                streak: e.streak | 0,
                bestStreak: e.bestStreak | 0,
                last: String(e.last || "")
            }
        } catch {
            return {
                wins: 0,
                played: 0,
                streak: 0,
                bestStreak: 0,
                last: ""
            }
        }
    }

    function Sa(e, t) {
        if (p.tallied || !t) return;
        let o = e.players.find(s => s.id === p.you);
        if (!o || e.players.length < 2) return;
        p.tallied = !0;
        let i = location.pathname + ":" + e.players.map(s => s.id + "=" + s.points).sort().join(","),
            a = vt();
        a.last !== i && (a.last = i, a.played++, t.points > 0 && o.points === t.points && e.players.filter(s => s.points === t.points).length === 1 ? (a.wins++, a.streak++, a.bestStreak = Math.max(a.bestStreak, a.streak)) : a.streak = 0, C.set("krillion.party", JSON.stringify(a)))
    }
    async function Jo() {
        let e = oe(),
            t = n("accMine");
        if (n("accMineWrap").hidden = !e.length, n("accMineCount").textContent = e.length ? "(" + e.length + ")" : "", !e.length) return;
        t.textContent = "";
        let o = {};
        e.forEach(i => {
            let a = r("div", "comm-item mine-row"),
                s = r("a", "comm-txt");
            s.href = "/d/" + i.id, s.append(r("b", "", i.title), r("small", "dim", location.host + "/d/" + i.id));
            let c = r("span", "comm-plays", "\u2026 plays");
            o[i.id] = c;
            let l = r("button", "btn ghost mini", "Copy link");
            l.type = "button", l.onclick = () => {
                navigator.clipboard && navigator.clipboard.writeText(location.origin + "/d/" + i.id).then(() => {
                    l.textContent = "Copied", setTimeout(() => l.textContent = "Copy link", 1500)
                }, () => {})
            };
            let d = r("a", "btn ghost mini", "Edit");
            d.href = "/create?edit=" + i.id;
            let u = r("button", "btn ghost mini mine-del", "Del");
            u.type = "button", u.onclick = async () => {
                if (confirm(`Delete "${i.title}" for good?

The link stops working and its plays, catch and scores are erased. This can't be undone.`)) {
                    u.disabled = !0, u.textContent = "\u2026";
                    try {
                        await A(`/api/dives/${i.id}/edit`, {
                            key: i.key,
                            delete: !0
                        })
                    } catch (f) {
                        if (f.status !== 404) {
                            u.disabled = !1, u.textContent = "Del", alert(f.message || "Couldn't delete. Try again.");
                            return
                        }
                    }
                    C.set(nn, JSON.stringify(oe().filter(f => f.id !== i.id))), Jo()
                }
            }, a.append(s, c, l, d, u), t.append(a)
        });
        try {
            let i = await fetch("/api/dives/plays?ids=" + e.map(a => a.id).join(","), {
                headers: {
                    "x-kd": F()
                }
            }).then(a => a.json());
            e.forEach(a => {
                let s = (i.plays || i)[a.id] || 0;
                o[a.id].textContent = s + (s === 1 ? " play" : " plays")
            })
        } catch {
            Object.values(o).forEach(a => a.textContent = "")
        }
    }

    function Qo() {
        let e = Wo();
        n("accName").value = C.get(ye, "") || C.get("krillion.name", ""), n("accNameMsg").textContent = "";
        let t = n("accStats");
        t.textContent = "", [
            ["Current streak", e.cur],
            ["Best streak", e.best],
            ["Daily dives", e.count],
            ["Best daily score", e.top ? e.top.toLocaleString() + "m" : 0],
            ["Multiplayer wins", vt().wins],
            ["Multiplayer matches", vt().played],
            ["Win streak", vt().streak],
            ["Best win streak", vt().bestStreak]
        ].forEach(([a, s]) => {
            let c = r("div", "acc-stat");
            c.append(r("dt", "", a), r("dd", "", String(s))), t.appendChild(c)
        }), Jo(), n("accDaily").textContent = e.count + " daily", n("accEmpty").hidden = e.count > 0;
        let o = n("accBuddies");
        o.textContent = "";
        let i = ze();
        we.forEach(([a, s, c, l]) => {
            let d = Vt() >= l,
                u = r("button", "acc-buddy" + (d ? " earned" : "") + (a === i ? " picked" : ""));
            u.type = "button", u.disabled = !d;
            let f = r("img");
            f.src = c, f.alt = "", f.width = 48, f.height = 48, u.append(f, r("span", "", s), r("small", "", a === i ? "Diving with you" : d ? "Earned" : l + "-day streak")), u.onclick = () => {
                ze() !== a && (C.set("krillion-character", a), Ce(), [...o.children].forEach(g => {
                    let h = g === u;
                    g.classList.toggle("picked", h);
                    let y = g.querySelector("small");
                    h ? y.textContent = "Diving with you" : y.textContent === "Diving with you" && (y.textContent = "Earned")
                }), I(`Dive buddy changed: ${s} is diving with you`, !0))
            }, o.appendChild(u)
        }), O("accountCard")
    }
    let Wt = null,
        Kt = "krillion.poll1";

    function Ea() {
        let e = new Date().toISOString().slice(0, 10);
        C.get("krillion.firstSeen", "") || C.set("krillion.firstSeen", e);
        let t = C.get(Kt, "");
        if (t === "voted" || t && Date.now() - Date.parse(t) < 3 * 864e5) return;
        let o = {};
        try {
            o = JSON.parse(C.get("krillion.log", "{}")) || {}
        } catch {}(C.get("krillion.firstSeen", e) < e || Object.keys(o).some(a => a < e)) && setTimeout(() => {
            document.body.dataset.card === "homeCard" && !document.querySelector(".survey-pop:not([hidden]), .poll-pop") && La()
        }, 1800)
    }

    function La() {
        let e = [
                ["themes", "Theme packs", "/tiers/schooler.png", "Dives built around one subject: Geography, History, English, Science and more."],
                ["shop", "Krill Shop", "/tiers/hackmanite-v2.png", "More dive buddies, outfits and looks to collect for your krill."],
                ["duel", "1v1 Mode", "/tiers/tiger-mantis.png", "Head-to-head multiplayer: more prompts, more competition and its own 1v1 leaderboard."]
            ],
            t = r("div", "poll-pop");
        t.setAttribute("role", "dialog"), t.setAttribute("aria-label", "Vote on our next update");
        let o = r("div", "poll-card"),
            i = r("button", "poll-x", "\u2715");
        i.type = "button", i.setAttribute("aria-label", "Close");
        let a = r("div", "poll-head");
        a.append(r("div", "poll-eyebrow", "Community vote"), r("h2", "poll-title", "Want a say in our next update?"), r("p", "poll-sub", "Pick the one you want most. The winner gets built first."));
        let s = r("div", "poll-opts"),
            c = r("div", "poll-msg"),
            l = e.map(([h, y, w, v]) => {
                let b = r("button", "poll-opt");
                b.type = "button", b.dataset.k = h;
                let m = r("img", "poll-img");
                m.src = w, m.alt = "";
                let E = r("span", "poll-bar");
                return E.append(r("i"), r("b", "poll-pct")), b.append(m, r("span", "poll-name", y), r("span", "poll-desc", v), E), s.append(b), b
            }),
            d = r("div", "poll-foot", "One vote per player. Results go straight to the Krillion team.");
        o.append(i, a, s, c, d), t.append(o), document.body.append(t);
        let u = () => {
                C.get(Kt, "") !== "voted" && C.set(Kt, new Date().toISOString()), t.classList.add("out"), setTimeout(() => t.remove(), 220), document.removeEventListener("keydown", f)
            },
            f = h => {
                h.key === "Escape" && u()
            };
        document.addEventListener("keydown", f), i.onclick = u, t.addEventListener("click", h => {
            h.target === t && u()
        });
        let g = (h, y) => {
            let w = Object.values(h).reduce((v, b) => v + b, 0) || 1;
            o.classList.add("voted"), l.forEach(v => {
                let b = Math.round((h[v.dataset.k] || 0) / w * 100);
                v.classList.toggle("mine", v.dataset.k === y), v.querySelector(".poll-bar i").style.setProperty("width", b + "%"), v.querySelector(".poll-pct").textContent = b + "%"
            }), a.querySelector(".poll-title").textContent = "Thanks for voting!", a.querySelector(".poll-sub").textContent = "Here's how the vote looks right now."
        };
        l.forEach(h => h.onclick = async () => {
            l.forEach(y => y.disabled = !0), c.textContent = "";
            try {
                let y = await A("/api/poll", {
                    choice: h.dataset.k
                });
                C.set(Kt, "voted"), g(y.tally || {}, y.choice || h.dataset.k);
                return
            } catch (y) {
                c.textContent = y.message || "Couldn't send your vote. Try again."
            }
            l.forEach(y => y.disabled = !1)
        })
    }

    function Ta() {
        if (C.get("krillion.survey", "") === "1") {
            let v = n("menuSurvey");
            v && v.remove();
            return
        }
        n("menuSurvey").onclick = () => {
            n("menu").hidden = !0, Wt && Wt()
        };
        let e = r("button", "btn dark survey-btn");
        e.type = "button", e.id = "surveyBtn", e.append(r("span", "survey-dot"), r("span", "", "Survey"));
        let t = r("div", "survey-pop");
        t.hidden = !0, t.setAttribute("role", "dialog"), t.setAttribute("aria-label", "Survey");
        let o = r("div", "survey-card"),
            i = r("button", "survey-x", "\u2715");
        i.type = "button", i.setAttribute("aria-label", "Close");
        let a = r("div", "survey-chips"),
            s = r("div", "survey-msg"),
            c = r("form", "survey-other"),
            l = r("input", "field"),
            d = r("button", "btn pink", "Send");
        l.maxLength = 120, l.placeholder = "or type your own\u2026", c.append(l, d), o.append(i, r("div", "survey-eyebrow", "QUICK SURVEY"), r("div", "survey-q", "How did you find out about krillion.ca?"), a, c, s), t.append(o);
        let u = v => {
            t.hidden = !v, v && (t.classList.remove("in"), t.offsetWidth, t.classList.add("in"))
        };
        e.onclick = () => u(!0), Wt = () => u(!0), i.onclick = () => u(!1), t.addEventListener("click", v => {
            v.target === t && u(!1)
        }), document.addEventListener("keydown", v => {
            v.key === "Escape" && !t.hidden && u(!1)
        });
        let f = v => {
                [...a.children].forEach(b => b.disabled = v), d.disabled = v, l.disabled = v
            },
            g = async (v, b) => {
                f(!0), s.textContent = "";
                try {
                    await A("/api/survey", {
                        source: v,
                        other: b || ""
                    }), C.set("krillion.survey", "1"), a.remove(), c.remove(), y.isConnected && y.remove();
                    let m = o.querySelector(".survey-q");
                    m.textContent = "Thanks! ";
                    let E = r("img", "survey-krill");
                    E.src = "/tiers/krillion.png", E.alt = "", m.append(E), e.classList.add("gone"), Wt = null;
                    let x = n("menuSurvey");
                    x && x.remove(), setTimeout(() => {
                        u(!1), t.remove(), e.remove()
                    }, 1400)
                } catch (m) {
                    s.textContent = m.message || "Couldn't send that. Try again.", f(!1)
                }
            },
            h = new Set(["tiktok", "instagram", "youtube"]),
            y = r("div", "survey-step2"),
            w = v => {
                a.hidden = !0, c.hidden = !0, s.textContent = "", y.textContent = "";
                let b = r("button", "chip", "Yes"),
                    m = r("button", "chip", "No");
                b.type = m.type = "button";
                let E = r("div", "survey-chips");
                E.append(b, m), y.append(r("div", "survey-q2", "Care to share the link or creator of the video you found us from?"), E), m.onclick = () => g(v), b.onclick = () => {
                    E.remove();
                    let x = r("form", "survey-other"),
                        S = r("input", "field"),
                        T = r("button", "btn pink", "Send");
                    S.maxLength = 120, S.placeholder = "link or @creator", x.append(S, T), x.addEventListener("submit", q => {
                        q.preventDefault();
                        let P = S.value.trim();
                        if (!P) {
                            S.focus({
                                preventScroll: !0
                            });
                            return
                        }
                        T.disabled = S.disabled = !0, g(v, P).finally(() => {
                            T.disabled = S.disabled = !1
                        })
                    }), y.append(x), S.focus({
                        preventScroll: !0
                    })
                }, s.before(y)
            };
        Ca.forEach(([v, b]) => {
            let m = r("button", "chip", b);
            m.type = "button", m.onclick = () => h.has(v) ? w(v) : g(v), a.appendChild(m)
        }), c.addEventListener("submit", v => {
            v.preventDefault();
            let b = l.value.trim();
            if (!b) {
                l.focus({
                    preventScroll: !0
                });
                return
            }
            g("other", b)
        }), n("codeBtn").after(e), document.body.append(t)
    }
    async function Uo() {
        let e = M;
        Ne = "", Ft();
        let t = !e.restored && _() && k.eng;
        t ? (n("hud").hidden = !0, n("bar").hidden = !0, n("pill").hidden = !0, n("verdict").hidden = !0, Bt(), k.next.hidden = !0, ee("results"), document.body.classList.add("ds-res"), k.eng.finale()) : mt(!1), Ke(e.depth, !0), !e.restored && !t && D.finish(), e.done = !0, Ye(e), re && e.mode === "daily" && !e.latest && (clearTimeout($o), $o = setTimeout(() => {
            M === e && Jt()
        }, 6e3)), n("againBtn").hidden = e.mode === "daily" && e.latest;
        let o = e.prompts.length;
        n("resEyebrow").textContent = e.mode === "custom" ? `${e.title} \xB7 complete` : `Dive #${e.dayNumber||""} complete${e.latest?"":" \xB7 archive"}`, n("resPoints").textContent = e.points, n("resDepth").textContent = "-" + e.depth.toLocaleString() + "m", n("resRank").textContent = "", ua(e.log), pa(e.points, o, e.log), n("resBoard").textContent = "", n("resBoard").append(r("div", "empty", "Loading scorecard\u2026")), n("postErr").textContent = "", n("resPost").hidden = e.mode !== "custom", n("postForm").hidden = !1, n("postForm").querySelector("button").disabled = !1;
        let i = bt().includes(e.diveId);
        n("postForm").hidden = i, n("postErr").textContent = i ? "You already posted on this dive. Replays are just for fun." : "", n("postForm").querySelector("button").textContent = "Post", n("postName").value = Ut(), n("distBox").hidden = !1, n("distBox").classList.add("loading"), n("dist").textContent = "", n("distAxis").textContent = "", n("resBetter").textContent = "Loading stats\u2026", n("lbBox").hidden = !0, n("logbookBox").hidden = e.mode === "custom", Cr(e.mode !== "custom", e.mode === "custom" ? "dive:" + e.diveId : "");
        let a = n("resultsCard");
        a.classList.add("res-wait"), clearTimeout(a._rt), O("resultsCard"), n("resultsCard").scrollTop = 0;
        let s = () => {
            clearTimeout(a._rt), M === e && a.classList.remove("res-wait")
        };
        if (a._rt = setTimeout(s, 1800), e.mode === "custom") {
            Bn(e, null, null, null), Promise.allSettled([A(`/api/dives/${e.diveId}/finish`, {
                answers: e.finals
            }).then(c => {
                M === e && Bn(e, c.rounds, null, c.lists)
            }), A(`/api/dives/${e.diveId}/board`).then(c => {
                Hn(n("resBoard"), c.board), Yo(e, c.board)
            }).catch(() => Yo(e, []))]).then(s);
            return
        }
        ma(e.date, e.points, e.latest), ya(e.resetsAt); {
            let c = n("resCompare");
            if (c.textContent = "", c.hidden = e.latest, n("resultsCard").classList.toggle("is-archive", !e.latest), !e.latest) {
                let l = {};
                try {
                    l = JSON.parse(C.get("krillion.log", "{}")) || {}
                } catch {}
                c.append(r("span", "", e.date in l ? `Original daily: ${l[e.date]} pts` : "Original daily: not played"), document.createTextNode("  \xB7  "), r("span", "arch-pts", `Archive: ${e.points} pts`))
            }
        }
        try {
            let c = e.result || await A("/api/finish", {
                date: e.date,
                answers: e.finals,
                entry: e.entry || [],
                away: e.away || [],
                player: F()
            });
            if (M !== e) return;
            e.result || (e.result = c, Ye(e)), Na(e), Bn(e, c.rounds, c.run);
            let l = e.latest ? "today's" : "that day's";
            c.estimate ? (n("distBox").hidden = !1, On(c.estimate.hist, c.points, c.estimate.players), n("resBetter").textContent = `Better than ${c.estimate.better}% of ${l} players (est.)`) : e.latest ? (n("distBox").hidden = !1, On(c.hist, c.points, c.players), n("resBetter").textContent = c.better == null ? "You're the first diver on krillion.ca today" : `Better than ${c.better}% of today's players`) : n("distBox").hidden = !0
        } catch {
            M === e && (n("resBetter").textContent = "Couldn't load stats.")
        }
        s()
    }

    function Yo(e, t) {
        if (M !== e) return;
        let o = Math.max(100 * e.log.length, e.points),
            i = new Array(71).fill(0),
            a = (t || []).filter(u => !u.me).map(u => u.depth / 10),
            s = a.concat(e.points);
        s.forEach(u => i[Math.min(70, Math.round(u / o * 70))]++);
        let c = a.length,
            l = a.filter(u => u < e.points).length,
            d = a.filter(u => u === e.points).length;
        n("distBox").hidden = !1, On(i, e.points, s.length, o), n("resBetter").textContent = c ? `Better than ${Math.round((l+d/2)/c*100)}% of this dive's players` : "You're the first diver on this dive"
    }

    function Hn(e, t, o) {
        if (e.textContent = "", !t || !t.length) {
            e.appendChild(r("div", "empty", "No divers yet. Be the first."));
            return
        }
        let i = 0,
            a = r("button", "btn ghost board-more", "Load more");
        a.type = "button";
        let s = () => {
            t.slice(i, i + 20).forEach((l, d) => {
                let u = r("div", l.me ? "me" : "");
                u.appendChild(r("span", "r", "#" + (i + d + 1))), u.appendChild(r("span", "n", l.name)), u.appendChild(r("span", "d", l.depth.toLocaleString() + "m")), e.insertBefore(u, a.isConnected ? a : null)
            }), i = Math.min(t.length, i + 20), i < t.length ? a.isConnected || e.appendChild(a) : a.remove(), e.querySelectorAll(".board-pin").forEach(l => l.remove());
            let c = t.findIndex(l => l.me);
            if (c >= i) {
                let l = r("div", "me board-pin");
                l.append(r("span", "r", "#" + (c + 1)), r("span", "n", t[c].name), r("span", "d", t[c].depth.toLocaleString() + "m")), e.insertBefore(l, a.isConnected ? a : null)
            }
        };
        a.onclick = s, s()
    }

    function zo(e) {
        I(e.message || se);
        let t = e.data && e.data.value;
        if (!t) return;
        let o = [...document.querySelectorAll("#createCard input, #createCard textarea")].filter(i => i.offsetParent).find(i => i.value.trim().slice(0, 60) === t || i.value.split(/[,\r\n]/).some(a => a.trim().slice(0, 60) === t));
        o && (o.scrollIntoView({
            block: "center",
            behavior: "smooth"
        }), o.classList.remove("shake"), o.offsetWidth, o.classList.add("shake"), o.focus({
            preventScroll: !0
        }))
    }

    function bt() {
        try {
            let e = JSON.parse(C.get("krillion.postedDives", "[]"));
            return Array.isArray(e) ? e : []
        } catch {
            return []
        }
    }
    n("postForm").addEventListener("submit", async e => {
        e.preventDefault();
        let t = M,
            o = n("postName").value.trim(),
            i = e.submitter || n("postForm").querySelector("button");
        if (!(!t || !o)) {
            i.disabled = !0, n("postErr").textContent = "";
            try {
                let a = await A(`/api/dives/${t.diveId}/score`, {
                    name: o,
                    answers: t.finals,
                    entry: t.entry || [],
                    player: F()
                }, !0);
                C.set("krillion.name", o), bt().includes(t.diveId) || C.set("krillion.postedDives", JSON.stringify(bt().concat(t.diveId).slice(-200))), n("postForm").hidden = !0;
                let s = a.board.find(c => c.name === o && c.depth === a.depth);
                Hn(n("resBoard"), a.board, s && s.at), n("resRank").textContent = a.rank ? `#${a.rank} on this dive's leaderboard` : ""
            } catch (a) {
                i.disabled = !1, a.status === 409 && (n("postForm").hidden = !0, bt().includes(t.diveId) || C.set("krillion.postedDives", JSON.stringify(bt().concat(t.diveId).slice(-200)))), a.data && a.data.blocked && (I(se), D.blocked()), n("postErr").textContent = a.message
            }
        }
    }), n("answerForm").addEventListener("submit", e => {
        e.preventDefault(), Pn(n("answer").value)
    });
    let Go = 0,
        _n = new Set;
    async function Jt() {
        if (Date.now() < Go) return;
        Go = Date.now() + 700;
        let e = Mn;
        if (!e.length) try {
            e = (await A("/api/archive")).dates || [], Mn = e
        } catch {
            return
        }
        let t = (location.hash.match(/^#\/day\/(\d{4}-\d{2}-\d{2})$/) || [])[1] || (M && M.mode === "daily" ? M.date : ""),
            o = e.length > 1 ? e.slice(1) : e,
            i = o.filter(c => c !== t && !_n.has(c));
        i.length || (_n.clear(), i = o.filter(c => c !== t));
        let a = i.length ? i : o;
        if (!a.length) return;
        let s = a[Math.floor(Math.random() * a.length)];
        _n.add(s), U("/day/" + s)
    }
    n("randomBtn").onclick = () => {
        re = !1, n("unlimitedBtn").classList.remove("on"), n("unlimitedBtn").textContent = "Play unlimited", Jt()
    }, document.addEventListener("click", e => {
        !(e.target.closest && e.target.closest('.seo-note a[href="/unlimited"]')) || e.button || e.metaKey || e.ctrlKey || e.shiftKey || (e.preventDefault(), e.stopImmediatePropagation(), re || n("unlimitedBtn").click())
    }), n("unlimitedBtn").onclick = () => {
        re = !re, n("unlimitedBtn").classList.toggle("on", re), n("unlimitedBtn").textContent = re ? "Unlimited: on" : "Play unlimited", re && Jt()
    }, n("againBtn").addEventListener("click", () => {
        if (!M) return;
        if (re && M.mode === "daily" && !M.latest) return Jt();
        let {
            mode: e,
            diveId: t,
            date: o,
            title: i,
            prompts: a,
            dayNumber: s,
            resetsAt: c,
            latest: l,
            rarities: d,
            tiers: u
        } = M;
        Ht({
            mode: e,
            diveId: t,
            date: o,
            title: i,
            prompts: a,
            dayNumber: s,
            resetsAt: c,
            latest: l,
            rarities: d,
            tiers: u
        })
    }), n("codeBtn").onclick = () => U("/code");

    function Xo() {
        let t = n("codeInput").value.trim().toLowerCase().match(/([a-z0-9]{8})\s*$/);
        if (!t) {
            n("codeErr").textContent = "That doesn't look like a dive code.";
            return
        }
        n("codeErr").textContent = "Checking\u2026", n("codeGo").disabled = !0, fetch(`/api/dives/${t[1]}/board`, {
            headers: {
                "x-kd": F()
            }
        }).then(o => {
            if (o.status === 404) {
                n("codeErr").textContent = "No dive has that code. Check it and try again.";
                return
            }
            n("codeErr").textContent = "", U("/d/" + t[1])
        }).catch(() => {
            n("codeErr").textContent = "", U("/d/" + t[1])
        }).finally(() => {
            n("codeGo").disabled = !1
        })
    }
    n("codeGo").onclick = Xo, n("codeInput").addEventListener("keydown", e => {
        e.key === "Enter" && (e.preventDefault(), Xo())
    });
    let Ma = ["Tempo", "Verse", "Coral", "Tidal", "Lucky", "Swift", "Brave", "Misty", "Sunny", "Echo", "Pixel", "Nova", "Rapid", "Quiet", "Bubbly", "Mellow", "Fuzzy", "Zesty", "Cosmic", "Jolly", "Neon", "Salty", "Stormy", "Turbo"],
        Aa = ["Ibex", "Bison", "Mammoth", "Otter", "Squid", "Krill", "Walrus", "Puffin", "Narwhal", "Gecko", "Badger", "Falcon", "Lynx", "Moose", "Panda", "Heron", "Seal", "Manta", "Orca", "Koala", "Yak", "Shrimp", "Eel", "Crab"];

    function Qt() {
        let e = o => o[Math.floor(Math.random() * o.length)],
            t;
        do t = 10 + Math.floor(Math.random() * 90); while (t === 69 || t === 88);
        return e(Ma) + e(Aa) + t
    }

    function Ut() {
        let e = C.get("krillion.name", "");
        return e || (e = Qt(), C.set("krillion.name", e)), e
    }
    n("accDice").onclick = () => {
        n("accName").value = Qt(), n("accNameMsg").textContent = "Press Save to keep it."
    };
    async function Zo(e, t, o) {
        let i = t.textContent,
            a = s => {
                t.textContent = s, setTimeout(() => {
                    t.textContent = i
                }, 1600)
            };
        if (navigator.share && matchMedia("(pointer:coarse)").matches) try {
            await navigator.share({
                title: o,
                url: e
            });
            return
        } catch (s) {
            if (s.name === "AbortError") return
        }
        try {
            await navigator.clipboard.writeText(e), a("Link copied!")
        } catch {
            prompt("Copy this link:", e)
        }
    }

    function Ge() {
        let e = "";
        try {
            e = window.name
        } catch {}
        if (!/^kt[0-9a-z]{8}$/.test(e)) {
            e = "kt" + Math.random().toString(36).slice(2, 10);
            try {
                window.name = e
            } catch {}
        }
        return e
    }

    function F() {
        let e = C.get("krillion.pid", "");
        if (!/^[a-z0-9]{16}$/.test(e)) {
            let t = "abcdefghijklmnopqrstuvwxyz0123456789";
            e = [...crypto.getRandomValues(new Uint8Array(16))].map(o => t[o % 36]).join(""), C.set("krillion.pid", e)
        }
        return e
    }
    let Xe = new Map;
    async function Yt(e) {
        let t = Xe.get(e);
        if (t && Date.now() - t.at < 6e4) return t.data;
        let o = await A(e);
        return Xe.set(e, {
            at: Date.now(),
            data: o
        }), Xe.size > 40 && Xe.delete(Xe.keys().next().value), o
    }
    let Da = [
            ["day", "Today"],
            ["week", "This week"],
            ["month", "This month"],
            ["alltime", "All time"],
            ["rare", "Rare finds"]
        ],
        jn = [
            ["krillion", "One in a krillion"],
            ["deepcut", "Deep cut"],
            ["rare", "Rare"]
        ],
        zt = [...jn, ["schooler", "Schooler"],
            ["plankton", "Plankton"],
            ["tooclever", "Too clever"]
        ],
        qa = [
            ["", "All"],
            ["krillion", "Krillions"],
            ["deepcut", "Deep cuts"],
            ["rare", "Rares"],
            ["schooler", "Schoolers"],
            ["tooclever", "Too clever"],
            ["plankton", "Plankton"]
        ],
        J = "",
        xe = null,
        Ra = e => {
            let t = r("span", "d rf-counts");
            if (J) {
                let o = r("span", "rf-c rf-" + J, String(e[J] || 0));
                return o.title = zt.find(([i]) => i === J)[1], t.append(o), t
            }
            return jn.forEach(([o, i]) => {
                let a = r("span", "rf-c rf-" + o, String(e[o] || 0));
                a.title = i, t.append(a)
            }), t
        },
        $a = [
            ["original", "Original"],
            ["archive", "Archive"]
        ];

    function kt(e, t, o, i) {
        let a = i ? $a : Da;
        o = o || (i ? "archive" : "day"), e.textContent = "";
        let s = r("div", "tabs"),
            c = r("div", "period"),
            l = r("div", "lb-list"),
            d = r("div", "you");
        [c, d].forEach(v => {
            let b = "",
                m = 0;
            new MutationObserver(() => {
                cancelAnimationFrame(m), m = requestAnimationFrame(() => {
                    v.textContent !== b && (b = v.textContent, v.classList.remove("lb-txt"), v.offsetWidth, b && v.classList.add("lb-txt"))
                })
            }).observe(v, {
                childList: !0,
                characterData: !0,
                subtree: !0
            })
        });
        let u = !1;
        l.addEventListener("scroll", () => {
            u = !0
        }, {
            passive: !0
        });
        let f = () => {},
            g = (v, b) => {
                v.classList.add("lb-in"), v.style.animationDelay = Math.min(b, 9) * 18 + "ms"
            };
        e.append(s, c, l, d);
        let h = 0;
        async function y(v) {
            [...s.children].forEach(R => R.classList.toggle("on", R.dataset.p === v)), e.classList.toggle("arch", v === "archive");
            let b = ++h;
            e.querySelectorAll(".lb-pin").forEach(R => R.remove());
            let m = t && t[v];
            if (!m) {
                l.textContent = "Loading\u2026", d.textContent = "";
                let R = `/api/leaderboard?period=${v}&me=${F()}` + (v === "rare" && J ? "&tier=" + J : "") + (i ? `&date=${i}` : "") + (e.dataset.mine && v !== "original" ? `&d=${e.dataset.mine}` : "");
                try {
                    m = await Yt(R)
                } catch {
                    if (await new Promise($ => setTimeout($, 700)), b !== h) return;
                    try {
                        m = await Yt(R)
                    } catch {
                        b === h && (c.textContent = "", l.textContent = "Couldn't load the leaderboard. Tap the tab to try again.");
                        return
                    }
                }
            }
            if (b !== h) return;
            if (xe && (xe.hidden = v !== "rare"), v === "rare") return w(m, b);
            c.textContent = (v === "original" ? "Original daily \xB7 " : v === "archive" ? "Archive \xB7 " : v === "day" ? "Today \xB7 " : "Total depth \xB7 ") + m.label + ` \xB7 ${m.total} diver${m.total===1?"":"s"}`, l.textContent = "", m.top.length || l.appendChild(r("div", "empty", v === "original" ? "No leaderboard entries for this date." : v === "archive" ? "No archive entries for this date yet." : "No one on this board yet. Finish today's dive and post your name."));
            let E = m.would ? m.would.rank : 1 / 0,
                x = R => R.top.forEach(($, Y) => {
                    let z = r("div", "row" + ($.me ? " me" : ""));
                    g(z, Y), R.offset && (z.style.animationDelay = "0ms", z.style.animationDuration = ".12s");
                    let X = (R.offset || 0) + Y + 1;
                    z.appendChild(r("span", "r", "#" + (X >= E ? X + 1 : X)));
                    let K = r("span", "n", $.name);
                    (v === "week" || v === "month" || v === "alltime") && K.appendChild(r("small", "", `${$.days} dive${$.days===1?"":"s"}`)), z.appendChild(K), z.appendChild(r("span", "d", $.depth.toLocaleString() + "m")), l.appendChild(z)
                });
            x(m);
            let S = null;
            if (m.would) {
                S = r("div", "row me ghost"), S.append(r("span", "r", "#" + m.would.rank));
                let R = r("span", "n", C.get(ye, "") || C.get("krillion.name", "") || "You");
                if (R.appendChild(r("span", "star", " *")), v === "week" || v === "month" || v === "alltime") {
                    let $ = m.would.days || 1;
                    R.appendChild(r("small", "", `${$} dive${$===1?"":"s"}`))
                }
                S.append(R, r("span", "d", m.would.depth.toLocaleString() + "m"))
            }
            let T = `/api/leaderboard?period=${v}&me=${F()}` + (i ? `&date=${i}` : "") + (e.dataset.mine && v !== "original" ? `&d=${e.dataset.mine}` : ""),
                q = R => {
                    if (!R.more) return;
                    let $ = r("button", "btn dark lb-more", "Load more");
                    $.type = "button", $.onclick = async () => {
                        $.disabled = !0;
                        try {
                            let Y = await Yt(T + `&offset=${(R.offset||0)+R.top.length}`);
                            if (b !== h) return;
                            $.remove(), x(Y), q(Y), H()
                        } catch {
                            $.disabled = !1, $.textContent = "Couldn't load. Try again"
                        }
                    }, l.appendChild($), f($)
                };
            q(m);
            let P = !1,
                H = () => {
                    e.querySelectorAll(".lb-pin").forEach(K => K.remove()), S && S.remove();
                    let R = l.querySelector(".lb-more"),
                        $ = l.querySelectorAll(".row:not(.ghost)");
                    if (S)
                        if (m.would.rank - 1 < $.length) l.insertBefore(S, $[m.would.rank - 1]);
                        else if (!R) l.appendChild(S);
                    else {
                        let K = r("div", "lb-pin");
                        P || (g(K, 10), K.style.animationDelay = "360ms"), P = !0, K.append(S), l.after(K)
                    }
                    if (!m.you || l.querySelector(".row.me:not(.ghost)")) return;
                    let Y = r("div", "lb-pin");
                    P || (g(Y, 10), Y.style.animationDelay = "360ms"), P = !0;
                    let z = r("div", "row me"),
                        X = r("span", "n", C.get(ye, "") || C.get("krillion.name", "") || "You");
                    (v === "week" || v === "month" || v === "alltime") && X.appendChild(r("small", "", `${m.you.days} dive${m.you.days===1?"":"s"}`)), z.append(r("span", "r", "#" + m.you.rank), X, r("span", "d", m.you.depth.toLocaleString() + "m")), Y.append(z), l.after(Y)
                };
            H(), d.textContent = m.you ? `You: #${m.you.rank} of ${m.total} \xB7 ${m.you.depth.toLocaleString()}m` + (m.would ? ` \xB7 with your unposted dive: ${m.would.depth.toLocaleString()}m, #${m.would.rank} *` : "") : m.would ? `Your ${m.would.depth.toLocaleString()}m would place #${m.would.rank} of ${m.total+1} ${v==="day"?"today":v==="week"?"this week":v==="archive"?"on the archive board":v==="month"?"this month":"all time"} \xB7 not posted` + (m.elsewhere ? " (your spot was posted from another browser)" : "") : m.elsewhere ? "Your spot for today was posted from another browser." : Ze || v === "original" ? "" : "You're not on this board yet. Post your dive to get a spot."
        }

        function w(v, b) {
            xe || (xe = r("div", "rf-chips"), c.after(xe)), xe.hidden = !1, xe.textContent = "", qa.forEach(([x, S]) => {
                let T = r("button", "rf-chip" + (x ? " rf-" + x : "") + (x === J ? " on" : ""), S);
                T.type = "button", T.setAttribute("aria-pressed", String(x === J)), T.onclick = () => {
                    x !== J && (J = x, y("rare"))
                }, xe.append(T)
            }), c.textContent = `Rare finds \xB7 all time \xB7 ${v.total} diver${v.total===1?"":"s"} \xB7 `, jn.forEach(([x, S], T) => {
                c.append(r("span", "rf-key rf-" + x, S)), T < 2 && c.append(" \xB7 ")
            }), J && (c.textContent = `Rare finds \xB7 most ${zt.find(([x])=>x===J)[1].toLowerCase()} \xB7 ${v.total} diver${v.total===1?"":"s"}`), l.textContent = "", v.top.length || l.appendChild(r("div", "empty", "No rare finds counted yet. Post today's dive to start your tally."));
            let m = x => x.top.forEach((S, T) => {
                let q = r("div", "row" + (S.me ? " me" : ""));
                g(q, T), q.appendChild(r("span", "r", "#" + ((x.offset || 0) + T + 1)));
                let P = r("span", "n", S.name);
                P.appendChild(r("small", "", `${S.days} dive${S.days===1?"":"s"}`)), q.append(P, Ra(S)), l.appendChild(q)
            });
            m(v);
            let E = x => {
                if (!x.more) return;
                let S = r("button", "btn dark lb-more", "Load more");
                S.type = "button", S.onclick = async () => {
                    S.disabled = !0;
                    try {
                        let T = await Yt(`/api/leaderboard?period=rare&me=${F()}` + (J ? "&tier=" + J : "") + `&offset=${(x.offset||0)+x.top.length}`);
                        if (b !== h) return;
                        S.remove(), m(T), E(T)
                    } catch {
                        S.disabled = !1, S.textContent = "Couldn't load. Try again"
                    }
                }, l.appendChild(S), f(S)
            };
            if (E(v), d.textContent = "", !v.you) {
                d.textContent = Ze ? "" : "Post today's dive to start counting your rare finds.";
                return
            }
            d.append((v.you.rank ? `You: #${v.you.rank} \xB7 ` : "You: ") + `${v.you.days} dive${v.you.days===1?"":"s"} \xB7 `), zt.forEach(([x, S], T) => {
                d.append(r("span", "rf-key rf-" + x, `${v.you[x]||0} ${S.toLowerCase()}`)), T < zt.length - 1 && d.append(", ")
            })
        }
        a.forEach(([v, b]) => {
            let m = r("button", "tab", b);
            m.type = "button", m.dataset.p = v, m.onclick = () => y(v), s.appendChild(m)
        }), y(o)
    }
    let Ze = !1;
    n("lbForm").addEventListener("submit", async e => {
        e.preventDefault();
        let t = M,
            o = n("lbName").value.trim(),
            i = n("lbForm").querySelector("button");
        if (!(!t || !t.result || !o)) {
            i.disabled = !0, n("lbErr").textContent = "";
            try {
                let a = await A("/api/leaderboard", {
                    run: t.result.run,
                    player: F(),
                    name: o
                }, !0);
                Xe.clear(), C.set("krillion.name", o), C.set(ye, o), C.set(t.latest ? "krillion.posted" : "krillion.ap." + t.date, t.date), n("lbForm").hidden = !0, kt(n("lbResults"), a, null, t.latest ? null : t.date)
            } catch (a) {
                i.disabled = !1, a.data && a.data.blocked && (I(se), D.blocked()), (a.status === 409 || a.status === 410) && (Ze = !/already on/.test(a.message), C.set(t.latest ? "krillion.posted" : "krillion.ap." + t.date, t.date), Ze && C.set("krillion.refused", t.date + "|" + a.message), n("lbForm").hidden = !0), n("lbResults").children.length || kt(n("lbResults"), null, null, t.latest ? null : t.date), n("lbErr").textContent = a.message
            }
        }
    });

    function Na(e) {
        let t = n("lbBox");
        if (t.hidden = !(e.mode === "daily" && e.result && e.result.run), t.hidden) return;
        n("lbResults").dataset.mine = e.result.depth != null ? e.result.depth : (e.result.points || 0) * 10;
        let o = String(C.get("krillion.refused", "")).split("|");
        Ze = o[0] === e.date, n("lbErr").textContent = Ze ? o.slice(1).join("|") : "";
        let i = C.get(ye, "");
        n("lbName").value = i || Ut(), n("lbName").readOnly = !!i, n("lbNameNote").hidden = !i, n("lbNameShow").textContent = i;
        let a = !e.latest;
        if (n("lbForm").hidden = C.get(a ? "krillion.ap." + e.date : "krillion.posted", "") === e.date, n("lbForm").querySelector("button").disabled = !1, !a && !n("lbForm").hidden && i && C.get("krillion.posted", "")) {
            n("lbForm").requestSubmit();
            return
        }
        kt(n("lbResults"), null, null, a ? e.date : null)
    }
    let pe = null;

    function ei() {
        let e = pe;
        if (!e) return;
        let t = Date.now(),
            o = () => {
                if (pe === e) {
                    if (k.revealing && Date.now() - t < 1500) {
                        requestAnimationFrame(o);
                        return
                    }
                    wt(!1)
                }
            };
        o(), setTimeout(() => {
            pe === e && wt(!1)
        }, 1600)
    }

    function wt(e) {
        if (e && !pe) {
            pe = r("div", "ds-boot");
            let t = r("img", "krill");
            t.src = "/tiers/krillion.png", t.alt = "", pe.append(t, r("p", "ds-boot-label", "descending\u2026")), document.body.appendChild(pe)
        } else !e && pe && (pe.remove(), pe = null)
    }
    let Ie = null;

    function Pa(e) {
        let t = !e && Be();
        if (t && t.result && t.resetsAt && Date.now() < Date.parse(t.resetsAt)) return null;
        let o = e || "";
        if (Ie && Ie.key === o) return Ie.p;
        let i = A("/api/today?t=" + Ge() + (e ? "&date=" + encodeURIComponent(e) : ""));
        return Ie = {
            key: o,
            p: i
        }, i.catch(() => {}).then(() => {
            Ie && Ie.p === i && (Ie = null)
        }), i
    }
    let ti = 0;
    async function Oa(e, t) {
        let o = he(),
            i = !e && Be();
        if (i && i.result && i.resetsAt && Date.now() < Date.parse(i.resetsAt)) return Vo(i);
        wt(!0);
        try {
            let a = await (t || A("/api/today?t=" + Ge() + (e ? "&date=" + encodeURIComponent(e) : "")));
            if (he() !== o) {
                wt(!1);
                return
            }
            let s = Be();
            if (a.latest && s && s.date === a.date) {
                Date.parse(a.resetsAt) <= Date.now() && I("The new dive isn't out yet. It usually surfaces within a few minutes of the reset."), Vo(s), ei();
                return
            }
            Ht({
                mode: "daily",
                date: a.date,
                dayNumber: a.dayNumber,
                resetsAt: a.resetsAt,
                latest: a.latest,
                title: "Daily dive",
                prompts: a.prompts.slice(0, 7)
            }), ei()
        } catch (a) {
            if (wt(!1), a.status === 409) {
                I(a.message), U("/");
                return
            }
            I(a.message || (e ? "Couldn't load that day's dive." : "Couldn't reach today's dive. Try again in a moment.")), U(e ? "/archive" : "/")
        }
    }

    function Ba(e, t, o, i) {
        let a = n("arcAsk");
        n("arcAskD").textContent = t;
        let s = o != null || i != null;
        n("arcAskT").textContent = s ? "You've dived this one" : "Dive this day?", n("arcAgain").textContent = s ? "Play again" : "Play", n("arcAskS").textContent = s ? [o != null ? `On the day: ${o} pts` : "", i != null ? `Archive: ${i} pts` : ""].filter(Boolean).join(" \xB7 ") : "You haven't played this one yet.", n("arcAgain").onclick = () => {
            a.hidden = !0, U(`/day/${e}`)
        }, n("arcScores").onclick = () => {
            a.hidden = !0, U(`/leaderboard?date=${e}`)
        }, a.hidden = !1, n("arcAgain").focus()
    }
    n("lbBack").onclick = () => U("/archive"), n("arcAskX").onclick = () => n("arcAsk").hidden = !0, n("arcAsk").onclick = e => {
        e.target.id === "arcAsk" && (n("arcAsk").hidden = !0)
    }, document.addEventListener("keydown", e => {
        e.key === "Escape" && !n("arcAsk").hidden && (n("arcAsk").hidden = !0)
    });
    async function Ia() {
        O("archiveCard");
        let e = n("archiveList");
        e.textContent = "Loading\u2026";
        let t = {};
        try {
            t = JSON.parse(C.get("krillion.log", "{}")) || {}
        } catch {}
        let o = {};
        try {
            o = JSON.parse(C.get("krillion.archlog", "{}")) || {}
        } catch {}
        try {
            let {
                dates: i
            } = await A("/api/archive");
            if (he() !== "#/archive") return;
            Mn = i, e.textContent = "", i.forEach((a, s) => {
                let c = a in t,
                    l = !c && a in o,
                    d = r("a", (c ? "done" : l ? "played" : "") + (c && a in o ? " both" : ""), s === 0 ? "Today" : new Date(a + "T12:00:00Z").toLocaleDateString(void 0, {
                        month: "short",
                        day: "numeric",
                        year: "numeric"
                    }));
                if (d.href = s === 0 ? "/daily" : `/day/${a}`, s > 0 && (d.onclick = f => {
                        f.ctrlKey || f.metaKey || f.shiftKey || (f.preventDefault(), f.stopPropagation(), Ba(a, d.firstChild.textContent, c ? t[a] : null, a in o ? o[a] : null))
                    }), c) {
                    let f = r("span", "chk", "\u2713");
                    f.title = "Played on the day", d.appendChild(f)
                }
                let u = r("small", "arch-sc", c || l ? "" : a);
                if (c) {
                    let f = r("span", "day-pts", `${t[a]}`);
                    f.title = "Your score on the day", u.appendChild(f)
                }
                if (c && a in o && u.append(" / "), a in o) {
                    let f = r("span", "arch-pts", `${o[a]}`);
                    f.title = "Your archive score", u.appendChild(f)
                }(c || l) && u.append(" pts"), d.appendChild(u), e.appendChild(d)
            })
        } catch {
            e.textContent = "Couldn't load the archive."
        }
    }
    async function Fa(e) {
        let t = Je.map(o => n(o)).filter(o => o && !o.hidden);
        t.length && !t.some(o => o.id === "homeCard") ? t.forEach(o => o.classList.add("fade-out")) : Je.forEach(o => {
            let i = n(o);
            i && (i.hidden = !0)
        }), n("introBack").hidden = !0, n("introCard").classList.remove("scores-only"), n("introCard").querySelector(".eyebrow").textContent = "Custom dive", n("introTitle").textContent = "Loading\u2026", n("introMeta").textContent = "", n("introBoard").textContent = "", n("introStart").onclick = null, n("introStart").hidden = !0, n("reportDive").disabled = !0, document.body.classList.add("dive-loading");
        try {
            let o = await A(`/api/dives/${encodeURIComponent(e)}?t=` + Ge()).finally(() => document.body.classList.remove("dive-loading"));
            if (he() !== `#/d/${e}`) return;
            Ne = "", Ya(o), ut(o.rarities, o.tiers), n("introTitle").textContent = o.title, n("introMeta").textContent = `${o.prompts.length} prompt${o.prompts.length>1?"s":""}` + (o.creator ? ` \xB7 made by ${o.creator}` : "") + (o.live ? " \xB7 tiers update after every dive" : ""), Hn(n("introBoard"), o.board), Dt(o.id), n("introStart").hidden = !1, n("introStart").textContent = "\u25BC Begin descent \u25BC", n("reportDive").disabled = !1, n("reportDive").textContent = "Report this dive", n("introStart").onclick = () => Ht({
                mode: "custom",
                diveId: o.id,
                title: o.title,
                prompts: o.prompts,
                rarities: o.rarities || [],
                tiers: o.tiers || {},
                secs: o.secs ?? 25
            }), o.start === "page" ? ni(o, !0) : (O("introCard"), it())
        } catch (o) {
            if (O("introCard"), it(), o.status === 409) {
                Ne = e, Nt = o.message, U("/code");
                return
            }
            n("introTitle").textContent = o.status === 404 || !o.message ? "Dive not found" : o.message, n("introMeta").textContent = "The link may be wrong, or the dive has expired.", n("introStart").hidden = !1, n("introStart").textContent = "Back to home", n("reportDive").disabled = !0, n("introStart").onclick = () => U("/")
        }
    }

    function ni(e, t) {
        let o = n("homeCard"),
            i = o.querySelector(".glitch");
        o.classList.add("dive-mode"), o.querySelector(".tagline").textContent = String(e.title).trim(), o.querySelector(".subline").textContent = (e.creator ? "made by " + e.creator + " \xB7 " : "") + `${e.prompts.length} prompt${e.prompts.length>1?"s":""} \xB7 ` + ia(e) + (e.live ? " \xB7 tiers update after every dive" : ""), n("bestLbl").textContent = "", n("diveLbl").textContent = "";
        let a = n("dailyBtn");
        a.textContent = "\u25BC Begin descent \u25BC", a.href = "/d/" + e.id, a.onclick = s => {
            s.preventDefault(), s.stopPropagation(), !a.dataset.going && (a.dataset.going = "1", qn(), document.body.dataset.card = "promptCard", Bo(), setTimeout(() => {
                delete a.dataset.going, o.classList.remove("dive-mode"), document.body.classList.remove("home"), Je.forEach(c => {
                    let l = n(c);
                    l && (l.hidden = !0)
                }), Ht({
                    mode: "custom",
                    diveId: e.id,
                    title: e.title,
                    prompts: e.prompts,
                    rarities: e.rarities || [],
                    tiers: e.tiers || {},
                    secs: e.secs ?? 25
                })
            }, 340))
        }, n("diveShare").onclick = s => {
            s.preventDefault(), s.stopPropagation(), Zo(location.origin + "/d/" + e.id, n("diveShare"), String(e.title || "Krillion dive"))
        }, n("diveDetails").onclick = s => {
            s.preventDefault(), s.stopPropagation(), o.classList.remove("dive-mode"), document.body.classList.remove("home"), n("introCard").classList.add("scores-only"), n("introCard").querySelector(".eyebrow").textContent = "Scorecard", O("introCard"), it(), n("introBack").hidden = !1, Dt(e.id)
        }, n("introBack").onclick = () => {
            n("introCard").classList.remove("scores-only"), n("introCard").querySelector(".eyebrow").textContent = "Custom dive", ni(e, !0)
        }, document.body.classList.add("home"), O("homeCard"), t === "fade" ? Ha(o) : t && (o.classList.remove("arrive"), o.offsetWidth, o.classList.add("arrive"), setTimeout(() => o.classList.remove("arrive"), 900))
    }

    function Ha(e) {
        e && (e.classList.remove("dive-in", "rise", "swapIn"), e.offsetWidth, e.classList.add("dive-in"), setTimeout(() => e.classList.remove("dive-in"), 700))
    }
    let Gt = Object.entries(L).map(([e, t]) => [e, t.label]),
        Ct = e => {
            let t = n("cTiers") && n("cTiers").querySelector(`[data-t="${e}"]`),
                o = t ? t.querySelector(".t-name").value.trim() : "",
                i = t ? Math.round(Number(t.querySelector(".t-pts").value)) : 0;
            return {
                name: o || ae[e],
                pts: i >= 1 && i <= 100 ? i : Ae[e]
            }
        },
        Vn = e => {
            let t = Ct(e);
            return `${t.name} \xB7 ${t.pts}`
        },
        _a = () => Object.fromEntries(Object.keys(Ae).map(e => {
            let t = Ct(e),
                o = {};
            return t.name !== ae[e] && (o.name = t.name), t.pts !== Ae[e] && (o.points = t.pts), [e, o]
        }).filter(([, e]) => e.name || e.points));

    function Wn(e) {
        let t = n("cTiers");
        t && (t.textContent = "", Object.keys(Ae).forEach(o => {
            let i = r("div", "t-row");
            i.dataset.t = o, i.style.setProperty("--tc", Lo[o]);
            let a = r("img", "t-img");
            a.src = `/tiers/${o==="krillion"?"krillion-gold":o==="tooclever"?"krillion":o}.png`, a.alt = "";
            let s = r("input", "field t-name");
            s.maxLength = 24, s.placeholder = ae[o], s.value = e && e[o] && e[o].name || "", s.setAttribute("aria-label", ae[o] + " name");
            let c = r("input", "field t-pts");
            c.type = "number", c.min = 1, c.max = 100, c.placeholder = String(Ae[o]), c.value = e && e[o] && e[o].points || "", c.setAttribute("aria-label", ae[o] + " points"), i.append(a, s, c, r("span", "small dim", "pts")), t.appendChild(i)
        }))
    }

    function oi() {
        n("cQuestions").querySelectorAll(".answers select option:not(.rar)").forEach(e => {
            Ae[e.value] && (e.textContent = Vn(e.value))
        }), G()
    }

    function et(e = "", t = "plankton", o = "", i = "") {
        let a = r("div", "row"),
            s = r("input", "field");
        s.maxLength = 600, s.placeholder = "Answer (or a, b, c)", s.value = e;
        let c = r("select");
        Gt.forEach(([E]) => {
            let x = r("option", "", Vn(E));
            x.value = E, c.appendChild(x)
        }), c.value = t;
        let l = r("input", "field a-alt");
        l.maxLength = 300, l.placeholder = "Aliases (optional)", l.title = "Aliases: other ways to type this answer (comma separated). They count as the same answer.", l.value = i;
        let d = r("button", "x", "\xD7");
        d.type = "button", d.setAttribute("aria-label", "Remove answer"), d.onclick = () => {
            m.parentNode.children.length > 1 && m.remove()
        };
        let u = r("input", "field a-desc");
        u.maxLength = 100, u.placeholder = "Shown when someone catches this answer (optional)", u.value = o;
        let f = r("button", "x a-desc-ok", "\u2713"),
            g = r("button", "x a-desc-no", "\u2715");
        f.type = g.type = "button", f.title = "Save description", g.title = "Cancel", f.setAttribute("aria-label", "Save description"), g.setAttribute("aria-label", "Cancel");
        let h = r("div", "a-desc-box");
        h.append(u, f, g), h.hidden = !0;
        let y = "",
            w = r("button", "add a-desc-btn");
        w.type = "button";
        let v = () => {
            let E = u.value.trim();
            w.textContent = E ? "\u270E description: " + (E.length > 48 ? E.slice(0, 47) + "\u2026" : E) : "+ description", w.classList.toggle("has", !!E), w.title = E ? "Click to edit the description" : "Add a line shown when someone catches this answer"
        };
        v();
        let b = E => {
            h.hidden || (E || (u.value = y), h.hidden = !0, w.hidden = !1, v())
        };
        w.onclick = () => {
            y = u.value, h.hidden = !1, w.hidden = !0, u.focus()
        }, [f, g].forEach(E => E.addEventListener("mousedown", x => x.preventDefault())), f.onclick = () => b(!0), g.onclick = () => b(!1), u.addEventListener("blur", () => b(!0)), u.addEventListener("keydown", E => {
            (E.key === "Enter" || E.key === "Escape") && (E.preventDefault(), b(E.key === "Enter"))
        }), a.append(s, l, c, d);
        let m = r("div", "arow");
        return m.append(a, w, h), m
    }
    let Xt = e => /[,/]/.test(e) && !/"/.test(e) ? '"' + e + '"' : e,
        ge = e => (e = String(e || "").trim(), e.length > 1 && e[0] === '"' && e[e.length - 1] === '"' ? e.slice(1, -1).trim() : e),
        Se = (e, t) => {
            let o = [],
                i = "",
                a = !1;
            for (let s of String(e || "")) s === '"' && (a = !a), !a && t.test(s) ? (o.push(i), i = "") : i += s;
            return o.push(i), o.map(s => s.trim()).filter(Boolean)
        },
        Zt = e => /,/.test(e) ? Xt(e) : e,
        Fe = () => !n("cDescOn").checked,
        ii = () => [...Gt.map(([e]) => [e, Ct(e).name]), ...dt ? [...n("cRars").children].map(e => [e.dataset.id, "\u2605 " + (e.querySelector('[data-f="name"]').value.trim() || "New rarity")]) : []],
        ai = e => {
            e.rows = Math.min(10, Math.max(1, Math.ceil(e.value.length / 55)))
        };

    function en(e) {
        let t = e.querySelector(".alist");
        if (!t) return;
        let o = {};
        e.querySelectorAll(".answers > .arow").forEach(a => {
            let s = a.querySelector("input").value.trim();
            if (!s) return;
            let c = a.querySelector("select").dataset.want || a.querySelector("select").value,
                l = Se((a.querySelector(".a-alt") || {}).value || "", /,/).map(ge);
            Se(s, /,/).map(ge).forEach((d, u) => (o[c] = o[c] || []).push([d, ...u === 0 ? l : []].map(Xt).join(" / ")))
        }), t.textContent = "";
        let i = ii();
        t.dataset.sig = i.map(a => a.join(":")).join("|"); {
            let a = r("p", "small dim alist-hint");
            a.append("Separate answers with commas. Aliases go after a slash, like "), a.append(r("b", "", "grey / gray")), a.append(". Answers with a comma or slash go in quotes, like "), a.append(r("b", "", '"AC/DC"')), a.append("."), t.append(a)
        }
        i.forEach(([a, s]) => {
            let c = r("textarea", "field");
            c.dataset.t = a, c.placeholder = "a, b, c", c.value = (o[a] || []).join(", "), ai(c), c.addEventListener("input", () => ai(c)), c.addEventListener("change", () => He(e));
            let l = r("label", "alist-row"),
                d = r("span", "small", s);
            l.append(d, c), t.append(l), L[a] && L[a].color && l.style.setProperty("--tc", L[a].color); {
                let u = [...n("cRars").children].find(g => g.dataset.id === a),
                    f = u && u.querySelector('[data-f="color"]');
                f && /^#[0-9a-f]{6}$/i.test(f.value) && (l.classList.add("alist-rar"), l.style.setProperty("--rc", f.value))
            }
        })
    }

    function He(e, t) {
        let o = e.querySelector(".alist");
        if (!o || !o.children.length) return;
        let i = e.querySelector(".answers"),
            a = new Set,
            s = [];
        o.querySelectorAll("textarea").forEach(d => Se(d.value, /[,\n]/).forEach(u => {
            let [f, ...g] = Se(u, /\//).map(ge);
            if (!f) return;
            let h = f.slice(0, 60),
                y = h.toLowerCase();
            a.has(y) || s.length >= 750 || (a.add(y), s.push([Zt(h), d.dataset.t, g.map(Zt).join(", ")]))
        }));
        let c = new Map([...i.querySelectorAll(".arow")].map(d => [ge(d.querySelector("input").value).toLowerCase(), (d.querySelector(".a-desc") || {}).value || ""]));
        i.textContent = "";
        let l = d => !L[d];
        (s.length ? s : [
            ["", "plankton"]
        ]).forEach(([d, u, f]) => {
            let g = et(d, l(u) ? "plankton" : u, c.get(ge(d).toLowerCase()) || "", f || "");
            l(u) && (g.querySelector("select").dataset.want = u), i.appendChild(g)
        }), t || G()
    }
    let xt = () => [...n("cQuestions").children];

    function ri(e) {
        Fe() && e.closest("#cQuestions") && He(e, !0);
        let t = new Set,
            o = [];
        return e.querySelectorAll(".answers > .arow").forEach(i => {
            let a = i.querySelector("select"),
                s = a.dataset.want || a.value,
                c = n("cDescOn").checked ? i.querySelector(".a-desc").value.trim() : "",
                l = Se((i.querySelector(".a-alt") || {}).value || "", /,/).map(ge).filter(Boolean);
            Se(i.querySelector("input").value, /,/).map(ge).filter(Boolean).forEach((d, u) => {
                let f = d.toLowerCase();
                t.has(f) || (t.add(f), o.push({
                    text: d,
                    tier: s,
                    ...c ? {
                        desc: c
                    } : {},
                    ...u === 0 && l.length ? {
                        alt: l
                    } : {}
                }))
            })
        }), o.length ? o : [{
            text: "",
            tier: "plankton"
        }]
    }
    n("cDescOn").onchange = () => {
        n("createCard").classList.toggle("desc-on", n("cDescOn").checked), xt().forEach(e => Fe() ? en(e) : He(e))
    };

    function ja(e) {
        let t = r("details", "bulk");
        t.append(r("summary", "", "Paste a list")); {
            let g = r("p", "small bulk-how");
            g.append("Separate answers with commas. To give them a tier, add | and the tier name"), g.append(r("span", "bulk-desc-only", ", then | and a description if you want one")), g.append('. No tier? They use the tier in the menu below. Aliases go after a slash. Answers with a comma or slash go in "quotes".'), t.append(g);
            let h = r("div", "bulk-ex");
            h.append(r("span", "bulk-ex-t", "Example")), [
                ["pepperoni, cheese, tomato", ""],
                ["pineapple, olives", "rare"],
                ["fig", "deepcut"],
                ["anchovies / anchovy", "krillion", "loved by a brave few"]
            ].forEach(([y, w, v]) => {
                let b = r("div", "bulk-ex-l");
                if (b.append(y), v) {
                    b.append(" | ");
                    let m = r("b", "", (ae[w] || w).toLowerCase());
                    m.style.setProperty("color", L[w].color), b.append(m);
                    let E = r("span", "bulk-desc-only");
                    E.append(" | ", r("span", "bulk-ex-d", v), r("i", "", "  \u2190 aliases + a description")), b.append(E, r("i", "bulk-desc-off", "  \u2190 aliases"))
                } else if (w) {
                    b.append(" | ");
                    let m = r("b", "", (ae[w] || w).toLowerCase());
                    m.style.setProperty("color", L[w].color), b.append(m)
                } else b.append(r("i", "", "  \u2190 no tier: uses the menu below"));
                h.append(b)
            }), t.append(h)
        }
        let o = [],
            i = r("textarea", "field bulk-text");
        i.rows = 5, i.placeholder = "Type or paste your answers here, one per line";
        let a = r("select", "bulk-tier"),
            s = () => {
                let g = a.value || "schooler";
                a.textContent = "", Gt.forEach(([h]) => {
                    let y = r("option", "", Vn(h));
                    y.value = h, a.appendChild(y)
                }), a.value = g
            };
        s(), a.onfocus = s, t.append(i);
        let c = g => {
                let h = String(g || "").toLowerCase().replace(/[^a-z0-9]/g, "");
                if (!h) return null;
                for (let [y, w] of Gt)
                    if (h === y || h === w.toLowerCase().replace(/[^a-z0-9]/g, "") || h === Ct(y).name.toLowerCase().replace(/[^a-z0-9]/g, "")) return y;
                for (let y of n("cRars").children) {
                    let w = y.querySelector('[data-f="name"]');
                    if (w && h === w.value.toLowerCase().replace(/[^a-z0-9]/g, "")) return y.dataset.id
                }
                return /krillion|oneina/.test(h) ? "krillion" : /deep/.test(h) ? "deepcut" : /clever/.test(h) ? "tooclever" : /school/.test(h) ? "schooler" : null
            },
            l = () => i.value.split(`
`).flatMap(g => {
                if (g = g.trim(), !g) return [];
                let [h, y = "", ...w] = g.split("|").map(b => b.trim()), v = w.filter(Boolean).join(" | ");
                return Se(h || "", /,/).map(b => [b, y, v])
            }).filter(([g]) => g),
            d = r("button", "btn ghost bulk-go", "Add these");
        d.type = "button";
        let u = r("div", "bulk-bar");
        u.append(a, d);
        let f = r("span", "small dim");
        return t.append(u, f), d.onclick = () => {
            let g = t.closest(".q"),
                h = g && Fe() && g.closest("#cQuestions");
            h && He(g, !0), [...e.children].forEach(m => {
                !m.querySelector("input").value.trim() && e.children.length > 1 && m.remove()
            });
            let y = new Set([...e.querySelectorAll("input:not(.a-desc)")].map(m => m.value.trim().toLowerCase()).filter(Boolean)),
                w = 0,
                v = !1;
            l().forEach(([m, E, x]) => {
                if (m = m.slice(0, 60), y.has(m.toLowerCase()) || e.children.length >= 750) return;
                y.add(m.toLowerCase());
                let [S, ...T] = Se(m, /\//).map(ge).filter(Boolean);
                m = (S || ge(m)).slice(0, 60);
                let q = c(E) || a.value || "plankton",
                    P = !L[q],
                    H = (x || "").slice(0, 100);
                H && (v = !0);
                let R = e.children.length === 1 && !e.querySelector("input").value.trim() ? e.firstChild : null;
                R && R.remove();
                let $ = et(Zt(m), P ? "plankton" : q, H, T.map(Zt).join(", "));
                P && ($.querySelector("select").dataset.want = q), e.appendChild($), w++
            }), i.value = "";
            let b = v && !n("cDescOn").checked;
            b && (h && xt().forEach(m => {
                m !== g && He(m, !0)
            }), n("cDescOn").checked = !0, n("createCard").classList.add("desc-on")), o.forEach(([m, E]) => {
                E.value.split(/[,\n]/).map(x => x.trim().slice(0, 60)).filter(Boolean).forEach(x => {
                    if (y.has(x.toLowerCase()) || e.children.length >= 750) return;
                    y.add(x.toLowerCase());
                    let S = e.children.length === 1 && !e.querySelector("input").value.trim() ? e.firstChild : null;
                    S ? (S.querySelector("input").value = x, S.querySelector("select").value = m) : e.appendChild(et(x, m)), w++
                }), E.value = ""
            }), h && !b && en(g), f.textContent = w ? "" : " Nothing new to add.", w && (t.open = !1, t.querySelector("summary").textContent = `Paste a list (added ${w})`, setTimeout(tn))
        }, t
    }
    let Kn = 10;

    function tt(e) {
        let t = r("div", "q"),
            o = r("div", "row"),
            i = r("input", "field");
        i.maxLength = 140, i.placeholder = "Prompt, e.g. Name a pizza topping";
        let a = r("button", "x", "\xD7");
        a.type = "button", a.setAttribute("aria-label", "Remove prompt"), a.onclick = () => {
            let y = t.parentElement;
            y && y.children.length > 1 && (t.remove(), y.id === "cQuestions" ? St() : Jn(y, "pAddQ", 10))
        }, o.append(i, a);
        let s = r("div", "small qn"),
            c = r("div", "answers");
        c.appendChild(et("", e ? "krillion" : "plankton"));
        let l = r("button", "add", "+ answer");
        l.type = "button", l.onclick = () => {
            c.children.length < 750 && c.appendChild(et()).querySelector("input").focus()
        };
        let d = r("span", "q-sum"),
            u = r("button", "q-fold", "\u25BE");
        u.type = "button", u.title = "Collapse / expand this prompt";
        let f = r("div", "q-top");
        f.append(u, s, d);
        let g = r("span", "q-tools"),
            h = y => {
                let w = t.parentElement,
                    v = y < 0 ? t.previousElementSibling : t.nextElementSibling;
                !w || !v || (y < 0 ? w.insertBefore(t, v) : w.insertBefore(v, t), Ee = [...w.children].indexOf(t), St())
            };
        return [
            ["\u25C0", "Move prompt left", () => h(-1)],
            ["\u25B6", "Move prompt right", () => h(1)],
            ["Delete", "Delete prompt", () => a.click()]
        ].forEach(([y, w, v], b) => {
            let m = r("button", "q-tool" + (b === 2 ? " q-del" : ""), y);
            m.type = "button", m.setAttribute("aria-label", w), m.title = w, m.onclick = E => {
                E.stopPropagation(), v()
            }, g.append(m)
        }), f.append(g), t.foldSet = y => {
            y && Fe() && t.closest("#cQuestions") && He(t, !0), t.classList.toggle("fold", y), u.textContent = y ? "\u25B8" : "\u25BE";
            let w = [...c.querySelectorAll(".arow > .row > input.field")].filter(v => v.value.trim()).length;
            d.textContent = y ? " \xB7 collapsed" : ""
        }, f.onclick = y => {
            y.target.closest("input") || t.foldSet(!t.classList.contains("fold"))
        }, t.append(f, o, c, r("div", "alist"), l, ja(c)), t
    }
    let Va = e => [...n("cQuestions").children].forEach(t => t.foldSet && t.foldSet(e));
    n("cFoldAll") && (n("cFoldAll").onclick = () => {
        let e = ![...n("cQuestions").children].every(t => t.classList.contains("fold"));
        Va(e), n("cFoldAll").textContent = e ? "Expand all prompts" : "Collapse all prompts"
    });

    function Jn(e, t, o) {
        [...e.children].forEach((i, a) => i.querySelector(".qn").textContent = `PROMPT ${a+1}`), n(t).disabled = e.children.length >= o
    }
    let Ee = 0;

    function tn() {
        let e = n("cQTabs");
        if (!e) return;
        let t = xt();
        if (Ee = Math.max(0, Math.min(Ee, t.length - 1)), e.textContent = "", t.forEach((o, i) => {
                o.classList.toggle("q-off", i !== Ee);
                let a = ((o.querySelector(".row .field") || {}).value || "").trim(),
                    s = r("button", "c-qtab" + (i === Ee ? " on" : ""), `${i+1}. ${a||"New prompt"}`);
                s.type = "button", s.setAttribute("role", "tab"), s.title = a;
                let c = Fe() && o.querySelector(".alist textarea") ? [...o.querySelectorAll(".alist textarea")].reduce((l, d) => l + d.value.split(/[,\n]/).filter(u => u.trim()).length, 0) : [...o.querySelectorAll(".answers > .arow > .row > input.field")].reduce((l, d) => l + d.value.split(",").filter(u => u.trim()).length, 0); {
                    let l = r("span", "c-qn", String(c));
                    l.title = c + (c === 1 ? " answer" : " answers"), s.title = (a ? a + " \xB7 " : "") + l.title, s.append(l)
                }
                s.onclick = () => {
                    Ee = i, tn()
                }, e.appendChild(s)
            }), t.length < Kn) {
            let o = r("button", "c-qtab c-qadd", "+ Add prompt");
            o.type = "button", o.onclick = () => n("cAddQ").click(), e.appendChild(o)
        }
    }

    function St() {
        let e = n("cQuestions").children.length;
        [...n("cQuestions").children].forEach((t, o) => t.querySelector(".qn").textContent = `PROMPT ${o+1} OF ${e}`), setTimeout(tn), n("cAddQ").disabled = n("cQuestions").children.length >= Kn, n("cAddQ2").hidden = n("cAddQ").disabled, Fe() && xt().forEach(t => {
            let o = t.querySelector(".alist");
            o && !o.children.length && en(t)
        })
    }
    let nn = "krillion.myDives";

    function oe() {
        try {
            let e = JSON.parse(C.get(nn, "[]"));
            return Array.isArray(e) ? e.filter(t => t && t.id && t.key) : []
        } catch {
            return []
        }
    }

    function si(e) {
        C.set(nn, JSON.stringify([e, ...oe().filter(t => t.id !== e.id)].slice(0, 100)))
    }
    let Q = null;

    function nt(e) {
        let t = n("createCard"),
            o = t.dataset.mode;
        t.dataset.mode = e, document.body.classList.toggle("c-sub", e !== "land"), o && o !== e && !matchMedia("(prefers-reduced-motion: reduce)").matches && (t.classList.remove("c-swap"), t.offsetWidth, t.classList.add("c-swap")), n("createCard").classList.toggle("picking", e === "pick");
        let i = performance.now() - (+t.dataset.shownAt || 0) < 400 && t.classList.contains("landing") !== (e === "land");
        i && t.classList.add("no-tr"), n("createCard").classList.toggle("landing", e === "land"), n("cLand").hidden = e !== "land", i && (t.offsetWidth, requestAnimationFrame(() => t.classList.remove("no-tr")));
        let a = oe().length;
        n("cLandEdit").disabled = !a, n("cLandN").textContent = a ? "(" + a + ")" : "", n("cLandEdit").querySelector("span").textContent = a ? "Edit or play one you made." : "None on this device yet.", n("cLandBack").hidden = !0;
        let s = e === "new" || e === "pick";
        n("cHome").innerHTML = s ? "&larr; Back" : "&larr; Home", n("cHome").dataset.back = s ? "1" : "", n("cPick").hidden = e !== "pick", n("cEditOpen").hidden = !0, n("cEditTop").hidden = !0, n("cEditCancel").hidden = e !== "edit", n("cEditOther").hidden = e !== "edit" || oe().length < 2, n("cHead").textContent = e === "pick" ? "Your dives" : e === "edit" ? "Edit your dive" : "Make your own krillion", n("cSave").textContent = e === "edit" ? "Save changes" : "Publish dive"
    }

    function Qn(e) {
        Q = e, nt(e ? "edit" : "new")
    }
    let Wa = 0,
        Ka = ["#ffd166", "#ff9f43", "#ff5d6c", "#ff5dd8", "#b48cff", "#4da8ff", "#4de3ff", "#3fd17a", "#9acd32", "#e8edf5"];

    function Ja(e, t) {
        let o = r("div", "cpick"),
            i = r("div", "cp-sq"),
            a = r("i"),
            s = r("div", "cp-hue"),
            c = r("i"),
            l = r("input", "field cp-hex");
        l.maxLength = 7, i.appendChild(a), s.appendChild(c), o.append(i, s, l);
        let d = 0,
            u = [1, 1],
            f = (b, m, E) => {
                let x = S => {
                    let T = (S + b / 60) % 6;
                    return Math.round(255 * (E - E * m * Math.max(0, Math.min(T, 4 - T, 1))))
                };
                return "#" + [x(5), x(3), x(1)].map(S => S.toString(16).padStart(2, "0")).join("")
            },
            g = b => {
                let m = parseInt(b.slice(1), 16),
                    E = (m >> 16) / 255,
                    x = (m >> 8 & 255) / 255,
                    S = (m & 255) / 255,
                    T = Math.max(E, x, S),
                    q = T - Math.min(E, x, S);
                return [Ao(b), T ? q / T : 0, T]
            },
            h = () => {
                i.style.background = `linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,hsl(${d},100%,50%))`, a.style.left = u[0] * 100 + "%", a.style.top = (1 - u[1]) * 100 + "%", c.style.left = d / 360 * 100 + "%"
            },
            y = () => {
                let b = f(d, u[0], u[1]);
                l.value = b, h(), t(b)
            },
            w = (b, m) => b.addEventListener("pointerdown", E => {
                b.setPointerCapture(E.pointerId);
                let x = S => {
                    let T = b.getBoundingClientRect();
                    m(Math.min(1, Math.max(0, (S.clientX - T.left) / T.width)), Math.min(1, Math.max(0, (S.clientY - T.top) / T.height))), y()
                };
                x(E), b.onpointermove = x, b.onpointerup = () => {
                    b.onpointermove = null
                }
            });
        w(i, (b, m) => {
            u = [b, 1 - m]
        }), w(s, b => {
            d = b * 359.9
        }), l.addEventListener("change", () => {
            let b = l.value.trim();
            if (/^#?[0-9a-f]{6}$/i.test(b)) {
                let m = (b[0] === "#" ? b : "#" + b).toLowerCase();
                [d, u[0], u[1]] = g(m), h(), t(m)
            }
        });
        let v = b => {
            b.toLowerCase() !== l.value.toLowerCase() && (l.value = b, [d, u[0], u[1]] = g(b), h())
        };
        return v(e), {
            node: o,
            set: v
        }
    }

    function Un(e = {}) {
        let t = r("div", "rar-card");
        t.dataset.id = e.id || "n" + ++Wa;
        let o = (N, B, ie) => {
                let j = r("label", "rar-f");
                return j.append(r("span", "rar-l", N), ie), B && j.appendChild(r("span", "rar-h", B)), j
            },
            i = r("input", "field");
        i.dataset.f = "name", i.maxLength = 24, i.placeholder = "e.g. Zombillion", i.value = e.name || "";
        let a = r("input", "field");
        a.dataset.f = "desc", a.maxLength = 60, a.placeholder = "e.g. Risen from the deep.", a.value = e.desc || "";
        let s = r("input", "field");
        s.dataset.f = "points", s.type = "number", s.min = 1, s.max = 100, s.value = e.points || 100;
        let c = r("input", "field");
        c.dataset.f = "odds", c.type = "number", c.min = 2, c.placeholder = "e.g. 1000000", c.value = e.odds || "";
        let l = r("input");
        l.dataset.f = "color", l.type = "hidden", l.value = e.color || "#ffd166";
        let d = r("div", "rar-sw"),
            u = N => {
                l.value = N, X(), G()
            };
        Ka.forEach(N => {
            let B = r("button", "sw");
            B.type = "button", B.style.background = N, B.title = N, B.dataset.c = N, B.onclick = () => u(N), d.appendChild(B)
        });
        let f = Ja(l.value, u),
            g = (N, B) => {
                let ie = N === "sprite" ? wn : pt,
                    j = r("select", "field");
                return j.dataset.f = N, ie.forEach(W => {
                    let Z = r("option", "", ke[W] || L[W].label.replace("One in a krillion", "Krillion"));
                    Z.value = W, j.appendChild(Z)
                }), j.value = ie.includes(B) ? B : "krillion", j
            },
            h = r("input");
        h.type = "hidden", h.dataset.f = "sprite", h.value = wn.includes(e.sprite) || De(e.sprite) ? e.sprite : "krillion";
        let y = g("spritePick", pt.includes(h.value) ? h.value : "krillion");
        y.innerHTML = "", pt.forEach(N => {
            let B = r("option", "", ke[N] || L[N].label.replace("One in a krillion", "Krillion"));
            B.value = N, y.appendChild(B)
        });
        let w = r("option", "", "Emojis \u2192");
        w.value = "emoji", y.appendChild(w);
        let v = r("div", "emo-box");
        v.hidden = !0;
        let b = N => De(N) || !!ke[N],
            m = () => {
                y.value = b(h.value) ? "emoji" : h.value, w.textContent = De(h.value) ? "Emoji " + h.value.slice(2) : ke[h.value] ? "Emoji: " + ke[h.value] : "Emojis \u2192"
            };

        function E() {
            if (v.childElementCount) return;
            let N = r("div", "emo-tabs"),
                B = r("div", "emo-grid"),
                ie = j => {
                    [...N.children].forEach((W, Z) => W.classList.toggle("on", Z === j)), B.textContent = "", Mo[j][1].split(" ").forEach(W => {
                        let Z = W[0] === "@" ? W.slice(1) : "e:" + W,
                            Me = r("button", "emo");
                        Me.type = "button", Me.title = W[0] === "@" ? ke[Z] : W;
                        let xo = r("img");
                        xo.src = xn(Z), xo.alt = Me.title, Me.appendChild(xo), Me.classList.toggle("on", h.value === Z), Me.onclick = () => {
                            h.value = Z, [...B.children].forEach(Hi => Hi.classList.toggle("on", Hi === Me)), m(), X(), G()
                        }, B.appendChild(Me)
                    })
                };
            Mo.forEach(([j], W) => {
                let Z = r("button", "emo-tab", j);
                Z.type = "button", Z.onclick = () => ie(W), N.appendChild(Z)
            }), v.append(N, B), ie(0)
        }
        y.addEventListener("change", () => {
            y.value === "emoji" ? (E(), v.hidden = !1, b(h.value) || (h.value = "e:\u{1F419}", m())) : (h.value = y.value, v.hidden = !0), X(), G()
        }), b(h.value) && E(), m();
        let x = g("anim", e.anim),
            S = r("div", "rar-pv"),
            T = r("img"),
            q = r("b"),
            P = r("span", "small"),
            H = r("span", "small dim"),
            R = r("div");
        R.append(q, P, H), S.append(T, R);
        let $ = r("button", "x", "Remove");
        $.type = "button", $.onclick = () => {
            t.remove(), G()
        };
        let Y = r("button", "x rar-done", "Done");
        Y.type = "button";
        let z = r("button", "x rar-edit", "Edit");
        z.type = "button", Y.onclick = () => {
            if (!i.value.trim()) {
                i.focus();
                return
            }
            v.hidden = !0, t.classList.add("shut")
        }, z.onclick = () => t.classList.remove("shut"), S.appendChild(z);

        function X() {
            let N = Math.min(100, Math.max(1, Number(s.value) || 50)),
                B = Number(c.value) || 0,
                ie = l.value;
            [...d.children].forEach(W => W.classList.toggle("on", W.dataset.c === ie)), f.set(ie);
            let j = h.value;
            T.src = xn(j), T.classList.toggle("pix", De(j)), T.style.filter = Sn(j) ? "" : Do(ie), q.textContent = (i.value.trim() || "Your rarity").toUpperCase(), q.style.color = ie, P.textContent = `+${N} PTS \xB7 sink ${(N*10).toLocaleString()}m`, H.textContent = a.value.trim() || (B >= 2 ? `A 1 in ${To(B)} find.` : "A rarity made for this dive.")
        }[i, a, s, c].forEach(N => N.addEventListener("input", () => {
            X(), G()
        }));
        let K = r("input");
        K.type = "checkbox", K.dataset.f = "swap", K.checked = !e.keep;
        let Bi = r("label", "rar-swap");
        Bi.append(K, r("span", "", " Change your buddy to this sprite when it's found")), [x, K].forEach(N => N.addEventListener("change", () => {
            X(), G()
        }));
        let Co = r("div", "rar-grid");
        Co.append(o("Name", "Shown in big letters when it's found", i), o("Description (optional)", "The line under the name", a), o("Points (1 to 100)", "Each point sinks 10m", s), o("How rare? (optional)", "Just the number: 1000000 shows \u201CA 1 in 1M find.\u201D", c), o("Sprite", "", y), o("Animation", "", x));
        let Ii = r("div", "rar-f");
        Ii.append(r("span", "rar-l", "Colour"), d, f.node, l);
        let Fi = r("div", "rar-btns");
        Fi.append(Y, $);
        let qt = r("button", "emo-open", "change emoji");
        return qt.type = "button", qt.onclick = () => {
            E(), v.hidden = !v.hidden
        }, y.addEventListener("change", () => {
            qt.hidden = !b(h.value)
        }), qt.hidden = !b(h.value), Co.querySelector("[data-f=spritePick]").parentNode.append(qt, h), t.append(S, Co, v, Bi, Ii, Fi), e.name && t.classList.add("shut"), X(), t
    }
    let Yn = () => [...n("cRars").children].map(e => {
        let t = o => e.querySelector(`[data-f="${o}"]`).value;
        return {
            id: e.dataset.id,
            name: t("name").trim(),
            desc: t("desc").trim(),
            color: t("color"),
            points: Number(t("points")) || 50,
            odds: Number(t("odds")) || 0,
            sprite: t("sprite"),
            anim: t("anim"),
            keep: !e.querySelector('[data-f="swap"]').checked
        }
    }).filter(e => e.name);

    function Qa() {
        let e = n("cShallow");
        if (!e) return;
        let t = Object.keys(Ae).filter(i => i !== "tooclever").map(i => Ct(i).pts).concat((n("cRars") ? Yn() : []).map(i => i.points)),
            o = Math.max(0, ...t.filter(i => i > 0));
        e.hidden = !(o && o < 50), e.hidden || (e.textContent = `Heads up: your highest tier is only ${o} points, so this dive will be very shallow (at most ${o*10}m a prompt). The usual top tier is 100.`)
    }

    function G() {
        if (Qa(), n("cAddRar").hidden = n("cRars").children.length >= 3, Fe()) {
            let i = ii().map(a => a.join(":")).join("|");
            xt().forEach(a => {
                let s = a.querySelector(".alist");
                s && s.children.length && s.dataset.sig !== i && (He(a, !0), en(a))
            })
        }[...n("cRars").children].forEach(i => {
            let a = (i.querySelector('[data-f="color"]') || {}).value;
            /^#[0-9a-f]{6}$/i.test(a || "") && document.querySelectorAll('#cQuestions .alist textarea[data-t="' + i.dataset.id + '"]').forEach(s => {
                let c = s.closest(".alist-row");
                c.classList.add("alist-rar"), c.style.setProperty("--rc", a)
            })
        });
        let e = Yn(),
            t = dt && n("cRars").children.length < 3,
            o = e.map(i => i.id + i.name + i.color).join("|") + t;
        n("cQuestions").querySelectorAll(".answers select").forEach(i => {
            if (i.dataset.rsig === o && !i.dataset.want) return;
            i.dataset.rsig = o;
            let a = i.dataset.want || i.value;
            if (i.querySelectorAll("option.rar").forEach(c => c.remove()), (dt ? e : []).forEach(c => {
                    let l = r("option", "rar", "\u2605 " + c.name);
                    l.value = c.id, l.style.color = c.color, i.appendChild(l)
                }), t) {
                let c = r("option", "rar", "+ Custom rarity\u2026");
                c.value = "__new", i.appendChild(c)
            }
            let s = [...i.options].some(c => c.value === a && a !== "__new");
            i.value = s ? a : i.value, s || !dt ? delete i.dataset.want : !L[a] && a !== "__new" && n("cRars").querySelector(`[data-id="${a}"]`) && (i.dataset.want = a)
        }), n("cQuestions").querySelectorAll(".answers select").forEach(i => {
            let a = i.selectedOptions[0];
            i.style.color = a && a.classList.contains("rar") && a.value !== "__new" ? a.style.color : "", [...i.options].forEach(s => {
                (!s.classList.contains("rar") || s.value === "__new") && (s.style.color = "#dfe8f2")
            })
        })
    }
    n("cQuestions").addEventListener("focusin", e => {
        e.target.matches(".answers select") && (e.target.dataset.prev = e.target.value)
    }), n("cQuestions").addEventListener("change", e => {
        let t = e.target;
        if (!t.matches(".answers select")) return;
        if (t.value !== "__new") {
            G();
            return
        }
        if (t.value = t.dataset.prev && t.dataset.prev !== "__new" ? t.dataset.prev : t.options[0].value, n("cRars").children.length >= 3) return;
        let o = Un();
        n("cRars").appendChild(o), n("cRarBox").open = !0, G();
        let i = o.querySelector('[data-f="name"]');
        i.addEventListener("input", function a() {
            i.value.trim() && (i.removeEventListener("input", a), t.dataset.want = o.dataset.id, t.dataset.rsig = "", G())
        }), o.scrollIntoView({
            block: "center",
            behavior: "smooth"
        }), setTimeout(() => i.focus({
            preventScroll: !0
        }), 350)
    }), n("cAddRar").onclick = () => {
        n("cRars").children.length < 3 && (n("cRars").appendChild(Un()), G())
    }, new MutationObserver(G).observe(n("cQuestions"), {
        childList: !0,
        subtree: !0
    }), n("cQuestions").addEventListener("input", e => {
        e.target.matches(".q > .row > .field") && tn()
    }), n("cTiers") && (Wn({}), n("cTiers").addEventListener("input", oi), n("cTierReset").onclick = () => {
        Wn({}), oi()
    });

    function on(e) {
        Ee = 0, Wn(e.tiers || {}), n("cTierBox") && (n("cTierBox").open = !!(e.tiers && Object.keys(e.tiers).length)), n("cRars").textContent = "", (e.rarities || []).forEach(i => n("cRars").appendChild(Un(i))), n("cRarBox").open = !!(e.rarities && e.rarities.length), n("cTitle").value = e.title || "", n("cCreator").value = e.creator || "", no(e.tags || []), n("cPublic").checked = !!e.public, n("cTos").checked = !!e.public, n("cRules").hidden = !e.public; {
            let i = document.querySelector(`input[name="cVis"][value="${e.public?"public":"private"}"]`);
            i && (i.checked = !0)
        }
        let t = e.start === "card" ? "card" : "page";
        document.querySelectorAll('input[name="cStart"]').forEach(i => {
            i.checked = i.value === t
        }), n("cSecs").value = String(e.secs ?? 25), ki(), n("cDescOn").checked = !1, n("createCard").classList.remove("desc-on");
        let o = n("cQuestions");
        o.textContent = "", (e.questions || []).forEach((i, a) => {
            let s = tt(a === 0);
            s.querySelector(".row .field").value = i.prompt;
            let c = s.querySelector(".answers");
            c.textContent = "", i.answers.some(l => l.desc) && (n("cDescOn").checked = !0, n("createCard").classList.add("desc-on")), i.answers.forEach(l => {
                let d = et(/,/.test(l.text) ? Xt(l.text) : l.text, l.tier, l.desc || "", (l.alt || []).map(u => /,/.test(u) ? Xt(u) : u).join(", "));
                /^x[1-3]$/.test(l.tier) && (d.querySelector("select").dataset.want = l.tier), c.appendChild(d)
            }), o.appendChild(s)
        }), o.children.length || o.appendChild(tt(!0)), St()
    }
    async function li(e) {
        let t = oe().find(o => o.id === e);
        if (!t) {
            n("cErr").textContent = "This browser can't edit that dive.";
            return
        }
        n("cErr").textContent = "Loading your dive\u2026";
        try {
            let o = await A(`/api/dives/${e}/edit`, {
                key: t.key
            });
            on(o), Qn({
                id: e,
                key: t.key,
                title: o.title
            }), n("cErr").textContent = "", n("createCard").scrollTop = 0
        } catch (o) {
            n("cErr").textContent = o.message
        }
    }
    let an = "new",
        rn = "";

    function sn() {
        let e = oe(),
            t = n("cMine"),
            o = e.map((c, l) => ({ ...c,
                t: c.at || -l
            })).sort((c, l) => c.t - l.t).map((c, l) => ({ ...c,
                n: l + 1
            })),
            i = an === "title" ? o.slice().sort((c, l) => c.title.localeCompare(l.title, void 0, {
                sensitivity: "base"
            })) : an === "new" ? o.slice().reverse() : o,
            a = rn ? i.filter(c => c.title.toLowerCase().includes(rn) || c.id.includes(rn)) : i;
        t.textContent = "";
        let s = n("cPick").querySelector(".comm-sort");
        if (!s) {
            s = r("div", "comm-sort"), [
                ["new", "Newest"],
                ["title", "Title A\u2013Z"]
            ].forEach(([l, d]) => {
                let u = r("button", "chip", d);
                u.type = "button", u.dataset.k = l, u.onclick = () => {
                    an = l, sn()
                }, s.append(u)
            });
            let c = r("input", "field comm-who");
            c.placeholder = "Search your dives\u2026", c.maxLength = 60, c.setAttribute("aria-label", "Search your dives"), c.oninput = () => {
                rn = c.value.trim().toLowerCase(), sn()
            }, s.append(c), t.before(s)
        }[...s.children].forEach(c => c.classList.toggle("on", c.dataset.k === an)), a.forEach(c => {
            let l = r("div", "comm-item mine-pick"),
                d = r("span", "comm-txt");
            d.append(r("b", "", c.title), r("small", "dim", "/d/" + c.id));
            let u = r("a", "btn ghost mini mine-edit", "Play");
            u.href = "/d/" + c.id;
            let f = r("button", "btn ghost mini mine-edit", "Edit");
            f.type = "button";
            let g = r("button", "btn ghost mini mine-del", "Del");
            g.type = "button";
            let h = r("span", "mine-acts");
            h.append(u, f, g), l.append(r("span", "mine-num", "#" + c.n), d, h), f.onclick = () => li(c.id), g.onclick = async () => {
                if (confirm(`Delete "${c.title}" for good?

The link stops working and its plays, catch and scores are erased. This can't be undone.`)) {
                    g.disabled = !0, g.textContent = "\u2026";
                    try {
                        await A(`/api/dives/${c.id}/edit`, {
                            key: c.key,
                            delete: !0
                        })
                    } catch (y) {
                        if (y.status !== 404) {
                            g.disabled = !1, g.textContent = "Del", alert(y.message || "Couldn't delete. Try again.");
                            return
                        }
                    }
                    if (C.set(nn, JSON.stringify(oe().filter(y => y.id !== c.id))), !oe().length) {
                        nt("new");
                        return
                    }
                    sn()
                }
            }, t.append(l)
        }), a.length || t.append(r("p", "small dim", "No dives match that."))
    }
    n("cEditCancel").onclick = () => {
        Q && on({}), Qn(null), n("cErr").textContent = ""
    }, n("sharedBack").onclick = e => {
        e.preventDefault(), history.pushState(null, "", "/create"), ci()
    }, n("cEditTop").onclick = () => n("cEditOpen").click(), n("cLandNew").onclick = () => {
        nt("new"), n("createCard").scrollTop = 0
    }, n("cLandEdit").onclick = () => n("cEditOpen").click(), n("cHome").addEventListener("click", e => {
        n("cHome").dataset.back && (e.preventDefault(), e.stopPropagation(), n("cLandBack").onclick())
    }), n("cLandBack").onclick = () => {
        nt("land"), n("cErr").textContent = "", n("createCard").scrollTop = 0
    }, n("cEditOpen").onclick = () => {
        sn(), nt("pick"), n("cErr").textContent = ""
    }, n("cEditOther").onclick = () => n("cEditOpen").click();

    function ci() {
        O("createCard"), n("createCard").scrollTop = 0, n("cQuestions").children.length || (n("cQuestions").appendChild(tt(!0)), St()), n("cErr").textContent = "";
        let e = new URLSearchParams(location.search).get("edit");
        !Q && !e && nt("land"), e && (!Q || Q.id !== e) && li(e)
    }
    let Ua = "plays",
        Mr = 0,
        Ar = "",
        Dr = 0,
        zn = "krillion.recentDives";

    function Gn() {
        try {
            let e = JSON.parse(C.get(zn, "[]"));
            if (!Array.isArray(e)) return [];
            let t = e.filter(o => o && o.id && Date.now() - (o.at || 0) < 24 * 36e5);
            return t.length !== e.length && C.set(zn, JSON.stringify(t)), t
        } catch {
            return []
        }
    }

    function Ya(e) {
        let t = {
            id: e.id,
            title: String(e.title || ""),
            creator: e.creator || "",
            n: (e.prompts || []).length,
            at: Date.now()
        };
        C.set(zn, JSON.stringify([t, ...Gn().filter(o => o.id !== e.id)].slice(0, 30)))
    }
    let di = ["Science", "History", "Geography", "Food", "Sports", "Music", "Movies & TV", "Animals", "Games", "Religion", "Literature", "Philosophy", "Math", "Creative", "Fun"],
        Et = "",
        ot = "",
        ui = 0,
        Lt = 0,
        Le = "";

    function za(e) {
        if (e.crown) return ["Crowned \xB7 one of the 3 top-rated dives", "krillion-gold", "gold crown"];
        let t = e.plays || 0;
        return t >= 1e3 ? ["Gold krill \xB7 1,000+ plays", "krillion-gold", "gold"] : t >= 750 ? ["Deep cut \xB7 750+ plays", "deepcut", ""] : t >= 500 ? ["Rare \xB7 500+ plays", "rare", ""] : t >= 250 ? ["Schooler \xB7 250+ plays", "schooler", ""] : ["Krill \xB7 under 250 plays", "krillion", ""]
    }

    function Ga(e) {
        let t = r("a", "dcard");
        if (t.href = "/#/d/" + e.id, t.addEventListener("click", () => {
                try {
                    sessionStorage.setItem("krillion.brReturn", JSON.stringify({
                        id: e.id,
                        mode: Le || "all"
                    }))
                } catch {}
            }), e.official ? t.classList.add("official") : e.ours ? t.classList.add("ours") : e.approved && t.classList.add("approved"), e.side) t.classList.add("plain");
        else {
            let [f, g, h] = za(e), y = r("span", "dk " + h), w = r("img");
            w.src = "/tiers/" + g + ".png", w.alt = "", w.loading = "lazy", y.title = f, y.setAttribute("aria-label", f), y.append(w), t.append(y)
        }
        let o = r("span", "dc-t"),
            i = r("span", "comm-tags");
        e.ours && !e.official && i.append(r("span", "comm-tag ours", "KRILLION.CA")), e.official && i.append(r("span", "comm-tag", `OFFICIAL \xB7 Community Dive #${e.official}`)), e.approved && i.append(r("span", "comm-tag dev", "DEV APPROVED")), e.id === rt && !e.official && i.append(r("span", "comm-tag feat", "\u2605 FEATURED")), e.rar && i.append(r("span", "comm-tag rar", "Custom rarity")), i.classList.add("dc-tags"), t.prepend(i);
        let a = r("b", "", e.title || e.id);
        o.append(a), o.append(r("small", "dim", [e.n ? `${e.n} prompt${e.n===1?"":"s"}` : "", e.creator ? "by " + e.creator : ""].filter(Boolean).join(" \xB7 ") || (e.side ? "" : "/d/" + e.id))), (e.tags || []).length && o.append(r("small", "dc-themes", e.tags.join(" \xB7 "))), t.append(o);
        let s = r("span", "dc-stats"),
            c = e.plays || 0,
            l = r("span", "dc-code", e.id),
            d = r("span", "dc-copy", "copy");
        d.setAttribute("role", "button"), d.tabIndex = 0, d.title = "Copy the dive link", d.setAttribute("aria-label", "Copy link to " + (e.title || e.id));
        let u = async f => {
            f.preventDefault(), f.stopPropagation();
            let g = location.origin + "/d/" + e.id;
            try {
                await navigator.clipboard.writeText(g)
            } catch {
                let y = r("input");
                y.value = g, document.body.append(y), y.select();
                try {
                    document.execCommand("copy")
                } catch {}
                y.remove()
            }
            d.textContent = "Copied!", d.classList.add("ok"), setTimeout(() => {
                d.textContent = "copy", d.classList.remove("ok")
            }, 1400)
        };
        return d.addEventListener("click", u), d.addEventListener("keydown", f => {
            (f.key === "Enter" || f.key === " ") && u(f)
        }), l.append(d), s.append(r("span", "", e.side || c.toLocaleString() + " play" + (c === 1 ? "" : "s")), r("span", "dc-star", e.votes ? e.stars.toFixed(1) + " \u2605" : "")), t.append(s, l), t
    }
    let _e = "plays",
        je = "cards";
    try {
        localStorage.getItem("krillion.brLayout") === "list" && (je = "list")
    } catch {}
    let Xa = !0;

    function pi() {
        let e = n("brBar");
        if (!e.children.length) {
            [
                ["plays", "Most played"],
                ["new", "Newest"],
                ["official", "Official"],
                ["mine", "Created"]
            ].forEach(([s, c]) => {
                let l = r("button", "chip br-tab", c);
                l.type = "button", l.dataset.k = s, l.onclick = () => {
                    _e !== s && (_e = s, Tt())
                }, e.append(l)
            });
            let o = r("select", "field br-tag");
            o.setAttribute("aria-label", "Filter by tag"), ["", ...di].forEach(s => {
                let c = r("option", "", s || "All tags");
                c.value = s, o.append(c)
            }), o.onchange = () => {
                Et = o.value, Tt()
            };
            let i = r("input", "field comm-who");
            i.placeholder = "Search dive or creator\u2026", i.maxLength = 40, i.setAttribute("aria-label", "Search by dive name or creator"), i.oninput = () => {
                clearTimeout(ui), ui = setTimeout(() => {
                    ot = i.value.trim().toLowerCase(), Tt()
                }, 250)
            };
            let a = r("button", "chip br-lay");
            a.type = "button", a.onclick = () => {
                je = je === "list" ? "cards" : "list";
                try {
                    localStorage.setItem("krillion.brLayout", je)
                } catch {}
                pi(), Tt()
            }, e.append(o, i, a)
        }
        let t = e.querySelector(".br-lay");
        t.textContent = je === "list" ? "\u25A6 Cards" : "\u2630 List", t.title = je === "list" ? "Show dives as cards" : "Show dives as a list", e.querySelectorAll(".br-tab").forEach(o => o.classList.toggle("on", o.dataset.k === _e)), e.querySelector(".br-tag").hidden = !Xa || _e === "mine"
    }

    function Xn(e, t, o) {
        let i = je === "list",
            a = r("div", i ? "comm-list br-list" : "br-grid"),
            s = l => {
                if (!i) {
                    a.append(Ga(l)), fi(a.lastChild);
                    return
                }
                Za(a, [l], !1, !0), fi(a.lastChild), a.lastChild.addEventListener("click", () => {
                    try {
                        sessionStorage.setItem("krillion.brReturn", JSON.stringify({
                            id: l.id,
                            mode: Le || "all"
                        }))
                    } catch {}
                })
            };
        e.forEach(s);
        let c = r("div");
        if (c.append(a), o && t != null) {
            let l = r("button", "chip br-loadmore", "Load more");
            l.type = "button", l.onclick = async () => {
                l.disabled = !0;
                try {
                    let d = await yi(t + "&offset=" + a.children.length);
                    (d.dives || []).forEach(s), l.hidden = !d.more || !(d.dives || []).length
                } catch {} finally {
                    l.disabled = !1
                }
            }, c.append(l)
        }
        return c
    }
    let ln = null,
        Zn = 0,
        hi = 0;

    function fi(e) {
        !e || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches || (ln || (ln = new IntersectionObserver(t => {
            t.forEach(o => {
                if (!o.isIntersecting) return;
                ln.unobserve(o.target), performance.now() - hi > 400 && (Zn = 0), hi = performance.now(), o.target.style.transitionDelay = Math.min(Zn++, 12) * 70 + "ms", o.target.classList.add("lz-in");
                let i = o.target;
                setTimeout(() => {
                    i.classList.remove("lz", "lz-in"), i.style.transitionDelay = ""
                }, Math.min(Zn, 12) * 70 + 800)
            })
        }, {
            root: null,
            rootMargin: "0px 0px -20px 0px",
            threshold: .05
        })), e.classList.add("lz"), ln.observe(e))
    }
    let eo = new Map;
    async function mi(e) {
        let t = e.map(o => o.id).filter(o => !eo.has(o));
        if (t.length) try {
            ((await (await fetch("/api/mydives?ids=" + t.join(","))).json()).dives || []).forEach(i => eo.set(i.id, i))
        } catch {}
        return e.map(o => eo.get(o.id) || o)
    }
    let yi = e => fetch("/api/community?" + e, {
        headers: {
            "x-kd": F()
        },
        cache: oo ? "reload" : "default"
    }).then(t => t.json());
    async function Tt() {
        Le !== "mine" && pi();
        let e = n("browse"),
            t = ++Lt;
        n("brBar").hidden = Le === "mine", e.classList.add("loading");
        try {
            let o;
            if (Le === "mine") {
                let a = Gn().map(s => ({ ...s,
                    side: "opened " + kn(s.at)
                }));
                a.length && (a = await mi(a)), o = [a.length ? Xn(a, null) : r("p", "small dim", "No recent dives on this device yet.")]
            } else if (_e === "mine") {
                let a = oe().map(s => ({
                    id: s.id,
                    title: s.title || s.id,
                    side: s.at ? "made " + kn(s.at) : "yours"
                })).filter(s => !ot || s.title.toLowerCase().includes(ot));
                a.length && (a = await mi(a)), o = [a.length ? Xn(a, null) : r("p", "small dim", "You haven't made a dive on this device yet.")]
            } else {
                let a = new URLSearchParams;
                _e !== "new" && a.set("sort", _e), Et && a.set("tag", Et), ot && a.set("creator", ot);
                let s = await yi(a.toString());
                s.featured && (rt = s.featured.id);
                let c = ot ? "No dives by that creator yet." : Et ? "No dives tagged " + Et + " yet. Make one and pick the tag!" : "No community dives yet. Make one and tick \u201CList it in community dives\u201D.";
                o = [(s.dives || []).length ? Xn(s.dives, a.toString(), s.more) : r("p", "small dim", c)]
            }
            if (t !== Lt) return;
            let i = () => {
                e.textContent = "", e.append(...o)
            };
            Le === "mine" ? to(n("codeCard"), () => {
                n("codeCard").style.minHeight = "", i()
            }) : i(), oo = !1
        } catch {
            t === Lt && (e.textContent = "", e.append(r("p", "small dim", "Couldn't load community dives. Try again in a bit.")))
        } finally {
            t === Lt && (e.classList.remove("loading"), n("codeCard").style.minHeight && to(n("codeCard"), () => {
                n("codeCard").style.minHeight = ""
            }))
        }
    }

    function to(e, t) {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches || e.hidden) return t();
        let o = e.offsetHeight;
        t();
        let i = e.offsetHeight;
        Math.abs(i - o) < 4 || (clearTimeout(e._ssT), e.style.transition = "none", e.style.height = o + "px", e.style.overflowY = "hidden", e.offsetHeight, e.style.transition = "height .35s ease, width .35s ease", e.style.height = i + "px", e._ssT = setTimeout(() => {
            e.style.height = "", e.style.overflowY = "", e.style.transition = ""
        }, 380))
    }

    function cn(e) {
        let t = n("codeCard");
        if (e === "mine" && !t.hidden) {
            t.style.minHeight = t.offsetHeight + "px", gi(e);
            return
        }
        to(t, () => {
            t.style.minHeight = "", gi(e)
        })
    }

    function gi(e) {
        (e || "") !== Le && (Lt++, n("browse").textContent = ""), Le = e || "", n("codeCard").classList.toggle("wide", e === "all"), n("codeCard").classList.toggle("browsing", !!e), n("codeMenu").hidden = !!e, n("brView").hidden = !e, n("brNote").hidden = e !== "all", n("codeRecent").hidden = !!e || !Gn().length, n("codeCard").scrollTop = 0, e && Tt()
    }
    n("codeComm").onclick = () => cn("all"), n("codeRecent").onclick = () => cn("mine"), n("brBack").onclick = () => cn(""), n("brReturn").addEventListener("click", () => {
        try {
            sessionStorage.setItem("krillion.brOpen", sessionStorage.getItem("krillion.brReturn") || "null")
        } catch {}
    });

    function no(e) {
        let t = n("cTags");
        t.querySelectorAll(".chip").forEach(o => o.remove()), di.forEach(o => {
            let i = r("button", "chip" + ((e || []).includes(o) ? " on" : ""), o);
            i.type = "button", i.dataset.t = o, i.setAttribute("aria-pressed", i.classList.contains("on")), i.onclick = () => {
                !i.classList.contains("on") && vi().length >= 3 || (i.classList.toggle("on"), i.setAttribute("aria-pressed", i.classList.contains("on")))
            }, t.append(i)
        })
    }
    let vi = () => [...n("cTags").querySelectorAll(".chip.on")].map(e => e.dataset.t);
    no([]);
    let bi = {},
        qr = {},
        oo = !1;

    function Za(e, t, o, i) {
        if (i || (e.textContent = ""), e.querySelector(".comm-more") ?.remove(), t === null) {
            e.append(r("p", "small dim", "No dives by that creator yet."));
            return
        }
        if (!t.length) {
            e.append(r("p", "small dim", Ua === "mine" ? "You haven't made a dive on this device yet." : "No community dives yet. Make one and tick \u201CList it in community dives\u201D."));
            return
        }
        t.forEach(a => {
            let s = r("a", "comm-item");
            s.href = "/#/d/" + a.id;
            let c = r("span", "comm-txt"),
                l = r("span", "comm-tags");
            a.ours && !a.official && (s.classList.add("ours"), l.append(r("span", "comm-tag ours", "KRILLION.CA"))), a.official && (s.classList.add("official"), l.append(r("span", "comm-tag", `OFFICIAL \xB7 Community Dive #${a.official}`))), a.approved && (a.official || s.classList.add("approved"), l.append(r("span", "comm-tag dev", "DEV APPROVED"))), l.children.length && c.append(l);
            let d = r("b", "", a.title);
            a.id === rt && !a.official && d.append(r("span", "comm-tag feat", "\u2605 Featured dive")), c.append(d, r("small", "dim", [a.n ? `${a.n} prompt${a.n===1?"":"s"}` : "", a.creator ? "by " + a.creator : ""].filter(Boolean).join(" \xB7 ") || "/d/" + a.id));
            let u = a.plays || 0;
            s.append(c, r("span", "comm-plays", a.side || `${a.votes?a.stars.toFixed(1)+" \u2605 \xB7 ":""}${u.toLocaleString()} play${u===1?"":"s"}`)), e.append(s)
        })
    }
    n("cAddQ").onclick = () => {
        n("cQuestions").children.length < Kn && (n("cQuestions").appendChild(tt(!1)), Ee = n("cQuestions").children.length - 1, St())
    }, n("cAddQ2").onclick = () => n("cAddQ").click(), n("cCancel").onclick = () => {
        if (!([...n("createCard").querySelectorAll("input.field, textarea")].some(t => t.value.trim()) && !confirm(Q ? "Stop editing? Unsaved changes will be lost." : "Throw away this dive?"))) {
            if (Q) {
                n("cEditCancel").click();
                return
            }
            on({}), n("cHome").click()
        }
    }, n("cSave").onclick = async () => {
        let e = [...n("cQuestions").children].map(i => ({
                prompt: i.querySelector(".row .field").value,
                answers: ri(i)
            })),
            t = (document.querySelector('input[name="cStart"]:checked') || {}).value || "page";
        !n("cTitle").value.trim() && t === "page" && (n("cTitle").value = "The Daily Dive");
        let o = {
            title: n("cTitle").value,
            creator: n("cCreator").value,
            start: (document.querySelector('input[name="cStart"]:checked') || {}).value || "page",
            secs: Number(n("cSecs").value),
            tags: vi(),
            rarities: Yn(),
            tiers: _a(),
            questions: e,
            public: n("cPublic").checked,
            tos: n("cTos").checked
        };
        if (o.public && !o.tos) {
            n("cErr").textContent = "Tick the community dive rules to list it publicly (or untick community dives).";
            return
        }
        if (n("cSave").disabled = !0, n("cErr").textContent = "", Q) {
            try {
                let i = await A(`/api/dives/${Q.id}/edit`, {
                    key: Q.key,
                    save: o
                }, !0);
                si({ ...oe().find(s => s.id === Q.id),
                    id: Q.id,
                    key: Q.key,
                    title: o.title.trim()
                }), Object.keys(bi).forEach(s => delete bi[s]), oo = !0;
                let a = Q.id;
                n("sharedTitle").textContent = o.title.trim(), n("sharedUrl").value = `${location.origin}/#/d/${a}`, n("sharedPlay").href = `/d/${a}`, n("sharedHead").textContent = i && i.pending ? "Changes saved \xB7 waiting for review before it's listed" : "Changes saved", on({}), Qn(null), O("sharedCard")
            } catch (i) {
                i.data && i.data.blocked && (zo(i), D.blocked()), n("cErr").textContent = i.message
            } finally {
                n("cSave").disabled = !1
            }
            return
        }
        try {
            let i = await A("/api/dives", o, !0);
            i.edit && si({
                id: i.id,
                key: i.edit,
                title: o.title.trim(),
                at: Date.now()
            });
            let a = `${location.origin}/#/d/${i.id}`;
            n("sharedTitle").textContent = o.title.trim(), n("sharedUrl").value = a, n("sharedPlay").href = `/d/${i.id}`, n("sharedHead").textContent = i.pending ? "Dive published \xB7 waiting for review before it's listed in community dives" : "Dive published", n("cQuestions").textContent = "", n("cTitle").value = "", no([]), O("sharedCard")
        } catch (i) {
            i.data && i.data.blocked && (zo(i), D.blocked()), n("cErr").textContent = i.message
        } finally {
            n("cSave").disabled = !1
        }
    };

    function ki() {
        let e = ((document.querySelector('input[name="cStart"]:checked') || {}).value || "page") === "page";
        n("cTitle").placeholder = e ? "Dive title (Default: The Daily Dive)" : "Dive title"
    }
    document.querySelectorAll('input[name="cStart"]').forEach(e => e.addEventListener("change", ki)), n("cPublic").addEventListener("change", () => {
        let e = n("cRules"),
            t = n("cPublic").checked;
        clearTimeout(e._t), e.classList.remove("r-in", "r-out"), t ? (e.hidden = !1, e.offsetWidth, e.classList.add("r-in")) : e.hidden || (e.classList.add("r-out"), e._t = setTimeout(() => {
            e.hidden = !0, e.classList.remove("r-out")
        }, 200))
    });
    let Rr = () => {
        let e = document.querySelector(`input[name="cVis"][value="${n("cPublic").checked?"public":"private"}"]`);
        e && (e.checked = !0)
    };
    document.querySelectorAll('input[name="cVis"]').forEach(e => e.addEventListener("change", () => {
        n("cPublic").checked = e.value === "public" && e.checked, n("cPublic").dispatchEvent(new Event("change"))
    })), n("copyBtn").onclick = async () => {
        try {
            await navigator.clipboard.writeText(n("sharedUrl").value), n("copyBtn").textContent = "Copied"
        } catch {
            n("sharedUrl").select()
        }
        setTimeout(() => n("copyBtn").textContent = "Copy", 1500)
    };

    function er() {
        let e = n("wardGrid");
        e.textContent = "";
        let t = ze();
        we.forEach(([o, i, a, s]) => {
            let c = Fn(o) <= Vt(),
                l = r("button", "ward-key" + (c ? "" : " locked"));
            l.type = "button", l.disabled = !c, c ? l.setAttribute("aria-pressed", String(o === t)) : l.setAttribute("aria-label", `${i} - unlocks at a ${s}-day streak`);
            let d = r("img");
            d.src = a, d.alt = "", d.draggable = !1, l.append(d, r("span", "wk-name", i)), c || l.append(r("span", "wk-req", s + "-day streak")), l.onclick = () => {
                C.set("krillion-character", o), Ce();
                try {
                    window.dispatchEvent(new StorageEvent("storage", {
                        key: "krillion-character",
                        newValue: o
                    }))
                } catch {}[...e.children].forEach(u => {
                    u.disabled || u.setAttribute("aria-pressed", String(u === l))
                })
            }, e.appendChild(l)
        })
    }
    let dn = e => {
        n("wardrobe").hidden = !e, n("wardBtn").setAttribute("aria-expanded", String(e)), e ? (er(), n("wardrobe").querySelector(".ward-dlg").focus()) : n("wardBtn").focus()
    };
    n("wardBtn").onclick = () => dn(!0), n("wardClose").onclick = () => dn(!1), n("wardrobe").addEventListener("mousedown", e => {
        e.target === e.currentTarget && dn(!1)
    }), document.addEventListener("keydown", e => {
        e.key === "Escape" && !n("wardrobe").hidden && dn(!1)
    });
    let io = n("muteBtn"),
        wi = () => {
            io.classList.toggle("off", D.muted), io.setAttribute("aria-pressed", String(!D.muted))
        };

    function ao() {
        Object.values(So).forEach(e => {
            try {
                let t = e.getDescentAudio();
                t.isMuted() !== D.muted && t.toggleMuted()
            } catch {}
        })
    }
    io.onclick = () => {
        D.toggle(), D.unlock(), wi(), ao(), ro.resync()
    }, wi(), ao(), n("menuBtn").onclick = () => {
        let e = n("menu"),
            t = {
                accountCard: "/account",
                homeCard: "/",
                archiveCard: "/archive",
                lbCard: "/leaderboard",
                createCard: "/create",
                codeCard: "/code",
                sharedCard: "/code",
                howCard: "/how",
                classCard: "/classroom"
            },
            o = location.pathname.startsWith("/party") ? "/party" : location.pathname.startsWith("/d/") ? "/code" : t[document.body.dataset.card] || (/^\/(day|archive)/.test(location.pathname) ? "/archive" : "/daily");
        e.querySelectorAll(".mnu-tile").forEach(i => i.classList.toggle("hot", i.getAttribute("href") === o)), e.hidden = !e.hidden, n("menuBtn").setAttribute("aria-expanded", String(!e.hidden))
    }, n("menu").addEventListener("click", e => {
        (e.target === n("menu") || e.target.closest("#menuClose, a")) && (n("menu").hidden = !0)
    }), document.addEventListener("keydown", e => {
        e.key === "Escape" && !n("menu").hidden && (n("menu").hidden = !0)
    });

    function tr() {
        n("homeCard").classList.remove("dive-mode");
        let e = n("homeCard").querySelector(".glitch");
        e.textContent = "", e.style.fontSize = "";
        for (let i of "KRILLION") e.appendChild(r("span", "", i));
        n("homeCard").querySelector(".tagline").textContent = "The daily dive", n("homeCard").querySelector(".subline").textContent = "7 prompts \xB7 25 seconds each \xB7 rarer answers sink deeper", n("bestLbl").textContent = "", n("diveLbl").textContent = "";
        let t = n("homeCard").querySelector(".howto");
        t && (t.open = !1);
        let o = n("dailyBtn");
        o.href = "/daily", o.onclick = null
    }

    function nr(e) {
        if (e === "/" || e === "" || e === "/unblocked") return "#/";
        if (e === "/unlimited") return "#/archive";
        if (/^\/(daily|archive|create|code|how|leaderboard|account|party|classroom)$/.test(e)) return "#" + e;
        let t = e.match(/^\/party\/([A-HJ-NP-Z2-9]{5})$/);
        if (t) return "#/party/" + t[1];
        let o = e.match(/^\/day\/(\d{4}-\d{2}-\d{2})$/);
        if (o) return "#/day/" + o[1];
        let i = e.match(/^\/d\/([a-z0-9]{8})$/);
        return i ? "#/d/" + i[1] : ""
    }

    function he() {
        return location.hash || nr(location.pathname) || "#/"
    }

    function it() {
        let e = document.querySelector("section:not([hidden])");
        e && (e.classList.remove("swapIn"), e.offsetWidth, e.classList.add("swapIn"))
    }

    function U(e) {
        if (location.hash && history.replaceState(null, "", location.pathname + location.search), location.pathname === e) {
            ct() !== "skip" && it();
            return
        }
        history.pushState(null, "", e), ct(), document.querySelector("section.leaving") || it()
    }
    let p = {
            ws: null,
            code: "",
            st: null,
            you: "",
            timer: 0,
            retry: 0,
            closing: !1,
            fixTo: "",
            live: !1,
            roundSeen: -1,
            plunged: -1,
            myHit: null,
            clock: 0,
            skew: 0,
            busy: !1
        },
        or = {
            krillion: "One in a krillion",
            deepcut: "Deep cut",
            rare: "Rare",
            schooler: "Schooler",
            plankton: "Plankton"
        },
        un = e => L[e] && L[e].custom ? L[e].label : or[e] || "",
        Ci = (e, t, o) => {
            let i = r("span", e, o);
            return L[t] && L[t].custom && (i.style.color = L[t].color), i
        },
        at = e => (we.find(t => t[0] === e) || we[0])[2];

    function fe() {
        if (p.rarSig && (p.rarSig = "", ut([])), ro.sync(!1), n("pRoomSet").hidden = !0, p.podiumKey = "", (p.podT || []).forEach(clearTimeout), p.closing = !0, clearInterval(p.grpT), clearInterval(p.timer), clearTimeout(p.retry), clearInterval(p.lsT), n("pLobbyStatus").hidden = !0, p.ws) try {
            p.ws.readyState === 1 && p.ws.send(JSON.stringify({
                t: "leave"
            })), p.ws.close()
        } catch {}
        p.ws = null, p.st = null, p.code = "", n("exitBtn").hidden = !0, n("pKickOpen").hidden = !0, n("pKickPanel").hidden = !0, Te(!1), n("pRail").hidden = !0
    }
    let ro = (() => {
        let e = null,
            t = null,
            o = 0,
            i = 0,
            a = 0,
            s = !1,
            c = 96,
            l = 60 / c / 2,
            d = [
                [48, [60, 64, 67, 72, 76, 72, 67, 64]],
                [45, [57, 60, 64, 69, 72, 69, 64, 60]],
                [41, [53, 57, 60, 65, 69, 65, 60, 57]],
                [43, [55, 59, 62, 67, 71, 67, 62, 59]]
            ],
            u = x => 440 * Math.pow(2, (x - 69) / 12);

        function f(x, S, T, q, P) {
            let H = e.createOscillator(),
                R = e.createGain();
            H.type = q, H.frequency.value = u(S), R.gain.setValueAtTime(1e-4, x), R.gain.exponentialRampToValueAtTime(P, x + .01), R.gain.exponentialRampToValueAtTime(1e-4, x + T), H.connect(R), R.connect(t), H.start(x), H.stop(x + T + .05)
        }

        function g(x) {
            let S = e.createOscillator(),
                T = e.createGain();
            S.type = "sine", S.frequency.setValueAtTime(500 + Math.random() * 300, x), S.frequency.exponentialRampToValueAtTime(1400 + Math.random() * 500, x + .09), T.gain.setValueAtTime(1e-4, x), T.gain.exponentialRampToValueAtTime(.05, x + .01), T.gain.exponentialRampToValueAtTime(1e-4, x + .12), S.connect(T), T.connect(t), S.start(x), S.stop(x + .15)
        }

        function h() {
            for (; a < e.currentTime + .25;) {
                let [x, S] = d[Math.floor(i / 16) % 4], T = i % 16;
                T % 2 === 0 ? (f(a, S[T / 2 % 8], .5, "sine", .16), f(a, S[T / 2 % 8] + 12, .25, "triangle", .03)) : Math.random() < .35 && f(a, S[((T + 3) / 2 | 0) % 8] + 12, .3, "sine", .06), (T === 0 || T === 8) && f(a, x, 1.4, "triangle", .12), T % 4 === 2 && Math.random() < .6 && g(a), a += l, i++
            }
        }

        function y() {
            if (!o) {
                try {
                    e = e || new(window.AudioContext || window.webkitAudioContext)
                } catch {
                    return
                }
                t || (t = e.createGain(), t.gain.value = .5, t.connect(e.destination)), e.resume(), a = e.currentTime + .05, i = 0, t.gain.setValueAtTime(.5, e.currentTime), o = setInterval(h, 100), h()
            }
        }

        function w() {
            clearInterval(o), o = 0, t && e && t.gain.setTargetAtTime(0, e.currentTime, .15)
        }
        let v = () => {
            o && e && e.state !== "running" && e.resume().then(() => {
                a = e.currentTime + .05
            }).catch(() => {})
        };
        addEventListener("pointerdown", v, !0), addEventListener("keydown", v, !0);
        let b = () => n("pMusic");

        function m() {
            let x = b();
            if (!x) return;
            let S = C.get("krillion.lobbyMusic", "0") === "1";
            x.textContent = "\u266A lobby music: " + (S ? "on" : "off"), x.setAttribute("aria-pressed", String(S))
        }

        function E(x) {
            s = !!x, m(), s && !D.muted && C.get("krillion.lobbyMusic", "0") === "1" ? y() : w()
        }
        return b() && (b().onclick = () => {
            C.set("krillion.lobbyMusic", C.get("krillion.lobbyMusic", "0") === "1" ? "0" : "1"), E(s)
        }), {
            sync: E,
            resync: () => E(s)
        }
    })();

    function ve(e) {
        ["pJoin", "pLobby", "pGame"].forEach(t => {
            n(t).hidden = t !== e
        }), ro.sync(e === "pLobby"), e !== "pGame" && clearInterval(p.backT), n("partyCard").classList.toggle("pd-door", e === "pJoin"), n("partyCard").classList.toggle("pd-skin", e !== "pJoin"), clearInterval(so), e === "pJoin" && (lo(), ar(), po(), so = setInterval(() => {
            !n("pJoin").hidden && document.body.dataset.card === "partyCard" ? document.hidden || po() : clearInterval(so)
        }, 2e4))
    }
    let so = 0;

    function lo() {
        let e = n("pKeys");
        e.textContent = "";
        let t = Vt(),
            o = ze();
        we.forEach(([i, a, s, c]) => {
            let l = t >= c,
                d = r("button", "pd-key");
            d.type = "button", d.disabled = !l, d.setAttribute("aria-pressed", String(i === o));
            let u = r("img");
            u.src = s, u.alt = "", u.width = 40, u.height = 40, d.append(u, r("span", "", a.replace(/^The /, ""))), l || d.append(r("small", "", c + "-day")), d.onclick = () => {
                C.set("krillion-character", i), Ce(), lo()
            }, e.appendChild(d)
        })
    }
    let co = "krillion.rooms",
        uo = () => {
            try {
                return (JSON.parse(C.get(co, "[]")) || []).filter(e => e && /^[A-HJ-NP-Z2-9]{5}$/.test(e.code) && Date.now() - e.at < 3 * 36e5)
            } catch {
                return []
            }
        };

    function ir(e) {
        let t = uo().filter(o => o.code !== e.code);
        t.unshift({
            code: e.code,
            pub: !!e.isPublic,
            listed: !!e.listed,
            at: Date.now()
        }), C.set(co, JSON.stringify(t.slice(0, 3)))
    }

    function ar() {
        let e = uo(),
            t = n("pRecent");
        t.textContent = "", n("pRecentWrap").hidden = !e.length, e.forEach(o => {
            let i = r("button", "pd-room");
            i.type = "button";
            let a = Math.max(1, Math.round((Date.now() - o.at) / 6e4));
            i.append(r("span", "c", o.code), r("span", "h", o.pub ? "Quick play" : o.listed ? "Public room" : "Private room"), r("span", "s", a < 60 ? a + " min ago" : Math.round(a / 60) + " h ago"), r("span", "go", "REJOIN \u25B8")), i.onclick = async () => {
                n("pErr").textContent = "", await st() && (ho(), le(o.code, o.pub))
            }, t.append(i)
        })
    }
    async function po() {
        let e = [],
            t = 0;
        try {
            let a = await A("/api/party/rooms?v=" + F());
            e = a.rooms || [], t = a.online || 0
        } catch {
            return
        }
        n("pOnline").hidden = !t, n("pOnlineN").textContent = "BETA \xB7 " + t.toLocaleString() + " online";
        let o = n("pRooms");
        o.textContent = "";
        let i = e.length;
        if (p.roomsMax || (p.roomsMax = 8), e = e.slice(0, p.roomsMax), n("pRoomsN").textContent = i ? "showing " + e.length + (i > e.length ? " of " + i : "") : "", !e.length) {
            o.append(r("p", "pd-empty", "No public rooms right now. Hit Quick play to open one."));
            return
        }
        if (e.forEach(a => {
                let s = r("button", "pd-room");
                s.type = "button", s.disabled = !a.open, s.append(r("span", "c", a.code), r("span", "h", (a.host || "diver") + (a.hosted ? "'s room" : "")), r("span", "s" + (a.playing ? " playing" : ""), a.players + "/" + a.max + " \xB7 " + (a.playing ? "diving" : "in the lobby")), r("span", "go", a.open ? "JOIN \u25B8" : a.playing ? "DIVING" : "FULL")), s.onclick = async () => {
                    n("pErr").textContent = "", await st() && (ho(), le(a.code, !a.hosted))
                }, o.appendChild(s)
            }), i > e.length) {
            let a = r("button", "pd-more", "Load more rooms");
            a.type = "button", a.onclick = () => {
                p.roomsMax += 8, po()
            }, o.appendChild(a)
        }
    }
    let rt = "277wkf5t";
    async function rr() {
        try {
            let e = await A("/api/community?sort=plays"),
                t = e.dives || [];
            e.featured && (rt = e.featured.id);
            let o = e.featured || t.find(i => i.id === rt) || t[0];
            if (!o) return;
            n("featBtn").href = "/d/" + o.id, n("featName").textContent = o.title, n("featSub").textContent = (o.creator ? "by " + o.creator + " \xB7 " : "") + (o.votes ? o.stars.toFixed(1) + " \u2605 \xB7 " : "") + (o.plays || 0).toLocaleString() + (o.plays === 1 ? " play" : " plays"), n("featBtn").hidden = !1
        } catch {}
    }
    async function sr() {
        try {
            let t = (await A("/api/party/rooms")).online || 0;
            n("mpCount").textContent = t ? t.toLocaleString() + " online" : ""
        } catch {}
    }

    function ho() {
        let e = n("pName").value.trim().slice(0, 16) || C.get("krillion.name", "") || "diver";
        return C.set("krillion.name", e), e
    }

    function lr(e) {
        if (O("partyCard"), n("pName").value = Ut(), n("pDice").onclick = () => {
                n("pName").value = Qt(), C.set("krillion.name", n("pName").value), n("pName").dispatchEvent(new Event("input"))
            }, n("pErr").textContent = "", !(e && p.code === e && p.ws)) {
            if (fe(), e) return le(e, !1);
            ve("pJoin")
        }
    }

    function le(e, t, o) {
        if (!o && gt == null && C.get("krillion-character", "krill") !== "krill") {
            Promise.race([Ko, new Promise(s => setTimeout(s, 2e3))]).then(() => le(e, t, !0));
            return
        }
        n("pReportRoom").disabled = !1, n("pReportRoom").textContent = "Report this room", p.closing = !1, p.code = e, p.roundSeen = -1, p.plunged = -1;
        let i = new URLSearchParams({
            room: e,
            pid: F(),
            name: ho(),
            buddy: ze()
        });
        t && i.set("pub", "1");
        let a = new WebSocket((location.protocol === "https:" ? "wss://" : "ws://") + location.host + "/api/party/ws?" + i);
        p.ws = a, a.onopen = () => {
            p.fails = 0
        }, location.pathname !== "/party/" + e && history.replaceState(null, "", "/party/" + e), a.onmessage = s => {
            if (p.ws !== a) return;
            let c;
            try {
                c = JSON.parse(s.data)
            } catch {
                return
            }
            dr(c)
        }, clearInterval(p.grpT), t && (p.grpT = setInterval(async () => {
            let s = p.st;
            if (!(p.code !== e || !s || s.phase !== "lobby" || s.players.filter(c => c.online).length !== 1)) try {
                let c = await A("/api/party/quick?from=" + e, {});
                if (!(c.code && p.code === e && p.st && p.st.phase === "lobby")) return;
                let l = n("qpMove");
                l || (l = r("div", "qp-move"), l.id = "qpMove", l.setAttribute("role", "status"), l.append(r("b", "", "Found a busier lobby"), r("span", "", "Moving you there\u2026")), document.body.appendChild(l)), l.classList.remove("out"), l.hidden = !1, await new Promise(d => setTimeout(d, 1300)), p.code === e && p.st && p.st.phase === "lobby" && p.st.players.filter(d => d.online).length === 1 && (fe(), le(c.code, !0)), setTimeout(() => {
                    l.classList.add("out"), setTimeout(() => {
                        l.hidden = !0
                    }, 400)
                }, 500)
            } catch {}
        }, 1e4)), a.onclose = s => {
            if (!(p.ws !== a || p.closing)) {
                if (p.ws = null, s.code === 4002) {
                    fe(), p.code = "", history.replaceState(null, "", "/party"), A("/api/party/quick", {}).then(c => {
                        I("That room sat idle, so it closed. Moved you to quick play."), le(c.code, !0)
                    }).catch(() => {
                        Te(!1), O("partyCard"), ve("pJoin"), me("That room closed after sitting idle.")
                    });
                    return
                }
                if (s.code === 4004) {
                    fe(), p.code = "", history.replaceState(null, "", "/party"), Te(!1), O("partyCard"), ve("pJoin"), me("The room voted you out of that game.");
                    return
                }
                if (s.code === 4001) {
                    Te(!1), O("partyCard"), ve("pJoin"), me("The host removed you from that room.");
                    return
                }
                if (s.code === 4003) {
                    fe(), p.code = "", history.replaceState(null, "", "/party"), Te(!1), O("partyCard"), ve("pJoin"), me("You were removed from the room for being idle. Join again any time!");
                    return
                }
                if (!p.st && t && (p.qpTries = (p.qpTries || 0) + 1) <= 3) {
                    fe(), p.code = "", A("/api/party/quick", {}).then(c => {
                        c && c.code && le(c.code, !0)
                    }).catch(() => {});
                    return
                }
                if (!p.st) {
                    history.replaceState(null, "", "/party"), p.code = "", C.set(co, JSON.stringify(uo().filter(c => c.code !== e))), ve("pJoin"), me("Room " + e + " doesn't exist anymore, it's full or already diving, or you were removed from it.");
                    return
                }
                if (p.fails = (p.fails || 0) + 1, p.fails > 6) {
                    p.fails = 0, fe(), p.code = "", history.replaceState(null, "", "/party"), Te(!1), O("partyCard"), ve("pJoin"), me("Lost the connection to room " + e + ". It may have closed.");
                    return
                }
                p.retry = setTimeout(() => {
                    p.code === e && le(e, t)
                }, 1500 * p.fails)
            }
        }
    }
    let be = () => p.st && p.st.players.find(e => e.id === p.you);
    document.addEventListener("visibilitychange", () => {
        document.hidden && p.st && p.st.phase === "round" && p.roundSeen === p.st.round && !p.myHit && ce({
            t: "away"
        })
    }); {
        let e = 0,
            t = () => {
                if (!(document.hidden || !p.ws || p.ws.readyState !== 1 || Date.now() - e < 45e3)) {
                    e = Date.now();
                    try {
                        p.ws.send(JSON.stringify({
                            t: "here"
                        }))
                    } catch {}
                }
            };
        ["pointerdown", "keydown"].forEach(o => document.addEventListener(o, t, {
            passive: !0,
            capture: !0
        })), document.addEventListener("visibilitychange", () => {
            document.hidden || (e = 0)
        })
    }

    function Te(e) {
        if (e && !p.live) {
            p.live = !0, p.tallied = !1, k.wantParty = !0, Je.forEach(t => {
                let o = n(t);
                o && (o.hidden = !0)
            }), document.body.dataset.card = "promptCard", Rn(!0), k.root.classList.remove("pd-in"), k.root.offsetWidth, k.root.classList.add("pd-in"), k.opts && (k.opts.total = p.st && p.st.total || 7), p.railShown = 0, p.railMax = 0, p.railEls && (p.railEls.forEach(t => t.remove()), p.railEls.clear()); {
                let t = be(),
                    o = p.st,
                    i = t && o ? Math.min((t.history || []).length, o.phase === "reveal" ? o.round + 1 : o.round) : 0,
                    a = t ? (t.history || []).slice(0, i).map((s, c) => Qe({
                        tier: s,
                        a: (t.said || [])[c],
                        score: (t.pts || [])[c] || 0
                    })) : [];
                o && o.phase === "reveal" && i > o.round && (p.plunged = o.round, p.plungeEnd = Date.now()), k.eng.restore(i, "", a), i || k.eng.intro()
            }
            ee("preview"), Mi(), k.next.hidden = !0, (!p.st || p.st.phase !== "round") && (k.pill.hidden = !0), p.st && mo(p.st), n("answer").value = "", n("answer").disabled = !0, n("feedback").textContent = "", document.body.classList.add("party-live")
        } else !e && p.live && (p.live = !1, k.wantParty = !1, k.root && k.root.classList.remove("pd-in"), clearInterval(p.clock), Rn(!1), document.body.classList.remove("party-live"), n("pBoard").hidden = !0, n("pSquares").hidden = !0, n("pStatus").hidden = !0, clearInterval(p.stT))
    }

    function xi() {
        if (!p.code || !p.st) return;
        let e = p.st;
        !e || e.phase !== "reveal" || !p.live || vr(e)
    }

    function cr(e) {
        D.echo(), p.roundSeen = e.round, p.myHit = null, p.busy = !1, p.fixTo = "", n("pBoard").hidden = !0;
        let t = n("answer");
        t.value = "", t.disabled = !0, n("feedback").textContent = "", k.next.hidden = !0, k.opts.total = e.total, k.ad && (k.ad.textContent = "krillion.ca/party", k.ad.hidden = e.round !== 0), k.eng.setUrgency(0), k.dock.classList.remove("hot"), ee("preview");
        let o = e.deadline - p.skew,
            i = o - (e.roundMs || 25e3);
        k.eng.descendToRound(e.round, e.text, Math.max(400, i - Date.now())), clearInterval(p.clock);
        let a = !1,
            s = () => {
                let c = Date.now();
                if (!a) {
                    if (c < i) {
                        k.pillN.textContent = Math.max(1, Math.ceil((i - c) / 1e3));
                        return
                    }
                    a = !0;
                    let f = be();
                    f && f.locked && f.tier && !p.myHit ? (p.myHit = {
                        answer: f.answer,
                        tier: f.tier,
                        score: f.score
                    }, pn(p.myHit)) : (ee("answering"), t.disabled = !1, t.focus({
                        preventScroll: !0
                    }), D.go())
                }
                let l = Math.max(0, o - c),
                    d = l / (e.roundMs || 25e3);
                k.fuse.style.transform = `scaleX(${d})`, k.digits.textContent = Math.ceil(l / 1e3);
                let u = l <= 3050;
                k.dock.classList.toggle("hot", u), k.sweep.classList.toggle("hot", u), k.digits.classList.toggle("hot", u), k.eng.setUrgency(p.myHit ? 0 : 1 - d), l <= 450 && p.autoSent !== e.round && !p.myHit && !t.disabled && t.value.trim() && (p.autoSent = e.round, p.busy = !1, Si(t.value)), l <= 0 && (clearInterval(p.clock), t.disabled = !0)
            };
        s(), p.clock = setInterval(s, 50)
    }

    function pn(e) {
        let t = be(),
            o = t ? t.points : 0;
        p.plungeEnd = 0, k.opts && (k.opts.tooclever = !!(p.st && p.st.tc)), ee("feedback"), k.rej.hidden = !0, k.eng.setUrgency(0), k.dock.classList.remove("hot"), n("answer").disabled = !0, Ln(e ? e.tier : null), k.eng.plunge(e ? { ...Qe({
                tier: e.tier,
                a: e.answer,
                score: e.score
            }),
            newScore: o + e.score
        } : {
            answerText: "",
            tier: null,
            points: 0,
            newScore: o,
            sub: "the clock beat you to it."
        }, () => {
            p.plungeEnd = Date.now(), V && (V(), V = null), p.st && mo(p.st), p.st && p.st.phase === "reveal" && p.st.round === p.plunged && setTimeout(() => xi(), 2200)
        })
    }

    function Si(e) {
        let t = e.trim(),
            o = be();
        !t || p.busy || !p.st || p.st.phase !== "round" || o && o.locked || n("answer").disabled || (p.busy = !0, setTimeout(() => {
            p.busy = !1
        }, 400), k.eng.submitFx(n("answer").getBoundingClientRect()), ce({
            t: "guess",
            a: t
        }))
    }

    function dr(e) {
        if (e.t === "state" && !p.st && (p.qpTries = 0, ir(e)), e.t === "state" && p.st && p.st.code === e.code) {
            let t = new Set(e.players.filter(i => i.online).map(i => i.id)),
                o = p.st.players.filter(i => i.online && i.id !== e.you && !t.has(i.id));
            o.length && setTimeout(() => {
                let i = p.st ? o.filter(a => !p.st.players.some(s => s.id === a.id && s.online)) : [];
                i.length && I((i.length === 1 ? i[0].name : i.length + " divers") + " left the room", !0)
            }, 6e3)
        }
        if (e.t === "state") {
            let t = JSON.stringify(e.rars || []);
            t !== p.rarSig && (p.rarSig = t, ut(e.rars || []))
        }
        if (e.t === "state") return p.skew = (e.now || Date.now()) - Date.now(), p.st = e, p.you = e.you, Ei();
        if (e.t === "hit") {
            p.myHit = e, p.hitAt = Date.now(), p.busy = !1, pn(e);
            return
        }
        if (e.t === "skipped") {
            p.myHit = {
                skipped: !0
            }, p.busy = !1, pn(null), I("You left the tab, so this round was skipped.", !0);
            return
        }
        if (e.t === "miss") {
            p.busy = !1;
            let t = n("answer");
            if (n("feedback").textContent = "", e.blocked) {
                D.blocked(), I(se), t.value = "";
                return
            }
            if (e.suggest) {
                p.fixTo = e.suggest, t.value = e.suggest, Oe(e.a, e.suggest), t.focus({
                    preventScroll: !0
                }), t.setSelectionRange(t.value.length, t.value.length);
                return
            }
            k.eng.rejectFx(), n("feedback").textContent = `"${e.a}": ${Rt[Math.floor(Math.random()*Rt.length)]}`, t.select();
            return
        }
        if (e.t === "blocked") {
            D.blocked(), I(se), e.what === "name" && (C.set("krillion.name", ""), n("pName").value = "");
            return
        }
        e.t === "error" && (n("pLobbyErr").textContent = e.msg)
    }

    function Ei() {
        n("exitBtn").hidden = !1;
        let e = p.st,
            t = e.isHost;
        mo(e), mn(e), clearInterval(p.timer);
        let o = fn(e);
        if (clearTimeout(p.preT), o > 0 && (p.preT = setTimeout(() => {
                p.st === e && Ei()
            }, o + 20)), e.phase === "starting" && o <= 0 || e.phase === "round" || e.phase === "reveal") {
            Te(!0), gr(e), Ti(e), hr(e), Li(e, t), e.phase === "round" && e.round !== p.roundSeen && cr(e), e.phase === "reveal" && (p.plunged !== e.round && (p.plunged = e.round, clearInterval(p.clock), p.myHit || pn(null)), p.plungeEnd && xi());
            return
        }
        if (Ti(e), Te(!1), (document.body.dataset.card !== "partyCard" || n("partyCard").hidden) && O("partyCard"), e.phase === "lobby" || o > 0) {
            ve("pLobby"), p.podiumKey = "", (p.podT || []).forEach(clearTimeout), n("pRoomTitle").textContent = e.isPublic ? "Quick play" : "Room " + e.code;
            let d = e.players.filter(h => h.online).length;
            if (n("pRoomSub").textContent = e.isPublic ? d < 2 ? "Waiting for another diver to join\u2026" : "" : (e.listed ? "Public room, listed for anyone to join \xB7 " : "Private room \xB7 ") + `share the code ${e.code} or the link krillion.ca/party/${e.code} \xB7 ${d}/${e.max||16} divers`, e.isPublic && e.deadline && e.phase === "lobby") {
                let h = () => {
                    let y = Math.max(0, Math.ceil((e.deadline - p.skew - Date.now()) / 1e3));
                    n("pRoomSub").textContent = `Starting in ${y}s \xB7 ${d}/${e.max||16} divers`
                };
                h(), p.timer = setInterval(h, 500)
            }
            let u = n("pPlayers"),
                f = e.max || 16,
                g = JSON.stringify([e.players.filter(h => h.online).map(h => [h.id, h.name, h.buddy, h.streak, h.rank]), e.host, t, e.isPublic, f, p.you]);
            if (u._key !== g) {
                u._key = g, u.textContent = "", e.players.filter(h => h.online).forEach(h => {
                    let y = r("div", "p-player" + (h.id === p.you ? " me" : "")),
                        w = r("img");
                    if (w.src = at(h.buddy), w.alt = "", y.append(w, r("span", "", h.name)), h.id === e.host && !e.isPublic) {
                        let v = document.createElement("span");
                        v.className = "p-crown", v.title = "host", v.setAttribute("aria-label", "host"), v.innerHTML = '<svg viewBox="0 0 9 7" width="15" height="12" shape-rendering="crispEdges" aria-hidden="true"><path fill="#ffd84d" d="M0 1h1v1h1v1h1V1h1V0h1v1h1v2h1V2h1V1h1v6H0z"/><path fill="#c9962a" d="M0 6h9v1H0z"/><path fill="#ff5d8f" d="M4 4h1v1H4z"/></svg>', y.append(v)
                    }
                    if (h.streak >= 3) {
                        let v = r("span", "p-streak");
                        v.title = h.streak + "-day daily streak", v.setAttribute("aria-label", v.title), v.innerHTML = '<svg viewBox="0 0 6 8" width="8" height="11" shape-rendering="crispEdges" aria-hidden="true"><path fill="#ff6a1f" d="M2 0h1v1h1v1h1v1h1v4H5v1H1V7H0V3h1v1h1V2h1V1H2z"/><path fill="#ffb02e" d="M2 3h1v1h1v1h1v2H1V5h1z"/><path fill="#ffe680" d="M2 5h2v2H2z"/></svg>', v.append(r("b", "", String(h.streak))), y.append(v)
                    }
                    if (h.rank > 0 && h.rank <= 100) {
                        let v = h.rank === 1 ? "r1" : h.rank === 2 ? "r2" : h.rank === 3 ? "r3" : h.rank <= 5 ? "r5" : h.rank <= 10 ? "r10" : h.rank <= 25 ? "r25" : h.rank <= 50 ? "r50" : "r100",
                            b = r("span", "p-rank-tag " + v);
                        b.title = `#${h.rank} on the all-time leaderboard`, b.setAttribute("aria-label", b.title), b.innerHTML = '<svg viewBox="0 0 8 8" width="10" height="10" shape-rendering="crispEdges" aria-hidden="true"><path fill="#ffd84d" d="M1 0h6v1h1v2H7v1H6v1H5v1H3V5H2V4H1V3H0V1h1z"/><path fill="#c9962a" d="M3 6h2v1h1v1H2V7h1z"/><path fill="#fff3b0" d="M2 1h1v2H2z"/><path fill="#0b1526" d="M1 1h0v2h0zM7 1v2"/></svg>', b.append(r("b", "", "#" + h.rank)), y.append(b)
                    }
                    if (t && !e.isPublic && h.id !== p.you) {
                        let v = r("button", "p-kick", "remove");
                        v.type = "button", v.onclick = () => ce({
                            t: "kick",
                            id: h.id
                        }), y.append(v)
                    }
                    if (h.id !== p.you) {
                        let v = r("button", "p-kick pd-rep", "report");
                        v.type = "button", v.onclick = () => _t("player", e.code + " \xB7 " + h.name, v, {
                            pid: h.id
                        }), y.append(v)
                    }
                    u.append(y)
                });
                for (let h = d; h < Math.min(f, Math.max(4, d + 2)); h++) u.append(r("div", "p-player pd-open", "waiting for a diver\u2026"))
            }
            if (n("pCount").textContent = d + "/" + f, !e.isPublic) {
                let h = e.limit || 16,
                    y = [...new Set([2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 28, 32, f].filter(w => w <= h))].sort((w, v) => w - v);
                n("pMax").dataset.sizes !== y.join() && (n("pMax").dataset.sizes = y.join(), n("pMax").textContent = "", y.forEach(w => n("pMax").append(new Option(w + " divers", String(w))))), document.activeElement !== n("pVis") && (n("pVis").value = e.listed ? "public" : "private"), document.activeElement !== n("pMax") && (n("pMax").value = String(f)), n("pVis").disabled = n("pMax").disabled = !t
            }
            if (n("pRoomBtn").hidden = !t || e.isPublic, n("pRoomBtn").hidden && (n("pRoomSet").hidden = !0), n("pSettings").hidden = e.isPublic, n("pStart").hidden = !t || e.isPublic, e.phase === "lobby" && (n("pStart").disabled = !1), Li(e, t), e.settings) {
                let h = e.settings;
                (!(document.activeElement && n("pSettings").contains(document.activeElement)) || !t) && (n("pSource").value = h.source, n("pRounds").value = h.rounds, n("pSecs").value = String(h.secs || 25), go(), n("pDive").value = h.dive, h.date && ([...n("pDate").options].some(w => w.value === h.date) || n("pDate").append(new Option(h.date, h.date)), n("pDate").value = h.date, vo())), n("pQsWrap").hidden = !t, n("pQsNote").hidden = t, n("pQsNote").textContent = h.customCount ? `The host wrote ${h.customCount} prompt${h.customCount===1?"":"s"}.` : "The host is writing prompts\u2026", t && !n("pQs").children.length && (n("pQs").appendChild(tt(!0)), Jn(n("pQs"), "pAddQ", 10)), n("pSettings").querySelectorAll("select,#pRounds,#pDive,#pDateBtn").forEach(w => {
                    w.disabled = !t
                }), n("pSettings").querySelectorAll(".p-opt").forEach(w => {
                    w.hidden = w.dataset.src !== n("pSource").value
                })
            }
            return
        }
        ve("pGame"), n("pFinalActions").hidden = !1, n("pAgain").hidden = !t || e.isPublic;
        let i = e.players.slice().sort((d, u) => u.points - d.points)[0],
            a = e.players.filter(d => d.online).length,
            s = Math.floor(a / 2) + 1;
        n("pVote").hidden = !e.isPublic && t, n("pVote").textContent = (e.voted ? "Voted \u2713 " : "Vote to play again ") + `(${e.votes||0}/${s})`, n("pVote").classList.toggle("on", !!e.voted), n("pAgain").textContent = e.votes ? `Play again (${e.votes}/${s} voted)` : "Play again", ur(e), n("pRoundLbl").textContent = "Final depths", n("pFinalCount").hidden = !1, n("pFinalCount").textContent = `${a}/${e.max||16}`, n("pFinalCount").title = `${a} diver${a===1?"":"s"} in the room`, clearInterval(p.backT), n("pBackIn").hidden = !0;
        let c = n("pWinImg");
        c.hidden = !0, n("pTrophy").toggleAttribute("hidden", !i), Sa(e, i), n("pPrompt").textContent = i ? e.players.filter(d => d.points === i.points).length > 1 ? `It's a tie at ${i.depth.toLocaleString()}m` : i.name + " dove deepest" : "";
        let l = n("pReveal");
        l.textContent = "", e.players.filter(d => d.online || d.points).slice().sort((d, u) => u.points - d.points).forEach((d, u) => {
            let f = r("div", "p-row" + (d.id === p.you ? " me" : "")),
                g = r("img");
            g.src = at(d.buddy), g.alt = "", f.append(r("span", "p-rank", String(u + 1)), g, r("span", "p-name", d.name), r("span", "p-ans", d.depth.toLocaleString() + "m"), yr(d)), l.append(f)
        })
    }

    function ur(e) {
        let t = n("pPodium"),
            o = e.players.filter(h => h.online || h.points).slice().sort((h, y) => y.points - h.points).slice(0, 3),
            i = e.code + ":" + e.players.map(h => h.id + h.points).join(",");
        if (p.podiumKey === i) return;
        p.podiumKey = i, (p.podT || []).forEach(clearTimeout), p.podT = [], t.textContent = "", t.hidden = !o.length;
        let a = [n("pPrompt"), n("pReveal"), n("pTrophy")];
        [t, ...a].forEach(h => h.classList.remove("reveal", "late")), t.offsetWidth, o.length && (t.classList.add("reveal"), a.forEach(h => h.classList.add("late")));
        let s = (h, y) => p.podT.push(setTimeout(y, h)),
            c = o.length,
            l = 300,
            d = c >= 3 ? 1e3 : 300,
            u = c === 1 ? 400 : d + 1100,
            f = u + 450;
        o[2] && s(l, () => D.podium(3)), o[1] && (s(d, () => D.podium(2)), s(d + 350, () => D.podium(0))), o[0] && s(u, () => {
            D.podium(1), pr()
        });
        let g = {
            1: u,
            2: d,
            3: l
        };
        a.forEach(h => {
            h.style.animationDelay = h.id === "pTrophy" ? `${u}ms, ${f}ms` : f + "ms"
        }), [1, 0, 2].forEach(h => {
            let y = o[h];
            if (!y) return;
            let w = r("div", "pod pod" + (h + 1) + (y.id === p.you ? " me" : ""));
            w.style.animationDelay = g[h + 1] + "ms";
            let v = r("img", "pod-buddy");
            v.src = at(y.buddy), v.alt = "", v.style.animationDelay = h * .18 + "s", w.append(v, r("div", "pod-name", y.name), r("div", "pod-depth", y.depth.toLocaleString() + "m"), r("div", "pod-step", String(h + 1))), t.append(w)
        })
    }

    function pr() {
        if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let e = r("canvas", "confetti");
        document.body.append(e);
        let t = e.width = innerWidth,
            o = e.height = innerHeight,
            i = e.getContext("2d"),
            a = ["#ff5d8f", "#4de3ff", "#ffd84d", "#9d7bff", "#7dff9b"],
            s = Array.from({
                length: 140
            }, () => ({
                x: t / 2 + (Math.random() - .5) * t * .3,
                y: o * .35,
                vx: (Math.random() - .5) * 14,
                vy: -6 - Math.random() * 10,
                r: Math.random() * 6,
                s: 4 + Math.random() * 5,
                c: a[Math.random() * a.length | 0]
            })),
            c = performance.now();
        (function l(d) {
            i.clearRect(0, 0, t, o);
            for (let u of s) u.vy += .32, u.vx *= .99, u.x += u.vx, u.y += u.vy, u.r += .15, i.save(), i.translate(u.x, u.y), i.rotate(u.r), i.fillStyle = u.c, i.fillRect(-u.s / 2, -u.s / 4, u.s, u.s / 2), i.restore();
            d - c < 3200 ? requestAnimationFrame(l) : e.remove()
        })(c)
    }

    function hn(e) {
        e.hidden || e.classList.contains("pill-out") || (e.classList.add("pill-out"), clearTimeout(e._outT), e._outT = setTimeout(() => {
            e.hidden = !0, e.classList.remove("pill-out")
        }, 280))
    }

    function fo(e, t) {
        clearTimeout(e._outT), e.classList.remove("pill-out");
        let o = t.replace(/\d+/g, ""),
            i = e.hidden;
        e.hidden = !1, !i && e._key && e._key !== o && (e.style.animation = "none", e.offsetWidth, e.style.animation = ""), e._key = o, e.textContent !== t && (e.textContent = t)
    }

    function hr(e) {
        clearInterval(p.stT);
        let t = n("pStatus"),
            o = be(),
            i = () => {
                let a = p.st || e;
                if (!p.live || a.phase === "starting") {
                    hn(t);
                    return
                }
                let s = n("pSquares");
                if (s.hidden || (t.style.top = Math.round(s.getBoundingClientRect().bottom + 8) + "px"), a.phase === "round") {
                    let c = a.players.filter(u => u.online),
                        l = c.filter(u => u.locked).length,
                        d = be();
                    if (d && d.locked && p.plungeEnd && l < c.length) {
                        let u = Math.max(0, Math.ceil((a.deadline - p.skew - Date.now()) / 1e3));
                        fo(t, `waiting for the other divers \xB7 ${l}/${c.length} in \xB7 ${u}s left`)
                    } else hn(t);
                    return
                }
                if (a.phase === "reveal") {
                    let c = Math.max(0, Math.ceil((a.deadline - p.skew - Date.now()) / 1e3));
                    fo(t, (a.round + 1 >= a.total ? "final depths in " : "round ending \xB7 next prompt in ") + c);
                    let l = a.round + ":" + c;
                    c > 0 && c <= 3 && p.stBeep !== l && (p.stBeep = l, D.count());
                    return
                }
                hn(t)
            };
        i(), p.stT = setInterval(i, 250)
    }

    function Li(e, t) {
        let o = n("pLobbyStatus");
        if (clearInterval(p.lsT), e.isPublic && e.phase === "lobby" || e.phase !== "lobby" && e.phase !== "starting" || e.phase === "starting" && fn(e) <= 0) {
            o.hidden = !0;
            return
        }
        if (o.hidden = !1, e.phase === "lobby") {
            let a = e.players.find(s => s.id === e.host);
            o.textContent = t ? "waiting for you to start the dive\u2026" : `waiting for ${a?a.name:"the host"} to start the dive\u2026`;
            return
        }
        let i = () => {
            let a = fn(e);
            if (a <= 0) {
                clearInterval(p.lsT), hn(o);
                return
            }
            let s = Math.min(3, Math.ceil(a / 1e3));
            fo(o, `room starting in ${s}`)
        };
        i(), p.lsT = setInterval(i, 200)
    }
    let fr = 4e3;

    function fn(e) {
        return e.phase === "starting" && e.deadline ? e.deadline - p.skew - Date.now() - fr : 0
    }

    function Ti(e) {
        let t = n("pStartCd");
        if (e.phase !== "starting" || fn(e) > 0) {
            clearInterval(p.cdT), p.cdFor = 0, t.hidden = !0;
            return
        }
        if (p.cdFor === e.deadline) return;
        clearInterval(p.cdT), p.cdFor = e.deadline, p.roundSeen = -1, p.plunged = -1, p.myHit = null, t.hidden = !1, k.pill && (k.pill.hidden = !0);
        let o = "",
            i = () => {
                let a = e.deadline - p.skew - Date.now(),
                    s = a > 1e3 ? String(Math.min(3, Math.ceil((a - 1e3) / 1e3))) : "GO";
                if (s !== o) {
                    o = s;
                    let c = n("pStartN");
                    c.textContent = s, c.classList.remove("pop"), c.offsetWidth, c.classList.add("pop"), s === "GO" ? D.go() : D.count()
                }
                a <= 0 && (clearInterval(p.cdT), t.hidden = !0)
            };
        i(), p.cdT = setInterval(i, 100)
    }

    function mn(e) {
        let t = n("pKickOpen"),
            o = n("pKickPanel"),
            i = e && p.code ? e.players.filter(h => h.online && h.id !== p.you) : [];
        if (t.hidden = !(e && p.code), t.hidden) {
            o.hidden = !0;
            return
        }
        let a = e.isPublic,
            s = Math.max(2, Math.floor(i.length / 2) + 1);
        t.title = t.ariaLabel = a ? "Report or vote kick" : "Report", n("pKickTitle").textContent = a ? "Report or kick" : "Report", n("pKickNeed").textContent = (a ? `Kicking needs more than half of the other divers (${s}). Kick for trolling, cheating, a bad name or being rude, not just because someone is winning. ` : "") + "Reports go to the krillion.ca team.";
        let c = p.reported || (p.reported = new Set),
            l = (h, y, w, v, b, m) => {
                let E = r("button", "p-kick pd-rep", c.has(y) ? "reported \u2713" : h);
                return E.type = "button", E.disabled = c.has(y), E.onclick = () => {
                    let x = r("div", "p-rep-pick");
                    [...m, "Other"].forEach(S => {
                        let T = r("button", "p-rep-chip", S);
                        T.type = "button", T.onclick = async () => {
                            let q = S === "Other" ? prompt("What happened?") : S;
                            if (!(q === null || !String(q).trim())) {
                                x.querySelectorAll("button").forEach(P => {
                                    P.disabled = !0
                                });
                                try {
                                    await A("/api/report", {
                                        kind: w,
                                        target: v,
                                        reason: String(q).trim().slice(0, 300),
                                        ...b || {}
                                    }), c.add(y), x.replaceWith(r("small", "p-rep-done", "Reported. Thanks!"))
                                } catch (P) {
                                    T.textContent = P.message || "Couldn't send", x.querySelectorAll("button").forEach(H => {
                                        H.disabled = !1
                                    })
                                }
                            }
                        }, x.append(T)
                    }), E.closest(".p-kick-row").after(x), E.disabled = !0
                }, E
            },
            d = n("pKickList");
        if (d.querySelector(".p-rep-pick")) return;
        p.kickState = e, d.textContent = "";
        let u = p.kickMode;
        if (!u) {
            let h = (w, v, b) => {
                let m = r("button", "p-kick-act", v);
                m.type = "button", b && m.append(r("small", "", b)), m.onclick = () => {
                    p.kickMode = w, p.kickSnap = i.map(E => ({
                        id: E.id,
                        name: E.name
                    })), mn(p.kickState)
                }, d.append(m)
            };
            i.length ? (h("report", "Report a player", "bad name, cheating, trolling, rude"), a && h("kick", "Vote to kick a player", `needs ${s} votes`)) : d.append(r("small", "", "Nobody else is here yet."));
            let y = r("div", "p-kick-row p-kick-room");
            y.append(r("span", "p-kick-name", a ? "This quick play room" : "This room"), l("report room", "room:" + e.code, "room", e.code, null, ["Bad prompts", "Bad names", "Spam"])), d.append(y);
            return
        }
        let f = r("button", "p-kick p-kick-back", "\u2190 back");
        f.type = "button", f.onclick = () => {
            p.kickMode = null, mn(p.kickState)
        }, d.append(f, r("small", "p-kick-step", u === "kick" ? "Who should be kicked?" : "Who are you reporting?"));
        let g = new Map(e.players.filter(h => h.online).map(h => [h.id, h]));
        (p.kickSnap || []).forEach(({
            id: h,
            name: y
        }) => {
            let w = r("div", "p-kick-row" + (g.has(h) ? "" : " gone"));
            if (w.append(r("span", "p-kick-name", y)), u === "kick")
                if (!g.has(h)) w.append(r("span", "p-kick-n", "left"));
                else {
                    let v = (e.kicks || {})[h] || 0,
                        b = (e.myKicks || []).includes(h),
                        m = r("button", "p-kick p-vk" + (b ? " on" : ""), b ? "take back" : "vote kick");
                    m.type = "button", m.onclick = () => ce({
                        t: "votekick",
                        id: h
                    }), w.append(r("span", "p-kick-n", v ? `${v}/${s}` : ""), m)
                }
            else w.append(l("report", "p:" + h, "player", e.code + " \xB7 " + y, {
                pid: h
            }, ["Bad name", "Cheating", "Trolling", "Rude / mean"]));
            d.append(w)
        })
    }

    function mr(e, t, o) {
        let i = (t.history || [])[o];
        if (!i || !un(i)) return;
        let a = (t.said || [])[o];
        e.classList.add("tip"), e.tabIndex = 0, e.dataset.tip = un(i).toUpperCase() + (a ? " \xB7 \u201C" + a + "\u201D" : ""), e.setAttribute("aria-label", e.dataset.tip)
    }
    let yr = e => {
        let t = r("span", "p-tier p-sq-row");
        return (e.history || []).forEach((o, i) => {
            let a = r("i", "p-sq" + (o ? "" : " miss"));
            o && L[o] && (a.style.background = L[o].color), mr(a, e, i), t.append(a)
        }), t
    };

    function gr(e) {
        p.tallied = !1;
        let t = n("pSquares");
        t.hidden = !1, t.textContent = "";
        let o = e.players.filter(l => l.online || l.points),
            i = o.filter(l => l.id === p.you),
            a = o.filter(l => l.id !== p.you).sort((l, d) => d.points - l.points),
            s = i.length ? i : a.slice(0, 1),
            c = 0;
        s.forEach(l => {
            let d = r("div", "p-sq-row");
            if (l.id === p.you) d.append(r("span", "p-sq-who", "YOU"));
            else {
                let u = r("span", "p-sq-who-img tip");
                u.dataset.tip = l.name, u.tabIndex = 0;
                let f = r("img", "p-sq-img");
                f.src = at(l.buddy), f.alt = l.name, u.append(f), d.append(u)
            }
            for (let u = 0; u < e.total; u++) {
                let f = (l.history || [])[u],
                    g = r("i", "p-sq" + (u === e.round && e.phase === "round" ? " cur" : "") + (u < (l.history || []).length ? " done" : ""));
                f && L[f] ? g.style.background = L[f].color : u < (l.history || []).length ? g.classList.add("miss") : u === e.round && l.locked && g.classList.add("locked"), d.append(g)
            }
            t.append(d)
        }), c > 0 && t.append(r("div", "p-sq-more", "+" + c + " more diver" + (c === 1 ? "" : "s"))), t.append(r("div", "p-sq-lbl", e.phase === "starting" ? "GET READY" : `PROMPT ${e.round+1} OF ${e.total}`))
    }

    function vr(e) {
        let t = be(),
            o = n("pBoard");
        o.textContent = "";
        let i = r("p", "p-said");
        t && t.tier ? i.append("You said ", r("b", "", t.answer), " \xB7 ", Ci("p-said-t t-" + t.tier, t.tier, `${un(t.tier).toUpperCase()} +${t.score}`)) : i.append("No catch this round"), o.append(i), e.players.filter(a => a.online || a.answer).slice().sort((a, s) => s.score - a.score || s.points - a.points).forEach((a, s) => {
            let c = r("div", "p-row" + (a.id === p.you ? " me" : "") + (a.tier ? " t-" + a.tier : " t-none")),
                l = r("img");
            l.src = at(a.buddy), l.alt = "", c.append(r("span", "p-rank", String(s + 1)), l, r("span", "p-name", a.id === p.you ? "You" : a.name), r("span", "p-ans", a.answer || (a.online ? "No catch" : "Left the room")), a.tier ? Ci("p-tier", a.tier, `${un(a.tier).toUpperCase()} +${a.score}`) : r("span", "p-tier", a.online ? "NO CATCH 0" : "LEFT")), o.append(c)
        }), o.hidden = !1, o.scrollTop = 0
    }

    function mo(e) {
        let t = n("pRail");
        if (t.hidden = e.phase === "lobby" || e.phase === "final" || e.phase === "starting", t.hidden) {
            p.railShown = 0, p.railMax = 0, p.railTarget = 0, p.railEls && (p.railEls.forEach(b => b.remove()), p.railEls.clear());
            return
        }
        let o = e.phase === "reveal" && !p.plungeEnd,
            i = b => o ? Math.max(0, b.depth - (b.score || 0) * 10) : b.depth,
            a = e.players.find(b => b.id === p.you),
            s = a && (e.phase === "round" || e.phase === "starting") ? i(a) + 1e3 : 0,
            c = Math.max(Math.max(1e3, ...e.players.map(b => Math.max(i(b), b.live || 0)), p.railShown || 0, s) * 1.1, p.railMax || 0);
        p.railTarget = c, p.railMax || (p.railMax = c);
        let l = p.railMax,
            d = t.querySelector(".p-rail-top"),
            u = t.querySelector(".p-rail-bot");
        d || (d = r("span", "p-rail-top", "0m"), u = r("span", "p-rail-bot"), t.append(d, u)), u.textContent = Math.round(l).toLocaleString() + "m";
        let f = p.railEls || (p.railEls = new Map),
            g = new Set,
            h = {},
            y = {};
        e.players.filter(b => b.online).sort((b, m) => (m.id === p.you) - (b.id === p.you)).forEach(b => {
            g.add(b.id);
            let m = f.get(b.id);
            if (!m || !m.isConnected) {
                m = r("div", "p-diver" + (b.id === p.you ? " me" : ""));
                let q = r("img");
                q.alt = "", m.append(r("span", "p-tag"), q), m.style.top = "0%", t.append(m), f.set(b.id, m), m.offsetWidth
            }
            m.querySelector("img").src = at(b.buddy);
            let E = b.id === p.you ? i(b) : Math.max(Number(m.dataset.dep) || 0, i(b), b.live || 0),
                x = b.id === p.you ? Math.max(E, b.live || 0, e.phase !== "reveal" && p.myHit ? i(b) + (p.myHit.score || 0) * 10 : 0) : E,
                S = Math.round(x / c * 30),
                T = (h[S] = (h[S] || 0) + 1) - 1;
            b.id !== p.you && !(S in y) && (y[S] = 100 * E / l), m.classList.toggle("stacked", T > 0), m.hidden = T > 6, m.style.right = T ? 19 + (T - 1) * 25 + "px" : "", m.querySelector(".p-tag").textContent = `${b.id===p.you?"You":b.name} ${E.toLocaleString()}m`, b.id === p.you ? m.id = "pMeDiver" : (m.dataset.dep = E, m.style.top = (S in y ? y[S] : 100 * E / l) + "%")
        });
        for (let [b, m] of f) g.has(b) || (m.remove(), f.delete(b));
        let w = p.railMore || (p.railMore = new Map),
            v = new Set;
        for (let b in h)
            if (h[b] > 7 && b in y) {
                v.add(b);
                let m = w.get(b);
                (!m || !m.isConnected) && (m = r("span", "p-rail-more"), t.append(m), w.set(b, m)), m.textContent = "+" + (h[b] - 7), m.title = h[b] - 7 + " more diver" + (h[b] - 7 === 1 ? "" : "s") + " here", m.style.top = y[b] + "%"
            }
        for (let [b, m] of w) v.has(b) || (w.delete(b), m.classList.add("out"), setTimeout(() => m.remove(), 400))
    }

    function Mi() {
        if (!p.live) return;
        let e = n("pMeDiver");
        if (e && k.eng && k.eng.camDepth && p.railMax) {
            let t = be(),
                o = p.st,
                i = 0,
                a = 0;
            t && o && (o.phase === "reveal" ? (i = Math.max(0, t.depth - (t.score || 0) * 10), a = t.depth) : (i = t.depth, a = t.depth + (p.myHit ? (p.myHit.score || 0) * 10 : 0)));
            let s = p.plungeEnd ? 1 : p.myHit && p.hitAt ? Math.min(1, (Date.now() - p.hitAt) / 2200) : 0,
                c = 1 - Math.pow(1 - s, 3),
                l = i + (a - i) * c,
                d = p.railShown || 0,
                u = Math.abs(l - d) < .5 ? l : d + (l - d) * .15;
            u = Math.max(d, u), p.railShown = u;
            let f = p.railMax;
            if (p.railTarget > f && (f = Math.min(p.railTarget, f + Math.max(1, (p.railTarget - f) * .06))), u * 1.1 > f && (f = u * 1.1), f !== p.railMax) {
                p.railMax = f;
                let h = n("pRail"),
                    y = h.querySelector(".p-rail-bot");
                y && (y.textContent = Math.round(p.railMax).toLocaleString() + "m"), h.querySelectorAll(".p-diver:not(.me)").forEach(w => {
                    w.dataset.dep && (w.style.top = 100 * Number(w.dataset.dep) / p.railMax + "%")
                })
            }
            e.style.transition = "none", e.style.marginTop = "", e.style.top = Math.min(100, 100 * u / p.railMax) + "%";
            let g = e.querySelector(".p-tag");
            g && (g.textContent = "You " + Math.round(u).toLocaleString() + "m")
        }
        requestAnimationFrame(Mi)
    }

    function ce(e) {
        p.ws && p.ws.readyState === 1 && p.ws.send(JSON.stringify(e))
    }

    function Ai(e) {
        return [...e.children].map(t => ({
            prompt: t.querySelector(".row .field").value,
            answers: ri(t)
        }))
    }
    let yo = 0;

    function Mt() {
        clearTimeout(yo), yo = setTimeout(() => {
            ce({
                t: "settings",
                source: n("pSource").value,
                rounds: n("pRounds").value,
                secs: n("pSecs").value,
                date: n("pDate").value,
                dive: n("pDive").value.trim().toLowerCase(),
                custom: Ai(n("pQs"))
            })
        }, 250), n("pSettings").querySelectorAll(".p-opt").forEach(e => {
            e.hidden = e.dataset.src !== n("pSource").value
        })
    }
    let yn = {
        normal: [25, 7],
        blitz: [12, 7],
        marathon: [20, 10]
    };

    function go() {
        let e = +n("pSecs").value,
            t = +n("pRounds").value;
        n("pMode").value = Object.keys(yn).find(o => yn[o][0] === e && yn[o][1] === t) || "custom"
    }
    n("pMode").addEventListener("change", () => {
        let e = yn[n("pMode").value];
        e && (n("pSecs").value = String(e[0]), n("pRounds").value = String(e[1]))
    }), n("pSecs").addEventListener("change", go), n("pRounds").addEventListener("input", go), n("pSettings").addEventListener("change", Mt), n("pSettings").addEventListener("input", Mt), n("pSettings").addEventListener("click", e => {
        e.target.closest(".x,.add") && setTimeout(Mt, 0)
    }), n("pAddQ").onclick = () => {
        n("pQs").children.length < 10 && (n("pQs").appendChild(tt(!1)), Jn(n("pQs"), "pAddQ", 10), Mt())
    }, n("pSource").addEventListener("change", async () => {
        if (!(n("pSource").value !== "day" || n("pDate").options.length > 1)) try {
            let t = ((await A("/api/archive")).dates || []).filter(o => /^\d{4}-\d{2}-\d{2}$/.test(o)).slice(1);
            n("pDate").textContent = "", t.forEach(o => n("pDate").append(new Option(o, o))), t.length && !n("pDate").value && (n("pDate").value = t[0]), vo(), Mt()
        } catch {}
    });

    function vo() {
        n("pDateBtn").textContent = (n("pDate").value || "pick a day") + "  \u25BE"
    }
    let bo = e => {
        n("pDate").hidden = !e, n("pDateBtn").setAttribute("aria-expanded", String(e)), e && n("pDate").focus()
    };
    n("pDateBtn").onclick = () => bo(n("pDate").hidden), n("pDate").addEventListener("change", () => {
        vo(), bo(!1)
    }), n("pDate").addEventListener("keydown", e => {
        (e.key === "Enter" || e.key === "Escape") && (e.preventDefault(), bo(!1), n("pDateBtn").focus())
    }), n("pReportRoom").onclick = () => {
        p.st && _t("room", p.st.code, n("pReportRoom"))
    };
    let gn = e => {
        n("pHow").hidden = !e, e && n("pHowOk").focus()
    };
    n("pHowBtn").onclick = e => {
        e.preventDefault(), gn(!0)
    }, n("pHowX").onclick = n("pHowOk").onclick = () => gn(!1), n("pHow").onclick = e => {
        e.target.id === "pHow" && gn(!1)
    }, document.addEventListener("keydown", e => {
        e.key === "Escape" && !n("pHow").hidden && gn(!1)
    });
    async function br(e) {
        try {
            if ((await A("/api/party/name?n=" + encodeURIComponent(e))).ok) return !0
        } catch {
            return !0
        }
        return D.blocked(), I(se), !1
    }
    async function st() {
        let e = n("pName").value.trim();
        if (!e) return !0;
        try {
            if ((await A("/api/party/name?n=" + encodeURIComponent(e))).ok) return !0
        } catch {
            return !0
        }
        return D.blocked(), I(se), n("pName").value = "", C.set("krillion.name", ""), n("pName").classList.remove("shake"), n("pName").offsetWidth, n("pName").classList.add("shake"), n("pName").focus(), !1
    }
    let Di = 0;
    n("pName").addEventListener("input", () => {
        clearTimeout(Di), Di = setTimeout(st, 700)
    }), n("pQuick").onclick = async () => {
        if (n("pErr").textContent = "", !!await st()) try {
            let e = await A("/api/party/quick", {});
            le(e.code, !0)
        } catch (e) {
            me(e.message)
        }
    }, n("pCreate").onclick = async () => {
        if (n("pErr").textContent = "", !!await st()) try {
            let e = await A("/api/party/new?pid=" + encodeURIComponent(F()) + (ko === "public" ? "&public=1" : ""), {});
            le(e.code, !1)
        } catch (e) {
            me(e.message)
        }
    };
    let ko = C.get("krillion.roomVis2", "public") === "private" ? "private" : "public",
        qi = e => {
            ko = e, C.set("krillion.roomVis2", e), document.querySelectorAll(".pd-vis [data-vis]").forEach(t => t.setAttribute("aria-checked", String(t.dataset.vis === e))), n("pVisHint").innerHTML = e === "public" ? "public &middot; listed for anyone to join" : "private &middot; friends join with the code"
        };
    document.querySelectorAll(".pd-vis [data-vis]").forEach(e => {
        e.onclick = () => qi(e.dataset.vis)
    }), qi(ko), n("pJoinForm").addEventListener("submit", async e => {
        e.preventDefault();
        let t = n("pCode").value.trim().toUpperCase();
        if (!/^[A-HJ-NP-Z2-9]{5}$/.test(t)) {
            me("Room codes are 5 letters and numbers.");
            return
        }
        await st() && le(t, !1)
    });
    let Ri = () => ce({
        t: "room",
        listed: n("pVis").value === "public",
        max: n("pMax").value
    });
    n("pVis").onchange = Ri, n("pMax").onchange = Ri, n("pRoomBtn").onclick = () => {
        n("pRoomSet").hidden = !1, n("pVis").focus()
    }, n("pRoomSetX").onclick = n("pRoomSetOk").onclick = () => {
        n("pRoomSet").hidden = !0
    }, n("pRoomSet").addEventListener("click", e => {
        e.target === n("pRoomSet") && (n("pRoomSet").hidden = !0)
    }), n("pStart").onclick = () => {
        n("pLobbyErr").textContent = "", clearTimeout(yo), ce({
            t: "settings",
            source: n("pSource").value,
            rounds: n("pRounds").value,
            secs: n("pSecs").value,
            date: n("pDate").value,
            dive: n("pDive").value.trim().toLowerCase(),
            custom: Ai(n("pQs"))
        }), ce({
            t: "start"
        }), n("pStart").disabled = !0, setTimeout(() => {
            p.st && p.st.phase === "lobby" && (n("pStart").disabled = !1)
        }, 4e3)
    }, n("pAgain").onclick = () => ce({
        t: "again"
    }), n("pVote").onclick = () => ce({
        t: "vote"
    }), n("pKickOpen").onclick = () => {
        let e = n("pKickPanel");
        e.hidden = !e.hidden, e.hidden || (p.kickMode = null, p.kickState && mn(p.kickState))
    }, n("pKickClose").onclick = () => {
        n("pKickPanel").hidden = !0
    }, n("pShareBtn").onclick = () => p.code && Zo(location.origin + "/party/" + p.code, n("pShareBtn"), "Join my Krillion room"), n("pNameBtn").onclick = () => {
        n("pNewName").value = C.get("krillion.name", "") || Ut(), n("pNameMsg").textContent = "", n("pNameSet").hidden = !1, n("pNewName").focus()
    }, n("pNewDice").onclick = () => {
        n("pNewName").value = Qt()
    };
    let $i = async () => {
        let e = n("pNewName").value.trim().slice(0, 16);
        if (!e) {
            n("pNameMsg").textContent = "Type a name first.";
            return
        }
        if (!await br(e)) {
            n("pNameMsg").textContent = "Pick a different name.";
            return
        }
        C.set("krillion.name", e), n("pName").value = e, ce({
            t: "rename",
            name: e
        }), n("pNameSet").hidden = !0
    };
    n("pNameOk").onclick = $i, n("pNameForm").addEventListener("submit", e => {
        e.preventDefault(), $i()
    }), n("pNameSetX").onclick = () => {
        n("pNameSet").hidden = !0
    }, n("pNameSet").addEventListener("click", e => {
        e.target === n("pNameSet") && (n("pNameSet").hidden = !0)
    }), n("exitBtn").onclick = () => {
        let e = p.st && p.st.phase;
        (e === "starting" || e === "round" || e === "reveal") && !confirm("Leave this match? Your dive ends here.") || (fe(), U("/party"))
    }, n("pLeave").onclick = n("pLeave2").onclick = () => {
        fe(), U("/party")
    }, n("answer").addEventListener("input", () => {
        p.live && p.fixTo && (p.fixTo = "", n("feedback").textContent = "")
    });
    let kr = location.pathname,
        lt = {
            h: null,
            t: 0
        };

    function ct() {
        {
            let f = he();
            if (f === lt.h && Date.now() - lt.t < 3e3) return "skip";
            f !== lt.h && (lt.h = null)
        }
        window.scrollTo(0, 0), document.querySelectorAll(".seo-note").forEach(f => {
            f.hidden = location.pathname !== kr
        }), Ft(), mt(!1), n("menu").hidden = !0, tr();
        let e = document.body.classList.contains("home");
        e && /^#\/(daily|day)\b/.test(he()) && qn(), document.body.classList.remove("home"), n("homeCard").classList.remove("leaving", "arrive"), ft = 7e3, Ot(), Ke(0, !e);
        let t = he(),
            o = t.match(/^#\/d\/([a-z0-9]{8})$/); {
            let f = null;
            try {
                f = JSON.parse(sessionStorage.getItem("krillion.brReturn") || "null")
            } catch {}
            let g = !!(o && f && f.id === o[1]);
            n("brReturn").classList.toggle("on", g), g && (n("brReturn").textContent = f.mode === "mine" ? "\u2190 Recent dives" : "\u2190 Community dives")
        }
        clearInterval(Ue), clearTimeout(wo), n("featRate").hidden = !0;
        let i = t.match(/^#\/day\/(\d{4}-\d{2}-\d{2})$/),
            a = !!(o || i || t === "#/daily");
        if (Pt && !a && A("/api/unlock", {
                t: Ge()
            }).catch(() => {}), Pt = a, t === "#/daily" || i) {
            lt.h = t, lt.t = Date.now(), document.activeElement && document.activeElement.blur && document.activeElement.blur(), qn();
            let f = Pa(i ? i[1] : void 0),
                g = ++ti,
                h = () => {
                    he() === t && g === ti && Oa(i ? i[1] : void 0, f)
                };
            if (document.body.dataset.card = "promptCard", Bo()) {
                setTimeout(h, 250);
                return
            }
            return h()
        }
        t !== "#/party" && !/^#\/party\//.test(t) && fe();
        let s = t.match(/^#\/party(?:\/([A-HJ-NP-Z2-9]{5}))?$/);
        if (s) return lr(s[1]);
        if (t === "#/archive") return Ia();
        if (t === "#/leaderboard") {
            O("lbCard");
            let f = new URLSearchParams(location.search).get("date");
            if (f && /^\d{4}-\d{2}-\d{2}$/.test(f)) return n("lbCard").querySelector(".small").textContent = "That day's daily leaderboard, and the archive board for replays of it.", n("lbCard").querySelector("h2").textContent = new Date(f + "T12:00:00Z").toLocaleDateString(void 0, {
                month: "short",
                day: "numeric",
                year: "numeric"
            }), n("lbPage").dataset.mine = "", n("lbBack").hidden = !1, kt(n("lbPage"), null, "original", f);
            n("lbCard").querySelector("h2").textContent = "Top divers", n("lbBack").hidden = !0, n("lbCard").querySelector(".small").textContent = "Finish today's dive and post your name to join. Weekly and monthly boards add up your daily depths.";
            let g = Be(),
                h = g && g.result;
            return n("lbPage").dataset.mine = h && g.resetsAt && Date.now() < Date.parse(g.resetsAt) ? h.depth != null ? h.depth : (h.points || 0) * 10 : "", kt(n("lbPage"))
        }
        if (t === "#/create") return ci();
        if (t === "#/code") {
            let f = null;
            try {
                f = JSON.parse(sessionStorage.getItem("krillion.brOpen") || "null"), sessionStorage.removeItem("krillion.brOpen")
            } catch {}
            return cn(f && f.mode || ""), n("codeInput").value = Nt ? Ne : "", n("codeErr").textContent = Nt, Nt = "", O("codeCard")
        }
        if (t === "#/account") return Qo();
        if (t === "#/classroom") return O("classCard");
        if (t === "#/how") return C.set("krillion.seenHow", "1"), document.body.classList.add("home"), (() => {
            if (!n("howCard")) {
                let h = n("homeCard").querySelector(".howto");
                return h && (h.open = !0), O("homeCard")
            }
            O("howCard")
        })();
        if (o) return Fa(o[1]);
        let c = Number(C.get("krillion.best", "0"));
        n("bestLbl").textContent = c ? "Personal best: " + c.toLocaleString() + " m" : "";
        let l = f => {
            let g = Wo();
            n("diveLbl").textContent = f ? `Dive #${f} \xB7 Streak ${g.cur}` : ""
        };
        l(Number(C.get("krillion.diveNo", "0"))), A("/api/archive?n=1").then(f => {
            f && f.num && (C.set("krillion.diveNo", String(f.num)), l(f.num))
        }).catch(() => {});
        let d = Be(),
            u = d && d.resetsAt && Date.parse(d.resetsAt) > Date.now();
        if (n("dailyBtn").textContent = u ? In(d) ? "Today's result" : "\u25BC Resume dive \u25BC" : "\u25BC Begin descent \u25BC", Ne && !u && (n("dailyBtn").textContent = "Dive in progress", n("dailyBtn").href = "/d/" + Ne, n("homeCard").querySelector(".subline").textContent = "Finish it or close that tab, then come back."), !C.get("krillion.seenHow", "") && !d) return history.replaceState(null, "", "/how"), ct();
        document.body.classList.add("home"), e && (n("homeCard").classList.add("arrive"), setTimeout(() => n("homeCard").classList.remove("arrive"), 900)), O("homeCard"), sr(), rr()
    }
    setInterval(() => {
        Pt && A("/api/unlock", {
            t: Ge(),
            keep: 1
        }).catch(() => {})
    }, 9e4), window.addEventListener("pagehide", () => {
        if (Pt) try {
            navigator.sendBeacon("/api/unlock", new Blob([JSON.stringify({
                t: Ge(),
                kd: F()
            })], {
                type: "application/json"
            }))
        } catch {}
    }), window.addEventListener("hashchange", ct), window.addEventListener("popstate", () => {
        let e = he();
        (e === "#/daily" || /^#\/day\//.test(e)) && history.replaceState(null, "", "/"), ct(), it()
    });
    let wr = e => /^\/(daily|archive|create|code|how|leaderboard|party|account|classroom|unblocked|unlimited)?$/.test(e) || /^\/party\/[A-HJ-NP-Z2-9]{5}$/.test(e) || /^\/(day\/\d{4}-\d{2}-\d{2}|d\/[a-z0-9]{8})$/.test(e);
    document.addEventListener("click", e => {
        let t = e.target.closest("a[href]");
        if (!t || t.target || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        let o = new URL(t.href, location.href);
        if (o.origin !== location.origin) return;
        let i = o.hash && o.hash.startsWith("#/") ? o.hash.slice(1) : o.pathname;
        wr(i) && (e.preventDefault(), U(o.hash && o.hash.startsWith("#/") ? i : i + o.search))
    }), Ta(), Ea(), na();
    let vn = () => new Date().toISOString().slice(0, 10),
        At = "";

    function Cr(e, t) {
        At = t || "", n("rateBox").hidden = t ? C.get("krillion.rated:" + t, "") === "1" : !e || C.get("krillion.rated", "") === vn(), document.querySelectorAll("#rateBox [data-r]").forEach(o => o.setAttribute("aria-checked", "false")), n("rateLbl").textContent = "how was that dive? 1 = meh \xB7 5 = great", n("ideaForm").hidden = !e || C.get("krillion.idea", "") === vn(), Dt(String(t || "").replace(/^dive:/, ""), "cmtSlotRes"), clearTimeout(wo), n("featRate").hidden = !0, t === "dive:" + rt && !n("rateBox").hidden && (wo = setTimeout(() => {
            !n("rateBox").hidden && At === t && (n("featRateMsg").textContent = "", n("featRate").hidden = !1)
        }, 2500))
    }
    let wo = 0;
    document.querySelectorAll("#featRate [data-fr]").forEach(e => e.addEventListener("click", () => {
        document.querySelectorAll("#featRate [data-fr]").forEach(t => t.setAttribute("aria-checked", t === e ? "true" : "false")), document.querySelector(`#rateBox [data-r="${e.dataset.fr}"]`).click(), n("featRateMsg").textContent = "thanks for rating!", setTimeout(() => {
            n("featRate").hidden = !0
        }, 1100)
    })), n("featRateX").onclick = () => {
        n("featRate").hidden = !0
    }, n("featRate").addEventListener("click", e => {
        e.target === n("featRate") && (n("featRate").hidden = !0)
    });
    let bn = "";
    async function Dt(e, t = "cmtSlotIntro") {
        bn = e;
        let o = n("cmtBox");
        n(t).append(n("cmtToggle"), o);
        let i = n("cmtToggle");
        if (o.hidden = !0, i.hidden = !0, !e) return;
        let a;
        try {
            a = await fetch(`/api/dives/${e}/comments`, {
                headers: {
                    "x-kd": F()
                }
            }).then(l => l.json())
        } catch {
            o.hidden = !0;
            return
        }
        if (bn !== e || !a.open && !(a.items || []).length) return;
        i.hidden = !1, i.textContent = "View comments" + (a.items.length ? " (" + a.items.length + ")" : ""), i.onclick = () => {
            o.hidden = !o.hidden, i.textContent = (o.hidden ? "View" : "Hide") + " comments" + (a.items.length ? " (" + a.items.length + ")" : "")
        }, n("cmtForm").hidden = !a.open || !a.played, n("cmtName").value || (n("cmtName").value = C.get(ye, "") || C.get("krillion.name", ""));
        let s = n("cmtList");
        s.textContent = "";
        let c = oe().find(l => l.id === e);
        n("cmtCount").textContent = a.items.length ? "(" + a.items.length + ")" : "", a.items.length || s.append(r("p", "dim cmt-empty", "No comments yet. Be the first.")), a.items.forEach(l => {
            let d = r("div", "cmt"),
                u = r("div", "cmt-head");
            u.append(r("b", "", l.name), r("small", "dim", kn(l.at)));
            let f = r("span", "cmt-acts");
            if (l.mine || c) {
                let g = r("button", "cmt-a", "delete");
                g.type = "button", g.onclick = async () => {
                    if (confirm("Delete this comment?")) try {
                        await A(`/api/dives/${e}/comments`, {
                            delete: l.id,
                            key: c ? c.key : void 0
                        }), Dt(e)
                    } catch (h) {
                        alert(h.message || "Couldn't delete.")
                    }
                }, f.append(g)
            }
            if (!l.mine) {
                let g = r("button", "cmt-a", "report");
                g.type = "button", g.onclick = async () => {
                    let h = prompt("What's wrong with this comment?", "");
                    if (h !== null) try {
                        await A("/api/report", {
                            kind: "comment",
                            target: String(l.id),
                            reason: h.slice(0, 300)
                        }), g.textContent = "reported", g.disabled = !0
                    } catch (y) {
                        alert(y.message || "Couldn't report.")
                    }
                }, f.append(g)
            }
            u.append(f), d.append(u, r("p", "", l.text)), s.append(d)
        })
    }

    function kn(e) {
        let t = Math.max(1, Math.round((Date.now() - e) / 6e4));
        return t < 60 ? t + "m ago" : t < 1440 ? Math.round(t / 60) + "h ago" : Math.round(t / 1440) + "d ago"
    }
    n("cmtForm").addEventListener("submit", async e => {
        e.preventDefault();
        let t = n("cmtName").value.trim(),
            o = n("cmtText").value.trim();
        if (!t) {
            n("cmtMsg").textContent = "Add your name first.";
            return
        }
        if (o.length < 2) {
            n("cmtMsg").textContent = "Write a comment first.";
            return
        }
        n("cmtSend").disabled = !0, n("cmtMsg").textContent = "posting\u2026";
        try {
            await A(`/api/dives/${bn}/comments`, {
                name: t,
                text: o,
                player: F()
            }), n("cmtText").value = "", n("cmtMsg").textContent = "", Dt(bn)
        } catch (i) {
            i.data && i.data.blocked && (I(se), D.blocked()), n("cmtMsg").textContent = i.message || "Couldn't post that. Try again."
        } finally {
            n("cmtSend").disabled = !1
        }
    }), document.querySelectorAll("#rateBox [data-r]").forEach(e => e.addEventListener("click", async () => {
        let t = (location.pathname.match(/\/(?:day|d)\/([A-Za-z0-9-]+)/) || [])[1] || new Date().toISOString().slice(0, 10);
        try {
            await A("/api/rate", {
                rating: +e.dataset.r,
                game: At || "daily:" + t
            })
        } catch {
            n("rateLbl").textContent = "couldn't send. try again in a moment.";
            return
        }
        document.querySelectorAll("#rateBox [data-r]").forEach(o => o.setAttribute("aria-checked", o === e ? "true" : "false")), n("rateLbl").textContent = "logged. thanks for the rating.", At ? C.set("krillion.rated:" + At, "1") : C.set("krillion.rated", vn()), setTimeout(() => {
            n("rateBox").hidden = !0
        }, 1800)
    })), n("homeSugOpen").onclick = () => {
        let e = n("homeSugForm");
        n("homeSugMsg").textContent = "", e.hidden = !e.hidden, e.hidden || n("homeSugText").focus()
    };
    let Ni = 0;
    n("homeSugForm").addEventListener("submit", async e => {
        e.preventDefault();
        let t = n("homeSugText").value.trim(),
            o = n("homeSugMsg");
        if (t.length < 4) {
            o.textContent = "write a little more first.";
            return
        }
        n("homeSugSend").disabled = !0, o.textContent = "";
        try {
            await A("/api/idea", {
                idea: t,
                kind: "suggest"
            }), n("homeSugText").value = "", n("homeSugForm").hidden = !0, o.textContent = "sent, thanks!", n("homeSugOpen").textContent = "suggest again!", clearTimeout(Ni), Ni = setTimeout(() => {
                o.textContent = ""
            }, 2500)
        } catch (i) {
            i.data && i.data.blocked && (I(se), D.blocked()), o.textContent = i.message || "couldn't send that. try again."
        }
        n("homeSugSend").disabled = !1
    }), n("ideaForm").addEventListener("submit", async e => {
        e.preventDefault();
        let t = n("ideaText"),
            o = n("ideaMsg"),
            i = t.value.trim();
        if (i.length < 4) {
            o.textContent = "Write a little more first.", t.focus();
            return
        }
        n("ideaSend").disabled = !0, o.textContent = "";
        try {
            await A("/api/idea", {
                idea: i
            }), t.value = "", o.textContent = "logged \u2014 thanks for the note. come back tomorrow for another.", C.set("krillion.idea", vn()), n("ideaText").disabled = !0, n("ideaSend").hidden = !0
        } catch (a) {
            o.textContent = a.message || "Couldn't send that. Try again."
        }
        n("ideaSend").disabled = !1
    }), Ce(), xa();
    let xr = !1,
        Pi = "krillion.age",
        Oi = () => {
            try {
                return JSON.parse(localStorage.getItem(Pi) || "null")
            } catch {
                return null
            }
        };
    window.krillionAdAudience = () => {
        let e = Oi();
        return e && e.y && new Date().getFullYear() - e.y >= 14 ? "adult" : "child"
    }; {
        let e = /^(localhost|127.0.0.1)$/.test(location.hostname) && new URLSearchParams(location.search).has("agepreview");
        if (xr && !Oi() || e) {
            let t = n("ageYear"),
                o = new Date().getFullYear();
            t.oninput = () => {
                t.value = t.value.replace(/[^0-9]/g, "").slice(0, 4), n("ageGo").disabled = !(+t.value >= o - 100 && +t.value <= o)
            }, t.onkeydown = a => {
                a.key === "Enter" && !n("ageGo").disabled && n("ageGo").click()
            };
            let i = a => {
                if (!e) try {
                    localStorage.setItem(Pi, JSON.stringify({
                        y: a || 0,
                        at: Date.now()
                    }))
                } catch {}
                n("ageWrap").hidden = !0
            };
            n("ageGo").onclick = () => i(Number(t.value)), n("ageSkip").onclick = () => i(0), n("ageWrap").hidden = !1
        }
    } {
        let e = window.googlefc = window.googlefc || {};
        e.callbackQueue = e.callbackQueue || [], e.callbackQueue.push({
            CONSENT_API_READY: () => {
                try {
                    window.__tcfapi("getTCData", 2, (t, o) => {
                        o && t && t.gdprApplies && document.querySelectorAll(".hConsent").forEach(i => i.hidden = !1)
                    })
                } catch {}
            }
        }), n("consentLink").addEventListener("click", t => {
            t.preventDefault();
            try {
                e.showRevocationMessage()
            } catch {}
        })
    } {
        let e = Be(),
            t = e && e.latest && !In(e) && e.resetsAt && new Date(e.resetsAt).getTime() > Date.now(); {
            try {
                if (sessionStorage.getItem("krillion.fadeIn")) {
                    sessionStorage.removeItem("krillion.fadeIn"), document.body.classList.add("pg-fade");
                    let o = () => document.getAnimations().forEach(i => {
                        try {
                            let a = i.effect,
                                s = a && a.getComputedTiming();
                            s && isFinite(s.endTime) && !a.pseudoElement && i.finish()
                        } catch {}
                    });
                    [0, 60, 160, 320, 520].forEach(i => setTimeout(o, i))
                }
            } catch {}
            addEventListener("pageshow", () => document.documentElement.classList.remove("bl-leave")), document.addEventListener("click", o => {
                let i = o.target.closest && o.target.closest("a[href]");
                if (!i || o.defaultPrevented || o.button || o.metaKey || o.ctrlKey || o.shiftKey || o.altKey || i.target) return;
                let a = new URL(i.href, location.href);
                a.origin !== location.origin || !/^\/(blog|guide|legal)\//.test(a.pathname) || matchMedia("(prefers-reduced-motion: reduce)").matches || (o.preventDefault(), o.stopPropagation(), document.documentElement.classList.add("bl-leave"), setTimeout(() => {
                    location.href = a.href
                }, 220))
            }, !0)
        } {
            let o = () => setTimeout(() => document.documentElement.classList.add("shown"), 250);
            document.readyState === "complete" ? o() : addEventListener("load", o, {
                once: !0
            }), setTimeout(() => document.documentElement.classList.add("shown"), 3e3)
        }
    }(() => {
        let e = [...document.querySelectorAll('script[src*="/assets/app."],link[href*="/assets/style."]')].map(a => (a.src || a.href).split("/").pop()),
            t = 0,
            o = !1;
        async function i() {
            if (!(o || Date.now() - t < 12e4)) {
                t = Date.now();
                try {
                    let a = (await (await fetch("/version.json?t=" + Date.now(), {
                        cache: "no-store"
                    })).json()).v || "";
                    a && e.length && !a.split("|").every(s => e.includes(s)) && (o = !0, n("siteUpdate").hidden = !1, document.body.classList.add("has-update"))
                } catch {}
            }
        }
        n("siteUpdateBtn").onclick = () => location.reload(), n("siteUpdateX").onclick = () => {
            n("siteUpdate").hidden = !0, document.body.classList.remove("has-update")
        }, setInterval(i, 6e5), document.addEventListener("visibilitychange", () => {
            document.hidden || i()
        })
    })(), (async () => {
        let e;
        try {
            e = await (await fetch("/api/announce")).json()
        } catch {
            return
        }
        if (!e || !e.text || !(e.until > Date.now()) || C.get("krillion.annClosed", "") === e.id) return;
        n("annText").textContent = e.text, n("annBar").hidden = !1, document.body.classList.add("has-ann");
        let t = () => {
            n("annBar").hidden = !0, document.body.classList.remove("has-ann")
        };
        n("annX").onclick = () => {
            C.set("krillion.annClosed", e.id), t()
        }, setTimeout(t, Math.min(e.until - Date.now(), 2 ** 31 - 1))
    })(), ct()
})();