// Static stand-in for the Krillion game server, for hosting on GitHub Pages.
// Answers the app's /api/... requests in the browser from /prompts.json.
// Each daily dive is 7 random prompts; finishing one makes the next request a new dive.
(function () {
  "use strict";
  var realFetch = window.fetch.bind(window);
  // Multiplayer runs on the Cloudflare Worker; everything else is answered in the browser.
  var PARTY_SERVER = "https://krillion.veryamgryboi.workers.dev";
  var STATE_KEY = "krillionStatic.state";
  var dataP = null;

  function load() {
    if (!dataP) {
      dataP = realFetch("/prompts.json").then(function (r) { return r.json(); }).then(function (d) {
        var byId = {};
        d.prompts.forEach(function (p) {
          var lookup = {}, items = [];
          p.answers.forEach(function (a) {
            var item = { answer: a[0][0], tier: a[1], score: a[2] };
            items.push(item);
            a[0].forEach(function (n) {
              var k = norm(n);
              if (!(k in lookup)) lookup[k] = item;
              if (k.slice(-1) !== "s" && !((k + "s") in lookup)) lookup[k + "s"] = item;
            });
          });
          byId[p.id] = { id: p.id, text: p.text, lookup: lookup, items: items };
        });
        return { list: d.prompts.map(function (p) { return p.id; }), byId: byId };
      });
    }
    return dataP;
  }

  function norm(s) {
    s = String(s || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();
    s = s.replace(/[^a-z0-9 ]+/g, " ").trim().replace(/^(the|a|an) /, "");
    return s.replace(/\s+/g, " ").trim();
  }

  function similarity(a, b) {
    var m = a.length, n = b.length;
    if (!m || !n) return 0;
    var prev = [], cur = [], i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur = [i];
      for (j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return 1 - prev[n] / Math.max(m, n);
  }

  function check(db, pid, answer) {
    var p = db.byId[pid];
    if (!p) return { score: 0 };
    var k = norm(answer);
    var hit = p.lookup[k];
    if (hit) return Object.assign({}, hit);
    if (k.length >= 4) {
      var best = null, bestS = 0.8;
      Object.keys(p.lookup).forEach(function (c) {
        var s = similarity(k, c);
        if (s > bestS) { bestS = s; best = c; }
      });
      if (best) return { score: 0, suggest: p.lookup[best].answer };
    }
    return { score: 0 };
  }

  function getState() {
    try { return JSON.parse(localStorage.getItem(STATE_KEY)) || {}; } catch (e) { return {}; }
  }
  function setState(s) {
    try { localStorage.setItem(STATE_KEY, JSON.stringify(s)); } catch (e) {}
  }

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function today(db) {
    var s = getState();
    s.dives = s.dives || {};
    s.finished = s.finished || [];
    if (!s.current || s.finished.indexOf(s.current) >= 0 || !s.dives[s.current]) {
      var ids = [];
      while (ids.length < Math.min(7, db.list.length)) {
        if (!s.deck || !s.deck.length) s.deck = shuffle(db.list.slice());
        var id = s.deck.pop();
        if (ids.indexOf(id) < 0 && db.byId[id]) ids.push(id);
      }
      var n = Object.keys(s.dives).length;
      var start = s.start || new Date().toISOString().slice(0, 10);
      s.start = start;
      var d = new Date(start + "T12:00:00Z");
      d.setUTCDate(d.getUTCDate() + n);
      s.current = d.toISOString().slice(0, 10);
      s.dives[s.current] = ids;
      setState(s);
    }
    return { date: s.current, number: Object.keys(s.dives).length, ids: s.dives[s.current] };
  }

  function json(obj, status) {
    return new Response(JSON.stringify(obj), {
      status: status || 200,
      headers: { "content-type": "application/json" }
    });
  }

  async function api(url, init) {
    var db = await load();
    var path = url.pathname, q = url.searchParams;
    var method = (init && init.method || "GET").toUpperCase();
    var body = {};
    if (init && init.body) { try { body = JSON.parse(init.body); } catch (e) {} }

    if (path === "/api/today") {
      var t = today(db);
      return json({
        date: t.date, dayNumber: t.number, latest: true,
        resetsAt: new Date(Date.now() + 3000).toISOString(),
        prompts: t.ids.map(function (id) { return { id: id, text: db.byId[id].text }; })
      });
    }
    if (path === "/api/check") return json(check(db, q.get("p"), q.get("a")));
    if (path === "/api/reveal") {
      var p = db.byId[q.get("p")];
      var items = p ? p.items.slice() : [];
      var counts = { all: items.length };
      items.forEach(function (i) { counts[i.tier] = (counts[i.tier] || 0) + 1; });
      if (q.get("tier")) items = items.filter(function (i) { return i.tier === q.get("tier"); });
      if (q.get("q")) items = items.filter(function (i) { return norm(i.answer).indexOf(norm(q.get("q"))) >= 0; });
      items.sort(function (a, b) { return b.score - a.score || a.answer.localeCompare(b.answer); });
      var off = Number(q.get("offset") || 0);
      return json({ counts: counts, items: items.slice(off, off + 50), total: items.length });
    }
    if (path === "/api/finish" && method === "POST") {
      var s = getState(), ids = (s.dives || {})[body.date] || [], points = 0;
      (body.answers || []).forEach(function (a, i) { if (a && ids[i]) points += check(db, ids[i], a).score || 0; });
      s.finished = (s.finished || []).concat([body.date]);
      setState(s);
      var hist = new Array(71).fill(0);
      hist[Math.min(70, Math.round(points / 700 * 70))] = 1;
      return json({ rounds: ids.map(function () { return {}; }), run: "local", points: points, hist: hist, players: 1, better: null });
    }
    if (path === "/api/archive") return json({ dates: [today(db).date] });
    var defaults = {
      "/api/config": {}, "/api/streak": { best: 0 }, "/api/announce": { text: "" },
      "/api/community": { dives: [] }, "/api/mydives": { dives: [] }, "/api/dives/plays": {}
    };
    if (path in defaults) return json(defaults[path]);
    if (method === "POST") return json({ ok: true });
    return json({ error: "Not available in this demo." }, 404);
  }

  window.fetch = function (input, init) {
    try {
      var url = new URL(typeof input === "string" ? input : input.url, location.href);
      if (url.origin === location.origin && url.pathname.indexOf("/api/party/") === 0) {
        return realFetch(PARTY_SERVER + url.pathname + url.search, init);
      }
      if (url.origin === location.origin && url.pathname.indexOf("/api/") === 0) return api(url, init);
    } catch (e) {}
    return realFetch(input, init);
  };

  // The game opens its multiplayer socket on its own host; send it to the Worker instead.
  var RealWebSocket = window.WebSocket;
  function PartySocket(u, protocols) {
    try {
      var url = new URL(u, location.href);
      if (url.host === location.host && url.pathname === "/api/party/ws") {
        u = PARTY_SERVER.replace(/^http/, "ws") + url.pathname + url.search;
      }
    } catch (e) {}
    return protocols === undefined ? new RealWebSocket(u) : new RealWebSocket(u, protocols);
  }
  PartySocket.prototype = RealWebSocket.prototype;
  ["CONNECTING", "OPEN", "CLOSING", "CLOSED"].forEach(function (k) { PartySocket[k] = RealWebSocket[k]; });
  window.WebSocket = PartySocket;

  if (navigator.sendBeacon) {
    var realBeacon = navigator.sendBeacon.bind(navigator);
    navigator.sendBeacon = function (url, data) {
      try { if (new URL(url, location.href).pathname.indexOf("/api/") === 0) return true; } catch (e) {}
      return realBeacon(url, data);
    };
  }
})();
