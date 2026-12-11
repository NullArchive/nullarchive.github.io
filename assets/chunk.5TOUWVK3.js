import {
    a as Ir,
    b as ye
} from "./chunk.SO7B44UJ.js";
var Nr = {};
Ir(Nr, {
    OCEAN_THEME: () => Wr,
    createDescentEngine: () => Hr,
    getDescentAudio: () => Or
});
var Dr = {
        plankton: {
            name: "Plankton",
            score: 10,
            blurb: "everyone said that."
        },
        schooler: {
            name: "Schooler",
            score: 30,
            blurb: "a few others thought of it."
        },
        rare: {
            name: "Rare",
            score: 60,
            blurb: "not many went there."
        },
        deepcut: {
            name: "Deep cut",
            score: 85,
            blurb: "almost nobody said that."
        },
        krillion: {
            name: "One in a krillion",
            score: 100,
            blurb: "nobody else said that."
        },
        tooclever: {
            name: "Too clever",
            score: 15,
            blurb: "technically right. annoyingly right."
        }
    },
    Fr = ["plankton", "tooclever", "schooler", "rare", "deepcut", "krillion"],
    ir = {
        40806: {
            seasonalKrillSprite: j => j
        },
        99363: {
            subscribeKrillSeason: () => () => {},
            watchSeasonalKrillImages: () => () => {}
        },
        86062: {
            TIERS: Dr,
            TIER_IDS: Fr
        },
        71645: {}
    },
    Nt = {},
    wr = {
        i: j => ir[j],
        s: (j, Me) => {
            let Ne = ir[Me] = ir[Me] || {};
            for (let se = 0; se < j.length; se += 3) Ne[j[se]] = j[se + 2], Nt[j[se]] = j[se + 2]
        }
    };
