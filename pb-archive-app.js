(function() {
  "use strict";
  if (window.__pbArchiveLoaded) return;
  window.__pbArchiveLoaded = true;

  var CSS = ".pb-app{--pb-bg:#f7f3ec;--pb-card:#fff;--pb-ink:#1f1a14;--pb-muted:#5c5348;--pb-accent:#b85a12;--pb-line:rgba(31,26,20,.14);color:var(--pb-ink);font-family:\"Avenir Next\",\"Segoe UI\",\"Helvetica Neue\",sans-serif;background:radial-gradient(1200px 500px at 10% -10%,rgba(184,90,18,.10),transparent 60%),radial-gradient(900px 400px at 90% 0%,rgba(90,130,170,.08),transparent 55%),var(--pb-bg);padding:1.25rem 1rem 2.5rem;border-radius:18px;margin:0 auto;max-width:1200px;box-sizing:border-box}\n.pb-app *{box-sizing:border-box}\n.pb-eyebrow{margin:0;color:var(--pb-accent);text-transform:uppercase;letter-spacing:.12em;font-size:.75rem;font-weight:700}\n.pb-title{margin:.35rem 0 .4rem;font-size:clamp(1.6rem,3vw,2.2rem);line-height:1.15;color:var(--pb-ink)}\n.pb-sub{margin:0 0 1rem;color:var(--pb-muted)}\n.pb-form{display:flex;flex-wrap:wrap;gap:.65rem;align-items:center;margin:0 0 .75rem;position:sticky;top:0;z-index:5;padding:.75rem 0 .35rem;background:linear-gradient(to bottom,rgba(247,243,236,.97),rgba(247,243,236,.9))}\n.pb-form input[type=search]{flex:1 1 12rem;min-width:8rem}\n.pb-form select,.pb-photos{flex:0 0 auto}\n@media(max-width:720px){.pb-form input[type=search]{flex:1 1 calc(100% - 6.5rem);min-width:0}.pb-form select{flex:1 1 100%}}\n.pb-form button.pb-reset{background:#fff;color:var(--pb-ink);border:1px solid var(--pb-line)}\n.pb-keywords{display:flex;flex-direction:column;gap:.55rem;margin:0 0 1rem}\n.pb-kw-list{display:flex;flex-wrap:wrap;gap:.35rem .15rem}\n.pb-cameras{display:flex;flex-wrap:wrap;align-items:baseline;gap:.15rem .45rem;margin-top:.15rem}\n.pb-cameras-label{color:var(--pb-ink);font-weight:700;font-size:.92rem;padding:.18rem .15rem .18rem 0}\n.pb-keywords button{border:0;background:transparent;color:var(--pb-accent);font:inherit;font-size:.92rem;font-weight:600;padding:.18rem .4rem;cursor:pointer;text-decoration:underline;text-underline-offset:.14em}\n.pb-keywords button.is-on{background:var(--pb-accent);color:#fffaf4;border-radius:999px;text-decoration:none;font-weight:700}\n.pb-form input[type=search],.pb-form select{border:1px solid var(--pb-line);border-radius:12px;background:#fff;color:var(--pb-ink);padding:.7rem .85rem;font:inherit}\n.pb-form button{border:0;border-radius:12px;background:var(--pb-accent);color:#fffaf4;font-weight:700;padding:.7rem 1rem;cursor:pointer}\n.pb-photos{display:flex;align-items:center;gap:.4rem;color:var(--pb-ink);white-space:nowrap}\n.pb-status{color:var(--pb-muted);min-height:1.4em}\n.pb-topbar{display:flex;flex-wrap:wrap;align-items:center;gap:.45rem .75rem;margin:0 0 .9rem}\n.pb-top-pages{display:inline-flex;align-items:center;gap:.55rem}\n.pb-top-pages button{border:0;border-radius:12px;background:var(--pb-accent);color:#fffaf4;font:inherit;font-weight:700;padding:.4rem .85rem;cursor:pointer}\n.pb-top-pages button:disabled{opacity:.45;cursor:default}\n.pb-page-top{font-weight:600;color:var(--pb-ink)}\n.pb-per-page{display:inline-flex;align-items:center;gap:.45rem;color:var(--pb-ink);font-weight:600;white-space:nowrap}\n.pb-per-page input{width:4.2rem;border:1px solid var(--pb-line);border-radius:12px;background:#fff;color:var(--pb-ink);padding:.35rem .55rem;font:inherit;font-weight:600}\n.pb-per-page button{border:0;border-radius:12px;background:var(--pb-accent);color:#fffaf4;font:inherit;font-weight:700;padding:.4rem .85rem;cursor:pointer}\n.pb-results{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:1.1rem;align-items:start}\n.pb-card{background:var(--pb-card);border:1px solid var(--pb-line);border-radius:18px;overflow:hidden;box-shadow:0 12px 28px rgba(31,26,20,.08);display:flex;flex-direction:column;min-height:100%}\n.pb-card img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;background:#e8e0d4}\n.pb-card-body{padding:.85rem .9rem 1rem;display:grid;gap:.45rem}\n.pb-date{display:inline-flex;width:fit-content;background:rgba(184,90,18,.12);color:#8a4208;border-radius:999px;padding:.2rem .65rem;font-size:.8rem;font-weight:700}\n.pb-card h2{margin:0;font-size:1.05rem;line-height:1.3}\n.pb-card h2 a{color:var(--pb-ink);text-decoration:none}\n.pb-card h2 a:hover{color:var(--pb-accent)}\n.pb-excerpt{margin:0;color:var(--pb-muted);font-size:.92rem;line-height:1.45}\n.pb-foot{display:flex;justify-content:space-between;gap:.5rem;align-items:center;color:var(--pb-muted);font-size:.8rem;margin-top:.25rem}\n.pb-foot a{color:var(--pb-accent);font-weight:600;text-decoration:none}\n.pb-empty{grid-column:1/-1;padding:1rem;border:1px dashed var(--pb-line);border-radius:14px;background:#efe8dc;color:var(--pb-muted)}\n.pb-pager{display:flex;justify-content:center;align-items:center;gap:1rem;margin-top:1.25rem}\n.pb-pager button{border:0;border-radius:12px;background:var(--pb-accent);color:#fffaf4;font-weight:700;padding:.65rem 1rem;cursor:pointer}\n.pb-pager button:disabled{opacity:.45;cursor:default}\n.pb-ph{aspect-ratio:4/3;display:grid;place-items:center;background:#efe8dc;color:var(--pb-muted);font-size:.9rem}\n.pb-text-slot{display:flex;flex-direction:column;gap:.42rem;padding:.85rem .9rem .45rem;min-height:16.5rem}\n.pb-text-slot .pb-excerpt{margin:0;color:var(--pb-ink);font-size:.98rem;line-height:1.5}\n.pb-card.pb-text .pb-foot{margin-top:auto;padding:.35rem .9rem 1rem}";
  var MOUNT_HTML = "<div id=\"pb-archive-app\" class=\"pb-app\">\n  <div class=\"pb-hero\">\n    <p class=\"pb-eyebrow\">PhotoBubba Event Archive</p>\n    <h1 class=\"pb-title\">Browse motorcycle events &amp; chaplain notes</h1>\n    <p class=\"pb-sub\">Search by name, place, year, or photos. Pick a keyword below.</p>\n  </div>\n  <form id=\"pb-form\" class=\"pb-form\">\n    <button type=\"button\" id=\"pb-reset\" class=\"pb-reset\">Reset</button>\n    <input id=\"pb-q\" type=\"search\" placeholder=\"Search names, places, clubs\u2026\" />\n    <select id=\"pb-year\"><option value=\"\">All years</option></select>\n    <label class=\"pb-photos\"><input id=\"pb-photos\" type=\"checkbox\" /> Photos only</label>\n    <button type=\"submit\">Search</button>\n  </form>\n  <div id=\"pb-keywords\" class=\"pb-keywords\"></div>\n  <div id=\"pb-topbar\" class=\"pb-topbar\">\n    <span id=\"pb-status\" class=\"pb-status\">Loading archive\u2026</span>\n    <span id=\"pb-top-pages\" class=\"pb-top-pages\" hidden>\n      <button type=\"button\" id=\"pb-prev-top\">Previous</button>\n      <span id=\"pb-page-top\"></span>\n      <button type=\"button\" id=\"pb-next-top\">Next</button>\n    </span>\n    <span id=\"pb-per-page\" class=\"pb-per-page\"><span>Posts per page:</span><input id=\"pb-page-size\" type=\"number\" min=\"1\" max=\"100\" step=\"1\" value=\"12\" inputmode=\"numeric\" /><button type=\"button\" id=\"pb-page-size-refresh\">Refresh</button></span>\n  </div>\n  <div id=\"pb-results\" class=\"pb-results\"></div>\n  <div id=\"pb-pager\" class=\"pb-pager\" hidden>\n    <button type=\"button\" id=\"pb-prev\">Previous</button>\n    <span id=\"pb-page-label\"></span>\n    <button type=\"button\" id=\"pb-next\">Next</button>\n  </div>\n</div>";
  var API = "https://public-api.wordpress.com/rest/v1.1/sites/3661809/posts";
  var CACHE_KEY = "pbArchivePostsV6";
  var PAGE_SIZE_KEY = "pbArchivePageSize";
  var INDEX_URL = "posts-index.json";

  var style = document.createElement("style");
  style.textContent = CSS + "body{background:#f7f3ec!important;color:#1f1a14!important;}";
  document.head.appendChild(style);

  var mount = document.getElementById("pb-archive-app");
  if (!mount) {
    mount = document.createElement("div");
    document.body.insertBefore(mount, document.body.firstChild);
  }
  if (!document.getElementById("pb-form")) {
    mount.outerHTML = MOUNT_HTML;
  }

  var state = {
    page: 1,
    q: "",
    year: "",
    keywordId: "",
    pendingKw: "",
    keywords: [],
    photosOnly: false,
    pageSize: 12,
    posts: [],
    filtered: []
  };

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function strip(html) {
    var d = document.createElement("div");
    d.innerHTML = html || "";
    return (d.textContent || "").replace(/\s+/g, " ").trim();
  }
  function fullDate(iso) {
    if (!iso) return "";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso).slice(0, 10);
    return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  }
  function names(obj) {
    var out = [];
    if (!obj || typeof obj !== "object") return out;
    Object.keys(obj).forEach(function (k) {
      var item = obj[k];
      if (item && item.name) out.push(item.name);
    });
    return out;
  }
  function hay(p) {
    return [p.title, p.excerpt, p.slug, (p.tags || []).join(" "), (p.categories || []).join(" ")]
      .join(" ")
      .toLowerCase();
  }
  function normText(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9']+/g, " ")
      .replace(/'s\b/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }
  function hasPhrase(text, phrase) {
    var n = normText(phrase);
    if (!n) return false;
    return (" " + text + " ").indexOf(" " + n + " ") !== -1;
  }
  function fileBase(url) {
    var clean = String(url || "").split("?")[0];
    var parts = clean.split("/");
    return (parts[parts.length - 1] || "").toLowerCase();
  }
  function keywordHit(p, kw) {
    var text = normText(hay(p));
    var pats = kw.patterns || [];
    for (var i = 0; i < pats.length; i++) if (hasPhrase(text, pats[i])) return true;
    if (kw.file && kw.file.length) {
      var file = fileBase(p.image);
      for (var j = 0; j < kw.file.length; j++) {
        try {
          if (new RegExp(kw.file[j], "i").test(file)) return true;
        } catch (e) {}
      }
    }
    return false;
  }
  function keepEnrichedFields(freshPosts, oldPosts) {
    var byId = {};
    (oldPosts || []).forEach(function (p) {
      if (p && p.id != null) byId[p.id] = p;
    });
    freshPosts.forEach(function (p) {
      var old = byId[p.id];
      if (!old) return;
      if (!p.image && old.image) p.image = old.image;
      if (!p.imageCount && old.imageCount) p.imageCount = old.imageCount;
      if (!p.hasPhoto && old.hasPhoto) p.hasPhoto = true;
      if (!p.text && old.text) p.text = old.text;
    });
  }
  function assignMissingKeywords(posts, keywords) {
    if (!keywords || !posts) return;
    for (var n = 0; n < posts.length; n++) {
      if (posts[n].kw) continue;
      var ids = [];
      for (var i = 0; i < keywords.length; i++) if (keywordHit(posts[n], keywords[i])) ids.push(i);
      posts[n].kw = ids;
    }
  }
  function normalize(raw) {
    var title = strip(raw.title);
    var excerpt = strip(raw.excerpt).slice(0, 280);
    var date = raw.date || "";
    var year = date ? Number(date.slice(0, 4)) : null;
    var featured = raw.featured_image || "";
    var imgCount = Number(raw.attachment_count || 0);
    var hasPhoto = !!(featured || imgCount > 0);
    return {
      id: raw.ID,
      title: title,
      excerpt: excerpt,
      url: String(raw.URL || "").replace("http://", "https://"),
      date: date,
      year: year,
      slug: raw.slug || "",
      tags: names(raw.tags),
      categories: names(raw.categories),
      image: featured,
      hasPhoto: hasPhoto,
      imageCount: imgCount
    };
  }

  function readCache() {
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || !parsed.posts || parsed.posts.length < 50) return null;
      if (!parsed.keywords || parsed.keywords.length < 20) return null;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function writeCache(pack) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(pack));
    } catch (e) {}
  }

  function showPosts(pack) {
    var posts = pack && pack.posts ? pack.posts : pack;
    if (pack && pack.keywords && pack.keywords.length) state.keywords = pack.keywords;
    state.posts = posts || [];
    fillMeta(state.posts);
    renderKeywords();
    applyPendingKeyword();
    applyFilters();
  }

  async function fetchSnapshot() {
    var res = await fetch(INDEX_URL);
    if (!res.ok) throw new Error("index HTTP " + res.status);
    var data = await res.json();
    if (!data || !data.posts || data.posts.length < 50) throw new Error("index empty");
    return data;
  }

  async function fetchAllFromApi(onProgress) {
    var posts = [];
    var page = 1;
    var found = null;
    var fields = "ID,date,title,URL,excerpt,slug,featured_image,categories,tags,attachment_count";
    while (true) {
      var url = API + "?number=100&page=" + page + "&status=publish&order_by=date&order=DESC&fields=" + fields;
      var res = await fetch(url);
      if (!res.ok) throw new Error("API HTTP " + res.status);
      var data = await res.json();
      if (found === null) found = data.found || 0;
      var batch = data.posts || [];
      if (!batch.length) break;
      for (var i = 0; i < batch.length; i++) posts.push(normalize(batch[i]));
      if (onProgress) onProgress(posts.length, found);
      if (posts.length >= found || page > 40) break;
      page += 1;
    }
    return {
      at: Date.now(),
      checkedAt: Date.now(),
      found: found || posts.length,
      newestId: posts.length ? posts[0].id : null,
      posts: posts
    };
  }

  async function wordpressChanged(pack) {
    var url = API + "?number=1&page=1&status=publish&order_by=date&order=DESC&fields=ID";
    var res = await fetch(url);
    if (!res.ok) return false;
    var data = await res.json();
    var newest = data.posts && data.posts[0];
    var newestId = newest ? newest.ID : null;
    var found = data.found || 0;
    return !(pack && pack.found === found && pack.newestId === newestId);
  }

  function fillMeta(posts) {
    var yearSet = {};
    posts.forEach(function (p) { if (p.year) yearSet[p.year] = true; });
    var years = Object.keys(yearSet).map(Number).sort(function (a, b) { return a - b; });
    $("pb-year").innerHTML =
      '<option value="">All years</option>' +
      years.slice().reverse().map(function (y) {
        return '<option value="' + y + '">' + y + "</option>";
      }).join("");
  }

  function renderKeywords() {
    var box = $("pb-keywords");
    if (!box) return;
    var kws = state.keywords || [];
    var words = [];
    var cameras = [];
    for (var i = 0; i < kws.length; i++) {
      if (kws[i].file && kws[i].file.length) cameras.push(i);
      else words.push(i);
    }
    var byLabel = function (a, b) {
      return String(kws[a].label).localeCompare(String(kws[b].label), undefined, {
        sensitivity: "base",
        numeric: true
      });
    };
    words.sort(byLabel);
    cameras.sort(byLabel);
    var html = '<div class="pb-kw-list"><button type="button" class="pb-kw" data-kw="">All</button>';
    for (var n = 0; n < words.length; n++) {
      var wi = words[n];
      html += '<button type="button" class="pb-kw" data-kw="' + wi + '">' + esc(kws[wi].label) + "</button>";
    }
    html += '</div><div class="pb-cameras"><span class="pb-cameras-label">Cameras:</span>';
    for (var c = 0; c < cameras.length; c++) {
      var ci = cameras[c];
      html += '<button type="button" class="pb-kw" data-kw="' + ci + '">' + esc(kws[ci].label) + "</button>";
    }
    html += "</div>";
    box.innerHTML = html;
    markKeywords();
  }

  function markKeywords() {
    var buttons = document.querySelectorAll("#pb-keywords .pb-kw");
    for (var i = 0; i < buttons.length; i++) {
      var id = buttons[i].getAttribute("data-kw");
      var on = id === "" ? state.keywordId === "" : Number(id) === state.keywordId;
      buttons[i].classList.toggle("is-on", on);
    }
  }

  function applyPendingKeyword() {
    if (!state.pendingKw) return;
    var want = String(state.pendingKw).toLowerCase();
    state.keywordId = "";
    var kws = state.keywords || [];
    for (var i = 0; i < kws.length; i++) {
      if (String(kws[i].label).toLowerCase() === want) state.keywordId = i;
    }
    state.pendingKw = "";
  }

  function applyFilters() {
    var tokens = (state.q || "").toLowerCase().split(/\s+/).filter(Boolean);
    var kw = state.keywordId === "" || state.keywordId === null ? null : Number(state.keywordId);
    state.filtered = state.posts.filter(function (p) {
      if (state.year && p.year !== Number(state.year)) return false;
      if (state.photosOnly && !p.hasPhoto) return false;
      if (kw !== null && !(p.kw && p.kw.indexOf(kw) !== -1)) return false;
      if (tokens.length) {
        var h = hay(p);
        for (var t = 0; t < tokens.length; t++) if (h.indexOf(tokens[t]) === -1) return false;
      }
      return true;
    });
    var pages = Math.max(1, Math.ceil(state.filtered.length / state.pageSize) || 1);
    if (state.page > pages) state.page = pages;
    render();
  }

  function render() {
    var total = state.filtered.length;
    var pages = Math.max(1, Math.ceil(total / state.pageSize) || 1);
    var start = (state.page - 1) * state.pageSize;
    var slice = state.filtered.slice(start, start + state.pageSize);
    $("pb-status").textContent = total + " post" + (total === 1 ? "" : "s");
    $("pb-top-pages").hidden = false;
    $("pb-page-top").textContent = "page " + state.page + " of " + pages;
    $("pb-prev-top").disabled = state.page <= 1;
    $("pb-next-top").disabled = state.page >= pages;
    if (!slice.length) {
      $("pb-results").innerHTML =
        '<div class="pb-empty">No posts match. Use Reset, or clear the year and Photos only.</div>';
    } else {
      $("pb-results").innerHTML = slice.map(function (p) {
        var note = p.hasPhoto ? (p.imageCount || 1) + " photo" + (p.imageCount === 1 ? "" : "s") : "text post";
        var openLink =
          "<a href='" + esc(p.url) + "' target='_blank' rel='noopener'>Open post →</a>";
        var foot = '<div class="pb-foot"><span>' + esc(note) + "</span>" + openLink + "</div>";
        if (!p.hasPhoto) {
          return (
            '<article class="pb-card pb-text"><div class="pb-text-slot"><div class="pb-date">' +
            esc(fullDate(p.date)) +
            "</div><h2><a href='" +
            esc(p.url) +
            "' target='_blank' rel='noopener'>" +
            esc(p.title) +
            '</a></h2><p class="pb-excerpt">' +
            esc(p.text || p.excerpt) +
            "</p></div>" +
            foot +
            "</article>"
          );
        }
        var img = p.image
          ? '<img src="' + esc(p.image) + (p.image.indexOf("?") >= 0 ? "" : "?w=600") + '" alt="" loading="lazy" />'
          : '<div class="pb-ph">No photo</div>';
        return (
          '<article class="pb-card">' +
          img +
          '<div class="pb-card-body"><div class="pb-date">' +
          esc(fullDate(p.date)) +
          "</div><h2><a href='" +
          esc(p.url) +
          "' target='_blank' rel='noopener'>" +
          esc(p.title) +
          '</a></h2><p class="pb-excerpt">' +
          esc(p.excerpt) +
          "</p>" +
          foot +
          "</div></article>"
        );
      }).join("");
    }
    $("pb-pager").hidden = pages <= 1;
    $("pb-page-label").textContent = "Page " + state.page + " / " + pages;
    $("pb-prev").disabled = state.page <= 1;
    $("pb-next").disabled = state.page >= pages;
    $("pb-q").value = state.q;
    $("pb-year").value = state.year;
    $("pb-photos").checked = state.photosOnly;
    markKeywords();
    placePageSize();
  }

  function storedPageSize() {
    try {
      var n = parseInt(localStorage.getItem(PAGE_SIZE_KEY), 10);
      if (n >= 1 && n <= 100) return n;
    } catch (e) {}
    return 12;
  }

  function placePageSize() {
    var field = $("pb-per-page");
    var bar = $("pb-topbar");
    if (!field || !bar) return;
    field.style.marginLeft = "0px";
    var pages = $("pb-top-pages");
    var next = $("pb-next-top");
    if (!pages || !next || pages.hidden) return;
    var barRect = bar.getBoundingClientRect();
    var fieldRect = field.getBoundingClientRect();
    var nextRect = next.getBoundingClientRect();
    // Already on the line under Next. Leave it at the left edge so it stays on screen.
    if (fieldRect.top > nextRect.top + 4) return;
    var buttons = document.querySelectorAll("#pb-keywords .pb-cameras .pb-kw");
    var pan = null;
    for (var i = 0; i < buttons.length; i++) {
      if (buttons[i].textContent === "Panasonic") pan = buttons[i];
    }
    var want = nextRect.right + 28;
    if (pan) want = Math.max(pan.getBoundingClientRect().left, want);
    var shift = want - fieldRect.left;
    if (shift <= 1) return;
    if (fieldRect.right + shift > barRect.right + 1) return;
    field.style.marginLeft = Math.round(shift) + "px";
    var after = field.getBoundingClientRect();
    if (after.right > barRect.right + 1 || after.top > nextRect.top + 4) field.style.marginLeft = "0px";
  }

  function applyPageSize() {
    var n = parseInt($("pb-page-size").value, 10);
    if (!isFinite(n)) n = state.pageSize || 12;
    if (n < 1) n = 1;
    if (n > 100) n = 100;
    $("pb-page-size").value = String(n);
    state.pageSize = n;
    try { localStorage.setItem(PAGE_SIZE_KEY, String(n)); } catch (e) {}
    state.page = 1;
    applyFilters();
    window.scrollTo(0, 0);
  }

  function readUrlSeed() {
    var params = new URLSearchParams(location.search);
    if (params.get("s")) state.q = params.get("s");
    if (params.get("year")) state.year = params.get("year");
    if (params.get("kw")) state.pendingKw = params.get("kw");
    if (params.get("photos") === "1" || params.get("photos") === "true") state.photosOnly = true;
  }

  $("pb-form").addEventListener("submit", function (e) {
    e.preventDefault();
    state.q = $("pb-q").value.trim();
    state.year = $("pb-year").value;
    state.photosOnly = $("pb-photos").checked;
    state.page = 1;
    applyFilters();
  });
  $("pb-reset").addEventListener("click", function () {
    state.q = "";
    state.year = "";
    state.keywordId = "";
    state.photosOnly = false;
    state.page = 1;
    $("pb-q").value = "";
    $("pb-year").value = "";
    $("pb-photos").checked = false;
    applyFilters();
  });
  $("pb-keywords").addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("button") : null;
    if (!btn || !btn.getAttribute) return;
    var id = btn.getAttribute("data-kw");
    if (id === null) return;
    state.keywordId = id === "" ? "" : Number(id);
    state.page = 1;
    applyFilters();
    window.scrollTo(0, 0);
  });
  $("pb-year").addEventListener("change", function () {
    state.year = $("pb-year").value;
    state.page = 1;
    applyFilters();
  });
  $("pb-photos").addEventListener("change", function () {
    state.photosOnly = $("pb-photos").checked;
    state.page = 1;
    applyFilters();
  });
  function stepPage(delta) {
    var pages = Math.max(1, Math.ceil(state.filtered.length / state.pageSize) || 1);
    var next = state.page + delta;
    if (next < 1 || next > pages) return;
    state.page = next;
    render();
    window.scrollTo(0, 0);
  }
  $("pb-prev").addEventListener("click", function () { stepPage(-1); });
  $("pb-prev-top").addEventListener("click", function () { stepPage(-1); });
  $("pb-next").addEventListener("click", function () { stepPage(1); });
  $("pb-next-top").addEventListener("click", function () { stepPage(1); });
  state.pageSize = storedPageSize();
  $("pb-page-size").value = String(state.pageSize);
  $("pb-page-size-refresh").addEventListener("click", applyPageSize);
  $("pb-page-size").addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      applyPageSize();
    }
  });
  window.addEventListener("resize", placePageSize);

  readUrlSeed();

  (async function () {
    var pack = readCache();
    if (pack) {
      showPosts(pack);
    } else {
      $("pb-status").textContent = "Loading archive…";
      try {
        pack = await fetchSnapshot();
        writeCache(pack);
        showPosts(pack);
      } catch (snapErr) {
        try {
          pack = await fetchAllFromApi(function (n, total) {
            $("pb-status").textContent = "Loading archive… " + n + (total ? " / " + total : "");
          });
          writeCache(pack);
          showPosts(pack);
        } catch (err) {
          $("pb-status").textContent = "Could not load archive: " + (err && err.message ? err.message : err);
          $("pb-results").innerHTML =
            '<div class="pb-empty">Could not load posts from PhotoBubba. Check your connection and refresh.</div>';
          return;
        }
      }
    }

    try {
      if (!(await wordpressChanged(pack))) {
        pack.checkedAt = Date.now();
        writeCache(pack);
        return;
      }
      var fresh = await fetchAllFromApi(null);
      if (!fresh || !fresh.posts || fresh.posts.length < 50) return;
      fresh.keywords = (pack && pack.keywords) || state.keywords || [];
      keepEnrichedFields(fresh.posts, pack && pack.posts);
      assignMissingKeywords(fresh.posts, fresh.keywords);
      writeCache(fresh);
      if (fresh.found !== pack.found || fresh.newestId !== pack.newestId) showPosts(fresh);
    } catch (e) {}
  })();
})();
