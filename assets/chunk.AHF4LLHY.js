import {
    a as jr,
    b as ve
} from "./chunk.SO7B44UJ.js";
var Xr = {};
jr(Xr, {
    OCEAN_THEME: () => Vr,
    createDescentEngine: () => Kr,
    getDescentAudio: () => Ur
});
var Br = {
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
    zr = ["plankton", "tooclever", "schooler", "rare", "deepcut", "krillion"],
    sr = {
        40806: {
            seasonalKrillSprite: z => z
        },
        99363: {
            subscribeKrillSeason: () => () => {},
            watchSeasonalKrillImages: () => () => {}
        },
        86062: {
            TIERS: Br,
            TIER_IDS: zr
        },
        71645: {}
    },
    jt = {},
    Er = {
        i: z => sr[z],
        s: (z, Me) => {
            let Be = sr[Me] = sr[Me] || {};
            for (let ue = 0; ue < z.length; ue += 3) Be[z[ue]] = z[ue + 2], jt[z[ue]] = z[ue + 2]
        }
    };
(z => {
    "use strict";
    var Me = z.i(71645),
        Be = z.i(40806);
    let ue = "krill",
        ct = [{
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

    function $e(a) {
        return ct.some(M => M.id === a)
    }
    z.s(["DEFAULT_CHARACTER_ID", 0, ue, "MASCOT_CHARACTERS", 0, ct, "getMascotCharacter", 0, function(a, M = Date.now()) {
        let R = ct.find(D => D.id === a) ?? ct[0],
            C = (0, Be.seasonalKrillSprite)(R.sprite, M),
            W = (0, Be.seasonalKrillSprite)(R.goldSprite, M);
        return C === R.sprite && W === R.goldSprite ? R : { ...R,
            sprite: C,
            goldSprite: W
        }
    }, "isMascotCharacterId", 0, $e, "isMascotUnlocked", 0, function(a, M) {
        return a.unlockStreak === 0 || M >= a.unlockStreak
    }], 86968);
    let ut = "krillion-contrast",
        wt = "krillion-clear-rejected-entry",
        Qe = "krillion-answer-corrections",
        we = "krillion-character",
        ht = "krillion-low-power",
        et = "krillion-share-link",
        xe = Object.freeze({
            colorblindMode: !1,
            lowPowerMode: !1,
            clearRejectedEntry: !1,
            answerCorrections: !0,
            shareLink: !1,
            character: ue
        }),
        ze = new Set,
        ne = { ...xe
        },
        xt = !1,
        Se = new Set;

    function qe(a, M, R) {
        try {
            let C = globalThis.localStorage;
            if (!C) return M;
            let W = C.getItem(a);
            return W === "1" ? !0 : W === "0" ? !1 : Se.has(a) ? M : R
        } catch {}
        return M
    }

    function Ke(a, M) {
        try {
            let R = globalThis.localStorage;
            if (!R) return;
            R.setItem(a, M ? "1" : "0"), Se.delete(a)
        } catch {
            Se.add(a)
        }
    }

    function le() {
        let a = {
            lowPowerMode: qe(ht, ne.lowPowerMode, !1),
            colorblindMode: qe(ut, ne.colorblindMode, xe.colorblindMode),
            clearRejectedEntry: qe(wt, ne.clearRejectedEntry, xe.clearRejectedEntry),
            answerCorrections: qe(Qe, ne.answerCorrections, xe.answerCorrections),
            shareLink: qe(et, ne.shareLink, xe.shareLink),
            character: (function(M) {
                try {
                    let R = globalThis.localStorage;
                    if (!R) return M;
                    let C = R.getItem(we);
                    return $e(C) ? C : Se.has(we) ? M : ue
                } catch {}
                return M
            })(ne.character)
        };
        return ne = a, { ...a
        }
    }

    function St(a) {
        "u" > typeof document && document.documentElement.classList.toggle("colorblind", a)
    }

    function Le() {
        for (let a of ze) a()
    }

    function Lt(a) {
        (a.key === null || a.key === ut || a.key === wt || a.key === Qe || a.key === et || a.key === ht || a.key === we) && (a.key === null ? Se.clear() : Se.delete(a.key), St(le().colorblindMode), Le())
    }

    function n(a) {
        return ze.add(a), xt || (window.addEventListener("storage", Lt), xt = !0), () => {
            ze.delete(a)
        }
    }
    let c = `00010${ue}`;

    function S() {
        let a = le();
        return `${a.colorblindMode?"1":"0"}${a.clearRejectedEntry?"1":"0"}${a.shareLink?"1":"0"}${a.answerCorrections?"1":"0"}${a.lowPowerMode?"1":"0"}${a.character}`
    }
    z.s(["getPreferences", 0, le, "getSelectedCharacter", 0, function() {
        return le().character
    }, "setAnswerCorrections", 0, function(a) {
        ne = { ...le(),
            answerCorrections: a
        }, Ke(Qe, a), Le()
    }, "setCharacter", 0, function(a) {
        ne = { ...le(),
            character: a
        }, (function(M) {
            try {
                let R = globalThis.localStorage;
                if (!R) return;
                R.setItem(we, M), Se.delete(we)
            } catch {
                Se.add(we)
            }
        })(a), Le()
    }, "setClearRejectedEntry", 0, function(a) {
        ne = { ...le(),
            clearRejectedEntry: a
        }, Ke(wt, a), Le()
    }, "setColorblindMode", 0, function(a) {
        ne = { ...le(),
            colorblindMode: a
        }, Ke(ut, a), St(a), Le()
    }, "setLowPowerMode", 0, function(a) {
        ne = { ...le(),
            lowPowerMode: a
        }, Ke(ht, a), Le()
    }, "setShareLink", 0, function(a) {
        ne = { ...le(),
            shareLink: a
        }, Ke(et, a), Le()
    }, "shouldClearRejectedEntry", 0, function() {
        return le().clearRejectedEntry
    }, "shouldPreviewAnswerCorrections", 0, function() {
        return le().answerCorrections
    }, "subscribePreferences", 0, n, "usePreferences", 0, function() {
        let a = (0, Me.useSyncExternalStore)(n, S, () => c);
        return (0, Me.useMemo)(() => {
            let M = a.slice(5);
            return {
                lowPowerMode: a[4] === "1",
                colorblindMode: a[0] === "1",
                clearRejectedEntry: a[1] === "1",
                shareLink: a[2] === "1",
                answerCorrections: a[3] === "1",
                character: $e(M) ? M : ue
            }
        }, [a])
    }], 12260), z.s(["createWorldRenderer", 0, function(a, M = {}) {
        let R, C = window.matchMedia("(prefers-reduced-motion: reduce)"),
            W = le().lowPowerMode,
            D = C.matches,
            L = 0,
            m = !0,
            j = !0,
            Y = !1,
            H = null,
            y = null,
            E = 0,
            w = 0,
            G = 0,
            Q = () => !1,
            U = a.closest(".ds-root") ?? a,
            be = () => {
                U.toggleAttribute("data-low-power", W), U.toggleAttribute("data-reduced-motion", D)
            },
            ye = () => {
                let F = le().lowPowerMode;
                (F !== W || C.matches !== D) && (W = F, D = C.matches, L++, m = !0, j = !0, be())
            },
            I = n(ye);

        function Z(F) {
            var te, A, re;
            if (H = null, Y || document.hidden || !R) return;
            (j || Q()) && (G = F + 1500), j = !1;
            let Te = 1e3 / Math.min((te = F < G, A = W, re = D, te ? A || re ? 30 : 1 / 0 : re ? 2 : A ? 15 : 30), M.maxFrameRate ?? 1 / 0);
            if (Te !== w && (m = !0), w = Te, m || y === null || F >= E - .5) {
                let tt = y === null ? 0 : Math.min(.1, (F - y) / 1e3);
                E = m || y === null ? F + Te : Math.max(F, E + Te), y = F, m = !1, R(F, tt, D ? 0 : F / 1e3)
            }
            Y || (H = requestAnimationFrame(Z))
        }
        C.addEventListener("change", ye), be();
        let X = () => {
            H !== null && cancelAnimationFrame(H), H = null, y = null, m = !0, j = !0, Y || document.hidden || !R || (H = requestAnimationFrame(Z))
        };
        return document.addEventListener("visibilitychange", X), {
            get revision() {
                return L
            },
            get reducedMotion() {
                return D
            },
            get particleScale() {
                return D ? 0 : W ? .4 : 1
            },
            pixelRatio: (F, te) => {
                var A;
                return Math.min(window.devicePixelRatio || 1, (A = W) ? 1 : 2, Math.sqrt((A ? 15e5 : 83e5) / Math.max(1, F * te)))
            },
            invalidate() {
                m = !0, j = !0
            },
            start(F, te) {
                R = F, Q = te, X()
            },
            destroy() {
                Y = !0, H !== null && cancelAnimationFrame(H), I(), C.removeEventListener("change", ye), document.removeEventListener("visibilitychange", X), U.removeAttribute("data-low-power"), U.removeAttribute("data-reduced-motion")
            }
        }
    }], 28551), z.s(["bindMascotTap", 0, function(a, M) {
        let R = C => {
            let W = a.ownerDocument.activeElement;
            C.button === 0 && W ?.matches("input.ds-input") && a.closest(".ds-root") ?.contains(W) && C.preventDefault()
        };
        return a.addEventListener("pointerdown", R), a.addEventListener("mousedown", R), a.addEventListener("click", M), () => {
            a.removeEventListener("pointerdown", R), a.removeEventListener("mousedown", R), a.removeEventListener("click", M)
        }
    }], 89910)
})(Er);
(z => {
    "use strict";
    var Me = z.i(40806),
        Be = z.i(99363),
        ue = z.i(28551),
        ct = z.i(89910),
        $e = z.i(86062);
    let ut = "krillion-muted";
    class wt {
        constructor() {
            ve(this, "refs", 0);
            ve(this, "ac", null);
            ve(this, "sfxGain", null);
            ve(this, "muted");
            ve(this, "onMuteChange", []);
            ve(this, "gestureDocument", null);
            ve(this, "resumePromise", null);
            ve(this, "lifecycle", 0);
            ve(this, "clockSample", null);
            ve(this, "resumeStartedAt", null);
            ve(this, "onGesture", () => {
                this.unlock()
            });
            let c = !1;
            try {
                c = localStorage.getItem(ut) === "1"
            } catch {}
            this.muted = c, document.addEventListener("visibilitychange", () => {
                this.ac && (document.hidden ? this.suspend() : this.refs > 0 && this.resume())
            })
        }
        isMuted() {
            return this.muted
        }
        subscribeMute(c) {
            return this.onMuteChange.push(c), () => {
                this.onMuteChange = this.onMuteChange.filter(S => S !== c)
            }
        }
        toggleMuted() {
            this.muted = !this.muted;
            try {
                localStorage.setItem(ut, this.muted ? "1" : "0")
            } catch {}
            for (let c of (this.sfxGain && (this.sfxGain.gain.value = .75 * !this.muted), this.muted || !(this.refs > 0) || document.hidden || (this.resetContext(), this.unlock()), this.onMuteChange)) c()
        }
        acquire(c) {
            this.refs === 0 && this.lifecycle++, this.refs++, this.refs === 1 && this.armGestures(c.ownerDocument), this.ac && !c.ownerDocument.hidden && this.resume()
        }
        release() {
            this.refs--, this.refs <= 0 && (this.refs = 0, this.disarmGestures(), this.ac && this.suspend())
        }
        armGestures(c) {
            this.gestureDocument !== c && (this.disarmGestures(), this.gestureDocument = c, c.addEventListener("pointerdown", this.onGesture, {
                capture: !0,
                passive: !0
            }), c.addEventListener("pointerup", this.onGesture, {
                capture: !0,
                passive: !0
            }), c.addEventListener("keydown", this.onGesture, {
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
            let c = performance.now();
            if (this.ac) {
                let S = this.ac.state,
                    a = this.clockSample,
                    M = S === "running" && a && this.ac.currentTime === a.audio && c - a.wall >= 1e3,
                    R = S !== "running" && this.resumeStartedAt !== null && c - this.resumeStartedAt >= 1e3;
                (S === "closed" || M || R) && this.resetContext()
            }
            if (!this.ac) {
                let S = window.AudioContext || window.webkitAudioContext;
                if (!S) return Promise.resolve(!1);
                try {
                    this.ac = new S, this.sfxGain = this.ac.createGain(), this.sfxGain.gain.value = .75 * !this.muted, this.sfxGain.connect(this.ac.destination), this.ac.onstatechange = () => {
                        this.clockSample = null
                    }
                } catch {
                    return this.ac = null, this.sfxGain = null, Promise.resolve(!1)
                }
            }
            return this.resume(!0)
        }
        resetContext() {
            let c = this.ac;
            if (this.ac = null, this.resumePromise = null, this.resumeStartedAt = null, this.clockSample = null, this.sfxGain && (this.sfxGain.gain.value = 0), this.sfxGain = null, c) {
                c.onstatechange = null;
                try {
                    c.close().catch(() => {})
                } catch {}
            }
        }
        sampleClock(c) {
            this.clockSample && this.clockSample.audio === c.currentTime || (this.clockSample = {
                audio: c.currentTime,
                wall: performance.now()
            }), this.resumeStartedAt = null
        }
        resume(c = !1) {
            let S, a = this.ac;
            if (!a) return Promise.resolve(!1);
            let M = a.state;
            if (M === "running") return this.sampleClock(a), Promise.resolve(!0);
            if (M === "closed") return Promise.resolve(!1);
            if (this.clockSample = null, this.resumePromise && !c) return this.resumePromise;
            this.resumeStartedAt ?? (this.resumeStartedAt = performance.now());
            try {
                S = a.resume()
            } catch {
                return Promise.resolve(!1)
            }
            let R = S.then(() => {
                let C = this.ac === a && a.state === "running";
                return C && this.sampleClock(a), C && (this.refs <= 0 || document.hidden) ? (this.suspend(), !1) : C
            }).catch(() => !1);
            return this.resumePromise = R, R.finally(() => {
                this.resumePromise === R && (this.resumePromise = null)
            }), R
        }
        async suspend() {
            this.clockSample = null, this.resumeStartedAt = null;
            let c = this.ac;
            if (c && c.state !== "closed") {
                try {
                    await c.suspend()
                } catch {}
                this.ac === c && this.refs > 0 && !document.hidden && (this.resumePromise && await this.resumePromise, this.ac === c && this.refs > 0 && !document.hidden && this.resume())
            }
        }
        async eventFromGesture(c) {
            let S = this.lifecycle,
                a = performance.now(),
                M = this.unlock(),
                R = this.ac;
            !await M || this.ac !== R || !this.canEmit(S) || performance.now() - a > 250 || this.emit(c)
        }
        canEmit(c) {
            return this.isActive(c) && !!this.ac && this.ac.state === "running"
        }
        isActive(c) {
            return this.refs > 0 && this.lifecycle === c && !document.hidden && !this.muted && !!this.ac
        }
        env(c, S, a, M, R) {
            c.gain.setValueAtTime(0, S), c.gain.linearRampToValueAtTime(M, S + a), c.gain.exponentialRampToValueAtTime(1e-4, S + a + R)
        }
        tone(c) {
            if (!this.ac || !this.sfxGain) return;
            let {
                type: S = "sine",
                f0: a,
                f1: M,
                dur: R = .2,
                a: C = .005,
                peak: W = .3,
                lp: D,
                delay: L = 0
            } = c, m = this.ac.currentTime + L, j = this.ac.createOscillator();
            j.type = S, j.frequency.setValueAtTime(a, m), M !== void 0 && j.frequency.exponentialRampToValueAtTime(Math.max(M, 1), m + R);
            let Y = this.ac.createGain();
            this.env(Y, m, C, W, R);
            let H = j;
            if (D) {
                let y = this.ac.createBiquadFilter();
                y.type = "lowpass", y.frequency.value = D, j.connect(y), H = y
            }
            H.connect(Y), Y.connect(this.sfxGain), j.start(m), j.stop(m + R + C + .05)
        }
        noise(c) {
            if (!this.ac || !this.sfxGain) return;
            let {
                dur: S = .3,
                lp: a = 1200,
                hp: M,
                peak: R = .25,
                a: C = .003,
                delay: W = 0,
                sweepTo: D
            } = c, L = this.ac.currentTime + W, m = Math.ceil(this.ac.sampleRate * (S + .1)), j = this.ac.createBuffer(1, m, this.ac.sampleRate), Y = j.getChannelData(0);
            for (let G = 0; G < m; G++) Y[G] = 2 * Math.random() - 1;
            let H = this.ac.createBufferSource();
            H.buffer = j;
            let y = this.ac.createBiquadFilter();
            y.type = "lowpass", y.frequency.setValueAtTime(a, L), D && y.frequency.exponentialRampToValueAtTime(D, L + S);
            let E = y;
            if (H.connect(y), M) {
                let G = this.ac.createBiquadFilter();
                G.type = "highpass", G.frequency.value = M, y.connect(G), E = G
            }
            let w = this.ac.createGain();
            this.env(w, L, C, R, S), E.connect(w), w.connect(this.sfxGain), H.start(L), H.stop(L + S + .1)
        }
        arp(c, S = {}) {
            let {
                type: a = "triangle",
                step: M = .12,
                dur: R = .5,
                peak: C = .16,
                lp: W
            } = S;
            c.forEach((D, L) => this.tone({
                type: a,
                f0: D,
                dur: R,
                peak: C,
                lp: W,
                delay: L * M
            }))
        }
        event(c) {
            let S = this.lifecycle,
                a = this.ac;
            if (this.isActive(S) && a) {
                if (a.state !== "running") {
                    let M = performance.now();
                    this.resume().then(R => {
                        R && this.ac === a && this.canEmit(S) && performance.now() - M <= 250 && this.emit(c)
                    });
                    return
                }
                this.emit(c)
            }
        }
        emit(c) {
            switch (c) {
                case "submit":
                case "submit_soft":
                    this.tone({
                        f0: 1150,
                        dur: .16,
                        a: .003,
                        peak: c === "submit_soft" ? .04 : .16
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
                        let S = .85 + .45 * Math.random();this.tone({
                            f0: 260 * S,
                            f1: 720 * S,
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
    let Qe = null;

    function we() {
        return Qe || (Qe = new wt), Qe
    }
    z.s(["getDescentAudio", 0, we, "playSfx", 0, function(n) {
        we().eventFromGesture(n)
    }], 66732);
    var ht = z.i(86968),
        et = z.i(12260);
    let xe = "ds-source-pending";

    function ze(n) {
        return n.complete && n.naturalWidth > 0
    }

    function ne(n, c, S) {
        let a = 0,
            M = !1,
            R = !1,
            C = !1,
            W = null;
        n.classList.add(xe);
        let D = n.ownerDocument.createElement("img");

        function L() {
            if (D.src = S, typeof D.decode == "function") try {
                D.decode().catch(() => {})
            } catch {}
        }

        function m(j) {
            if (C) return;
            a += 1, M = j, R = !0, W ?.(), W = null;
            let Y = j ? S : c;
            if (n.getAttribute("src") !== Y && n.setAttribute("src", Y), !j || (n.classList.add(xe), ze(n))) return void n.classList.remove(xe);
            let H = a;
            W = (function(y, E) {
                let w = !1,
                    G = be => {
                        w || (w = !0, y.removeEventListener("load", Q), y.removeEventListener("error", U), E(be))
                    },
                    Q = () => G(!0),
                    U = () => G(!1);
                if (ze(y)) return G(!0), () => {};
                if (y.addEventListener("load", Q), y.addEventListener("error", U), typeof y.decode == "function") try {
                    y.decode().then(() => G(ze(y)), () => {
                        y.complete && G(ze(y))
                    })
                } catch {}
                return () => G(!1)
            })(n, y => {
                W = null, y && !C && M && a === H && n.getAttribute("src") === S && n.classList.remove(xe)
            })
        }
        return D.decoding = "async", L(), {
            setGold: m,
            setSources(j, Y) {
                !C && (j !== c || Y !== S) && (c = j, S = Y, L(), R && m(M))
            },
            destroy() {
                C = !0, a += 1, W ?.(), W = null, D.removeAttribute("src")
            }
        }
    }
    z.s(["createGoldSpriteController", 0, ne], 81801);
    let xt = ["celebrate", "faint", "sad", "roll", "dart", "jet", "chomp", "punch"],
        Se = ["roll", "punch"],
        qe = n => {
            let c = n.split(/\s+/);
            return xt.filter(S => c.includes(S))
        };

    function Ke(n, c) {
        let S, a = (0, et.getSelectedCharacter)(),
            M = (0, ht.getMascotCharacter)(a),
            R = null,
            C = !1,
            W = ne(n, M.sprite, M.goldSprite);
        n.alt = M.alt, c ?.(M);
        let D = (function(H) {
                let y = H.parentElement;
                if (!y || "u" < typeof MutationObserver) return {
                    dress() {},
                    destroy() {}
                };
                let E = H.ownerDocument,
                    w = null,
                    G = null,
                    Q = I => {
                        let Z = E.createElement("img");
                        return Z.className = `ds-fx-twin ds-fx-${I}`, Z.alt = "", Z.decoding = "async", Z.draggable = !1, Z.setAttribute("aria-hidden", "true"), Z
                    },
                    U = (I, Z) => {
                        let X = E.createElement("span");
                        for (let F of (X.className = `ds-fx ds-fx-${I}`, X.setAttribute("aria-hidden", "true"), Z)) X.appendChild(E.createElement("i")).className = F;
                        return X
                    };

                function be(I) {
                    if (!w) return;
                    let Z = qe(H.className);
                    for (let X of [w.aura, w.sheen]) X.classList.remove(...xt), I && X.offsetWidth, X.classList.add(...Z);
                    I && Z.some(X => Se.includes(X)) && (y.removeAttribute("data-fx-play"), y.offsetWidth, y.setAttribute("data-fx-play", ""), G && clearTimeout(G), G = setTimeout(() => y.removeAttribute("data-fx-play"), 1400))
                }
                let ye = new MutationObserver(I => {
                    let Z = qe(H.className).join(" ");
                    I.some(X => qe(X.oldValue ?? "").join(" ") !== Z) && be(!0)
                });
                return ye.observe(H, {
                    attributes: !0,
                    attributeFilter: ["class"],
                    attributeOldValue: !0
                }), {
                    dress(I, Z) {
                        let X, F, te, A, re = I.pokeFx;
                        if (!re) {
                            y.removeAttribute("data-fx"), y.removeAttribute("data-fx-gold"), y.removeAttribute("data-fx-play");
                            return
                        }
                        w ?? (w = (X = U("back", ["ds-fx-a"]), F = U("front", Array.from({
                            length: 3
                        }, () => "ds-fx-glint")), te = Q("aura"), A = Q("sheen"), y.insertBefore(X, H), H.after(te, A, F), {
                            back: X,
                            front: F,
                            aura: te,
                            sheen: A
                        })), y.setAttribute("data-fx", re.id), y.toggleAttribute("data-fx-gold", Z);
                        let Te = Z ? re.goldAura : re.aura;
                        w.aura.getAttribute("src") !== Te && w.aura.setAttribute("src", Te), re.sheen ? w.sheen.getAttribute("src") !== re.sheen && w.sheen.setAttribute("src", re.sheen) : w.sheen.removeAttribute("src"), be(!1)
                    },
                    destroy() {
                        if (ye.disconnect(), G && clearTimeout(G), w)
                            for (let I of Object.values(w)) I.remove();
                        for (let I of (w = null, ["data-fx", "data-fx-gold", "data-fx-play"])) y.removeAttribute(I)
                    }
                }
            })(n),
            L = () => D.dress(M, S ?? C);
        L();
        let m = () => {
                let H = R ?? (0, et.getSelectedCharacter)(),
                    y = (0, ht.getMascotCharacter)(H);
                (H !== a || y.sprite !== M.sprite || y.goldSprite !== M.goldSprite) && (a = H, n.alt = (M = y).alt, W.setSources(M.sprite, M.goldSprite), c ?.(M), L())
            },
            j = (0, et.subscribePreferences)(m),
            Y = (0, Be.subscribeKrillSeason)(m);
        return {
            setGold(H) {
                C = H, W.setGold(S ?? C), L()
            },
            setSources: W.setSources,
            current: () => M,
            preview(H, y) {
                R = H, S = H === null ? void 0 : y, m(), W.setGold(S ?? C), L()
            },
            destroy() {
                j(), Y(), D.destroy(), W.destroy()
            }
        }
    }

    function le(n, c, S) {
        return Math.max(8, Math.min(n < 700 ? 175 : 210, (S - c) / 2))
    }
    z.s(["createMascotSpriteController", 0, Ke], 57410);
    let St = {
        plankton: "#8fa3c4",
        tooclever: "#ff9f43",
        schooler: "#4de3ff",
        rare: "#ff5252",
        deepcut: "#9d7bff",
        krillion: "#ffd166"
    };

    function Le(n, c) {
        return n.quip ?? (n.tier ? c ?.blurbs ?.[n.tier] ?? $e.TIERS[n.tier].blurb : n.rawAnswer ? c ?.missTyped ?? "never made it onto the reef." : c ?.missEmpty ?? "the clock beat you to it.")
    }
    let Lt = {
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
    z.s(["OCEAN_THEME", 0, Lt, "createDescentEngine", 0, function(n, c = {}) {
        let S = () => c.total || 7,
            a = () => S() * 1e3,
            M = c,
            R = 0,
            C = c.theme ?? Lt,
            W = C.world === "cinema",
            D = C.copy,
            L = n.clientWidth || innerWidth,
            m = n.clientHeight || innerHeight,
            j = 0,
            Y = 0,
            H = 0,
            y = 0,
            E = () => -j,
            w = () => L + j + Y,
            G = () => -H,
            Q = () => m + H + y,
            U = () => L / 2 - 24 * (L < 700),
            be = L < 700 ? 175 : 210,
            ye = () => (m / 2 - be) / 2,
            I = (0, ue.createWorldRenderer)(n),
            Z = (0, Be.watchSeasonalKrillImages)(n),
            X = I.revision,
            F = I.pixelRatio(L, m),
            te = (e, l, i) => e + (l - e) * i,
            A = (e, l) => e + Math.random() * (l - e),
            re = e => e < .5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2,
            Te = e => 1 - Math.pow(1 - e, 3);
        n.innerHTML = `
    <div class="ds-stage">
      <canvas class="ds-sea"></canvas>
      <div class="ds-world">
        <div class="ds-surface">
          <div class="ds-title"></div>
          <div class="ds-tagline"></div>
          <div class="ds-subline"></div>
        </div>
        <img class="ds-floor" src="${C.floor}" alt="">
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
        let tt = n.querySelector(".ds-stage"),
            Ce = n.querySelector(".ds-sea");
        c.steadyBackdrop && n.insertBefore(Ce, tt);
        let rt = n.querySelector(".ds-fore"),
            d = Ce.getContext("2d"),
            x = rt.getContext("2d"),
            ae = n.querySelector(".ds-world"),
            Tt = n.querySelector(".ds-dim"),
            or = n.querySelector(".ds-edge"),
            Ct = n.querySelector(".ds-flash"),
            Bt = n.querySelector(".ds-crt"),
            se = n.querySelector(".ds-mascot"),
            Rt = se.querySelector("img"),
            dr = (e, l) => {
                let i = parseInt(e.slice(1), 16);
                return `rgba(${i>>16&255}, ${i>>8&255}, ${255&i}, ${l})`
            },
            ft = Ke(Rt, e => {
                se.style.setProperty("--dsm-color", e.color), se.style.setProperty("--dsm-glow", dr(e.color, .7)), se.style.setProperty("--dsm-shadow", dr(e.color, .45)), n.querySelector(".ds-blub").textContent = e.blub
            }),
            Et = n.querySelector(".ds-depth-num"),
            lt = n.querySelector(".ds-score-num"),
            pt = n.querySelector(".ds-dots"),
            Ar = n.querySelector(".ds-prompt-count"); {
            let e = n.querySelector(".ds-title");
            if ("KRILLION".split("").forEach((l, i) => {
                    let u = document.createElement("span");
                    u.textContent = l, u.style.animationDelay = .18 * i + "s", e.appendChild(u)
                }), n.querySelector(".ds-surface").style.top = "-336px", n.querySelector(".ds-tagline").textContent = c.tagline ?? "THE DAILY DIVE", n.querySelector(".ds-subline").textContent = c.subline ?? S() + " prompts \xB7 25 seconds each \xB7 rarer answers sink deeper", c.surfaceNote) {
                let l = document.createElement("div");
                l.className = "ds-surface-note", l.textContent = c.surfaceNote, n.querySelector(".ds-surface").appendChild(l)
            }
            n.querySelector(".ds-floor").style.top = "14020px";
            for (let l = 0; l < 7; l++) pt.appendChild(document.createElement("i"))
        }
        let zt = !1;

        function Wt() {
            zt = !0, I.invalidate()
        }

        function cr() {
            zt = !1, L = n.clientWidth || innerWidth, m = n.clientHeight || innerHeight;
            let e = n.getBoundingClientRect();
            j = Math.max(0, Math.round(e.left)), H = Math.max(0, Math.round(e.top)), Y = Math.max(0, Math.round(innerWidth - e.right)), y = Math.max(0, Math.round(innerHeight - e.bottom)), F = I.pixelRatio(w(), Q()), rt.width !== Math.floor(L * F) && (rt.width = L * F), rt.height !== Math.floor(m * F) && (rt.height = m * F), rt.style.width = L + "px", rt.style.height = m + "px", x.setTransform(F, 0, 0, F, 0, 0), Ce.width !== Math.floor(w() * F) && (Ce.width = w() * F), Ce.height !== Math.floor(Q() * F) && (Ce.height = Q() * F), Ce.style.width = w() + "px", Ce.style.height = Q() + "px", Ce.style.left = E() + "px", Ce.style.top = G() + "px", d.setTransform(F, 0, 0, F, j * F, H * F), (function() {
                let l = w() * Q() / 304500,
                    i = Math.round(70 * I.particleScale * Math.min(l, 2.4)),
                    u = Math.round(26 * I.particleScale * Math.min(l, 2.4));
                Gt.length = Math.min(Gt.length, i), It.length = Math.min(It.length, u);
                for (let h = Gt.length; h < i; h++) Gt.push({
                    x: E() + Math.random() * w(),
                    y: G() + Math.random() * Q(),
                    par: .35 + .5 * Math.random(),
                    r: .6 + 1.4 * Math.random(),
                    a: .12 + .25 * Math.random(),
                    ph: 9 * Math.random()
                });
                for (let h = It.length; h < u; h++) It.push({
                    x: E() + Math.random() * w(),
                    y: G() + Math.random() * Q(),
                    par: 1.15 + .45 * Math.random(),
                    r: 1 + 1.8 * Math.random(),
                    a: .18 + .3 * Math.random(),
                    ph: 9 * Math.random()
                })
            })()
        }
        addEventListener("resize", Wt);
        let ur = new ResizeObserver(() => {
            (n.clientWidth !== L || n.clientHeight !== m) && Wt()
        });
        ur.observe(n);
        let hr = typeof getComputedStyle == "function" && getComputedStyle(n).fontFamily || "monospace",
            he = we();
        he.acquire(n);
        let mt = n.querySelector(".ds-mute"),
            fr = '<path d="M2 6h3l4-4v12l-4-4H2z"/>',
            Pr = `<svg viewBox="0 0 20 16" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">${fr}<rect x="11" y="6" width="2" height="4"/><rect x="15" y="3" width="2" height="10"/></svg>`,
            $r = `<svg viewBox="0 0 20 16" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">${fr}<rect x="11" y="5" width="2" height="2"/><rect x="13" y="7" width="2" height="2"/><rect x="15" y="9" width="2" height="2"/><rect x="15" y="5" width="2" height="2"/><rect x="11" y="9" width="2" height="2"/></svg>`,
            pr = () => {
                let e = he.isMuted();
                mt.innerHTML = e ? $r : Pr, mt.setAttribute("aria-label", e ? "turn sound on" : "turn sound off"), mt.setAttribute("aria-pressed", e ? "true" : "false"), mt.classList.toggle("off", e)
            };
        pr();
        let qr = he.subscribeMute(pr),
            mr = () => he.toggleMuted();
        mt.addEventListener("click", mr);
        let Kt = -1,
            pe = -45,
            gt = -45,
            J = -45,
            At = -45,
            Vt = e => {
                pe = gt = J = At = e
            },
            O = e => (e - J) * 2 + m / 2,
            Ve = [],
            Ht = (e, l, i, u) => Ve.push({
                t0: performance.now(),
                dur: e,
                ease: l,
                upd: i,
                done: u
            }),
            V = "intro",
            de = 0,
            ce = 0,
            Pt = 0,
            _e = 0,
            Ue = 0,
            Ft = !1,
            gr = null,
            me = null,
            Ge = 0,
            Re = 0,
            fe = null,
            Ut = !1,
            Dt = [],
            Xe = (e, l) => Dt.push(setTimeout(e, l));

        function Ie() {
            for (let l = S(); pt.children.length !== l;) pt.children.length < l ? pt.appendChild(document.createElement("i")) : pt.lastChild.remove();
            let e = (V === "landed" || V === "plunge") && de > 0;
            Array.from(pt.children).forEach((l, i) => {
                l.className = i < de ? "done" : i === de && V !== "intro" && de < S() ? "cur" : ""
            }), Ar.textContent = V === "intro" ? D.surfaceLabel : de >= S() ? D.completeLabel : D.promptWord + " " + Math.min(e ? de : de + 1, S()) + " OF " + S()
        }

        function at(e, l) {
            let i = Pt;
            Pt = e;
            let u = l ? 1100 : 700,
                h = performance.now(),
                k = f => {
                    if (Ut) return;
                    let p = Math.min((f - h) / u, 1),
                        b = 1 - Math.pow(1 - p, 4);
                    lt.textContent = String(Math.round(i + (e - i) * (l && b < .9 ? 1.06 * b : b))), p < 1 ? requestAnimationFrame(k) : (lt.textContent = String(e), l && (lt.classList.add("slam"), setTimeout(() => lt.classList.remove("slam"), 520)))
                };
            requestAnimationFrame(k)
        }
        let _r = () => Math.max(7e3, 1e3 * S()),
            Gr = [
                [7250, "krillion.ca", "L"],
                [7500, "pressure: 750x the surface", "R"],
                [7750, "few fish can live below 8,000m", "L"],
                [8336, "deepest fish ever filmed: a snailfish, 8,336m", "R"],
                [8700, "krillion.ca", "L"],
                [9e3, "giant amphipods scavenge down here", "R"],
                [9500, "the Challenger Deep is still 1.4km below", "L"]
            ],
            vr = 0;

        function Xt() {
            let e = S();
            if (vr === e) return;
            vr = e, ae.querySelectorAll(".ds-amb").forEach(k => k.remove());
            let l = _r(),
                i = 1e3 * e,
                u = C.ambient.filter(k => !(k[3] && k[0] === 7e3)).map(k => k.slice());
            if (C.world === "ocean" || !C.world) {
                if (l > 7e3 && u.push(...Gr.filter(k => k[0] < l)), u.push([l, i === l ? "the trench floor &mdash; a perfect dive ends here" : "the trench floor", "R", !0]), i < l) {
                    let k = f => u.some(p => p[2] === f && Math.abs(p[0] - i) < 160);
                    u.push([i, "a perfect dive ends here", k("R") && !k("L") ? "L" : "R", !0])
                }
            } else {
                let k = C.ambient.find(f => f[3] && f[0] === 7e3);
                k && u.push([l, k[1], k[2], !0])
            }
            for (let [k, f, p, b] of u) {
                let v = document.createElement("div");
                v.className = "ds-amb " + p + (b ? " major" : ""), v.innerHTML = p === "L" ? '<span class="dash">\u2500\u2500</span> ' + f : f + ' <span class="dash">\u2500\u2500</span>', v.style.top = 2 * k - 9 + "px", ae.appendChild(v)
            }
            let h = n.querySelector(".ds-floor");
            h && (h.style.top = "14020px", h.style.display = i > 7e3 ? "none" : "")
        }
        Xt();

        function Yt(e = !1) {
            if (fe) {
                for (let l of fe)
                    if (e) l.el.remove();
                    else {
                        let i = l.el;
                        i.style.transition = "opacity .6s", i.style.opacity = "0", setTimeout(() => i.remove(), 650)
                    }
                fe = null
            }
        }

        function br(e, l, i, u = 0) {
            me ?.remove();
            let h = document.createElement("div");
            h.className = "ds-card ds-px" + (e === 0 ? " first" : ""), h.style.top = 2 * i + "px", u && (h.style.animationDelay = u + "s"), h.innerHTML = `<div class="rnd">${D.promptWord} ${e+1} OF ${S()}</div><div class="prompt"></div><div class="hint">${D.hint}</div>`, h.querySelector(".prompt").textContent = String(l).normalize("NFC"), ae.appendChild(h), me = h;
            let k = n.parentElement ?.querySelector(".ds-dock");
            return be = le(L, h.offsetHeight, k && k.offsetParent ? k.offsetTop : m), h
        }

        function Zt(e, l) {
            if (e.tier && fe)
                for (let h of fe) h.tier === e.tier && (h.el.style.transition = "opacity .5s", h.el.style.opacity = "0");
            let i = document.createElement("div"),
                u = e.tier ? `var(--tier-${e.tier})` : "var(--tier-miss)";
            return i.className = "ds-landed" + (e.tier ? "" : " miss"), i.style.top = 2 * l + "px", i.style.setProperty("--tc", u), i.innerHTML = (e.tier ? `<img class="icon" src="${e.sprite||(0,Me.seasonalKrillSprite)(`/tiers/${e.tier}.png`)}" alt="">` : "") + `<div class="tname">${e.tier?(window.__dsTierSet&&window.__dsTierSet[e.tier]&&window.__dsTierSet[e.tier].name||$e.TIERS[e.tier].name).toUpperCase():"NOTHING LANDED"}</div><div class="tans"></div><div class="tpts"><b>+${e.points} PTS</b>${e.points>0?` &middot; ${D.sinkVerb} ${(10*e.points).toLocaleString()}${D.unit}`:""}</div><div class="tsub"></div>`, i.querySelector(".tans").textContent = e.answerText ? `\u201C${e.answerText}\u201D` : "\u2014", i.querySelector(".tsub").textContent = e.sub, ae.appendChild(i), i
        }

        function Ot() {
            tt.classList.remove("ds-shake"), tt.offsetWidth, tt.classList.add("ds-shake")
        }

        function Nt() {
            Bt.classList.remove("zap"), Bt.offsetWidth, Bt.classList.add("zap")
        }

        function it(e, l, i) {
            let u = 0,
                h = () => {
                    Ct.style.transition = "none", Ct.style.background = e, Ct.style.opacity = ".42", requestAnimationFrame(() => requestAnimationFrame(() => {
                        Ct.style.transition = "opacity " + i + "ms ease-out", Ct.style.opacity = "0"
                    })), ++u < l && Xe(h, 2.1 * i)
                };
            h()
        }

        function Jt(e, l, i) {
            let u = i || 66;
            Tt.style.background = `radial-gradient(circle at calc(${e}px + var(--kr-ad-left, 0px)) calc(${l}px + var(--kr-ad-top, 0px)), transparent ${u+150}px, rgba(2,4,10,.72) ${u+300}px, rgba(2,4,10,.96) ${u+480}px)`
        }
        let Ye = null,
            nt = null,
            We = 0,
            vt = null,
            He = null,
            Ee = null,
            bt = !1;

        function Qt(e) {
            if (bt = !0, ft.setGold(!0), se.classList.add("gold"), !e) {
                se.classList.remove("gilding"), se.offsetWidth, se.classList.add("gilding"), Xe(() => se.classList.remove("gilding"), 1200), De(Ne, je, window.__dsRarGold || "#ffd166", 16, .7);
                for (let u = 0; u < 12; u++) {
                    var l, i;
                    l = Ne + A(-18, 18), i = je + A(-18, 18), ke.length > 250 || ke.push({
                        x: l,
                        d: kt(i),
                        vx: A(-24, 24),
                        vd: A(-8, 20) / 2,
                        r: 1.6 + 2.6 * Math.random(),
                        life: .5 + .7 * Math.random(),
                        t: 0,
                        color: (window.__dsRarGold ? [window.__dsRarGold, window.__dsRarGold, "#ffffff", window.__dsRarGold] : ["#ffd166", "#ffe9a8", "#ff5d8f", "#4de3ff"])[4 * Math.random() | 0]
                    })
                }
            }
        }

        function yr() {
            bt = !1, ft.setGold(!1), se.classList.remove("gold", "gilding")
        }

        function yt() {
            Ee = null, se.classList.remove("perched")
        }
        let Ir = {
            plankton: {
                dur: 3400,
                ease: e => -(Math.cos(Math.PI * e) - 1) / 2
            },
            tooclever: {
                dur: 3e3,
                ease: re
            },
            schooler: {
                dur: 3e3,
                ease: re
            },
            rare: {
                dur: 3400,
                ease: re
            },
            deepcut: {
                dur: 4300,
                ease: re
            },
            krillion: {
                dur: 4600,
                ease: re
            }
        };

        function $t(e, l) {
            Rt.classList.remove("celebrate", "faint", "sad", "roll", "dart", "jet", "chomp", "punch"), Rt.offsetWidth, e && Rt.classList.add(e), clearTimeout(Tr), e && l && (Tr = setTimeout(() => Rt.classList.remove(e), l))
        }
        let st = [],
            ke = [],
            qt = [],
            kt = e => J + (e - m / 2) / 2;

        function Fe(e, l, i, u) {
            st.length > 90 || st.push({
                x: e + A(-3, 3),
                d: kt(l),
                r: i,
                vd: 14 + 18 * Math.random(),
                wob: 9 * Math.random(),
                life: 4,
                col: u || C.particle
            })
        }

        function er(e, l) {
            Fe(e, l, 1.2 + 1.8 * Math.random(), "143,163,196");
            let i = st[st.length - 1];
            i && (i.vd = 5 + 6 * Math.random())
        }

        function De(e, l, i, u, h) {
            let k = kt(l);
            for (let f = 0; f < u && ke.length < 260; f++) {
                let p = Math.random() * Math.PI * 2,
                    b = (30 + 130 * Math.random()) * h;
                ke.push({
                    x: e,
                    d: k,
                    vx: Math.cos(p) * b,
                    vd: Math.sin(p) * b / 2,
                    r: 1.5 + 2.5 * Math.random(),
                    life: .6 + .8 * Math.random(),
                    t: 0,
                    color: i
                })
            }
        }

        function tr(e, l, i) {
            let u = kt(l);
            for (let h = 0; h < i && qt.length < 30; h++) {
                let k = Math.random() * Math.PI * 2,
                    f = A(6, 60);
                qt.push({
                    x: e,
                    d: u,
                    vx: Math.cos(k) * f,
                    vd: Math.sin(k) * f / 2,
                    r: A(12, 44),
                    life: A(1.2, 2.2),
                    t: 0
                })
            }
        }
        let Oe = e => {
                let l = new Image;
                return l.src = e, l
            },
            Wr = C.skyTop,
            _t = Oe(C.sky),
            Mt = C.sky === Lt.sky ? Oe("/gen/optimized/v1/bg-sky-upper-clean.webp") : null,
            Hr = Oe(C.bgTop),
            Fr = Oe(C.bgMid),
            kr = Oe(C.bgTrench),
            Dr = Oe("/gen/optimized/v1/bg-hadal-wall.webp"),
            ge = Oe("/gen/optimized/v1/bg-hadal.webp"),
            rr = Oe((0, Me.seasonalKrillSprite)("/tiers/krillion.png")),
            Or = (0, Be.subscribeKrillSeason)(() => {
                rr.src = (0, Me.seasonalKrillSprite)("/tiers/krillion.png"), I.invalidate()
            }),
            Mr = Oe("/tiers/schooler.png"),
            ot = C.stops,
            wr = e => [parseInt(e.slice(1, 3), 16), parseInt(e.slice(3, 5), 16), parseInt(e.slice(5, 7), 16)];

        function dt(e) {
            if (e <= ot[0][0]) return ot[0][1];
            for (let l = 0; l < ot.length - 1; l++) {
                let [i, u] = ot[l], [h, k] = ot[l + 1];
                if (e <= h) {
                    let f = (e - i) / (h - i),
                        p = wr(u),
                        b = wr(k);
                    return `rgb(${Math.round(te(p[0],b[0],f))},${Math.round(te(p[1],b[1],f))},${Math.round(te(p[2],b[2],f))})`
                }
            }
            return ot[ot.length - 1][1]
        }
        let Ze = (e, l) => dt(e).replace("rgb(", "rgba(").replace(")", `,${l})`),
            Gt = [],
            It = [];

        function xr(e, l, i, u, h, k) {
            if (!e.complete || !e.naturalWidth) return;
            let f = O(l),
                p = O(i);
            if (p < G() - 60 || f > m + y + 60) return;
            let b = w() * e.naturalHeight / e.naturalWidth;
            d.save(), d.globalAlpha = u, d.beginPath(), d.rect(E(), f, w(), p - f), d.clip();
            let v = Math.min(320, b / 3),
                o = b - v,
                g = e.naturalHeight / b,
                _ = e.naturalWidth,
                r = 10,
                s = f + Math.floor(Math.max(0, G() - f - b) / o) * o;
            for (let T = s; T < Math.min(p, m + y); T += o) {
                if (T <= f && !h) {
                    d.globalAlpha = u, d.drawImage(e, E(), T, w(), b + 1);
                    continue
                }
                d.globalAlpha = u, d.drawImage(e, 0, v * g, _, (b - v) * g, E(), T + v, w(), b - v + 1);
                for (let $ = 0; $ < r; $++) {
                    let t = v * $ / r,
                        q = v / r + 1;
                    d.globalAlpha = u * ($ + .5) / r, d.drawImage(e, 0, t * g, _, q * g, E(), T + t, w(), q)
                }
            }
            if (d.restore(), d.globalAlpha = 1, !h && f > G() - 150 && f < m + y) {
                let T = d.createLinearGradient(0, f, 0, f + 150);
                T.addColorStop(0, Ze(l, u)), T.addColorStop(1, Ze(l, 0)), d.fillStyle = T, d.fillRect(E(), f, w(), 150)
            }
            if (!k && p > G() && p < m + y + 150) {
                let T = d.createLinearGradient(0, p - 150, 0, p);
                T.addColorStop(0, Ze(i, 0)), T.addColorStop(1, Ze(i, u)), d.fillStyle = T, d.fillRect(E(), p - 150, w(), 150)
            }
        }

        function lr(e, l, i, u) {
            if (!e.complete || !e.naturalWidth) return;
            let h = O(l),
                k = O(i);
            if (k < G() - 60 || h > m + y + 60) return;
            let f = w() * e.naturalHeight / e.naturalWidth;
            d.save(), d.globalAlpha = u, d.beginPath(), d.rect(E(), h, w(), k - h), d.clip();
            let p = h + Math.floor(Math.max(0, G() - h) / f) * f;
            for (let b = p; b < Math.min(k, m + y); b += f) d.drawImage(e, E(), b, w(), f + 1);
            if (d.restore(), d.globalAlpha = 1, h > G() - 150 && h < m + y) {
                let b = d.createLinearGradient(0, h, 0, h + 150);
                b.addColorStop(0, Ze(l, u)), b.addColorStop(1, Ze(l, 0)), d.fillStyle = b, d.fillRect(E(), h, w(), 150)
            }
            if (k > G() && k < m + y + 150) {
                let b = d.createLinearGradient(0, k - 150, 0, k);
                b.addColorStop(0, Ze(i, 0)), b.addColorStop(1, Ze(i, u)), d.fillStyle = b, d.fillRect(E(), k - 150, w(), 150)
            }
        }

        function ar(e, l, i, u, h) {
            e.beginPath(), e.ellipse(l, i, u, .45 * u, 0, 0, 7), e.moveTo(l - h * u, i), e.lineTo(l - h * u * 1.7, i - .5 * u), e.lineTo(l - h * u * 1.7, i + .5 * u), e.closePath(), e.fill()
        }
        let ir = [];
        for (let e = 0; e < 4; e++) ir.push({
            x: Math.random() * (n.clientWidth || 375),
            dOff: A(-180, 180),
            sp: A(14, 34) * (.5 > Math.random() ? -1 : 1),
            s: A(7, 14),
            ph: 9 * Math.random()
        });
        let Ae = (e, l) => {
                let i = O(e);
                return i > -l && i < m + l
            },
            Ne = -120,
            je = 300,
            nr = 0,
            Sr = 0,
            Lr = 0,
            Tr = null,
            Nr = (0, ct.bindMascotTap)(se, () => {
                let e = ft.current();
                he.event("blub"), $t(e.poke, e.pokeMs);
                let l = n.querySelector(".ds-blub");
                l.classList.remove("show"), l.offsetWidth, l.classList.add("show");
                for (let i = 0; i < 6; i++) Fe(Ne + A(-16, 26), je - 16, 1 + 3 * Math.random());
                De(Ne, je, window.__dsPokeColor || (bt ? "#ffd166" : e.color), 10, .5)
            }),
            Cr = 0,
            Rr = e => {
                let l = performance.now();
                !I.reducedMotion && J > 550 && l - Cr > 50 && ke.length < 250 && (Cr = l, I.invalidate(), ke.push({
                    x: e.clientX - n.getBoundingClientRect().left + A(-6, 6),
                    d: kt(e.clientY - n.getBoundingClientRect().top) + A(-4, 4),
                    vx: A(-14, 14),
                    vd: A(-10, 10) / 2,
                    r: 1.6,
                    life: .9,
                    t: 0,
                    color: C.sparkle
                }))
            };
        return n.addEventListener("pointermove", Rr), cr(), Vt(-45), Ie(), I.start(function(e, l, i) {
            if (Ut) return;
            X !== I.revision && (X = I.revision, Wt());
            let u = ye();
            if (zt && cr(), me && (V === "round" || V === "descend")) {
                let f = n.parentElement ?.querySelector(".ds-dock");
                f && f.offsetParent && (R = m - f.offsetTop), be = le(L, me.offsetHeight, f && f.offsetParent ? f.offsetTop : m - (R || 96))
            }
            let h = ye() - u;
            h && (gt += h, J += h, At += h, V === "round" && (pe += h));
            for (let f = Ve.length - 1; f >= 0; f--) {
                let p = Ve[f],
                    b = (e - p.t0) / p.dur;
                b >= 1 ? (p.upd(p.ease(1)), Ve.splice(f, 1), p.done ?.()) : p.upd(p.ease(Math.max(0, b)))
            }
            gt += (pe - gt) * (1 - Math.exp(-6 * l)), At = J, J = gt + (I.reducedMotion ? 0 : 2.2 * Math.sin(.45 * i)), ae.style.transform = `translate3d(0,${m/2-2*J}px,0)`;
            let k = Math.round(ce).toLocaleString() + D.unit;
            Et.textContent !== k && (Et.textContent = k), n.querySelector(".ds-vignette").style.opacity = Math.min(.72, .25 + Math.max(0, J) / 2400).toFixed(3), (function(f, p) {
                let b = J - m / 4,
                    v = J + m / 4,
                    o = d.createLinearGradient(0, 0, 0, m);
                if (o.addColorStop(0, dt(Math.max(0, b))), o.addColorStop(.5, dt(Math.max(0, J))), o.addColorStop(1, dt(Math.max(0, v))), d.fillStyle = o, d.fillRect(E(), G(), w(), Q()), lr(Hr, 40, 470, .45), lr(Fr, 480, 2620, .5), a() > 7e3 ? xr(kr, 2950, 7060, .55, 0, 1) : lr(kr, 2950, 7060, .55), a() > 7e3 && ge.complete && ge.naturalWidth) {
                    let r = w() * ge.naturalHeight / ge.naturalWidth,
                        s = a() - (.89 * r - 190) / 2;
                    xr(Dr, 6930, s + 90, .55, 1);
                    let T = O(s),
                        $ = T + r;
                    if ($ > G() && T < m + y) {
                        let t = Math.min(140, r / 3),
                            q = 10,
                            N = ge.naturalHeight / r,
                            ee = ge.naturalWidth;
                        d.globalAlpha = 1, d.drawImage(ge, 0, t * N, ee, (r - t) * N, E(), T + t, w(), r - t + 1);
                        for (let K = 0; K < q; K++) {
                            let B = t * K / q,
                                oe = t / q + 1;
                            d.globalAlpha = (K + .5) / q, d.drawImage(ge, 0, B * N, ee, oe * N, E(), T + B, w(), oe)
                        }
                        if (d.globalAlpha = 1, $ < m + y) {
                            let K = .91 * ge.naturalHeight,
                                B = ge.naturalHeight - K,
                                oe = B / N;
                            for (let P = $ - 1, ie = 0; P < m + y; P += oe - 1, ie++) {
                                if (ie % 2) {
                                    d.drawImage(ge, 0, K, ee, B, E(), P, w(), oe);
                                    continue
                                }
                                d.save(), d.translate(0, P + oe), d.scale(1, -1), d.drawImage(ge, 0, K, ee, B, E(), 0, w(), oe), d.restore()
                            }
                        }
                    }
                }
                let g = O(0);
                if (g > -40) {
                    if (_t.complete && _t.naturalWidth) {
                        let r = w() * _t.naturalHeight / _t.naturalWidth,
                            s = g + 6 - r;
                        if (s > G() && (d.fillStyle = Wr, d.fillRect(E(), G(), w(), s - G() + 1)), d.drawImage(_t, E(), s, w(), r), Mt ?.complete && Mt.naturalWidth) {
                            let T = w() / Mt.naturalWidth,
                                $ = s - (Mt.naturalHeight - 136) * T;
                            s + 136 * T > G() && d.drawImage(Mt, E(), $, w(), Mt.naturalHeight * T)
                        }
                    } else {
                        let r = d.createLinearGradient(0, g - 400, 0, g);
                        r.addColorStop(0, C.skyFallback[0]), r.addColorStop(1, C.skyFallback[1]), d.fillStyle = r, d.fillRect(E(), G(), w(), Math.max(0, g - G()))
                    }
                    if (W) {
                        let r = s => g + 1.6 * Math.sin(.004 * s + .35 * f) + 7 * Math.sin(s % 56 / 56 * Math.PI);
                        d.beginPath(), d.moveTo(E(), g);
                        for (let s = E(); s <= E() + w(); s += 4) d.lineTo(s, r(s));
                        d.lineTo(E() + w(), g + 40), d.lineTo(E(), g + 40), d.closePath(), d.fillStyle = dt(0), d.fill(), d.fillStyle = "rgba(20,8,16,0.35)";
                        for (let s = E(); s <= E() + w() + 56; s += 56) {
                            let T = s + 2 * Math.sin(.35 * f);
                            d.fillRect(T - 2, r(s), 4, 26)
                        }
                        d.beginPath();
                        for (let s = E(); s <= E() + w(); s += 4) {
                            let T = r(s);
                            s === E() ? d.moveTo(s, T) : d.lineTo(s, T)
                        }
                        d.strokeStyle = "rgba(255,209,102,.75)", d.lineWidth = 2, d.stroke()
                    } else {
                        d.beginPath(), d.moveTo(E(), g);
                        for (let r = E(); r <= E() + w(); r += 8) d.lineTo(r, g + 3 * Math.sin(.02 * r + 1.6 * f) + 2.4 * Math.sin(.011 * r - f));
                        d.lineTo(E() + w(), g + 30), d.lineTo(E(), g + 30), d.closePath(), d.fillStyle = dt(0), d.fill(), d.beginPath();
                        for (let r = E(); r <= E() + w(); r += 8) {
                            let s = g + 3 * Math.sin(.02 * r + 1.6 * f) + 2.4 * Math.sin(.011 * r - f);
                            r === E() ? d.moveTo(r, s) : d.lineTo(r, s)
                        }
                        d.strokeStyle = "rgba(232,241,255,.6)", d.lineWidth = 2, d.stroke()
                    }
                }
                let _ = (J - At) * 2;
                for (let r of Gt) r.y -= _ * r.par - 7.2 * p, r.x += 9 * Math.sin(.6 * f + r.ph) * p, r.y > m + y + 10 && (r.y -= Q() + 20), r.y < G() - 10 && (r.y += Q() + 20), r.x > E() + w() + 10 && (r.x = E() - 10), r.x < E() - 10 && (r.x = E() + w() + 10), d.fillStyle = `rgba(${C.snow[0]},${r.a})`, d.fillRect(r.x, r.y, r.r, r.r);
                (function(r, s, T) {
                    if (W) return (function(t, q, N) {
                        if (Ae(85, 80))
                            for (let P = 0; P < 7; P++) {
                                let ie = (20 * q + 62 * P + P * P * 9) % (L + 320) - 160,
                                    Pe = O(85) + 14 * Math.sin(1.6 * q + P) + P % 3 * 15;
                                ee = .35 * Math.sin(2 * q + 2 * P), t.save(), t.translate(ie, Pe), t.rotate(ee), t.fillStyle = "rgba(255,159,67,0.8)", t.fillRect(-7, -.55 * 7, 14, 1.1 * 7), t.fillStyle = "rgba(90,40,20,0.85)", t.fillRect(3.15, -.55 * 7, 2, 1.1 * 7), t.fillStyle = dt(Math.max(0, J)), t.fillRect(-9, -2, 3, 4), t.fillRect(6, -2, 3, 4), t.restore()
                            }
                        if (Ae(800, 120))
                            for (let P = 0; P < 22; P++) {
                                let ie = .12 * L + .034 * L * P,
                                    Pe = O(800) + 22 * Math.sin(.7 * q + .55 * P),
                                    Je = .25 + .2 * Math.sin(3 * q + P);
                                t.fillStyle = `rgba(255,209,102,${Math.max(.06,Je)})`, t.fillRect(ie - 1, Pe - 1, 2.4, 2.4)
                            }
                        if (Ae(980, 80))
                            for (let P = 0; P < 5; P++) {
                                let ie = (12 * q + 130 * P) % (L + 220) - 110,
                                    Pe = O(980) + 20 * Math.sin(q + 2 * P) + 9 * P;
                                var ee, K, B, oe = 2 * q + P;
                                t.save(), t.translate(ie, Pe), t.scale(-1, 1), t.rotate(.2 * Math.sin(oe)), t.fillStyle = "rgba(18,8,24,0.9)", t.fillRect(-14, -5, 28, 10), t.fillStyle = "rgba(122,74,134,0.55)", t.fillRect(-10, -3, 8, 6), t.fillRect(2, -3, 8, 6), t.fillStyle = "rgba(200,180,220,0.5)";
                                for (let Je = -12; Je < 14; Je += 5) t.fillRect(Je, -5, 1.6, 1.6), t.fillRect(Je, 3.4, 1.6, 1.6);
                                t.restore()
                            }
                        if (Ae(3800, 200)) {
                            let P = .5 * L,
                                ie = O(3800);
                            for (let Pe of (t.save(), t.translate(P, ie), t.rotate(-.18), t.strokeStyle = "rgba(4,9,18,0.9)", t.lineWidth = 10, t.beginPath(), t.arc(0, 0, 78, 1.02 * Math.PI, 2.2 * Math.PI), t.stroke(), t.lineWidth = 5, [-.9, -.3, .4, 1])) t.beginPath(), t.moveTo(0, 0), t.lineTo(72 * Math.cos(Pe), 72 * Math.sin(Pe)), t.stroke();
                            t.fillStyle = "rgba(4,9,18,0.9)", t.beginPath(), t.arc(0, 0, 16, 0, 7), t.fill(), t.strokeStyle = "rgba(4,9,18,0.8)", t.lineWidth = 6, t.beginPath(), t.moveTo(70, 30), t.quadraticCurveTo(120, 44, 150, 30), t.quadraticCurveTo(180, 18, 210, 34), t.stroke(), t.restore()
                        }
                        if (Ae(4400, 80))
                            for (let P = 0; P < 5; P++) {
                                let ie = Math.sin(4 * q + 3 * P);
                                if (ie < .55) continue;
                                let Pe = (.19 * P + .08) * L + 12 * Math.sin(7 * P),
                                    Je = O(4400) + P % 3 * 24 - 10;
                                t.strokeStyle = `rgba(255,159,67,${(ie-.55)*1.6})`, t.lineWidth = 2, t.beginPath(), t.arc(Pe, Je, 6, 0, 7), t.stroke()
                            }
                        for (let P of ir) {
                            P.x += P.sp * N * .6, P.sp > 0 && P.x > L + 60 && (P.x = -60, P.dOff = A(-200, 200)), P.sp < 0 && P.x < -60 && (P.x = L + 60, P.dOff = A(-200, 200));
                            let ie = O(J + P.dOff) + 10 * Math.sin(q + P.ph);
                            J + P.dOff > 20 && (K = P.x, B = .6 * P.s, t.fillStyle = "rgba(255,240,214,0.5)", t.fillRect(K - .7 * B, ie - .3 * B, B, .8 * B), t.fillRect(K, ie - .7 * B, .8 * B, B), t.fillStyle = "rgba(255,209,102,0.4)", t.fillRect(K - .2 * B, ie + .1 * B, .6 * B, .5 * B))
                        }
                    })(r, s, T);
                    let $ = "rgba(4,9,18,0.85)";
                    if (Ae(85, 80)) {
                        r.fillStyle = $;
                        for (let t = 0; t < 9; t++) ar(r, (26 * s + 46 * t + t * t * 7) % (L + 360) - 180, O(85) + 12 * Math.sin(2 * s + t) + t % 3 * 14, 8, 1)
                    }
                    if (Ae(800, 120))
                        for (let t = 0; t < 22; t++) {
                            let q = .12 * L + .034 * L * t,
                                N = O(800) + 22 * Math.sin(.7 * s + .55 * t),
                                ee = .25 + .2 * Math.sin(3 * s + t);
                            r.fillStyle = `rgba(77,227,255,${Math.max(.06,ee)})`, r.beginPath(), r.arc(q, N, 2.2, 0, 7), r.fill()
                        }
                    if (Ae(980, 80))
                        for (let t = 0; t < 6; t++) {
                            let q = (14 * s + 110 * t) % (L + 200) - 100,
                                N = O(980) + 20 * Math.sin(s + 2 * t) + 8 * t;
                            r.fillStyle = $, ar(r, q, N, 5, -1), r.fillStyle = `rgba(232,241,255,${.25+.25*Math.sin(5*s+t)})`, r.fillRect(q - 1, N - 1, 2, 2)
                        }
                    if (Ae(3800, 160)) {
                        let t = .5 * L,
                            q = O(3800);
                        r.fillStyle = "rgba(4,9,18,0.9)", r.save(), r.translate(t, q), r.rotate(.06), r.fillRect(-110, -8, 140, 22), r.beginPath(), r.moveTo(-110, -8), r.lineTo(-132, 14), r.lineTo(-110, 14), r.closePath(), r.fill();
                        for (let N = 0; N < 3; N++) r.fillRect(-92 + 34 * N, -22, 8, 14);
                        r.fillRect(58, -4, 60, 18), r.restore()
                    }
                    if (Ae(4400, 80))
                        for (let t = 0; t < 8; t++) {
                            let q = (.13 * t + .05) * L + 14 * Math.sin(.8 * s + 2 * t),
                                N = O(4400) + 18 * Math.sin(1.3 * s + t) + t % 3 * 10;
                            r.fillStyle = `rgba(255,93,143,${.15+.2*Math.sin(4*s+3*t)})`, r.fillRect(q, N, 2, 2)
                        }
                    for (let t of (r.fillStyle = "rgba(4,9,18,0.7)", ir)) {
                        t.x += t.sp * T, t.sp > 0 && t.x > L + 60 && (t.x = -60, t.dOff = A(-200, 200)), t.sp < 0 && t.x < -60 && (t.x = L + 60, t.dOff = A(-200, 200));
                        let q = O(J + t.dOff) + 10 * Math.sin(s + t.ph);
                        J + t.dOff > 20 && ar(r, t.x, q, t.s, Math.sign(t.sp))
                    }
                })(d, f, I.reducedMotion ? 0 : p)
            })(i, l), (function(f, p) {
                x.clearRect(0, 0, L, m);
                let b = (J - At) * 2;
                for (let v of It) v.y -= b * v.par - 12 * p, v.x += 13.2 * Math.sin(.5 * f + v.ph) * p, v.y > m + 12 && (v.y -= m + 24), v.y < -12 && (v.y += m + 24), v.x > L + 12 && (v.x = -12), v.x < -12 && (v.x = L + 12), x.fillStyle = `rgba(${C.snow[1]},${v.a})`, x.fillRect(v.x, v.y, v.r, v.r);
                if (Ft) {
                    let v = U() + Ue,
                        o = O(_e),
                        g = x.createRadialGradient(v, o - 32, 6, v, o - 32, 80);
                    if (g.addColorStop(0, "rgba(77,227,255,.14)"), g.addColorStop(1, "rgba(77,227,255,0)"), x.fillStyle = g, x.beginPath(), x.arc(v, o - 32, 80, 0, 7), x.fill(), gr === "schooler" && Mr.complete) {
                        let _ = [
                            [-64, -26],
                            [-88, 10],
                            [64, -18],
                            [88, 18],
                            [-40, 34],
                            [44, 38]
                        ];
                        for (let r = 0; r < _.length; r++) {
                            let s = v + _[r][0],
                                T = o + _[r][1] + 6 * Math.sin(4 * f + r),
                                $ = _[r][0] > 0 ? -1 : 1;
                            x.save(), x.translate(s, T), x.scale($, 1), x.drawImage(Mr, -16, -16, 32, 32), x.restore()
                        }
                    }
                }
                if (Ye) {
                    let v, o;
                    nt === "follow" && Ft ? (v = U() + Ue, o = O(_e)) : vt ? (v = vt.x, o = O(vt.d)) : (v = U(), o = m / 2), (function(g, _, r, s) {
                        if (!Ye || !W && !rr.complete) return;
                        let T = nt === "hold" ? .62 : 1;
                        for (let $ of Ye) {
                            let t = $.rad * T * (1 + 7 * We),
                                q = r + Math.cos($.ang + _ * $.w) * t * 1.12,
                                N = s + Math.sin($.ang + _ * $.w) * t * .62 + 4 * Math.sin(2.2 * _ + $.ph),
                                ee = -Math.sin($.ang + _ * $.w) * $.w > 0 ? 1 : -1;
                            if (g.globalAlpha = Math.max(0, .92 - 1.15 * We), g.save(), g.translate(q, N), W) {
                                let K = .8 * $.s,
                                    B = .7 + .3 * Math.sin(5 * _ + $.ph);
                                g.fillStyle = `rgba(255,209,102,${B})`, g.fillRect(-K / 2, -1.5, K, 3), g.fillRect(-1.5, -K / 2, 3, K), g.fillStyle = `rgba(255,233,168,${B})`, g.fillRect(-2, -2, 4, 4)
                            } else g.scale(ee, 1), g.drawImage(rr, -$.s / 2, -$.s / 2, $.s, $.s);
                            g.restore()
                        }
                        g.globalAlpha = 1
                    })(x, f, v, o)
                }
                for (let v = st.length - 1; v >= 0; v--) {
                    let o = st[v];
                    o.d -= o.vd * p * (W ? .45 : 1), o.life -= p;
                    let g = O(o.d);
                    if (o.life <= 0 || g < -30 || g > m + 60) {
                        st.splice(v, 1);
                        continue
                    }
                    let _ = o.x + 3 * Math.sin(3 * f + o.wob),
                        r = Math.min(.7, .5 * o.life);
                    if (W)
                        if (x.fillStyle = `rgba(${o.col},${r})`, o.r > 2.6) {
                            let s = 1.6 * o.r;
                            x.fillRect(_ - s / 2, g - 1, s, 2), x.fillRect(_ - 1, g - s / 2, 2, s), x.fillRect(_ - 1.5, g - 1.5, 3, 3)
                        } else x.fillRect(_ - o.r / 2, g - o.r / 2, o.r, o.r);
                    else x.strokeStyle = `rgba(${o.col},${r})`, x.lineWidth = 1.2, x.beginPath(), x.arc(_, g, o.r, 0, 7), x.stroke()
                }
                for (let v = qt.length - 1; v >= 0; v--) {
                    let o = qt[v];
                    o.t += p;
                    let g = o.t / o.life;
                    if (g >= 1) {
                        qt.splice(v, 1);
                        continue
                    }
                    o.vx *= 1 - 1.6 * p, o.vd *= 1 - 1.6 * p, o.x += o.vx * p, o.d += o.vd * p;
                    let _ = O(o.d),
                        r = o.r * (.4 + g);
                    x.globalAlpha = .55 * (1 - g);
                    let s = x.createRadialGradient(o.x, _, 0, o.x, _, r);
                    s.addColorStop(0, "rgba(60,4,14,.95)"), s.addColorStop(1, "rgba(20,0,6,0)"), x.fillStyle = s, x.beginPath(), x.arc(o.x, _, r, 0, 7), x.fill()
                }
                x.globalAlpha = 1;
                for (let v = ke.length - 1; v >= 0; v--) {
                    let o = ke[v];
                    if (o.t += p, o.t > o.life) {
                        ke.splice(v, 1);
                        continue
                    }
                    o.x += o.vx * p, o.d += o.vd * p, o.vx *= 1 - 2.4 * p, o.vd *= 1 - 2.4 * p, o.vd += (o.grav ? 26 : -8) * p, x.globalAlpha = 1 - o.t / o.life, x.fillStyle = o.color, x.fillRect(o.x - o.r / 2, O(o.d) - o.r / 2, o.r, o.r)
                }
                x.globalAlpha = 1, (function() {
                    if (document.body.classList.contains("bg-art")) return;
                    let v = J - m / 4,
                        o = J + m / 4,
                        g = L - 14;
                    x.strokeStyle = "rgba(125,147,184,.55)", x.lineWidth = 2, x.font = "13px " + hr, x.textAlign = "right";
                    let _ = Math.max(0, O(0));
                    _ < m && (x.beginPath(), x.moveTo(g, _), x.lineTo(g, m), x.stroke());
                    let r = O(de > 0 ? Ge : -100);
                    for (let s = Math.max(0, 10 * Math.floor(v / 10)); s <= o; s += 10) {
                        let T = O(s);
                        if (T < -4 || T > m + 4) continue;
                        let $ = s % 100 == 0 ? 16 : s % 50 == 0 ? 10 : 5;
                        x.beginPath(), x.moveTo(g - $, T), x.lineTo(g, T), x.stroke(), s % 100 != 0 || de > 0 && 14 > Math.abs(T - r) || (x.fillStyle = "rgba(125,147,184,.95)", x.fillText(s === 0 ? "0" + D.unit : "-" + s.toLocaleString() + D.unit, g - $ - 5, T + 4))
                    }
                    r > -20 && r < m + 20 && de > 0 && (x.fillStyle = "#ff5d8f", x.beginPath(), x.moveTo(g + 4, r), x.lineTo(g + 12, r - 5), x.lineTo(g + 12, r + 5), x.closePath(), x.fill(), x.strokeStyle = "rgba(255,93,143,.85)", x.beginPath(), x.moveTo(g - 20, r), x.lineTo(g + 4, r), x.stroke(), x.font = "12px " + hr, x.fillText("YOU", g - 24, r + 4))
                })()
            })(i, l), (function(f, p) {
                let b;
                if (Ee && !Ee.isConnected && yt(), He) b = {
                    x: He.x + 44 * Math.cos(1.5 * f) * (1 + 3.5 * We),
                    y: O(He.d) + 24 * Math.sin(1.5 * f) * (1 + 3.5 * We),
                    rot: 18 * Math.sin(1.5 * f)
                };
                else if (Ee) {
                    let _ = Ee.getBoundingClientRect();
                    b = {
                        x: _.left - n.getBoundingClientRect().left + _.width / 2,
                        y: _.top - n.getBoundingClientRect().top + _.height / 2,
                        rot: 0
                    }, se.classList.add("perched")
                } else b = V === "intro" ? {
                    x: .72 * L,
                    y: O(0) + 105,
                    rot: 0
                } : V === "plunge" ? {
                    x: Math.min(U() + 95, L - 44),
                    y: O(_e) - 14,
                    rot: 24
                } : V === "landed" ? {
                    x: .16 * L,
                    y: .28 * m,
                    rot: -8
                } : V === "round" ? {
                    x: 48,
                    y: m - 168,
                    rot: 0
                } : V === "finale" ? {
                    x: .82 * L,
                    y: .16 * m,
                    rot: -6
                } : {
                    x: .72 * L,
                    y: .4 * m,
                    rot: 6
                };
                let v = 1 - Math.exp((He ? -4.6 : Ee ? -3.4 : -2.6) * p);
                Ne += (b.x - Ne) * v, je += (b.y - je) * v, nr += (b.rot - nr) * v;
                let o = Math.sin(1.7 * f) * (Ee ? 3 : 6),
                    g = se.offsetWidth / 2;
                se.style.transform = `translate3d(${Ne-g}px,${je-g+o}px,0) rotate(${nr+Math.sin(1.1*f)*(Ee?1.5:4)}deg)`, !I.reducedMotion && f - Sr > 2.2 + Math.random() && (Sr = f, Fe(Ne + 20, je + o - 8, 1.5 + 2 * Math.random())), !I.reducedMotion && bt && f - Lr > .55 && ke.length < 200 && (Lr = f, ke.push({
                    x: Ne + A(-10, 10),
                    d: kt(je + o + A(-4, 12)),
                    vx: A(-10, 10),
                    vd: A(-14, 6) / 2,
                    r: 1.2 + 1.6 * Math.random(),
                    life: .6 + .5 * Math.random(),
                    t: 0,
                    color: window.__dsRarGold || (.5 > Math.random() ? "#ffd166" : "#ffe9a8")
                }))
            })(i, l)
        }, () => Ve.length > 0 || V === "plunge" || V === "descend" || Math.abs(pe - gt) > .1), {
            previewMascot(e, l) {
                ft.preview(e, l), se.classList.toggle("gold", l ?? bt)
            },
            intro() {
                Xt(), I.invalidate(), ae.querySelectorAll(".ds-landed,.ds-card,.ds-tierline,.ds-chip").forEach(e => e.remove()), fe = null, me = null, ae.classList.remove("ds-reveal"), Tt.classList.remove("on"), Ve.length = 0, Ye = null, nt = null, We = 0, vt = null, He = null, yt(), yr(), Ge = 0, de = 0, ce = 0, Pt = 0, lt.textContent = "0", V = "intro", pe = -45, Ie()
            },
            finale() {
                I.invalidate(), ft.setGold(bt), ae.querySelectorAll(".ds-landed,.ds-card,.ds-tierline,.ds-chip").forEach(l => l.remove()), fe = null, me = null, ae.classList.remove("ds-reveal"), Tt.classList.remove("on"), Ye = null, nt = null, We = 0, vt = null, He = null, yt(), V = "finale", Ve.length = 0;
                let e = pe;
                Ht(Math.min(9e3, Math.max(2500, 3 * e)), Te, l => {
                    pe = te(e, -45, l)
                }), he.event("surface"), Ie()
            },
            descendToRound(e, l, i = 2200) {
                I.invalidate(), Yt(), ae.classList.remove("ds-reveal"), yt(), He = null, ae.querySelectorAll(".ds-landed").forEach(h => {
                    h.style.transition = "opacity .6s", h.style.opacity = "0", setTimeout(() => h.remove(), 650)
                }), br(e, l, Re = Ge, .45), V = "descend", Nt(), Ie();
                let u = pe;
                Ht(i, re, h => {
                    pe = te(u, Re + ye(), h)
                }, () => {
                    V = "round", Ie()
                })
            },
            restore(e, l, i) {
                Xt(), I.invalidate(), ae.querySelectorAll(".ds-landed,.ds-card,.ds-tierline").forEach(h => h.remove()), fe = null, me = null, de = i.length, yt(), i.some(h => h.tier === "krillion") ? Qt(!0) : yr();
                let u = i.reduce((h, k) => h + k.points, 0);
                ce = Ge = 10 * u, Pt = u, lt.textContent = String(u), Re = Ge, e < S() && l && br(e, l, Re), Vt(Re + ye()), V = "round", Ie()
            },
            plunge(e, l) {
                I.invalidate(), e.tier !== null && (function(i) {
                    let u = window.__dsExtra || [],
                        h = [...$e.TIER_IDS, ...u.map((p, b) => "__x" + b)],
                        k = p => p.startsWith("__x") ? u[p.slice(3)] : { ...$e.TIERS[p],
                            ...window.__dsTierSet && window.__dsTierSet[p] || {}
                        },
                        f = [];
                    h.forEach(p => {
                        let b = f.find(v => k(v[0]).score === k(p).score);
                        b ? b.push(p) : f.push([p])
                    }), f.sort((p, b) => k(p[0]).score - k(b[0]).score);
                    for (let p of (Yt(!0), fe = [], f)) {
                        let b = p[0],
                            v = b.startsWith("__x") ? u[b.slice(3)] : null;
                        if (b === "tooclever" && p.length === 1 && !M.tooclever) continue;
                        let o = k(b),
                            g = i + 10 * o.score,
                            _ = document.createElement("div");
                        _.className = "ds-tierline", _.style.top = 2 * g + "px", _.style.setProperty("--tc", v ? v.color : window.__dsTierColor && window.__dsTierColor[b] || `var(--tier-${b})`), _.innerHTML = (() => {
                            let s = p.find($ => $.startsWith("__x") && u[$.slice(3)].id === window.__dsHit) || b,
                                T = s.startsWith("__x") ? u[s.slice(3)] : null;
                            return T && _.style.setProperty("--tc", T.color), `<div class="tag"${T?` style="color:${T.color}"`:""}><img src="${T?T.sprite:(0,Me.seasonalKrillSprite)(`/tiers/${s==="tooclever"?"krillion":s}.png`)}" alt=""${T?` style="filter:${T.filter}"`:""}>${k(s).name.toUpperCase()} &middot; ${o.score}</div>`
                        })(), _.style.opacity = "0", ae.appendChild(_);
                        let r = 90 * fe.length;
                        requestAnimationFrame(() => {
                            _.style.transition = "opacity .55s ease-out " + r + "ms", _.style.opacity = "1"
                        }), fe.push({
                            d: g,
                            el: _,
                            tier: b,
                            passed: !1
                        })
                    }
                })(Re), (function(i, u) {
                    V = "plunge", ae.classList.add("ds-reveal");
                    let h = Re,
                        k = i.tier ?? "miss";
                    if (gr = k, me) {
                        let r = me;
                        De(U(), O(h + 60), "#4de3ff", 12, .6), r.classList.add("gone"), setTimeout(() => r.remove(), 650), me = null
                    }
                    if (!i.tier) {
                        let r = h + 40;
                        Ot(), Nt(), he.event("miss"), it("rgba(61,79,110,.5)", 1, 200), $t("sad", 2600), Xe(() => {
                            Zt(i, r), Ge = h, de++, pe = r + 30, ce = h, at(i.newScore, !1), V = "landed", Ie(), Xe(() => ae.classList.remove("ds-reveal"), 900), u()
                        }, 900);
                        return
                    }
                    let f = $e.TIERS[i.tier],
                        p = Ir[i.tier],
                        b = h + 10 * (i.points ?? f.score),
                        v = i.answerText.toUpperCase(),
                        o = document.createElement("div");
                    o.className = "ds-chip ds-px", o.style.setProperty("--cc", `var(--tier-${i.tier})`), o.textContent = `\u201C${v}\u201D`, ae.appendChild(o);
                    let g = h + 90,
                        _ = ce;
                    switch (_e = g, Ft = !0, he.event("sink"), k) {
                        case "plankton":
                            $t("sad", p.dur + 800);
                            break;
                        case "tooclever":
                            it("rgba(255,159,67,.7)", 3, 130), Ot(), $t("faint", 2400), (function(s) {
                                let T = L < 700 ? 8 : 11;
                                for (let $ = 0; $ < T; $++) {
                                    let t;
                                    if (W)(t = document.createElement("span")).className = "ds-swarm-fish ds-swarm-ticket";
                                    else {
                                        let P = document.createElement("img");
                                        P.src = "/tiers/schooler.png", P.alt = "", P.className = "ds-swarm-fish", t = P
                                    }
                                    tt.appendChild(t);
                                    let q = $ % 2 == 0,
                                        N = q ? -70 : L + 70,
                                        ee = q ? L + 70 : -70,
                                        K = .42 * m + A(-130, 130),
                                        B = 110 * $,
                                        oe = A(1300, 2e3);
                                    t.animate([{
                                        transform: `translate(${N}px,${K}px) scaleX(${q?1:-1})`
                                    }, {
                                        transform: `translate(${(N+ee)/2}px,${.42*m+A(-30,30)}px) scaleX(${q?1:-1}) rotate(${A(-14,14)}deg)`,
                                        offset: .5
                                    }, {
                                        transform: `translate(${ee}px,${K+A(-60,60)}px) scaleX(${q?1:-1})`
                                    }], {
                                        duration: oe,
                                        delay: B,
                                        easing: "cubic-bezier(.45,.05,.55,.95)",
                                        fill: "both"
                                    }), setTimeout(() => t.remove(), Math.min(B + oe + 100, s + 1400))
                                }
                            })(p.dur);
                            break;
                        case "rare":
                            it("rgba(255,82,82,.4)", 1, 220), tr(U(), O(g), 10);
                            break;
                        case "deepcut":
                            Jt(U(), O(g)), Tt.classList.add("on");
                            break;
                        case "krillion":
                            it(window.__dsGlow || "rgba(255,209,102,.45)", 1, 180), o.classList.add("gold"), nt = "follow", We = 0, Ye = [];
                            let r = L < 700 ? 14 : 20;
                            for (let s = 0; s < r; s++) Ye.push({
                                ang: Math.random() * Math.PI * 2,
                                rad: 30 + 48 * Math.random(),
                                w: (.7 + 1.5 * Math.random()) * (.5 > Math.random() ? -1 : 1),
                                ph: 9 * Math.random(),
                                s: 15 + 13 * Math.random()
                            })
                    }
                    Ht(p.dur, p.ease, r => {
                        _e = te(g, b, r);
                        let s = 0;
                        k === "plankton" ? s = .55 * (Ue = 36 * Math.sin(7 * r) * (1 - .25 * r)) : k === "tooclever" ? (Ue = 7 * Math.sin(42 * r) + A(-2, 2), s = A(-3, 3)) : s = k === "krillion" ? .5 * (Ue = Math.sin(24 * r) * (1 - r) * 26) : .4 * (Ue = Math.sin(16 * r) * (1 - r) * 14), o.style.transform = `translate3d(calc(-50% + ${Ue}px),${2*_e}px,0) rotate(${s}deg)`, pe = _e + 30, k !== "krillion" && (ce = te(_, b, r));
                        let T = U() + Ue,
                            $ = O(_e);
                        if (k === "plankton" ? .25 > Math.random() && er(T + A(-30, 30), $) : k === "rare" ? .09 > Math.random() && tr(T + A(-20, 20), $ - 10, 3) : k === "krillion" ? .5 > Math.random() && Fe(T + A(-30, 30), $, 1.5 + 2 * Math.random()) : k === "deepcut" ? (Jt(T, $), .3 > Math.random() && Fe(T + A(-20, 20), $, 1 + 2 * Math.random())) : .6 > Math.random() && Fe(T + A(-34, 34), $ + A(-8, 4), 1.5 + 2.5 * Math.random()), fe)
                            for (let t of fe) !t.passed && _e > t.d - 4 && (t.passed = !0, t.el.classList.add("passed"), he.event("tierline"), t.tier !== i.tier && De(U(), O(t.d), St[t.tier], 7, .5))
                    }, () => {
                        Ft = !1, o.remove(), (function(r, s, T) {
                            V = "landed";
                            let $ = r.tier;
                            he.event($ === "krillion" ? "krillion" : $ === "plankton" || $ === "tooclever" ? "land_small" : "land_big");
                            let t = Zt(r, s);
                            Ge = s, de++, pe = s + 30;
                            let q = U(),
                                N = O(s),
                                ee = St[$];
                            switch ($) {
                                case "plankton":
                                    De(q, N, "#8fa3c4", 8, .4), ce = s, at(r.newScore, !1);
                                    break;
                                case "tooclever":
                                    it("rgba(255,159,67,.6)", 2, 130), Ot(), De(q, N, ee, 18, .7), ce = s, at(r.newScore, !1);
                                    break;
                                case "schooler":
                                    De(q, N, ee, 22, .8), ce = s, at(r.newScore, !1);
                                    break;
                                case "rare":
                                    tr(q, N, 22), De(q, N, ee, 26, .9), Ot(), it("rgba(255,82,82,.45)", 1, 240), ce = s, at(r.newScore, !1);
                                    break;
                                case "deepcut":
                                    Jt(q, N, 200), De(q, N, ee, 18, .7), ce = s, at(r.newScore, !1), Xe(() => Tt.classList.remove("on"), 2300);
                                    break;
                                case "krillion":
                                    nt = "hold", vt = {
                                        x: q,
                                        d: s
                                    }, t.classList.add("perched"), it(window.__dsGlow || "rgba(255,209,102,.35)", 1, 220), $t("celebrate", 1250), He = {
                                        x: q,
                                        d: s
                                    }, Xe(() => {
                                        Qt(), Ht(1500, Te, K => {
                                            We = K
                                        }, () => {
                                            Ye = null, nt = null, We = 0
                                        }), at(r.newScore, !0), Xe(() => {
                                            let K, B, oe;
                                            return K = ce, B = 0, oe = setInterval(() => {
                                                ce = Math.round(K + (s - K) * (1 - Math.pow(1 - ++B / 8, 2))), Et.classList.remove("crank"), Et.offsetWidth, Et.classList.add("crank"), B >= 8 && (clearInterval(oe), ce = s)
                                            }, 110), void Dt.push(oe)
                                        }, 350), Xe(() => {
                                            He = null, V === "landed" && (Ee = t.querySelector(".icon"))
                                        }, 900)
                                    }, 1e3)
                            }
                            Ie(), Yt(), ae.classList.remove("ds-reveal"), T()
                        })(i, b, u)
                    })
                })(e, l)
            },
            showLanded(e, l) {
                I.invalidate();
                let i = e.tier ? Re + 10 * e.points : Re + 40;
                me ?.remove(), me = null;
                let u = Zt(e, i);
                e.tier === "krillion" ? (Qt(!0), u.classList.add("perched"), Ee = u.querySelector(".icon")) : yt(), Ge = e.tier ? i : Re, de++, ce = Ge, Pt = e.newScore, lt.textContent = String(e.newScore), Vt(i + 30), V = "landed", Ie(), l && requestAnimationFrame(() => l())
            },
            setUrgency(e) {
                if (n.style.setProperty("--ds-urgency", e.toFixed(3)), or.classList.toggle("danger", e > .8), e > .8 && e < 1) {
                    let l = Math.ceil((1 - e) * 15);
                    l !== Kt && (Kt = l, he.event("tick"))
                } else Kt = -1
            },
            typeFx(e, l) {
                I.invalidate(), Fe(e + A(-3, 3), l + A(4, 12), 1 + 2 * Math.random()), .3 > Math.random() && Fe(e + A(-8, 8), l + A(2, 10), 1 + 1.6 * Math.random())
            },
            submitFx(e) {
                I.invalidate(), Nt(), he.event("submit");
                let l = n.getBoundingClientRect().left,
                    i = n.getBoundingClientRect().top;
                for (let u = 0; u < 12; u++) Fe(e.left - l + A(0, e.width), e.top - i + A(0, e.height), 2 + 3 * Math.random());
                or.classList.remove("danger"), n.style.setProperty("--ds-urgency", "0")
            },
            rejectFx() {
                I.invalidate(), Nt(), he.event("reject"), er(U() + A(-40, 40), m - 120), er(U() + A(-40, 40), m - 130)
            },
            destroy() {
                Ut = !0, ft.destroy(), I.destroy(), Z(), Or(), removeEventListener("resize", Wt), ur.disconnect(), n.removeEventListener("pointermove", Rr), Nr(), mt.removeEventListener("click", mr), qr(), he.release(), Dt.forEach(e => {
                    clearTimeout(e), clearInterval(e)
                }), Dt = [], Ve.length = 0, n.innerHTML = ""
            }
        }
    }, "outcomeToPlunge", 0, function(n, c, S) {
        return {
            answerText: n.answer ?? n.rawAnswer ?? "",
            tier: n.tier,
            points: n.score,
            newScore: c,
            sub: Le(n, S)
        }
    }, "outcomeToRestored", 0, function(n, c) {
        return {
            answerText: n.answer ?? n.rawAnswer ?? "",
            tier: n.tier,
            points: n.score,
            sub: Le(n, c)
        }
    }], 48992)
})(Er);
var Kr = jt.createDescentEngine,
    Vr = jt.OCEAN_THEME,
    Ur = jt.getDescentAudio;
export {
    Kr as a, Vr as b, Ur as c, Xr as d
};