(j => {
    "use strict";
    var Me = j.i(71645),
        Ne = j.i(40806);
    let se = "krill",
        st = [{
            id: "krill",
            name: "The Krill",
            alt: "krill",
            sprite: "/tiers/krillion.png",
            goldSprite: "/tiers/krillion-gold.png",
            color: "#ff5d8f",
            blub: "blub!",
            poke: "roll",
            pokeMs: 950,
            unlockStreak: 0
        }, {
            id: "schooler",
            name: "Schooler",
            alt: "schooler fish",
            sprite: "/tiers/schooler.png",
            goldSprite: "/tiers/schooler-gold.png",
            color: "#4de3ff",
            blub: "glub!",
            poke: "dart",
            pokeMs: 900,
            unlockStreak: 5
        }, {
            id: "rare",
            name: "Rare Squid",
            alt: "rare squid",
            sprite: "/tiers/rare.png",
            goldSprite: "/tiers/rare-gold.png",
            color: "#ff5252",
            blub: "blorp!",
            poke: "jet",
            pokeMs: 1050,
            unlockStreak: 14
        }, {
            id: "deepcut",
            name: "Deep Cut Angler",
            alt: "deep cut angler",
            sprite: "/tiers/deepcut.png",
            goldSprite: "/tiers/deepcut-gold.png",
            color: "#9d7bff",
            blub: "chomp!",
            poke: "chomp",
            pokeMs: 950,
            unlockStreak: 30
        }, {
            id: "evil-krill",
            name: "Evil Krill",
            alt: "evil krill with a white body and a red eye",
            sprite: "/tiers/evil-krill-white-v2.png",
            goldSprite: "/tiers/evil-krill-gold-v2.png",
            color: "#ff303b",
            blub: "mwahaha!",
            poke: "roll",
            pokeMs: 950,
            unlockStreak: 45
        }, {
            id: "hackmanite",
            name: "Hackmanite",
            alt: "luminous white mineral krill with faceted stone armor",
            sprite: "/tiers/hackmanite-v2.png",
            goldSprite: "/tiers/hackmanite-gold-v2.png",
            color: "#dfefee",
            blub: "glimmer!",
            poke: "roll",
            pokeMs: 950,
            unlockStreak: 60,
            pokeFx: {
                id: "glimmer",
                aura: "/buddy-fx/hackmanite-aura.webp",
                goldAura: "/buddy-fx/hackmanite-gold-aura.webp"
            }
        }, {
            id: "fossil-krill",
            name: "Fossil Krill",
            alt: "fossil krill made of floating reassembled bones",
            sprite: "/tiers/fossil-krill.png",
            goldSprite: "/tiers/fossil-krill-gold.png",
            color: "#e8cfa4",
            blub: "rattle!",
            poke: "roll",
            pokeMs: 950,
            unlockStreak: 75,
            pokeFx: {
                id: "haunt",
                aura: "/buddy-fx/fossil-aura.webp",
                goldAura: "/buddy-fx/fossil-gold-aura.webp"
            }
        }, {
            id: "mantis-shrimp",
            name: "Mantis Shrimp",
            alt: "orange tiger mantis shrimp with charcoal bands and teal claws",
            sprite: "/tiers/tiger-mantis.png",
            goldSprite: "/tiers/tiger-mantis-gold.png",
            color: "#ed9359",
            blub: "pow!",
            poke: "punch",
            pokeMs: 750,
            unlockStreak: 100,
            pokeFx: {
                id: "strike",
                aura: "/buddy-fx/mantis-aura.webp",
                goldAura: "/buddy-fx/mantis-gold-aura.webp"
            }
        }, {
            id: "leviathan",
            name: "Leviathan",
            alt: "teal leviathan krill with a luminous green eye",
            sprite: "/tiers/leviathan.png",
            goldSprite: "/tiers/leviathan-gold.png",
            color: "#b4f542",
            blub: "grrrblub!",
            poke: "roll",
            pokeMs: 950,
            unlockStreak: 150,
            pokeFx: {
                id: "maelstrom",
                aura: "/buddy-fx/leviathan-aura.webp",
                goldAura: "/buddy-fx/leviathan-gold-aura.webp"
            }
        }];

    function Ae(l) {
        return st.some(m => m.id === l)
    }
    j.s(["DEFAULT_CHARACTER_ID", 0, se, "MASCOT_CHARACTERS", 0, st, "getMascotCharacter", 0, function(l, m = Date.now()) {
        let h = st.find(p => p.id === l) ?? st[0],
            L = (0, Ne.seasonalKrillSprite)(h.sprite, m),
            C = (0, Ne.seasonalKrillSprite)(h.goldSprite, m);
        return L === h.sprite && C === h.goldSprite ? h : { ...h,
            sprite: L,
            goldSprite: C
        }
    }, "isMascotCharacterId", 0, Ae, "isMascotUnlocked", 0, function(l, m) {
        return l.unlockStreak === 0 || m >= l.unlockStreak
    }], 86968);
    let ot = "krillion-contrast",
        yt = "krillion-clear-rejected-entry",
        Ye = "krillion-answer-corrections",
        xe = "krillion-character",
        dt = "krillion-low-power",
        Ze = "krillion-share-link",
        we = Object.freeze({
            colorblindMode: !1,
            lowPowerMode: !1,
            clearRejectedEntry: !1,
            answerCorrections: !0,
            shareLink: !1,
            character: se
        }),
        je = new Set,
        re = { ...we
        },
        kt = !1,
        Se = new Set;

    function Pe(l, m, h) {
        try {
            let L = globalThis.localStorage;
            if (!L) return m;
            let C = L.getItem(l);
            return C === "1" ? !0 : C === "0" ? !1 : Se.has(l) ? m : h
        } catch {}
        return m
    }

    function Be(l, m) {
        try {
            let h = globalThis.localStorage;
            if (!h) return;
            h.setItem(l, m ? "1" : "0"), Se.delete(l)
        } catch {
            Se.add(l)
        }
    }

    function ee() {
        let l = {
            lowPowerMode: Pe(dt, re.lowPowerMode, !1),
            colorblindMode: Pe(ot, re.colorblindMode, we.colorblindMode),
            clearRejectedEntry: Pe(yt, re.clearRejectedEntry, we.clearRejectedEntry),
            answerCorrections: Pe(Ye, re.answerCorrections, we.answerCorrections),
            shareLink: Pe(Ze, re.shareLink, we.shareLink),
            character: (function(m) {
                try {
                    let h = globalThis.localStorage;
                    if (!h) return m;
                    let L = h.getItem(xe);
                    return Ae(L) ? L : Se.has(xe) ? m : se
                } catch {}
                return m
            })(re.character)
        };
        return re = l, { ...l
        }
    }

    function Mt(l) {
        "u" > typeof document && document.documentElement.classList.toggle("colorblind", l)
    }

    function Te() {
        for (let l of je) l()
    }

    function xt(l) {
        (l.key === null || l.key === ot || l.key === yt || l.key === Ye || l.key === Ze || l.key === dt || l.key === xe) && (l.key === null ? Se.clear() : Se.delete(l.key), Mt(ee().colorblindMode), Te())
    }

    function n(l) {
        return je.add(l), kt || (window.addEventListener("storage", xt), kt = !0), () => {
            je.delete(l)
        }
    }
    let o = `00010${se}`;

    function k() {
        let l = ee();
        return `${l.colorblindMode?"1":"0"}${l.clearRejectedEntry?"1":"0"}${l.shareLink?"1":"0"}${l.answerCorrections?"1":"0"}${l.lowPowerMode?"1":"0"}${l.character}`
    }
    j.s(["getPreferences", 0, ee, "getSelectedCharacter", 0, function() {
        return ee().character
    }, "setAnswerCorrections", 0, function(l) {
        re = { ...ee(),
            answerCorrections: l
        }, Be(Ye, l), Te()
    }, "setCharacter", 0, function(l) {
        re = { ...ee(),
            character: l
        }, (function(m) {
            try {
                let h = globalThis.localStorage;
                if (!h) return;
                h.setItem(xe, m), Se.delete(xe)
            } catch {
                Se.add(xe)
            }
        })(l), Te()
    }, "setClearRejectedEntry", 0, function(l) {
        re = { ...ee(),
            clearRejectedEntry: l
        }, Be(yt, l), Te()
    }, "setColorblindMode", 0, function(l) {
        re = { ...ee(),
            colorblindMode: l
        }, Be(ot, l), Mt(l), Te()
    }, "setLowPowerMode", 0, function(l) {
        re = { ...ee(),
            lowPowerMode: l
        }, Be(dt, l), Te()
    }, "setShareLink", 0, function(l) {
        re = { ...ee(),
            shareLink: l
        }, Be(Ze, l), Te()
    }, "shouldClearRejectedEntry", 0, function() {
        return ee().clearRejectedEntry
    }, "shouldPreviewAnswerCorrections", 0, function() {
        return ee().answerCorrections
    }, "subscribePreferences", 0, n, "usePreferences", 0, function() {
        let l = (0, Me.useSyncExternalStore)(n, k, () => o);
        return (0, Me.useMemo)(() => {
            let m = l.slice(5);
            return {
                lowPowerMode: l[4] === "1",
                colorblindMode: l[0] === "1",
                clearRejectedEntry: l[1] === "1",
                shareLink: l[2] === "1",
                answerCorrections: l[3] === "1",
                character: Ae(m) ? m : se
            }
        }, [l])
    }], 12260), j.s(["createWorldRenderer", 0, function(l, m = {}) {
        let h, L = window.matchMedia("(prefers-reduced-motion: reduce)"),
            C = ee().lowPowerMode,
            p = L.matches,
            g = 0,
            B = !0,
            _ = !0,
            V = !1,
            E = null,
            d = null,
            A = 0,
            q = 0,
            D = 0,
            Y = () => !1,
            oe = l.closest(".ds-root") ?? l,
            me = () => {
                oe.toggleAttribute("data-low-power", C), oe.toggleAttribute("data-reduced-motion", p)
            },
            H = () => {
                let N = ee().lowPowerMode;
                (N !== C || L.matches !== p) && (C = N, p = L.matches, g++, B = !0, _ = !0, me())
            },
            J = n(H);

        function U(N) {
            var x, te, de;
            if (E = null, V || document.hidden || !h) return;
            (_ || Y()) && (D = N + 1500), _ = !1;
            let fe = 1e3 / Math.min((x = N < D, te = C, de = p, x ? te || de ? 30 : 1 / 0 : de ? 2 : te ? 15 : 30), m.maxFrameRate ?? 1 / 0);
            if (fe !== q && (B = !0), q = fe, B || d === null || N >= A - .5) {
                let ge = d === null ? 0 : Math.min(.1, (N - d) / 1e3);
                A = B || d === null ? N + fe : Math.max(N, A + fe), d = N, B = !1, h(N, ge, p ? 0 : N / 1e3)
            }
            V || (E = requestAnimationFrame(U))
        }
        L.addEventListener("change", H), me();
        let I = () => {
            E !== null && cancelAnimationFrame(E), E = null, d = null, B = !0, _ = !0, V || document.hidden || !h || (E = requestAnimationFrame(U))
        };
        return document.addEventListener("visibilitychange", I), {
            get revision() {
                return g
            },
            get reducedMotion() {
                return p
            },
            get particleScale() {
                return p ? 0 : C ? .4 : 1
            },
            pixelRatio: (N, x) => {
                var te;
                return Math.min(window.devicePixelRatio || 1, (te = C) ? 1 : 2, Math.sqrt((te ? 15e5 : 83e5) / Math.max(1, N * x)))
            },
            invalidate() {
                B = !0, _ = !0
            },
            start(N, x) {
                h = N, Y = x, I()
            },
            destroy() {
                V = !0, E !== null && cancelAnimationFrame(E), J(), L.removeEventListener("change", H), document.removeEventListener("visibilitychange", I), oe.removeAttribute("data-low-power"), oe.removeAttribute("data-reduced-motion")
            }
        }
    }], 28551), j.s(["bindMascotTap", 0, function(l, m) {
        let h = L => {
            let C = l.ownerDocument.activeElement;
            L.button === 0 && C ?.matches("input.ds-input") && l.closest(".ds-root") ?.contains(C) && L.preventDefault()
        };
        return l.addEventListener("pointerdown", h), l.addEventListener("mousedown", h), l.addEventListener("click", m), () => {
            l.removeEventListener("pointerdown", h), l.removeEventListener("mousedown", h), l.removeEventListener("click", m)
        }
    }], 89910)
})(wr);
(j => {
    "use strict";
    var Me = j.i(40806),
        Ne = j.i(99363),
        se = j.i(28551),
        st = j.i(89910),
        Ae = j.i(86062);
    let ot = "krillion-muted";
    class yt {
        constructor() {
            ye(this, "refs", 0);
            ye(this, "ac", null);
            ye(this, "sfxGain", null);
            ye(this, "muted");
            ye(this, "onMuteChange", []);
            ye(this, "gestureDocument", null);
            ye(this, "resumePromise", null);
            ye(this, "lifecycle", 0);
            ye(this, "clockSample", null);
            ye(this, "resumeStartedAt", null);
            ye(this, "onGesture", () => {
                this.unlock()
            });
            let o = !1;
            try {
                o = localStorage.getItem(ot) === "1"
            } catch {}
            this.muted = o, document.addEventListener("visibilitychange", () => {
                this.ac && (document.hidden ? this.suspend() : this.refs > 0 && this.resume())
            })
        }
        isMuted() {
            return this.muted
        }
        subscribeMute(o) {
            return this.onMuteChange.push(o), () => {
                this.onMuteChange = this.onMuteChange.filter(k => k !== o)
            }
        }
        toggleMuted() {
            this.muted = !this.muted;
            try {
                localStorage.setItem(ot, this.muted ? "1" : "0")
            } catch {}
            for (let o of (this.sfxGain && (this.sfxGain.gain.value = .75 * !this.muted), this.muted || !(this.refs > 0) || document.hidden || (this.resetContext(), this.unlock()), this.onMuteChange)) o()
        }
        acquire(o) {
            this.refs === 0 && this.lifecycle++, this.refs++, this.refs === 1 && this.armGestures(o.ownerDocument), this.ac && !o.ownerDocument.hidden && this.resume()
        }
        release() {
            this.refs--, this.refs <= 0 && (this.refs = 0, this.disarmGestures(), this.ac && this.suspend())
        }
        armGestures(o) {
            this.gestureDocument !== o && (this.disarmGestures(), this.gestureDocument = o, o.addEventListener("pointerdown", this.onGesture, {
                capture: !0,
                passive: !0
            }), o.addEventListener("pointerup", this.onGesture, {
                capture: !0,
                passive: !0
            }), o.addEventListener("keydown", this.onGesture, {
                capture: !0
            }))
        }
        disarmGestures() {
            this.gestureDocument && (this.gestureDocument.removeEventListener("pointerdown", this.onGesture, {
                capture: !0
            }), this.gestureDocument.removeEventListener("pointerup", this.onGesture, {
                capture: !0
            }), this.gestureDocument.removeEventListener("keydown", this.onGesture, {
                capture: !0
            }), this.gestureDocument = null)
        }
        unlock() {
            if (this.refs <= 0 || document.hidden) return Promise.resolve(!1);
            let o = performance.now();
            if (this.ac) {
                let k = this.ac.state,
                    l = this.clockSample,
                    m = k === "running" && l && this.ac.currentTime === l.audio && o - l.wall >= 1e3,
                    h = k !== "running" && this.resumeStartedAt !== null && o - this.resumeStartedAt >= 1e3;
                (k === "closed" || m || h) && this.resetContext()
            }
            if (!this.ac) {
                let k = window.AudioContext || window.webkitAudioContext;
                if (!k) return Promise.resolve(!1);
                try {
                    this.ac = new k, this.sfxGain = this.ac.createGain(), this.sfxGain.gain.value = .75 * !this.muted, this.sfxGain.connect(this.ac.destination), this.ac.onstatechange = () => {
                        this.clockSample = null
                    }
                } catch {
                    return this.ac = null, this.sfxGain = null, Promise.resolve(!1)
                }
            }
            return this.resume(!0)
        }
        resetContext() {
            let o = this.ac;
            if (this.ac = null, this.resumePromise = null, this.resumeStartedAt = null, this.clockSample = null, this.sfxGain && (this.sfxGain.gain.value = 0), this.sfxGain = null, o) {
                o.onstatechange = null;
                try {
                    o.close().catch(() => {})
                } catch {}
            }
        }
        sampleClock(o) {
            this.clockSample && this.clockSample.audio === o.currentTime || (this.clockSample = {
                audio: o.currentTime,
                wall: performance.now()
            }), this.resumeStartedAt = null
        }
        resume(o = !1) {
            let k, l = this.ac;
            if (!l) return Promise.resolve(!1);
            let m = l.state;
            if (m === "running") return this.sampleClock(l), Promise.resolve(!0);
            if (m === "closed") return Promise.resolve(!1);
            if (this.clockSample = null, this.resumePromise && !o) return this.resumePromise;
            this.resumeStartedAt ?? (this.resumeStartedAt = performance.now());
            try {
                k = l.resume()
            } catch {
                return Promise.resolve(!1)
            }
            let h = k.then(() => {
                let L = this.ac === l && l.state === "running";
                return L && this.sampleClock(l), L && (this.refs <= 0 || document.hidden) ? (this.suspend(), !1) : L
            }).catch(() => !1);
            return this.resumePromise = h, h.finally(() => {
                this.resumePromise === h && (this.resumePromise = null)
            }), h
        }
        async suspend() {
            this.clockSample = null, this.resumeStartedAt = null;
            let o = this.ac;
            if (o && o.state !== "closed") {
                try {
                    await o.suspend()
                } catch {}
                this.ac === o && this.refs > 0 && !document.hidden && (this.resumePromise && await this.resumePromise, this.ac === o && this.refs > 0 && !document.hidden && this.resume())
            }
        }
        async eventFromGesture(o) {
            let k = this.lifecycle,
                l = performance.now(),
                m = this.unlock(),
                h = this.ac;
            !await m || this.ac !== h || !this.canEmit(k) || performance.now() - l > 250 || this.emit(o)
        }
        canEmit(o) {
            return this.isActive(o) && !!this.ac && this.ac.state === "running"
        }
        isActive(o) {
            return this.refs > 0 && this.lifecycle === o && !document.hidden && !this.muted && !!this.ac
        }
        env(o, k, l, m, h) {
            o.gain.setValueAtTime(0, k), o.gain.linearRampToValueAtTime(m, k + l), o.gain.exponentialRampToValueAtTime(1e-4, k + l + h)
        }
        tone(o) {
            if (!this.ac || !this.sfxGain) return;
            let {
                type: k = "sine",
                f0: l,
                f1: m,
                dur: h = .2,
                a: L = .005,
                peak: C = .3,
                lp: p,
                delay: g = 0
            } = o, B = this.ac.currentTime + g, _ = this.ac.createOscillator();
            _.type = k, _.frequency.setValueAtTime(l, B), m !== void 0 && _.frequency.exponentialRampToValueAtTime(Math.max(m, 1), B + h);
            let V = this.ac.createGain();
            this.env(V, B, L, C, h);
            let E = _;
            if (p) {
                let d = this.ac.createBiquadFilter();
                d.type = "lowpass", d.frequency.value = p, _.connect(d), E = d
            }
            E.connect(V), V.connect(this.sfxGain), _.start(B), _.stop(B + h + L + .05)
        }
        noise(o) {
            if (!this.ac || !this.sfxGain) return;
            let {
                dur: k = .3,
                lp: l = 1200,
                hp: m,
                peak: h = .25,
                a: L = .003,
                delay: C = 0,
                sweepTo: p
            } = o, g = this.ac.currentTime + C, B = Math.ceil(this.ac.sampleRate * (k + .1)), _ = this.ac.createBuffer(1, B, this.ac.sampleRate), V = _.getChannelData(0);
            for (let D = 0; D < B; D++) V[D] = 2 * Math.random() - 1;
            let E = this.ac.createBufferSource();
            E.buffer = _;
            let d = this.ac.createBiquadFilter();
            d.type = "lowpass", d.frequency.setValueAtTime(l, g), p && d.frequency.exponentialRampToValueAtTime(p, g + k);
            let A = d;
            if (E.connect(d), m) {
                let D = this.ac.createBiquadFilter();
                D.type = "highpass", D.frequency.value = m, d.connect(D), A = D
            }
            let q = this.ac.createGain();
            this.env(q, g, L, h, k), A.connect(q), q.connect(this.sfxGain), E.start(g), E.stop(g + k + .1)
        }
        arp(o, k = {}) {
            let {
                type: l = "triangle",
                step: m = .12,
                dur: h = .5,
                peak: L = .16,
                lp: C
            } = k;
            o.forEach((p, g) => this.tone({
                type: l,
                f0: p,
                dur: h,
                peak: L,
                lp: C,
                delay: g * m
            }))
        }
        event(o) {
            let k = this.lifecycle,
                l = this.ac;
            if (this.isActive(k) && l) {
                if (l.state !== "running") {
                    let m = performance.now();
                    this.resume().then(h => {
                        h && this.ac === l && this.canEmit(k) && performance.now() - m <= 250 && this.emit(o)
                    });
                    return
                }
                this.emit(o)
            }
        }
        emit(o) {
            switch (o) {
                case "submit":
                case "submit_soft":
                    this.tone({
                        f0: 1150,
                        dur: .16,
                        a: .003,
                        peak: o === "submit_soft" ? .04 : .16
                    });
                    break;
                case "reject":
                    this.noise({
                        dur: .22,
                        lp: 420,
                        peak: .2
                    }), this.tone({
                        f0: 150,
                        f1: 62,
                        dur: .36,
                        peak: .22,
                        lp: 700
                    });
                    break;
                case "tierline":
                    this.tone({
                        type: "triangle",
                        f0: 780,
                        f1: 1560,
                        dur: .07,
                        peak: .13,
                        lp: 2500
                    });
                    break;
                case "sink":
                    this.tone({
                        f0: 1150,
                        dur: .7,
                        a: .01,
                        peak: .1
                    }), this.noise({
                        dur: 1.3,
                        lp: 1400,
                        sweepTo: 180,
                        peak: .16
                    }), this.tone({
                        f0: 300,
                        f1: 60,
                        dur: 1.3,
                        peak: .1
                    });
                    break;
                case "land_small":
                    this.tone({
                        f0: 140,
                        f1: 70,
                        dur: .25,
                        peak: .28,
                        lp: 600
                    }), this.noise({
                        dur: .14,
                        lp: 500,
                        peak: .1
                    });
                    break;
                case "land_big":
                    this.tone({
                        f0: 80,
                        f1: 45,
                        dur: .6,
                        peak: .38
                    }), this.noise({
                        dur: .7,
                        lp: 900,
                        sweepTo: 200,
                        peak: .18,
                        delay: .02
                    }), this.tone({
                        type: "triangle",
                        f0: 523,
                        dur: .4,
                        peak: .09,
                        delay: .15
                    });
                    break;
                case "spare":
                    this.arp([523.25, 783.99], {
                        type: "sine",
                        step: .09,
                        dur: .22,
                        peak: .1
                    });
                    break;
                case "category":
                    this.noise({
                        dur: .35,
                        lp: 900,
                        sweepTo: 4200,
                        hp: 400,
                        peak: .07
                    }), this.tone({
                        type: "triangle",
                        f0: 988,
                        dur: .32,
                        a: .004,
                        peak: .13,
                        lp: 4e3,
                        delay: .12
                    }), this.tone({
                        type: "triangle",
                        f0: 1319,
                        dur: .55,
                        a: .004,
                        peak: .13,
                        lp: 4e3,
                        delay: .24
                    });
                    break;
                case "krillion":
                    this.tone({
                        f0: 60,
                        f1: 40,
                        dur: 1.2,
                        peak: .34
                    }), this.arp([784, 988, 1175, 1568], {
                        step: .13,
                        dur: .7,
                        peak: .15,
                        lp: 3e3
                    }), this.noise({
                        dur: 1.4,
                        lp: 2500,
                        hp: 1200,
                        peak: .05,
                        delay: .3
                    });
                    break;
                case "miss":
                    this.tone({
                        f0: 220,
                        f1: 52,
                        dur: .7,
                        peak: .24
                    }), this.noise({
                        dur: .5,
                        lp: 400,
                        peak: .14,
                        delay: .05
                    });
                    break;
                case "tick":
                    this.tone({
                        f0: 880,
                        dur: .07,
                        peak: .16
                    }), this.tone({
                        f0: 880,
                        dur: .05,
                        peak: .06,
                        delay: .12
                    });
                    break;
                case "surface":
                    this.noise({
                        dur: 1.6,
                        lp: 300,
                        sweepTo: 3e3,
                        peak: .16
                    }), this.tone({
                        f0: 80,
                        f1: 600,
                        dur: 1.5,
                        peak: .08
                    });
                    break;
                case "blub":
                    {
                        let k = .85 + .45 * Math.random();this.tone({
                            f0: 260 * k,
                            f1: 720 * k,
                            dur: .13,
                            peak: .22,
                            lp: 2200
                        }),
                        this.noise({
                            dur: .05,
                            lp: 1800,
                            hp: 700,
                            peak: .05
                        });
                        break
                    }
                case "descend":
                case "begin":
                    this.noise({
                        dur: 1.1,
                        lp: 2e3,
                        sweepTo: 240,
                        peak: .15
                    }), this.tone({
                        f0: 110,
                        f1: 48,
                        dur: 1.2,
                        peak: .32
                    }), this.tone({
                        type: "triangle",
                        f0: 784,
                        dur: .5,
                        peak: .12,
                        lp: 3e3
                    }), this.tone({
                        type: "triangle",
                        f0: 523,
                        dur: .75,
                        peak: .12,
                        lp: 3e3,
                        delay: .22
                    })
            }
        }
    }
    let Ye = null;

    function xe() {
        return Ye || (Ye = new yt), Ye
    }
    j.s(["getDescentAudio", 0, xe, "playSfx", 0, function(n) {
        xe().eventFromGesture(n)
    }], 66732);
    var dt = j.i(86968),
        Ze = j.i(12260);
    let we = "ds-source-pending";

    function je(n) {
        return n.complete && n.naturalWidth > 0
    }

    function re(n, o, k) {
        let l = 0,
            m = !1,
            h = !1,
            L = !1,
            C = null;
        n.classList.add(we);
        let p = n.ownerDocument.createElement("img");

        function g() {
            if (p.src = k, typeof p.decode == "function") try {
                p.decode().catch(() => {})
            } catch {}
        }

        function B(_) {
            if (L) return;
            l += 1, m = _, h = !0, C ?.(), C = null;
            let V = _ ? k : o;
            if (n.getAttribute("src") !== V && n.setAttribute("src", V), !_ || (n.classList.add(we), je(n))) return void n.classList.remove(we);
            let E = l;
            C = (function(d, A) {
                let q = !1,
                    D = me => {
                        q || (q = !0, d.removeEventListener("load", Y), d.removeEventListener("error", oe), A(me))
                    },
                    Y = () => D(!0),
                    oe = () => D(!1);
                if (je(d)) return D(!0), () => {};
                if (d.addEventListener("load", Y), d.addEventListener("error", oe), typeof d.decode == "function") try {
                    d.decode().then(() => D(je(d)), () => {
                        d.complete && D(je(d))
                    })
                } catch {}
                return () => D(!1)
            })(n, d => {
                C = null, d && !L && m && l === E && n.getAttribute("src") === k && n.classList.remove(we)
            })
        }
        return p.decoding = "async", g(), {
            setGold: B,
            setSources(_, V) {
                !L && (_ !== o || V !== k) && (o = _, k = V, g(), h && B(m))
            },
            destroy() {
                L = !0, l += 1, C ?.(), C = null, p.removeAttribute("src")
            }
        }
    }
    j.s(["createGoldSpriteController", 0, re], 81801);
    let kt = ["celebrate", "faint", "sad", "roll", "dart", "jet", "chomp", "punch"],
        Se = ["roll", "punch"],
        Pe = n => {
            let o = n.split(/\s+/);
            return kt.filter(k => o.includes(k))
        };

    function Be(n, o) {
        let k, l = (0, Ze.getSelectedCharacter)(),
            m = (0, dt.getMascotCharacter)(l),
            h = null,
            L = !1,
            C = re(n, m.sprite, m.goldSprite);
        n.alt = m.alt, o ?.(m);
        let p = (function(E) {
                let d = E.parentElement;
                if (!d || "u" < typeof MutationObserver) return {
                    dress() {},
                    destroy() {}
                };
                let A = E.ownerDocument,
                    q = null,
                    D = null,
                    Y = J => {
                        let U = A.createElement("img");
                        return U.className = `ds-fx-twin ds-fx-${J}`, U.alt = "", U.decoding = "async", U.draggable = !1, U.setAttribute("aria-hidden", "true"), U
                    },
                    oe = (J, U) => {
                        let I = A.createElement("span");
                        for (let N of (I.className = `ds-fx ds-fx-${J}`, I.setAttribute("aria-hidden", "true"), U)) I.appendChild(A.createElement("i")).className = N;
                        return I
                    };

                function me(J) {
                    if (!q) return;
                    let U = Pe(E.className);
                    for (let I of [q.aura, q.sheen]) I.classList.remove(...kt), J && I.offsetWidth, I.classList.add(...U);
                    J && U.some(I => Se.includes(I)) && (d.removeAttribute("data-fx-play"), d.offsetWidth, d.setAttribute("data-fx-play", ""), D && clearTimeout(D), D = setTimeout(() => d.removeAttribute("data-fx-play"), 1400))
                }
                let H = new MutationObserver(J => {
                    let U = Pe(E.className).join(" ");
                    J.some(I => Pe(I.oldValue ?? "").join(" ") !== U) && me(!0)
                });
                return H.observe(E, {
                    attributes: !0,
                    attributeFilter: ["class"],
                    attributeOldValue: !0
                }), {
                    dress(J, U) {
                        let I, N, x, te, de = J.pokeFx;
                        if (!de) {
                            d.removeAttribute("data-fx"), d.removeAttribute("data-fx-gold"), d.removeAttribute("data-fx-play");
                            return
                        }
                        q ?? (q = (I = oe("back", ["ds-fx-a"]), N = oe("front", Array.from({
                            length: 3
                        }, () => "ds-fx-glint")), x = Y("aura"), te = Y("sheen"), d.insertBefore(I, E), E.after(x, te, N), {
                            back: I,
                            front: N,
                            aura: x,
                            sheen: te
                        })), d.setAttribute("data-fx", de.id), d.toggleAttribute("data-fx-gold", U);
                        let fe = U ? de.goldAura : de.aura;
                        q.aura.getAttribute("src") !== fe && q.aura.setAttribute("src", fe), de.sheen ? q.sheen.getAttribute("src") !== de.sheen && q.sheen.setAttribute("src", de.sheen) : q.sheen.removeAttribute("src"), me(!1)
                    },
                    destroy() {
                        if (H.disconnect(), D && clearTimeout(D), q)
                            for (let J of Object.values(q)) J.remove();
                        for (let J of (q = null, ["data-fx", "data-fx-gold", "data-fx-play"])) d.removeAttribute(J)
                    }
                }
            })(n),
            g = () => p.dress(m, k ?? L);
        g();
        let B = () => {
                let E = h ?? (0, Ze.getSelectedCharacter)(),
                    d = (0, dt.getMascotCharacter)(E);
                (E !== l || d.sprite !== m.sprite || d.goldSprite !== m.goldSprite) && (l = E, n.alt = (m = d).alt, C.setSources(m.sprite, m.goldSprite), o ?.(m), g())
            },
            _ = (0, Ze.subscribePreferences)(B),
            V = (0, Ne.subscribeKrillSeason)(B);
        return {
            setGold(E) {
                L = E, C.setGold(k ?? L), g()
            },
            setSources: C.setSources,
            current: () => m,
            preview(E, d) {
                h = E, k = E === null ? void 0 : d, B(), C.setGold(k ?? L), g()
            },
            destroy() {
                _(), V(), p.destroy(), C.destroy()
            }
        }
    }

    function ee(n, o, k) {
        return Math.max(8, Math.min(n < 700 ? 175 : 210, (k - o) / 2))
    }
    j.s(["createMascotSpriteController", 0, Be], 57410);
    let Mt = {
        plankton: "#8fa3c4",
        tooclever: "#ff9f43",
        schooler: "#4de3ff",
        rare: "#ff5252",
        deepcut: "#9d7bff",
        krillion: "#ffd166"
    };

    function Te(n, o) {
        return n.quip ?? (n.tier ? o ?.blurbs ?.[n.tier] ?? Ae.TIERS[n.tier].blurb : n.rawAnswer ? o ?.missTyped ?? "never made it onto the reef." : o ?.missEmpty ?? "the clock beat you to it.")
    }
    let xt = {
        world: "ocean",
        skyTop: "#81cbe8",
        skyFallback: ["#8fd0f0", "#d8f0ff"],
        sky: "/gen/optimized/v1/bg-sky.webp",
        bgTop: "/gen/optimized/v1/bg-top.webp",
        bgMid: "/gen/optimized/v1/bg-mid.webp",
        bgTrench: "/gen/optimized/v1/bg-trench.webp",
        floor: "/water-bg.webp",
        stops: [
            [0, "#1d5580"],
            [150, "#123a5e"],
            [350, "#0b1526"],
            [800, "#081020"],
            [1400, "#050a14"],
            [2600, "#03070f"],
            [5200, "#02050b"]
        ],
        ambient: [
            [30, "krillion.ca", "R"],
            [60, "light begins to fade", "L"],
            [120, "red and orange light are long gone", "R"],
            [200, "most sunlight stops here", "R"],
            [332, "deepest scuba dive ever &mdash; 332m", "R"],
            [385, "sperm whales hunt below here", "L"],
            [460, "krillion.ca", "L"],
            [535, "emperor penguins dive this deep", "R"],
            [660, "pressure: 67x the surface", "L"],
            [800, "siphonophore drift zone", "R"],
            [900, "vampire squid drift here", "L"],
            [1040, "THE MIDNIGHT ZONE", "L", !0],
            [1240, "anglerfish territory", "R"],
            [1400, "krillion.ca", "R"],
            [1550, "sperm whales duel giant squid here", "L"],
            [1850, "giant squid territory", "R"],
            [2150, "colossal squid eyes: football-sized", "L"],
            [2500, "the water is 2&deg;C and utterly black", "R"],
            [2800, "krillion.ca", "L"],
            [3e3, "THE ABYSSAL ZONE", "L", !0],
            [3400, "the average ocean floor is ~3,700m down", "R"],
            [3800, "the Titanic rests here &mdash; 3,800m", "R"],
            [4150, "dumbo octopuses flap past", "R"],
            [4400, "cusk eels patrol the plain", "L"],
            [4650, "krillion.ca", "L"],
            [4900, "the abyssal plain stretches out", "R"],
            [5200, "pressure: over 500x the surface", "R"],
            [5500, "deeper than most submarines survive", "L"],
            [6e3, "THE HADAL ZONE", "R", !0],
            [6300, "krillion.ca", "R"],
            [6500, "named for Hades. fitting.", "L"],
            [6750, "the Challenger Deep is still 4km below", "R"],
            [7e3, "the trench floor &mdash; a perfect dive ends here", "R", !0]
        ],
        snow: ["200,220,255", "220,235,255"],
        particle: "200,235,255",
        sparkle: "#4de3ff",
        copy: {
            promptWord: "PROMPT",
            surfaceLabel: "SURFACE",
            completeLabel: "DIVE COMPLETE",
            hint: "&#9660; rarer answers sink deeper &#9660;",
            sinkVerb: "sink",
            unit: "m"
        }
    };
    j.s(["OCEAN_THEME", 0, xt, "createDescentEngine", 0, function(n, o = {}) {
        let k = () => o.total || 7,
            l = o,
            m = 0,
            h = o.theme ?? xt,
            L = h.world === "cinema",
            C = h.copy,
            p = n.clientWidth || innerWidth,
            g = n.clientHeight || innerHeight,
            B = 0,
            _ = 0,
            V = 0,
            E = 0,
            d = () => -B,
            A = () => p + B + _,
            q = () => -V,
            D = () => g + V + E,
            Y = () => p / 2 - 24 * (p < 700),
            oe = p < 700 ? 175 : 210,
            me = () => (g / 2 - oe) / 2,
            H = (0, se.createWorldRenderer)(n),
            J = (0, Ne.watchSeasonalKrillImages)(n),
            U = H.revision,
            I = H.pixelRatio(p, g),
            N = (e, i, a) => e + (i - e) * a,
            x = (e, i) => e + Math.random() * (i - e),
            te = e => e < .5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2,
            de = e => 1 - Math.pow(1 - e, 3);
        n.innerHTML = `
    <div class="ds-stage">
      <canvas class="ds-sea"></canvas>
      <div class="ds-world">
        <div class="ds-surface">
          <div class="ds-title"></div>
          <div class="ds-tagline"></div>
          <div class="ds-subline"></div>
        </div>
        <img class="ds-floor" src="${h.floor}" alt="">
      </div>
      <canvas class="ds-fore"></canvas>
      <div class="ds-dim"></div>
      <div class="ds-vignette"></div>
      <div class="ds-edge"></div>
      <div class="ds-flash"></div>
      <div class="ds-hud">
        <div class="ds-pod ds-px"><div class="label">DEPTH</div><div class="ds-depth-num">0m</div></div>
        <div class="ds-hud-mid"><div class="ds-dots"></div><div class="ds-prompt-count">SURFACE</div></div>
        <div class="ds-pod ds-px ds-score-pod"><div class="label">SCORE</div><div class="ds-score-num">0</div></div>
      </div>
      <div class="ds-mascot" title="a friend">
        <span class="ds-mascot-sprite">
          <img src="/tiers/krillion.png" alt="krill">
        </span>
        <span class="ds-blub">blub!</span>
      </div>
      <div class="ds-crt"></div>
      <button class="ds-mute" type="button" aria-label="toggle sound"></button>
    </div>`;
        let fe = n.querySelector(".ds-stage"),
            ge = n.querySelector(".ds-sea");
        o.steadyBackdrop && n.insertBefore(ge, fe);
        let Je = n.querySelector(".ds-fore"),
            M = ge.getContext("2d"),
            v = Je.getContext("2d"),
            le = n.querySelector(".ds-world"),
            wt = n.querySelector(".ds-dim"),
            ar = n.querySelector(".ds-edge"),
            St = n.querySelector(".ds-flash"),
            jt = n.querySelector(".ds-crt"),
            ie = n.querySelector(".ds-mascot"),
            Tt = ie.querySelector("img"),
            nr = (e, i) => {
                let a = parseInt(e.slice(1), 16);
                return `rgba(${a>>16&255}, ${a>>8&255}, ${255&a}, ${i})`
            },
            ct = Be(Tt, e => {
                ie.style.setProperty("--dsm-color", e.color), ie.style.setProperty("--dsm-glow", nr(e.color, .7)), ie.style.setProperty("--dsm-shadow", nr(e.color, .45)), n.querySelector(".ds-blub").textContent = e.blub
            }),
            Lt = n.querySelector(".ds-depth-num"),
            Qe = n.querySelector(".ds-score-num"),
            ut = n.querySelector(".ds-dots"),
            Sr = n.querySelector(".ds-prompt-count"); {
            let e = n.querySelector(".ds-title");
            if ("KRILLION".split("").forEach((i, a) => {
                    let f = document.createElement("span");
                    f.textContent = i, f.style.animationDelay = .18 * a + "s", e.appendChild(f)
                }), n.querySelector(".ds-surface").style.top = "-336px", n.querySelector(".ds-tagline").textContent = o.tagline ?? "THE DAILY DIVE", n.querySelector(".ds-subline").textContent = o.subline ?? k() + " prompts \xB7 25 seconds each \xB7 rarer answers sink deeper", o.surfaceNote) {
                let i = document.createElement("div");
                i.className = "ds-surface-note", i.textContent = o.surfaceNote, n.querySelector(".ds-surface").appendChild(i)
            }
            n.querySelector(".ds-floor").style.top = "14020px";
            for (let i = 0; i < 7; i++) ut.appendChild(document.createElement("i"))
        }
        let Bt = !1;

        function Gt() {
            Bt = !0, H.invalidate()
        }

        function sr() {
            Bt = !1, p = n.clientWidth || innerWidth, g = n.clientHeight || innerHeight;
            let e = n.getBoundingClientRect();
            B = Math.max(0, Math.round(e.left)), V = Math.max(0, Math.round(e.top)), _ = Math.max(0, Math.round(innerWidth - e.right)), E = Math.max(0, Math.round(innerHeight - e.bottom)), I = H.pixelRatio(A(), D()), Je.width !== Math.floor(p * I) && (Je.width = p * I), Je.height !== Math.floor(g * I) && (Je.height = g * I), Je.style.width = p + "px", Je.style.height = g + "px", v.setTransform(I, 0, 0, I, 0, 0), ge.width !== Math.floor(A() * I) && (ge.width = A() * I), ge.height !== Math.floor(D() * I) && (ge.height = D() * I), ge.style.width = A() + "px", ge.style.height = D() + "px", ge.style.left = d() + "px", ge.style.top = q() + "px", M.setTransform(I, 0, 0, I, B * I, V * I), (function() {
                let i = A() * D() / 304500,
                    a = Math.round(70 * H.particleScale * Math.min(i, 2.4)),
                    f = Math.round(26 * H.particleScale * Math.min(i, 2.4));
                $t.length = Math.min($t.length, a), qt.length = Math.min(qt.length, f);
                for (let u = $t.length; u < a; u++) $t.push({
                    x: d() + Math.random() * A(),
                    y: q() + Math.random() * D(),
                    par: .35 + .5 * Math.random(),
                    r: .6 + 1.4 * Math.random(),
                    a: .12 + .25 * Math.random(),
                    ph: 9 * Math.random()
                });
                for (let u = qt.length; u < f; u++) qt.push({
                    x: d() + Math.random() * A(),
                    y: q() + Math.random() * D(),
                    par: 1.15 + .45 * Math.random(),
                    r: 1 + 1.8 * Math.random(),
                    a: .18 + .3 * Math.random(),
                    ph: 9 * Math.random()
                })
            })()
        }
        addEventListener("resize", Gt);
        let or = new ResizeObserver(() => {
            (n.clientWidth !== p || n.clientHeight !== g) && Gt()
        });
        or.observe(n);
        let dr = typeof getComputedStyle == "function" && getComputedStyle(n).fontFamily || "monospace",
            ce = xe();
        ce.acquire(n);
        let ht = n.querySelector(".ds-mute"),
            cr = '<path d="M2 6h3l4-4v12l-4-4H2z"/>',
            Tr = `<svg viewBox="0 0 20 16" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">${cr}<rect x="11" y="6" width="2" height="4"/><rect x="15" y="3" width="2" height="10"/></svg>`,
            Lr = `<svg viewBox="0 0 20 16" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">${cr}<rect x="11" y="5" width="2" height="2"/><rect x="13" y="7" width="2" height="2"/><rect x="15" y="9" width="2" height="2"/><rect x="15" y="5" width="2" height="2"/><rect x="11" y="9" width="2" height="2"/></svg>`,
            ur = () => {
                let e = ce.isMuted();
                ht.innerHTML = e ? Lr : Tr, ht.setAttribute("aria-label", e ? "turn sound on" : "turn sound off"), ht.setAttribute("aria-pressed", e ? "true" : "false"), ht.classList.toggle("off", e)
            };
        ur();
        let Cr = ce.subscribeMute(ur),
            hr = () => ce.toggleMuted();
        ht.addEventListener("click", hr);
        let _t = -1,
            ve = -45,
            ft = -45,
            Z = -45,
            Ct = -45,
            zt = e => {
                ve = ft = Z = Ct = e
            },
            F = e => (e - Z) * 2 + g / 2,
            _e = [],
            It = (e, i, a, f) => _e.push({
                t0: performance.now(),
                dur: e,
                ease: i,
                upd: a,
                done: f
            }),
            K = "intro",
            ae = 0,
            ne = 0,
            Et = 0,
            $e = 0,
            ze = 0,
            Dt = !1,
            fr = null,
            be = null,
            qe = 0,
            Le = 0,
            pe = null,
            Kt = !1,
            Ft = [],
            Ke = (e, i) => Ft.push(setTimeout(e, i));

        function Ge() {
            for (let i = k(); ut.children.length !== i;) ut.children.length < i ? ut.appendChild(document.createElement("i")) : ut.lastChild.remove();
            let e = (K === "landed" || K === "plunge") && ae > 0;
            Array.from(ut.children).forEach((i, a) => {
                i.className = a < ae ? "done" : a === ae && K !== "intro" && ae < k() ? "cur" : ""
            }), Sr.textContent = K === "intro" ? C.surfaceLabel : ae >= k() ? C.completeLabel : C.promptWord + " " + Math.min(e ? ae : ae + 1, k()) + " OF " + k()
        }

        function et(e, i) {
            let a = Et;
            Et = e;
            let f = i ? 1100 : 700,
                u = performance.now(),
                P = b => {
                    if (Kt) return;
                    let T = Math.min((b - u) / f, 1),
                        $ = 1 - Math.pow(1 - T, 4);
                    Qe.textContent = String(Math.round(a + (e - a) * (i && $ < .9 ? 1.06 * $ : $))), T < 1 ? requestAnimationFrame(P) : (Qe.textContent = String(e), i && (Qe.classList.add("slam"), setTimeout(() => Qe.classList.remove("slam"), 520)))
                };
            requestAnimationFrame(P)
        }
        for (let [e, i, a, f] of h.ambient) {
            let u = document.createElement("div");
            u.className = "ds-amb " + a + (f ? " major" : ""), u.innerHTML = a === "L" ? '<span class="dash">\u2500\u2500</span> ' + i : i + ' <span class="dash">\u2500\u2500</span>', u.style.top = 2 * e - 9 + "px", le.appendChild(u)
        }

        function Vt(e = !1) {
            if (pe) {
                for (let i of pe)
                    if (e) i.el.remove();
                    else {
                        let a = i.el;
                        a.style.transition = "opacity .6s", a.style.opacity = "0", setTimeout(() => a.remove(), 650)
                    }
                pe = null
            }
        }

        function pr(e, i, a, f = 0) {
            be ?.remove();
            let u = document.createElement("div");
            u.className = "ds-card ds-px" + (e === 0 ? " first" : ""), u.style.top = 2 * a + "px", f && (u.style.animationDelay = f + "s"), u.innerHTML = `<div class="rnd">${C.promptWord} ${e+1} OF ${k()}</div><div class="prompt"></div><div class="hint">${C.hint}</div>`, u.querySelector(".prompt").textContent = String(i).normalize("NFC"), le.appendChild(u), be = u;
            let P = n.parentElement ?.querySelector(".ds-dock");
            return oe = ee(p, u.offsetHeight, P && P.offsetParent ? P.offsetTop : g), u
        }

        function Ut(e, i) {
            if (e.tier && pe)
                for (let u of pe) u.tier === e.tier && (u.el.style.transition = "opacity .5s", u.el.style.opacity = "0");
            let a = document.createElement("div"),
                f = e.tier ? `var(--tier-${e.tier})` : "var(--tier-miss)";
            return a.className = "ds-landed" + (e.tier ? "" : " miss"), a.style.top = 2 * i + "px", a.style.setProperty("--tc", f), a.innerHTML = (e.tier ? `<img class="icon" src="${e.sprite||(0,Me.seasonalKrillSprite)(`/tiers/${e.tier}.png`)}" alt="">` : "") + `<div class="tname">${e.tier?Ae.TIERS[e.tier].name.toUpperCase():"NOTHING LANDED"}</div><div class="tans"></div><div class="tpts"><b>+${e.points} PTS</b>${e.points>0?` &middot; ${C.sinkVerb} ${(10*e.points).toLocaleString()}${C.unit}`:""}</div><div class="tsub"></div>`, a.querySelector(".tans").textContent = e.answerText ? `\u201C${e.answerText}\u201D` : "\u2014", a.querySelector(".tsub").textContent = e.sub, le.appendChild(a), a
        }

        function Ht() {
            fe.classList.remove("ds-shake"), fe.offsetWidth, fe.classList.add("ds-shake")
        }

        function Wt() {
            jt.classList.remove("zap"), jt.offsetWidth, jt.classList.add("zap")
        }

        function tt(e, i, a) {
            let f = 0,
                u = () => {
                    St.style.transition = "none", St.style.background = e, St.style.opacity = ".42", requestAnimationFrame(() => requestAnimationFrame(() => {
                        St.style.transition = "opacity " + a + "ms ease-out", St.style.opacity = "0"
                    })), ++f < i && Ke(u, 2.1 * a)
                };
            u()
        }

        function Xt(e, i, a) {
            let f = a || 66;
            wt.style.background = `radial-gradient(circle at calc(${e}px + var(--kr-ad-left, 0px)) calc(${i}px + var(--kr-ad-top, 0px)), transparent ${f+150}px, rgba(2,4,10,.72) ${f+300}px, rgba(2,4,10,.96) ${f+480}px)`
        }
        let Ve = null,
            rt = null,
            Ie = 0,
            pt = null,
            De = null,
            Ce = null,
            mt = !1;

        function Yt(e) {
            if (mt = !0, ct.setGold(!0), ie.classList.add("gold"), !e) {
                ie.classList.remove("gilding"), ie.offsetWidth, ie.classList.add("gilding"), Ke(() => ie.classList.remove("gilding"), 1200), He(We, Oe, "#ffd166", 16, .7);
                for (let f = 0; f < 12; f++) {
                    var i, a;
                    i = We + x(-18, 18), a = Oe + x(-18, 18), ke.length > 250 || ke.push({
                        x: i,
                        d: vt(a),
                        vx: x(-24, 24),
                        vd: x(-8, 20) / 2,
                        r: 1.6 + 2.6 * Math.random(),
                        life: .5 + .7 * Math.random(),
                        t: 0,
                        color: ["#ffd166", "#ffe9a8", "#ff5d8f", "#4de3ff"][4 * Math.random() | 0]
                    })
                }
            }
        }

        function mr() {
            mt = !1, ct.setGold(!1), ie.classList.remove("gold", "gilding")
        }

        function gt() {
            Ce = null, ie.classList.remove("perched")
        }
        let Er = {
            plankton: {
                dur: 3400,
                ease: e => -(Math.cos(Math.PI * e) - 1) / 2
            },
            tooclever: {
                dur: 3e3,
                ease: te
            },
            schooler: {
                dur: 3e3,
                ease: te
            },
            rare: {
                dur: 3400,
                ease: te
            },
            deepcut: {
                dur: 4300,
                ease: te
            },
            krillion: {
                dur: 4600,
                ease: te
            }
        };

        function Rt(e, i) {
            Tt.classList.remove("celebrate", "faint", "sad", "roll", "dart", "jet", "chomp", "punch"), Tt.offsetWidth, e && Tt.classList.add(e), clearTimeout(kr), e && i && (kr = setTimeout(() => Tt.classList.remove(e), i))
        }
        let lt = [],
            ke = [],
            At = [],
            vt = e => Z + (e - g / 2) / 2;

        function Fe(e, i, a, f) {
            lt.length > 90 || lt.push({
                x: e + x(-3, 3),
                d: vt(i),
                r: a,
                vd: 14 + 18 * Math.random(),
                wob: 9 * Math.random(),
                life: 4,
                col: f || h.particle
            })
        }

        function Zt(e, i) {
            Fe(e, i, 1.2 + 1.8 * Math.random(), "143,163,196");
            let a = lt[lt.length - 1];
            a && (a.vd = 5 + 6 * Math.random())
        }

        function He(e, i, a, f, u) {
            let P = vt(i);
            for (let b = 0; b < f && ke.length < 260; b++) {
                let T = Math.random() * Math.PI * 2,
                    $ = (30 + 130 * Math.random()) * u;
                ke.push({
                    x: e,
                    d: P,
                    vx: Math.cos(T) * $,
                    vd: Math.sin(T) * $ / 2,
                    r: 1.5 + 2.5 * Math.random(),
                    life: .6 + .8 * Math.random(),
                    t: 0,
                    color: a
                })
            }
        }

        function Jt(e, i, a) {
            let f = vt(i);
            for (let u = 0; u < a && At.length < 30; u++) {
                let P = Math.random() * Math.PI * 2,
                    b = x(6, 60);
                At.push({
                    x: e,
                    d: f,
                    vx: Math.cos(P) * b,
                    vd: Math.sin(P) * b / 2,
                    r: x(12, 44),
                    life: x(1.2, 2.2),
                    t: 0
                })
            }
        }
        let it = e => {
                let i = new Image;
                return i.src = e, i
            },
            Rr = h.skyTop,
            Pt = it(h.sky),
            bt = h.sky === xt.sky ? it("/gen/optimized/v1/bg-sky-upper-clean.webp") : null,
            Ar = it(h.bgTop),
            Pr = it(h.bgMid),
            $r = it(h.bgTrench),
            Qt = it((0, Me.seasonalKrillSprite)("/tiers/krillion.png")),
            qr = (0, Ne.subscribeKrillSeason)(() => {
                Qt.src = (0, Me.seasonalKrillSprite)("/tiers/krillion.png"), H.invalidate()
            }),
            gr = it("/tiers/schooler.png"),
            at = h.stops,
            vr = e => [parseInt(e.slice(1, 3), 16), parseInt(e.slice(3, 5), 16), parseInt(e.slice(5, 7), 16)];

        function nt(e) {
            if (e <= at[0][0]) return at[0][1];
            for (let i = 0; i < at.length - 1; i++) {
                let [a, f] = at[i], [u, P] = at[i + 1];
                if (e <= u) {
                    let b = (e - a) / (u - a),
                        T = vr(f),
                        $ = vr(P);
                    return `rgb(${Math.round(N(T[0],$[0],b))},${Math.round(N(T[1],$[1],b))},${Math.round(N(T[2],$[2],b))})`
                }
            }
            return at[at.length - 1][1]
        }
        let Ot = (e, i) => nt(e).replace("rgb(", "rgba(").replace(")", `,${i})`),
            $t = [],
            qt = [];

        function er(e, i, a, f) {
            if (!e.complete || !e.naturalWidth) return;
            let u = F(i),
                P = F(a);
            if (P < q() - 60 || u > g + E + 60) return;
            let b = A() * e.naturalHeight / e.naturalWidth;
            M.save(), M.globalAlpha = f, M.beginPath(), M.rect(d(), u, A(), P - u), M.clip();
            let T = u + Math.floor(Math.max(0, q() - u) / b) * b;
            for (let $ = T; $ < Math.min(P, g + E); $ += b) M.drawImage(e, d(), $, A(), b + 1);
            if (M.restore(), M.globalAlpha = 1, u > q() - 150 && u < g + E) {
                let $ = M.createLinearGradient(0, u, 0, u + 150);
                $.addColorStop(0, Ot(i, f)), $.addColorStop(1, Ot(i, 0)), M.fillStyle = $, M.fillRect(d(), u, A(), 150)
            }
            if (P > q() && P < g + E + 150) {
                let $ = M.createLinearGradient(0, P - 150, 0, P);
                $.addColorStop(0, Ot(a, 0)), $.addColorStop(1, Ot(a, f)), M.fillStyle = $, M.fillRect(d(), P - 150, A(), 150)
            }
        }

        function tr(e, i, a, f, u) {
            e.beginPath(), e.ellipse(i, a, f, .45 * f, 0, 0, 7), e.moveTo(i - u * f, a), e.lineTo(i - u * f * 1.7, a - .5 * f), e.lineTo(i - u * f * 1.7, a + .5 * f), e.closePath(), e.fill()
        }
        let rr = [];
        for (let e = 0; e < 4; e++) rr.push({
            x: Math.random() * (n.clientWidth || 375),
            dOff: x(-180, 180),
            sp: x(14, 34) * (.5 > Math.random() ? -1 : 1),
            s: x(7, 14),
            ph: 9 * Math.random()
        });
        let Ee = (e, i) => {
                let a = F(e);
                return a > -i && a < g + i
            },
            We = -120,
            Oe = 300,
            lr = 0,
            br = 0,
            yr = 0,
            kr = null,
            Gr = (0, st.bindMascotTap)(ie, () => {
                let e = ct.current();
                ce.event("blub"), Rt(e.poke, e.pokeMs);
                let i = n.querySelector(".ds-blub");
                i.classList.remove("show"), i.offsetWidth, i.classList.add("show");
                for (let a = 0; a < 6; a++) Fe(We + x(-16, 26), Oe - 16, 1 + 3 * Math.random());
                He(We, Oe, window.__dsPokeColor || (mt ? "#ffd166" : e.color), 10, .5)
            }),
            Mr = 0,
            xr = e => {
                let i = performance.now();
                !H.reducedMotion && Z > 550 && i - Mr > 50 && ke.length < 250 && (Mr = i, H.invalidate(), ke.push({
                    x: e.clientX - n.getBoundingClientRect().left + x(-6, 6),
                    d: vt(e.clientY - n.getBoundingClientRect().top) + x(-4, 4),
                    vx: x(-14, 14),
                    vd: x(-10, 10) / 2,
                    r: 1.6,
                    life: .9,
                    t: 0,
                    color: h.sparkle
                }))
            };
        return n.addEventListener("pointermove", xr), sr(), zt(-45), Ge(), H.start(function(e, i, a) {
            if (Kt) return;
            U !== H.revision && (U = H.revision, Gt());
            let f = me();
            if (Bt && sr(), be && (K === "round" || K === "descend")) {
                let b = n.parentElement ?.querySelector(".ds-dock");
                b && b.offsetParent && (m = g - b.offsetTop), oe = ee(p, be.offsetHeight, b && b.offsetParent ? b.offsetTop : g - (m || 96))
            }
            let u = me() - f;
            u && (ft += u, Z += u, Ct += u, K === "round" && (ve += u));
            for (let b = _e.length - 1; b >= 0; b--) {
                let T = _e[b],
                    $ = (e - T.t0) / T.dur;
                $ >= 1 ? (T.upd(T.ease(1)), _e.splice(b, 1), T.done ?.()) : T.upd(T.ease(Math.max(0, $)))
            }
            ft += (ve - ft) * (1 - Math.exp(-6 * i)), Ct = Z, Z = ft + (H.reducedMotion ? 0 : 2.2 * Math.sin(.45 * a)), le.style.transform = `translate3d(0,${g/2-2*Z}px,0)`;
            let P = Math.round(ne).toLocaleString() + C.unit;
            Lt.textContent !== P && (Lt.textContent = P), n.querySelector(".ds-vignette").style.opacity = Math.min(.72, .25 + Math.max(0, Z) / 2400).toFixed(3), (function(b, T) {
                let $ = Z - g / 4,
                    w = Z + g / 4,
                    c = M.createLinearGradient(0, 0, 0, g);
                c.addColorStop(0, nt(Math.max(0, $))), c.addColorStop(.5, nt(Math.max(0, Z))), c.addColorStop(1, nt(Math.max(0, w))), M.fillStyle = c, M.fillRect(d(), q(), A(), D()), er(Ar, 40, 470, .45), er(Pr, 480, 2620, .5), er($r, 2950, 7060, .55);
                let y = F(0);
                if (y > -40) {
                    if (Pt.complete && Pt.naturalWidth) {
                        let r = A() * Pt.naturalHeight / Pt.naturalWidth,
                            s = y + 6 - r;
                        if (s > q() && (M.fillStyle = Rr, M.fillRect(d(), q(), A(), s - q() + 1)), M.drawImage(Pt, d(), s, A(), r), bt ?.complete && bt.naturalWidth) {
                            let W = A() / bt.naturalWidth,
                                R = s - (bt.naturalHeight - 136) * W;
                            s + 136 * W > q() && M.drawImage(bt, d(), R, A(), bt.naturalHeight * W)
                        }
                    } else {
                        let r = M.createLinearGradient(0, y - 400, 0, y);
                        r.addColorStop(0, h.skyFallback[0]), r.addColorStop(1, h.skyFallback[1]), M.fillStyle = r, M.fillRect(d(), q(), A(), Math.max(0, y - q()))
                    }
                    if (L) {
                        let r = s => y + 1.6 * Math.sin(.004 * s + .35 * b) + 7 * Math.sin(s % 56 / 56 * Math.PI);
                        M.beginPath(), M.moveTo(d(), y);
                        for (let s = d(); s <= d() + A(); s += 4) M.lineTo(s, r(s));
                        M.lineTo(d() + A(), y + 40), M.lineTo(d(), y + 40), M.closePath(), M.fillStyle = nt(0), M.fill(), M.fillStyle = "rgba(20,8,16,0.35)";
                        for (let s = d(); s <= d() + A() + 56; s += 56) {
                            let W = s + 2 * Math.sin(.35 * b);
                            M.fillRect(W - 2, r(s), 4, 26)
                        }
                        M.beginPath();
                        for (let s = d(); s <= d() + A(); s += 4) {
                            let W = r(s);
                            s === d() ? M.moveTo(s, W) : M.lineTo(s, W)
                        }
                        M.strokeStyle = "rgba(255,209,102,.75)", M.lineWidth = 2, M.stroke()
                    } else {
                        M.beginPath(), M.moveTo(d(), y);
                        for (let r = d(); r <= d() + A(); r += 8) M.lineTo(r, y + 3 * Math.sin(.02 * r + 1.6 * b) + 2.4 * Math.sin(.011 * r - b));
                        M.lineTo(d() + A(), y + 30), M.lineTo(d(), y + 30), M.closePath(), M.fillStyle = nt(0), M.fill(), M.beginPath();
                        for (let r = d(); r <= d() + A(); r += 8) {
                            let s = y + 3 * Math.sin(.02 * r + 1.6 * b) + 2.4 * Math.sin(.011 * r - b);
                            r === d() ? M.moveTo(r, s) : M.lineTo(r, s)
                        }
                        M.strokeStyle = "rgba(232,241,255,.6)", M.lineWidth = 2, M.stroke()
                    }
                }
                let O = (Z - Ct) * 2;
                for (let r of $t) r.y -= O * r.par - 7.2 * T, r.x += 9 * Math.sin(.6 * b + r.ph) * T, r.y > g + E + 10 && (r.y -= D() + 20), r.y < q() - 10 && (r.y += D() + 20), r.x > d() + A() + 10 && (r.x = d() - 10), r.x < d() - 10 && (r.x = d() + A() + 10), M.fillStyle = `rgba(${h.snow[0]},${r.a})`, M.fillRect(r.x, r.y, r.r, r.r);
                (function(r, s, W) {
                    if (L) return (function(t, G, z) {
                        if (Ee(85, 80))
                            for (let S = 0; S < 7; S++) {
                                let he = (20 * G + 62 * S + S * S * 9) % (p + 320) - 160,
                                    Re = F(85) + 14 * Math.sin(1.6 * G + S) + S % 3 * 15;
                                ue = .35 * Math.sin(2 * G + 2 * S), t.save(), t.translate(he, Re), t.rotate(ue), t.fillStyle = "rgba(255,159,67,0.8)", t.fillRect(-7, -.55 * 7, 14, 1.1 * 7), t.fillStyle = "rgba(90,40,20,0.85)", t.fillRect(3.15, -.55 * 7, 2, 1.1 * 7), t.fillStyle = nt(Math.max(0, Z)), t.fillRect(-9, -2, 3, 4), t.fillRect(6, -2, 3, 4), t.restore()
                            }
                        if (Ee(800, 120))
                            for (let S = 0; S < 22; S++) {
                                let he = .12 * p + .034 * p * S,
                                    Re = F(800) + 22 * Math.sin(.7 * G + .55 * S),
                                    Xe = .25 + .2 * Math.sin(3 * G + S);
                                t.fillStyle = `rgba(255,209,102,${Math.max(.06,Xe)})`, t.fillRect(he - 1, Re - 1, 2.4, 2.4)
                            }
                        if (Ee(980, 80))
                            for (let S = 0; S < 5; S++) {
                                let he = (12 * G + 130 * S) % (p + 220) - 110,
                                    Re = F(980) + 20 * Math.sin(G + 2 * S) + 9 * S;
                                var ue, Q, X, Ue = 2 * G + S;
                                t.save(), t.translate(he, Re), t.scale(-1, 1), t.rotate(.2 * Math.sin(Ue)), t.fillStyle = "rgba(18,8,24,0.9)", t.fillRect(-14, -5, 28, 10), t.fillStyle = "rgba(122,74,134,0.55)", t.fillRect(-10, -3, 8, 6), t.fillRect(2, -3, 8, 6), t.fillStyle = "rgba(200,180,220,0.5)";
                                for (let Xe = -12; Xe < 14; Xe += 5) t.fillRect(Xe, -5, 1.6, 1.6), t.fillRect(Xe, 3.4, 1.6, 1.6);
                                t.restore()
                            }
                        if (Ee(3800, 200)) {
                            let S = .5 * p,
                                he = F(3800);
                            for (let Re of (t.save(), t.translate(S, he), t.rotate(-.18), t.strokeStyle = "rgba(4,9,18,0.9)", t.lineWidth = 10, t.beginPath(), t.arc(0, 0, 78, 1.02 * Math.PI, 2.2 * Math.PI), t.stroke(), t.lineWidth = 5, [-.9, -.3, .4, 1])) t.beginPath(), t.moveTo(0, 0), t.lineTo(72 * Math.cos(Re), 72 * Math.sin(Re)), t.stroke();
                            t.fillStyle = "rgba(4,9,18,0.9)", t.beginPath(), t.arc(0, 0, 16, 0, 7), t.fill(), t.strokeStyle = "rgba(4,9,18,0.8)", t.lineWidth = 6, t.beginPath(), t.moveTo(70, 30), t.quadraticCurveTo(120, 44, 150, 30), t.quadraticCurveTo(180, 18, 210, 34), t.stroke(), t.restore()
                        }
                        if (Ee(4400, 80))
                            for (let S = 0; S < 5; S++) {
                                let he = Math.sin(4 * G + 3 * S);
                                if (he < .55) continue;
                                let Re = (.19 * S + .08) * p + 12 * Math.sin(7 * S),
                                    Xe = F(4400) + S % 3 * 24 - 10;
                                t.strokeStyle = `rgba(255,159,67,${(he-.55)*1.6})`, t.lineWidth = 2, t.beginPath(), t.arc(Re, Xe, 6, 0, 7), t.stroke()
                            }
                        for (let S of rr) {
                            S.x += S.sp * z * .6, S.sp > 0 && S.x > p + 60 && (S.x = -60, S.dOff = x(-200, 200)), S.sp < 0 && S.x < -60 && (S.x = p + 60, S.dOff = x(-200, 200));
                            let he = F(Z + S.dOff) + 10 * Math.sin(G + S.ph);
                            Z + S.dOff > 20 && (Q = S.x, X = .6 * S.s, t.fillStyle = "rgba(255,240,214,0.5)", t.fillRect(Q - .7 * X, he - .3 * X, X, .8 * X), t.fillRect(Q, he - .7 * X, .8 * X, X), t.fillStyle = "rgba(255,209,102,0.4)", t.fillRect(Q - .2 * X, he + .1 * X, .6 * X, .5 * X))
                        }
                    })(r, s, W);
                    let R = "rgba(4,9,18,0.85)";
                    if (Ee(85, 80)) {
                        r.fillStyle = R;
                        for (let t = 0; t < 9; t++) tr(r, (26 * s + 46 * t + t * t * 7) % (p + 360) - 180, F(85) + 12 * Math.sin(2 * s + t) + t % 3 * 14, 8, 1)
                    }
                    if (Ee(800, 120))
                        for (let t = 0; t < 22; t++) {
                            let G = .12 * p + .034 * p * t,
                                z = F(800) + 22 * Math.sin(.7 * s + .55 * t),
                                ue = .25 + .2 * Math.sin(3 * s + t);
                            r.fillStyle = `rgba(77,227,255,${Math.max(.06,ue)})`, r.beginPath(), r.arc(G, z, 2.2, 0, 7), r.fill()
                        }
                    if (Ee(980, 80))
                        for (let t = 0; t < 6; t++) {
                            let G = (14 * s + 110 * t) % (p + 200) - 100,
                                z = F(980) + 20 * Math.sin(s + 2 * t) + 8 * t;
                            r.fillStyle = R, tr(r, G, z, 5, -1), r.fillStyle = `rgba(232,241,255,${.25+.25*Math.sin(5*s+t)})`, r.fillRect(G - 1, z - 1, 2, 2)
                        }
                    if (Ee(3800, 160)) {
                        let t = .5 * p,
                            G = F(3800);
                        r.fillStyle = "rgba(4,9,18,0.9)", r.save(), r.translate(t, G), r.rotate(.06), r.fillRect(-110, -8, 140, 22), r.beginPath(), r.moveTo(-110, -8), r.lineTo(-132, 14), r.lineTo(-110, 14), r.closePath(), r.fill();
                        for (let z = 0; z < 3; z++) r.fillRect(-92 + 34 * z, -22, 8, 14);
                        r.fillRect(58, -4, 60, 18), r.restore()
                    }
                    if (Ee(4400, 80))
                        for (let t = 0; t < 8; t++) {
                            let G = (.13 * t + .05) * p + 14 * Math.sin(.8 * s + 2 * t),
                                z = F(4400) + 18 * Math.sin(1.3 * s + t) + t % 3 * 10;
                            r.fillStyle = `rgba(255,93,143,${.15+.2*Math.sin(4*s+3*t)})`, r.fillRect(G, z, 2, 2)
                        }
                    for (let t of (r.fillStyle = "rgba(4,9,18,0.7)", rr)) {
                        t.x += t.sp * W, t.sp > 0 && t.x > p + 60 && (t.x = -60, t.dOff = x(-200, 200)), t.sp < 0 && t.x < -60 && (t.x = p + 60, t.dOff = x(-200, 200));
                        let G = F(Z + t.dOff) + 10 * Math.sin(s + t.ph);
                        Z + t.dOff > 20 && tr(r, t.x, G, t.s, Math.sign(t.sp))
                    }
                })(M, b, H.reducedMotion ? 0 : T)
            })(a, i), (function(b, T) {
                v.clearRect(0, 0, p, g);
                let $ = (Z - Ct) * 2;
                for (let w of qt) w.y -= $ * w.par - 12 * T, w.x += 13.2 * Math.sin(.5 * b + w.ph) * T, w.y > g + 12 && (w.y -= g + 24), w.y < -12 && (w.y += g + 24), w.x > p + 12 && (w.x = -12), w.x < -12 && (w.x = p + 12), v.fillStyle = `rgba(${h.snow[1]},${w.a})`, v.fillRect(w.x, w.y, w.r, w.r);
                if (Dt) {
                    let w = Y() + ze,
                        c = F($e),
                        y = v.createRadialGradient(w, c - 32, 6, w, c - 32, 80);
                    if (y.addColorStop(0, "rgba(77,227,255,.14)"), y.addColorStop(1, "rgba(77,227,255,0)"), v.fillStyle = y, v.beginPath(), v.arc(w, c - 32, 80, 0, 7), v.fill(), fr === "schooler" && gr.complete) {
                        let O = [
                            [-64, -26],
                            [-88, 10],
                            [64, -18],
                            [88, 18],
                            [-40, 34],
                            [44, 38]
                        ];
                        for (let r = 0; r < O.length; r++) {
                            let s = w + O[r][0],
                                W = c + O[r][1] + 6 * Math.sin(4 * b + r),
                                R = O[r][0] > 0 ? -1 : 1;
                            v.save(), v.translate(s, W), v.scale(R, 1), v.drawImage(gr, -16, -16, 32, 32), v.restore()
                        }
                    }
                }
                if (Ve) {
                    let w, c;
                    rt === "follow" && Dt ? (w = Y() + ze, c = F($e)) : pt ? (w = pt.x, c = F(pt.d)) : (w = Y(), c = g / 2), (function(y, O, r, s) {
                        if (!Ve || !L && !Qt.complete) return;
                        let W = rt === "hold" ? .62 : 1;
                        for (let R of Ve) {
                            let t = R.rad * W * (1 + 7 * Ie),
                                G = r + Math.cos(R.ang + O * R.w) * t * 1.12,
                                z = s + Math.sin(R.ang + O * R.w) * t * .62 + 4 * Math.sin(2.2 * O + R.ph),
                                ue = -Math.sin(R.ang + O * R.w) * R.w > 0 ? 1 : -1;
                            if (y.globalAlpha = Math.max(0, .92 - 1.15 * Ie), y.save(), y.translate(G, z), L) {
                                let Q = .8 * R.s,
                                    X = .7 + .3 * Math.sin(5 * O + R.ph);
                                y.fillStyle = `rgba(255,209,102,${X})`, y.fillRect(-Q / 2, -1.5, Q, 3), y.fillRect(-1.5, -Q / 2, 3, Q), y.fillStyle = `rgba(255,233,168,${X})`, y.fillRect(-2, -2, 4, 4)
                            } else y.scale(ue, 1), y.drawImage(Qt, -R.s / 2, -R.s / 2, R.s, R.s);
                            y.restore()
                        }
                        y.globalAlpha = 1
                    })(v, b, w, c)
                }
                for (let w = lt.length - 1; w >= 0; w--) {
                    let c = lt[w];
                    c.d -= c.vd * T * (L ? .45 : 1), c.life -= T;
                    let y = F(c.d);
                    if (c.life <= 0 || y < -30 || y > g + 60) {
                        lt.splice(w, 1);
                        continue
                    }
                    let O = c.x + 3 * Math.sin(3 * b + c.wob),
                        r = Math.min(.7, .5 * c.life);
                    if (L)
                        if (v.fillStyle = `rgba(${c.col},${r})`, c.r > 2.6) {
                            let s = 1.6 * c.r;
                            v.fillRect(O - s / 2, y - 1, s, 2), v.fillRect(O - 1, y - s / 2, 2, s), v.fillRect(O - 1.5, y - 1.5, 3, 3)
                        } else v.fillRect(O - c.r / 2, y - c.r / 2, c.r, c.r);
                    else v.strokeStyle = `rgba(${c.col},${r})`, v.lineWidth = 1.2, v.beginPath(), v.arc(O, y, c.r, 0, 7), v.stroke()
                }
                for (let w = At.length - 1; w >= 0; w--) {
                    let c = At[w];
                    c.t += T;
                    let y = c.t / c.life;
                    if (y >= 1) {
                        At.splice(w, 1);
                        continue
                    }
                    c.vx *= 1 - 1.6 * T, c.vd *= 1 - 1.6 * T, c.x += c.vx * T, c.d += c.vd * T;
                    let O = F(c.d),
                        r = c.r * (.4 + y);
                    v.globalAlpha = .55 * (1 - y);
                    let s = v.createRadialGradient(c.x, O, 0, c.x, O, r);
                    s.addColorStop(0, "rgba(60,4,14,.95)"), s.addColorStop(1, "rgba(20,0,6,0)"), v.fillStyle = s, v.beginPath(), v.arc(c.x, O, r, 0, 7), v.fill()
                }
                v.globalAlpha = 1;
                for (let w = ke.length - 1; w >= 0; w--) {
                    let c = ke[w];
                    if (c.t += T, c.t > c.life) {
                        ke.splice(w, 1);
                        continue
                    }
                    c.x += c.vx * T, c.d += c.vd * T, c.vx *= 1 - 2.4 * T, c.vd *= 1 - 2.4 * T, c.vd += (c.grav ? 26 : -8) * T, v.globalAlpha = 1 - c.t / c.life, v.fillStyle = c.color, v.fillRect(c.x - c.r / 2, F(c.d) - c.r / 2, c.r, c.r)
                }
                v.globalAlpha = 1, (function() {
                    if (document.body.classList.contains("bg-art")) return;
                    let w = Z - g / 4,
                        c = Z + g / 4,
                        y = p - 14;
                    v.strokeStyle = "rgba(125,147,184,.55)", v.lineWidth = 2, v.font = "13px " + dr, v.textAlign = "right";
                    let O = Math.max(0, F(0));
                    O < g && (v.beginPath(), v.moveTo(y, O), v.lineTo(y, g), v.stroke());
                    let r = F(ae > 0 ? qe : -100);
                    for (let s = Math.max(0, 10 * Math.floor(w / 10)); s <= c; s += 10) {
                        let W = F(s);
                        if (W < -4 || W > g + 4) continue;
                        let R = s % 100 == 0 ? 16 : s % 50 == 0 ? 10 : 5;
                        v.beginPath(), v.moveTo(y - R, W), v.lineTo(y, W), v.stroke(), s % 100 != 0 || ae > 0 && 14 > Math.abs(W - r) || (v.fillStyle = "rgba(125,147,184,.95)", v.fillText(s === 0 ? "0" + C.unit : "-" + s.toLocaleString() + C.unit, y - R - 5, W + 4))
                    }
                    r > -20 && r < g + 20 && ae > 0 && (v.fillStyle = "#ff5d8f", v.beginPath(), v.moveTo(y + 4, r), v.lineTo(y + 12, r - 5), v.lineTo(y + 12, r + 5), v.closePath(), v.fill(), v.strokeStyle = "rgba(255,93,143,.85)", v.beginPath(), v.moveTo(y - 20, r), v.lineTo(y + 4, r), v.stroke(), v.font = "12px " + dr, v.fillText("YOU", y - 24, r + 4))
                })()
            })(a, i), (function(b, T) {
                let $;
                if (Ce && !Ce.isConnected && gt(), De) $ = {
                    x: De.x + 44 * Math.cos(1.5 * b) * (1 + 3.5 * Ie),
                    y: F(De.d) + 24 * Math.sin(1.5 * b) * (1 + 3.5 * Ie),
                    rot: 18 * Math.sin(1.5 * b)
                };
                else if (Ce) {
                    let O = Ce.getBoundingClientRect();
                    $ = {
                        x: O.left - n.getBoundingClientRect().left + O.width / 2,
                        y: O.top - n.getBoundingClientRect().top + O.height / 2,
                        rot: 0
                    }, ie.classList.add("perched")
                } else $ = K === "intro" ? {
                    x: .72 * p,
                    y: F(0) + 105,
                    rot: 0
                } : K === "plunge" ? {
                    x: Math.min(Y() + 95, p - 44),
                    y: F($e) - 14,
                    rot: 24
                } : K === "landed" ? {
                    x: .16 * p,
                    y: .28 * g,
                    rot: -8
                } : K === "round" ? {
                    x: 48,
                    y: g - 168,
                    rot: 0
                } : K === "finale" ? {
                    x: .82 * p,
                    y: .16 * g,
                    rot: -6
                } : {
                    x: .72 * p,
                    y: .4 * g,
                    rot: 6
                };
                let w = 1 - Math.exp((De ? -4.6 : Ce ? -3.4 : -2.6) * T);
                We += ($.x - We) * w, Oe += ($.y - Oe) * w, lr += ($.rot - lr) * w;
                let c = Math.sin(1.7 * b) * (Ce ? 3 : 6),
                    y = ie.offsetWidth / 2;
                ie.style.transform = `translate3d(${We-y}px,${Oe-y+c}px,0) rotate(${lr+Math.sin(1.1*b)*(Ce?1.5:4)}deg)`, !H.reducedMotion && b - br > 2.2 + Math.random() && (br = b, Fe(We + 20, Oe + c - 8, 1.5 + 2 * Math.random())), !H.reducedMotion && mt && b - yr > .55 && ke.length < 200 && (yr = b, ke.push({
                    x: We + x(-10, 10),
                    d: vt(Oe + c + x(-4, 12)),
                    vx: x(-10, 10),
                    vd: x(-14, 6) / 2,
                    r: 1.2 + 1.6 * Math.random(),
                    life: .6 + .5 * Math.random(),
                    t: 0,
                    color: .5 > Math.random() ? "#ffd166" : "#ffe9a8"
                }))
            })(a, i)
        }, () => _e.length > 0 || K === "plunge" || K === "descend" || Math.abs(ve - ft) > .1), {
            previewMascot(e, i) {
                ct.preview(e, i), ie.classList.toggle("gold", i ?? mt)
            },
            intro() {
                H.invalidate(), le.querySelectorAll(".ds-landed,.ds-card,.ds-tierline,.ds-chip").forEach(e => e.remove()), pe = null, be = null, le.classList.remove("ds-reveal"), wt.classList.remove("on"), _e.length = 0, Ve = null, rt = null, Ie = 0, pt = null, De = null, gt(), mr(), qe = 0, ae = 0, ne = 0, Et = 0, Qe.textContent = "0", K = "intro", ve = -45, Ge()
            },
            finale() {
                H.invalidate(), ct.setGold(mt), le.querySelectorAll(".ds-landed,.ds-card,.ds-tierline,.ds-chip").forEach(i => i.remove()), pe = null, be = null, le.classList.remove("ds-reveal"), wt.classList.remove("on"), Ve = null, rt = null, Ie = 0, pt = null, De = null, gt(), K = "finale", _e.length = 0;
                let e = ve;
                It(Math.min(9e3, Math.max(2500, 3 * e)), de, i => {
                    ve = N(e, -45, i)
                }), ce.event("surface"), Ge()
            },
            descendToRound(e, i, a = 2200) {
                H.invalidate(), Vt(), le.classList.remove("ds-reveal"), gt(), De = null, le.querySelectorAll(".ds-landed").forEach(u => {
                    u.style.transition = "opacity .6s", u.style.opacity = "0", setTimeout(() => u.remove(), 650)
                }), pr(e, i, Le = qe, .45), K = "descend", Wt(), Ge();
                let f = ve;
                It(a, te, u => {
                    ve = N(f, Le + me(), u)
                }, () => {
                    K = "round", Ge()
                })
            },
            restore(e, i, a) {
                H.invalidate(), le.querySelectorAll(".ds-landed,.ds-card,.ds-tierline").forEach(u => u.remove()), pe = null, be = null, ae = a.length, gt(), a.some(u => u.tier === "krillion") ? Yt(!0) : mr();
                let f = a.reduce((u, P) => u + P.points, 0);
                ne = qe = 10 * f, Et = f, Qe.textContent = String(f), Le = qe, e < k() && i && pr(e, i, Le), zt(Le + me()), K = "round", Ge()
            },
            plunge(e, i) {
                H.invalidate(), e.tier !== null && (function(a) {
                    for (let f of (Vt(!0), pe = [], Ae.TIER_IDS)) {
                        if (f === "tooclever" && !l.tooclever) continue;
                        let u = Ae.TIERS[f],
                            P = a + 10 * u.score,
                            b = document.createElement("div");
                        b.className = "ds-tierline", b.style.top = 2 * P + "px", b.style.setProperty("--tc", `var(--tier-${f})`), b.innerHTML = `<div class="tag"><img src="${(0,Me.seasonalKrillSprite)(`/tiers/${f==="tooclever"?"krillion":f}.png`)}" alt="">${u.name.toUpperCase()} &middot; ${u.score}</div>`, b.style.opacity = "0", le.appendChild(b);
                        let T = 90 * pe.length;
                        requestAnimationFrame(() => {
                            b.style.transition = "opacity .55s ease-out " + T + "ms", b.style.opacity = "1"
                        }), pe.push({
                            d: P,
                            el: b,
                            tier: f,
                            passed: !1
                        })
                    }
                })(Le), (function(a, f) {
                    K = "plunge", le.classList.add("ds-reveal");
                    let u = Le,
                        P = a.tier ?? "miss";
                    if (fr = P, be) {
                        let r = be;
                        He(Y(), F(u + 60), "#4de3ff", 12, .6), r.classList.add("gone"), setTimeout(() => r.remove(), 650), be = null
                    }
                    if (!a.tier) {
                        let r = u + 40;
                        Ht(), Wt(), ce.event("miss"), tt("rgba(61,79,110,.5)", 1, 200), Rt("sad", 2600), Ke(() => {
                            Ut(a, r), qe = u, ae++, ve = r + 30, ne = u, et(a.newScore, !1), K = "landed", Ge(), Ke(() => le.classList.remove("ds-reveal"), 900), f()
                        }, 900);
                        return
                    }
                    let b = Ae.TIERS[a.tier],
                        T = Er[a.tier],
                        $ = u + 10 * b.score,
                        w = a.answerText.toUpperCase(),
                        c = document.createElement("div");
                    c.className = "ds-chip ds-px", c.style.setProperty("--cc", `var(--tier-${a.tier})`), c.textContent = `\u201C${w}\u201D`, le.appendChild(c);
                    let y = u + 90,
                        O = ne;
                    switch ($e = y, Dt = !0, ce.event("sink"), P) {
                        case "plankton":
                            Rt("sad", T.dur + 800);
                            break;
                        case "tooclever":
                            tt("rgba(255,159,67,.7)", 3, 130), Ht(), Rt("faint", 2400), (function(s) {
                                let W = p < 700 ? 8 : 11;
                                for (let R = 0; R < W; R++) {
                                    let t;
                                    if (L)(t = document.createElement("span")).className = "ds-swarm-fish ds-swarm-ticket";
                                    else {
                                        let S = document.createElement("img");
                                        S.src = "/tiers/schooler.png", S.alt = "", S.className = "ds-swarm-fish", t = S
                                    }
                                    fe.appendChild(t);
                                    let G = R % 2 == 0,
                                        z = G ? -70 : p + 70,
                                        ue = G ? p + 70 : -70,
                                        Q = .42 * g + x(-130, 130),
                                        X = 110 * R,
                                        Ue = x(1300, 2e3);
                                    t.animate([{
                                        transform: `translate(${z}px,${Q}px) scaleX(${G?1:-1})`
                                    }, {
                                        transform: `translate(${(z+ue)/2}px,${.42*g+x(-30,30)}px) scaleX(${G?1:-1}) rotate(${x(-14,14)}deg)`,
                                        offset: .5
                                    }, {
                                        transform: `translate(${ue}px,${Q+x(-60,60)}px) scaleX(${G?1:-1})`
                                    }], {
                                        duration: Ue,
                                        delay: X,
                                        easing: "cubic-bezier(.45,.05,.55,.95)",
                                        fill: "both"
                                    }), setTimeout(() => t.remove(), Math.min(X + Ue + 100, s + 1400))
                                }
                            })(T.dur);
                            break;
                        case "rare":
                            tt("rgba(255,82,82,.4)", 1, 220), Jt(Y(), F(y), 10);
                            break;
                        case "deepcut":
                            Xt(Y(), F(y)), wt.classList.add("on");
                            break;
                        case "krillion":
                            tt("rgba(255,209,102,.45)", 1, 180), c.classList.add("gold"), rt = "follow", Ie = 0, Ve = [];
                            let r = p < 700 ? 14 : 20;
                            for (let s = 0; s < r; s++) Ve.push({
                                ang: Math.random() * Math.PI * 2,
                                rad: 30 + 48 * Math.random(),
                                w: (.7 + 1.5 * Math.random()) * (.5 > Math.random() ? -1 : 1),
                                ph: 9 * Math.random(),
                                s: 15 + 13 * Math.random()
                            })
                    }
                    It(T.dur, T.ease, r => {
                        $e = N(y, $, r);
                        let s = 0;
                        P === "plankton" ? s = .55 * (ze = 36 * Math.sin(7 * r) * (1 - .25 * r)) : P === "tooclever" ? (ze = 7 * Math.sin(42 * r) + x(-2, 2), s = x(-3, 3)) : s = P === "krillion" ? .5 * (ze = Math.sin(24 * r) * (1 - r) * 26) : .4 * (ze = Math.sin(16 * r) * (1 - r) * 14), c.style.transform = `translate3d(calc(-50% + ${ze}px),${2*$e}px,0) rotate(${s}deg)`, ve = $e + 30, P !== "krillion" && (ne = N(O, $, r));
                        let W = Y() + ze,
                            R = F($e);
                        if (P === "plankton" ? .25 > Math.random() && Zt(W + x(-30, 30), R) : P === "rare" ? .09 > Math.random() && Jt(W + x(-20, 20), R - 10, 3) : P === "krillion" ? .5 > Math.random() && Fe(W + x(-30, 30), R, 1.5 + 2 * Math.random()) : P === "deepcut" ? (Xt(W, R), .3 > Math.random() && Fe(W + x(-20, 20), R, 1 + 2 * Math.random())) : .6 > Math.random() && Fe(W + x(-34, 34), R + x(-8, 4), 1.5 + 2.5 * Math.random()), pe)
                            for (let t of pe) !t.passed && $e > t.d - 4 && (t.passed = !0, t.el.classList.add("passed"), ce.event("tierline"), t.tier !== a.tier && He(Y(), F(t.d), Mt[t.tier], 7, .5))
                    }, () => {
                        Dt = !1, c.remove(), (function(r, s, W) {
                            K = "landed";
                            let R = r.tier;
                            ce.event(R === "krillion" ? "krillion" : R === "plankton" || R === "tooclever" ? "land_small" : "land_big");
                            let t = Ut(r, s);
                            qe = s, ae++, ve = s + 30;
                            let G = Y(),
                                z = F(s),
                                ue = Mt[R];
                            switch (R) {
                                case "plankton":
                                    He(G, z, "#8fa3c4", 8, .4), ne = s, et(r.newScore, !1);
                                    break;
                                case "tooclever":
                                    tt("rgba(255,159,67,.6)", 2, 130), Ht(), He(G, z, ue, 18, .7), ne = s, et(r.newScore, !1);
                                    break;
                                case "schooler":
                                    He(G, z, ue, 22, .8), ne = s, et(r.newScore, !1);
                                    break;
                                case "rare":
                                    Jt(G, z, 22), He(G, z, ue, 26, .9), Ht(), tt("rgba(255,82,82,.45)", 1, 240), ne = s, et(r.newScore, !1);
                                    break;
                                case "deepcut":
                                    Xt(G, z, 200), He(G, z, ue, 18, .7), ne = s, et(r.newScore, !1), Ke(() => wt.classList.remove("on"), 2300);
                                    break;
                                case "krillion":
                                    rt = "hold", pt = {
                                        x: G,
                                        d: s
                                    }, t.classList.add("perched"), tt("rgba(255,209,102,.35)", 1, 220), Rt("celebrate", 1250), De = {
                                        x: G,
                                        d: s
                                    }, Ke(() => {
                                        Yt(), It(1500, de, Q => {
                                            Ie = Q
                                        }, () => {
                                            Ve = null, rt = null, Ie = 0
                                        }), et(r.newScore, !0), Ke(() => {
                                            let Q, X, Ue;
                                            return Q = ne, X = 0, Ue = setInterval(() => {
                                                ne = Math.round(Q + (s - Q) * (1 - Math.pow(1 - ++X / 8, 2))), Lt.classList.remove("crank"), Lt.offsetWidth, Lt.classList.add("crank"), X >= 8 && (clearInterval(Ue), ne = s)
                                            }, 110), void Ft.push(Ue)
                                        }, 350), Ke(() => {
                                            De = null, K === "landed" && (Ce = t.querySelector(".icon"))
                                        }, 900)
                                    }, 1e3)
                            }
                            Ge(), Vt(), le.classList.remove("ds-reveal"), W()
                        })(a, $, f)
                    })
                })(e, i)
            },
            showLanded(e, i) {
                H.invalidate();
                let a = e.tier ? Le + 10 * e.points : Le + 40;
                be ?.remove(), be = null;
                let f = Ut(e, a);
                e.tier === "krillion" ? (Yt(!0), f.classList.add("perched"), Ce = f.querySelector(".icon")) : gt(), qe = e.tier ? a : Le, ae++, ne = qe, Et = e.newScore, Qe.textContent = String(e.newScore), zt(a + 30), K = "landed", Ge(), i && requestAnimationFrame(() => i())
            },
            setUrgency(e) {
                if (n.style.setProperty("--ds-urgency", e.toFixed(3)), ar.classList.toggle("danger", e > .8), e > .8 && e < 1) {
                    let i = Math.ceil((1 - e) * 15);
                    i !== _t && (_t = i, ce.event("tick"))
                } else _t = -1
            },
            typeFx(e, i) {
                H.invalidate(), Fe(e + x(-3, 3), i + x(4, 12), 1 + 2 * Math.random()), .3 > Math.random() && Fe(e + x(-8, 8), i + x(2, 10), 1 + 1.6 * Math.random())
            },
            submitFx(e) {
                H.invalidate(), Wt(), ce.event("submit");
                let i = n.getBoundingClientRect().left,
                    a = n.getBoundingClientRect().top;
                for (let f = 0; f < 12; f++) Fe(e.left - i + x(0, e.width), e.top - a + x(0, e.height), 2 + 3 * Math.random());
                ar.classList.remove("danger"), n.style.setProperty("--ds-urgency", "0")
            },
            rejectFx() {
                H.invalidate(), Wt(), ce.event("reject"), Zt(Y() + x(-40, 40), g - 120), Zt(Y() + x(-40, 40), g - 130)
            },
            destroy() {
                Kt = !0, ct.destroy(), H.destroy(), J(), qr(), removeEventListener("resize", Gt), or.disconnect(), n.removeEventListener("pointermove", xr), Gr(), ht.removeEventListener("click", hr), Cr(), ce.release(), Ft.forEach(e => {
                    clearTimeout(e), clearInterval(e)
                }), Ft = [], _e.length = 0, n.innerHTML = ""
            }
        }
    }, "outcomeToPlunge", 0, function(n, o, k) {
        return {
            answerText: n.answer ?? n.rawAnswer ?? "",
            tier: n.tier,
            points: n.score,
            newScore: o,
            sub: Te(n, k)
        }
    }, "outcomeToRestored", 0, function(n, o) {
        return {
            answerText: n.answer ?? n.rawAnswer ?? "",
            tier: n.tier,
            points: n.score,
            sub: Te(n, o)
        }
    }], 48992)
})(wr);
var Hr = Nt.createDescentEngine,
    Wr = Nt.OCEAN_THEME,
    Or = Nt.getDescentAudio;
export {
    Hr as a, Wr as b, Or as c, Nr as d
};