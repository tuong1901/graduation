(() => {
  "use strict";

  const STORAGE_KEYS = {
    HOST_PROFILE: "cmc_grad_host_profile_v1",
    WISHES: "cmc_grad_wishes_v1",
    LAST_COORDS: "cmc_grad_last_coords_v1"
  };

  const baseConfig = window.GRADUATION_CONFIG;
  if (!baseConfig) return;

  const state = {
    graduate: { ...baseConfig.graduate },
    dbRanges: [],
    serverWishes: null,
    bootstrapPromise: null,
    matchedGuest: null,
    gateOpened: false,
    origin: null, // { lat, lng, areaName, displayName }
    route: null,  // { distanceKm, durationMin, source }
    map: null,
    destMarker: null,
    originMarker: null,
    routeLayer: null
  };

  // === UTILITIES ===
  const $ = (id) => document.getElementById(id);

  function showToast(message) {
    const toast = $("toastBanner");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatCoord(lat, lng) {
    const latDir = lat >= 0 ? "N" : "S";
    const lngDir = lng >= 0 ? "E" : "W";
    return `${Math.abs(lat).toFixed(5)}° ${latDir}, ${Math.abs(lng).toFixed(5)}° ${lngDir}`;
  }

  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  }

  function resolveApiUrl(url) {
    if (!url || !url.startsWith("/api/")) return url;
    const isLocal =
      window.location.hostname === "localhost" ||
      window.location.hostname === "127.0.0.1";
    const base = isLocal
      ? ""
      : String(window.GRADUATION_CONFIG?.apiBaseUrl || "").replace(/\/+$/, "");
    return `${base}${url}`;
  }

  async function fetchWithTimeout(url, options = {}, timeoutMs = 6000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(resolveApiUrl(url), { ...options, signal: controller.signal });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } finally {
      clearTimeout(timer);
    }
  }

  function sanitizePhoneDigits(phone) {
    return String(phone || "").replace(/[^\d+]/g, "");
  }

  async function copyToClipboard(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(successMsg);
    }
  }

  // === PROFILE & URL HYDRATION ===
  function loadHostProfile() {
    let stored = {};
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.HOST_PROFILE);
      if (raw) stored = JSON.parse(raw);
    } catch {
      stored = {};
    }

    const params = new URLSearchParams(window.location.search);
    const urlOverrides = {};
    if (params.get("host")) urlOverrides.fullName = params.get("host");
    if (params.get("major")) urlOverrides.major = params.get("major");
    if (params.get("phone")) {
      urlOverrides.phone = params.get("phone");
      urlOverrides.zalo = sanitizePhoneDigits(params.get("phone"));
    }
    if (params.get("email")) urlOverrides.email = params.get("email");
    if (params.get("img")) urlOverrides.portraitUrl = params.get("img");
    if (params.get("msg")) urlOverrides.letterTitle = params.get("msg");

    const cleanStored = { ...stored };
    if (!String(cleanStored.portraitUrl || "").trim()) {
      delete cleanStored.portraitUrl;
    }

    state.graduate = {
      ...baseConfig.graduate,
      ...cleanStored,
      ...urlOverrides
    };
  }

  function loadServerBootstrap() {
    if (state.bootstrapPromise) return state.bootstrapPromise;
    state.bootstrapPromise = (async () => {
      try {
        const data = await fetchWithTimeout("/api/bootstrap", {}, 4000);
        if (!data || !data.ok) return;

        if (data.graduate && typeof data.graduate === "object") {
          const params = new URLSearchParams(window.location.search);
          const urlOverrides = {};
          if (params.get("host")) urlOverrides.fullName = params.get("host");
          if (params.get("major")) urlOverrides.major = params.get("major");
          if (params.get("phone")) {
            urlOverrides.phone = params.get("phone");
            urlOverrides.zalo = sanitizePhoneDigits(params.get("phone"));
          }
          if (params.get("email")) urlOverrides.email = params.get("email");
          if (params.get("img")) urlOverrides.portraitUrl = params.get("img");
          if (params.get("msg")) urlOverrides.letterTitle = params.get("msg");

          const cleanServerGrad = { ...data.graduate };
          if (!String(cleanServerGrad.portraitUrl || "").trim()) {
            delete cleanServerGrad.portraitUrl;
          }

          state.graduate = {
            ...baseConfig.graduate,
            ...cleanServerGrad,
            ...urlOverrides
          };
          renderProfile();
          setupCalendarActions();
        }

        if (Array.isArray(data.guestRanges)) {
          state.dbRanges = data.guestRanges;
        }

        if (Array.isArray(data.wishes)) {
          state.serverWishes = data.wishes;
          renderWishes();
        }
      } catch {
        // Static / offline fallback
      }
    })();
    return state.bootstrapPromise;
  }

  function matchGuestByCoordinates(lat, lng) {
    const configRanges = Array.isArray(baseConfig.guestRanges) ? baseConfig.guestRanges : [];
    const ranges = [...state.dbRanges, ...configRanges];
    let bestMatch = null;
    let bestScore = Infinity;

    for (const entry of ranges) {
      if (!entry || entry.enabled === false) continue;

      // Mode 1: Center (lat, lng) + radiusMeters / radiusKm
      if (
        typeof entry.lat === "number" &&
        typeof entry.lng === "number" &&
        (typeof entry.radiusMeters === "number" || typeof entry.radiusKm === "number")
      ) {
        const distMeters = haversineKm(lat, lng, entry.lat, entry.lng) * 1000;
        const limitMeters =
          typeof entry.radiusMeters === "number" ? entry.radiusMeters : entry.radiusKm * 1000;
        if (distMeters <= limitMeters && distMeters < bestScore) {
          bestScore = distMeters;
          bestMatch = entry;
        }
        continue;
      }

      // Mode 2: Bounding box (minLat/maxLat/minLng/maxLng or latRange/lngRange)
      let rawLatMin = entry.minLat;
      let rawLatMax = entry.maxLat;
      let rawLngMin = entry.minLng;
      let rawLngMax = entry.maxLng;

      if (Array.isArray(entry.latRange) && entry.latRange.length >= 2) {
        [rawLatMin, rawLatMax] = entry.latRange;
      }
      if (Array.isArray(entry.lngRange) && entry.lngRange.length >= 2) {
        [rawLngMin, rawLngMax] = entry.lngRange;
      }

      if (
        typeof rawLatMin === "number" &&
        typeof rawLatMax === "number" &&
        typeof rawLngMin === "number" &&
        typeof rawLngMax === "number"
      ) {
        const minLat = Math.min(rawLatMin, rawLatMax);
        const maxLat = Math.max(rawLatMin, rawLatMax);
        const minLng = Math.min(rawLngMin, rawLngMax);
        const maxLng = Math.max(rawLngMin, rawLngMax);

        if (lat >= minLat && lat <= maxLat && lng >= minLng && lng <= maxLng) {
          const centerLat = (minLat + maxLat) / 2;
          const centerLng = (minLng + maxLng) / 2;
          const score = haversineKm(lat, lng, centerLat, centerLng) * 1000;
          if (score < bestScore) {
            bestScore = score;
            bestMatch = entry;
          }
        }
      }
    }

    return bestMatch;
  }

  function getActiveGuestPage() {
    const pages = baseConfig.guestPages || {};
    const params = new URLSearchParams(window.location.search);
    const paramPageId = params.get("page");
    if (paramPageId && pages[paramPageId]) {
      return pages[paramPageId];
    }
    if (state.matchedGuest && state.matchedGuest.pageId && pages[state.matchedGuest.pageId]) {
      return pages[state.matchedGuest.pageId];
    }
    return pages.default || {};
  }

  function renderProfile() {
    const g = state.graduate;
    const guest = state.matchedGuest;
    const page = getActiveGuestPage();
    const ev = baseConfig.event;
    const v = baseConfig.venue;

    if ($("gateHostName")) {
      $("gateHostName").textContent = g.fullName;
    }

    $("mastheadIssue").textContent = ev.issueLabel;
    $("venueCoordTag").textContent = v.coordLabel;
    $("heroGraduateName").textContent = g.fullName;
    $("heroGraduateMajor").textContent = g.major;
    $("heroDateDisplay").textContent = ev.dateDisplay;
    $("heroVenueName").textContent = v.name;
    $("heroVenueAddress").textContent = v.address;

    const customGuestName = guest && guest.guestName ? guest.guestName.trim() : "";
    $("heroEyebrow").textContent =
      (guest && guest.badge) ||
      (customGuestName ? `Thư mời dành riêng cho ${customGuestName}` : page.eyebrow || "Thư mời trân trọng");

    // Set initial hero greeting card copy before/without GPS
    if (!state.origin) {
      $("heroCoordBadge").textContent =
        customGuestName ? `LỜI MỜI RIÊNG · ${customGuestName.toUpperCase()}` : page.coordBadge || "CÁ NHÂN HÓA THEO TỌA ĐỘ";
      const introNote = (guest && guest.heroNote) || page.heroNote;
      if (introNote) {
        $("heroGreetingMessage").innerHTML = customGuestName
          ? `Thân chào <strong>${escapeHtml(customGuestName)}</strong>! ${escapeHtml(introNote)}`
          : escapeHtml(introNote);
      }
    }

    const activePullQuote = (guest && guest.pullQuote) || page.pullQuote || g.pullQuote;
    const activeLetterTitle =
      (guest && guest.letterTitle) ||
      (customGuestName ? `Thân gửi ${customGuestName},` : page.letterTitle || g.letterTitle);

    let activeParagraphs = page.letterParagraphs || g.letterParagraphs || [];
    if (guest && guest.letterParagraphs) {
      if (Array.isArray(guest.letterParagraphs) && guest.letterParagraphs.length > 0) {
        activeParagraphs = guest.letterParagraphs;
      } else if (typeof guest.letterParagraphs === "string" && guest.letterParagraphs.trim()) {
        activeParagraphs = [guest.letterParagraphs.trim()];
      }
    }

    if ($("section01Heading") && page.section01HeadingHtml) {
      $("section01Heading").innerHTML = page.section01HeadingHtml;
    }
    $("letterPullQuote").textContent = `“${activePullQuote}”`;
    $("letterTitle").textContent = activeLetterTitle;
    if ($("noteBox1Label") && page.noteBox1Label) {
      $("noteBox1Label").textContent = page.noteBox1Label;
    }
    $("dressCodeText").textContent = page.noteBox1Text || ev.dressCode;
    if ($("noteBox2Label") && page.noteBox2Label) {
      $("noteBox2Label").textContent = page.noteBox2Label;
    }
    $("seatingNoteText").textContent = page.noteBox2Text || ev.seatingNote;
    if ($("scheduleIntroText") && page.scheduleIntro) {
      $("scheduleIntroText").innerHTML = page.scheduleIntro;
    }
    $("officialPortalLink").href = ev.officialPortalUrl;

    const proseEl = $("letterParagraphs");
    proseEl.innerHTML = activeParagraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    // Render RSVP section copy & radio options for this Guest Page
    if ($("rsvpHeading") && page.rsvpHeadingHtml) {
      $("rsvpHeading").innerHTML = page.rsvpHeadingHtml;
    }
    if ($("rsvpIntroText") && page.rsvpIntro) {
      $("rsvpIntroText").textContent = page.rsvpIntro;
    }
    if ($("rsvpRadioCards") && Array.isArray(page.rsvpOptions) && page.rsvpOptions.length > 0) {
      $("rsvpRadioCards").innerHTML = page.rsvpOptions
        .map(
          (opt, idx) => `
          <label class="radio-card">
            <input type="radio" name="attendance" value="${escapeHtml(opt.value)}" ${idx === 0 ? "checked" : ""} />
            <span>
              <strong>${escapeHtml(opt.title)}</strong>
              <small>${escapeHtml(opt.sub)}</small>
            </span>
          </label>
        `
        )
        .join("");
    }

    // Pre-fill RSVP name when matched to a specific friend or dedicated guest page
    const prefillName = customGuestName || (page && page.guestName ? page.guestName.trim() : "");
    const guestNameInput = $("guestName");
    if (guestNameInput && !guestNameInput.dataset.selectOnFocusBound) {
      guestNameInput.dataset.selectOnFocusBound = "1";
      guestNameInput.addEventListener("focus", () => {
        setTimeout(() => guestNameInput.select(), 0);
      });
    }
    if (prefillName && guestNameInput) {
      guestNameInput.placeholder = `VD: ${prefillName}`;
      if (!guestNameInput.value.trim()) {
        guestNameInput.value = prefillName;
      }
    }

    // Portrait toggle (guest custom photo > page custom photo > default graduate portrait)
    const activePortrait =
      (guest && guest.photoUrl && guest.photoUrl.trim()) ||
      (page && page.photoUrl && page.photoUrl.trim()) ||
      (g.portraitUrl && g.portraitUrl.trim()) ||
      (baseConfig.graduate.portraitUrl && baseConfig.graduate.portraitUrl.trim()) ||
      "";
    const portraitImg = $("portraitImg");
    const defaultArtwork = $("defaultArtwork");
    if (activePortrait) {
      const showPortrait = () => {
        portraitImg.classList.remove("hidden");
        defaultArtwork.classList.add("hidden");
      };
      portraitImg.onload = showPortrait;
      portraitImg.onerror = () => {
        portraitImg.classList.add("hidden");
        defaultArtwork.classList.remove("hidden");
      };
      portraitImg.src = activePortrait;
      if (portraitImg.complete && portraitImg.naturalWidth > 0) {
        showPortrait();
      }
    } else {
      portraitImg.classList.add("hidden");
      defaultArtwork.classList.remove("hidden");
    }

    // Footer contact
    $("footerGraduateName").textContent = g.fullName;
    $("footerGraduateMajor").textContent = g.major;

    const cleanPhone = sanitizePhoneDigits(g.phone);
    $("footerPhoneText").textContent = g.phone || "Đang cập nhật";
    $("footerPhoneLink").href = cleanPhone ? `tel:${cleanPhone}` : "#";
    $("footerZaloLink").href = g.zalo ? `https://zalo.me/${sanitizePhoneDigits(g.zalo)}` : "#";
    $("footerEmailText").textContent = g.email || "Đang cập nhật";
    $("footerEmailLink").href = g.email ? `mailto:${g.email}` : "#";

    document.title = customGuestName
      ? `Thiệp Mời Tốt Nghiệp Dành Riêng Cho ${customGuestName} — ${g.fullName}`
      : `Thiệp Mời Tốt Nghiệp — ${g.fullName} · Trường Đại học CMC`;
  }

  // === TIMELINE RENDER ===
  function renderTimeline() {
    const list = $("timelineList");
    list.innerHTML = baseConfig.timeline
      .map((item) => {
        const badgeHtml = item.badge
          ? `<span class="timeline-badge">${escapeHtml(item.badge)}</span>`
          : "";
        return `
          <li class="timeline-item ${item.highlight ? "is-highlight" : ""}">
            <div class="timeline-top">
              <span class="timeline-time">${escapeHtml(item.time)}</span>
              ${badgeHtml}
            </div>
            <h3 class="timeline-title">${escapeHtml(item.title)}</h3>
            <p class="timeline-desc">${escapeHtml(item.description)}</p>
          </li>
        `;
      })
      .join("");
  }

  // === COUNTDOWN & CALENDAR ===
  function startCountdown() {
    const targetMs = new Date(baseConfig.event.countdownTargetISO).getTime();
    const endMs = new Date("2026-12-13T17:00:00+07:00").getTime();

    const update = () => {
      const now = Date.now();
      const diff = targetMs - now;

      if (diff <= 0) {
        $("cdDays").textContent = "00";
        $("cdHours").textContent = "00";
        $("cdMinutes").textContent = "00";
        $("cdSeconds").textContent = "00";
        $("countdownStatusText").textContent =
          now <= endMs
            ? "Buổi lễ đang diễn ra tại Trung tâm Hội nghị Quốc gia!"
            : "Lễ Tốt Nghiệp 2026 đã diễn ra trọn vẹn. Cảm ơn bạn đã đồng hành!";
        return;
      }

      const totalSec = Math.floor(diff / 1000);
      const days = Math.floor(totalSec / 86400);
      const hours = Math.floor((totalSec % 86400) / 3600);
      const mins = Math.floor((totalSec % 3600) / 60);
      const secs = totalSec % 60;

      $("cdDays").textContent = String(days).padStart(2, "0");
      $("cdHours").textContent = String(hours).padStart(2, "0");
      $("cdMinutes").textContent = String(mins).padStart(2, "0");
      $("cdSeconds").textContent = String(secs).padStart(2, "0");
    };

    update();
    setInterval(update, 1000);
  }

  function setupCalendarActions() {
    const g = state.graduate;
    const v = baseConfig.venue;
    const title = `Lễ Tốt Nghiệp 2026 (${g.fullName}) — Trường Đại học CMC`;
    const details = `Tham dự Lễ Tốt Nghiệp của ${g.fullName} (${g.major}). Khung giờ đón khách & chụp ảnh đẹp nhất: 12:00 – 13:30. Liên hệ: ${g.phone}`;
    const location = `${v.name}, ${v.address}`;

    const gcalUrl = new URL("https://calendar.google.com/calendar/render");
    gcalUrl.searchParams.set("action", "TEMPLATE");
    gcalUrl.searchParams.set("text", title);
    gcalUrl.searchParams.set("dates", "20261213T050000Z/20261213T100000Z"); // 12:00 - 17:00 GMT+7
    gcalUrl.searchParams.set("details", details);
    gcalUrl.searchParams.set("location", location);
    $("googleCalendarBtn").href = gcalUrl.toString();

    $("downloadIcsBtn").addEventListener("click", () => {
      const icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//CMC Graduation Invitation//VI",
        "BEGIN:VEVENT",
        "UID:cmc-graduation-2026-12-13@cmcu.edu.vn",
        "DTSTAMP:20261130T000000Z",
        "DTSTART:20261213T050000Z",
        "DTEND:20261213T100000Z",
        `SUMMARY:${title}`,
        `DESCRIPTION:${details.replace(/\n/g, "\\n")}`,
        `LOCATION:${location}`,
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");

      const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Le-Tot-Nghiep-CMC-13-12-2026.ics";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast("Đã tải file lịch .ICS cho ngày 13/12/2026");
    });
  }

  // === LEAFLET MAP & COORDINATE ROUTING ===
  function initMap() {
    if (typeof L === "undefined") {
      $("editorialMap").innerHTML =
        '<div style="padding:24px;text-align:center;color:#5C574F;">Không thể tải bản đồ trực tuyến. Bạn vẫn có thể sử dụng nút mở Google Maps dẫn đường ở bên trái.</div>';
      return;
    }

    const v = baseConfig.venue;
    const map = L.map("editorialMap", {
      center: [v.lat, v.lng],
      zoom: 13,
      scrollWheelZoom: false
    });

    // Enable scroll wheel zoom only after clicking inside map to avoid trapping page scroll
    map.on("click", (e) => {
      map.scrollWheelZoom.enable();
      setOriginCoordinate(e.latlng.lat, e.latlng.lng, null, "Điểm bạn chọn trên bản đồ");
    });

    // OpenStreetMap standard tiles (no API key required)
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19
    }).addTo(map);

    const destIcon = L.divIcon({
      className: "editorial-dest-pin",
      html: `<div style="width:18px;height:18px;border-radius:50%;background:#13294B;border:3px solid #FAF8F5;box-shadow:0 3px 10px rgba(19,41,75,0.45);"></div>`,
      iconSize: [18, 18],
      iconAnchor: [9, 9]
    });

    const destMarker = L.marker([v.lat, v.lng], { icon: destIcon }).addTo(map);
    destMarker.bindPopup(
      `<strong>${escapeHtml(v.name)}</strong><br/>Phòng Khánh tiết · 13/12/2026 (12:00 – 17:00)`
    );

    state.map = map;
    state.destMarker = destMarker;
  }

  function renderQuickChips() {
    const wrap = $("quickChips");
    wrap.innerHTML = baseConfig.quickLocations
      .map(
        (loc, idx) =>
          `<button type="button" class="quick-chip" data-idx="${idx}">${escapeHtml(loc.label)}</button>`
      )
      .join("");

    wrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".quick-chip");
      if (!btn) return;
      wrap.querySelectorAll(".quick-chip").forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
      const loc = baseConfig.quickLocations[Number(btn.dataset.idx)];
      if (loc) {
        setOriginCoordinate(loc.lat, loc.lng, loc.area, loc.label);
      }
    });
  }

  function formatAreaNameFromNominatim(data) {
    if (!data || !data.address) return null;
    const a = data.address;
    const parts = [
      a.suburb || a.quarter || a.neighbourhood || a.village || a.town,
      a.city_district || a.district || a.county,
      a.city || a.state || a.province
    ].filter(Boolean);
    return parts.slice(0, 2).join(", ") || data.display_name?.split(",").slice(0, 2).join(",");
  }

  async function reverseGeocode(lat, lng) {
    try {
      const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&accept-language=vi`;
      const data = await fetchWithTimeout(url, {}, 5500);
      return formatAreaNameFromNominatim(data);
    } catch {
      return null;
    }
  }

  function computeSuggestedDeparture(durationMin) {
    // Target arrival 12:30 for relaxed photo check-in (12:00 - 13:30) with 10 min parking/walking buffer
    const targetMinutes = 12 * 60 + 30;
    const departTotal = Math.max(8 * 60, targetMinutes - durationMin - 10);
    const hh = String(Math.floor(departTotal / 60)).padStart(2, "0");
    const mm = String(departTotal % 60).padStart(2, "0");
    return `${hh}:${mm}`;
  }

  function updateCoordinateUI() {
    if (!state.origin || !state.route) return;
    const { lat, lng, areaName } = state.origin;
    const { distanceKm, durationMin, source } = state.route;
    const v = baseConfig.venue;

    const coordStr = formatCoord(lat, lng);
    const areaDisplay = areaName || "Vị trí tọa độ của bạn";
    const departTime = computeSuggestedDeparture(durationMin);

    // Update Hero Coordinate Greeting Card
    const page = getActiveGuestPage();
    const customGuestName =
      state.matchedGuest && state.matchedGuest.guestName
        ? state.matchedGuest.guestName.trim()
        : "";
    $("heroCoordDot").classList.add("active");
    $("heroCoordNumbers").textContent = coordStr;
    $("heroLocateBtnText").textContent = "Cập nhật lại tọa độ";

    if (customGuestName) {
      const customNote = (state.matchedGuest && state.matchedGuest.heroNote) || page.heroNote || "";
      $("heroCoordBadge").textContent = `LỜI MỜI RIÊNG · ${customGuestName.toUpperCase()}`;
      $("heroGreetingMessage").innerHTML = `
        Thân chào <strong>${escapeHtml(customGuestName)}</strong>! ${escapeHtml(customNote)} Từ vị trí của bạn (<strong>${escapeHtml(areaDisplay)}</strong>), chúng mình cách Trung tâm Hội nghị Quốc gia khoảng
        <strong>${distanceKm.toFixed(1)} km</strong> (~<strong>${durationMin} phút</strong> di chuyển).
        Gợi ý xuất phát lúc <strong>${departTime}</strong> ngày 13/12 để kịp gặp nhau chụp ảnh đầu giờ nhé!
      `;
    } else if (page.id && page.id !== "default") {
      $("heroCoordBadge").textContent = page.coordBadge || "ĐÃ XÁC ĐỊNH TỌA ĐỘ CỦA BẠN";
      $("heroGreetingMessage").innerHTML = `
        ${escapeHtml(page.heroNote || "")} Từ khu vực <strong>${escapeHtml(areaDisplay)}</strong>, khoảng cách tới Trung tâm Hội nghị Quốc gia là
        <strong>${distanceKm.toFixed(1)} km</strong> (~<strong>${durationMin} phút</strong> di chuyển) — gợi ý xuất phát lúc <strong>${departTime}</strong> ngày 13/12 nhé!
      `;
    } else {
      $("heroCoordBadge").textContent = "ĐÃ XÁC ĐỊNH TỌA ĐỘ CỦA BẠN";
      $("heroGreetingMessage").innerHTML = `
        Gửi người bạn từ <strong>${escapeHtml(areaDisplay)}</strong> — Hiện tại chúng mình chỉ cách nhau
        <strong>${distanceKm.toFixed(1)} km</strong> (~<strong>${durationMin} phút</strong> di chuyển tới Trung tâm Hội nghị Quốc gia).
        Gợi ý xuất phát lúc <strong>${departTime}</strong> ngày 13/12 để kịp gặp nhau chụp ảnh đầu giờ nhé!
      `;
    }

    // Update Route Readout Card
    $("readoutOriginName").textContent = areaDisplay;
    $("readoutOriginCoords").textContent = coordStr;
    $("readoutDistance").textContent = `${distanceKm.toFixed(1)} km`;
    $("readoutDuration").textContent = `~${durationMin} phút`;
    $("readoutDepartureText").innerHTML = `
      Xuất phát khoảng <strong>${departTime}</strong> ngày 13/12 để tới nơi lúc 12:30 (đã tính 10 phút gửi xe &amp; vào sảnh chụp ảnh).
      <span style="display:block;margin-top:4px;font-size:0.78rem;color:#5C574F;">
        (${source === "osrm" ? "Tính theo lộ trình đường bộ thực tế" : "Ước tính theo khoảng cách đường bộ Hà Nội"})
      </span>
    `;

    // Update Google Maps Directions URL
    const gmapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${lat.toFixed(6)},${lng.toFixed(6)}&destination=${v.lat},${v.lng}&travelmode=driving`;
    $("openGmapsDirBtn").href = gmapsUrl;
  }

  function drawOriginAndRouteOnMap(lat, lng, routeCoordsGeoJson) {
    if (!state.map || typeof L === "undefined") return;
    const v = baseConfig.venue;

    if (state.originMarker) {
      state.map.removeLayer(state.originMarker);
    }
    if (state.routeLayer) {
      state.map.removeLayer(state.routeLayer);
    }

    const originIcon = L.divIcon({
      className: "editorial-origin-pin",
      html: `<div style="width:16px;height:16px;border-radius:50%;background:#8C6D46;border:3px solid #FAF8F5;box-shadow:0 0 0 5px rgba(140,109,70,0.22);"></div>`,
      iconSize: [16, 16],
      iconAnchor: [8, 8]
    });

    state.originMarker = L.marker([lat, lng], { icon: originIcon })
      .addTo(state.map)
      .bindPopup(`<strong>Vị trí của bạn</strong><br/>${escapeHtml(state.origin?.areaName || formatCoord(lat, lng))}`);

    if (routeCoordsGeoJson && routeCoordsGeoJson.length > 1) {
      const latLngs = routeCoordsGeoJson.map(([lon, la]) => [la, lon]);
      state.routeLayer = L.polyline(latLngs, {
        color: "#13294B",
        weight: 3.5,
        opacity: 0.85
      }).addTo(state.map);
    } else {
      state.routeLayer = L.polyline(
        [
          [lat, lng],
          [v.lat, v.lng]
        ],
        {
          color: "#13294B",
          weight: 2.5,
          opacity: 0.75,
          dashArray: "6 6"
        }
      ).addTo(state.map);
    }

    const bounds = L.latLngBounds([
      [lat, lng],
      [v.lat, v.lng]
    ]);
    state.map.fitBounds(bounds, { padding: [45, 45], maxZoom: 14 });
  }

  async function setOriginCoordinate(lat, lng, knownAreaName = null, fallbackLabel = null) {
    const v = baseConfig.venue;

    state.origin = {
      lat: Number(lat),
      lng: Number(lng),
      areaName: knownAreaName || fallbackLabel || "Đang xác định khu vực..."
    };

    try {
      localStorage.setItem(
        STORAGE_KEYS.LAST_COORDS,
        JSON.stringify({ lat: state.origin.lat, lng: state.origin.lng, areaName: knownAreaName })
      );
    } catch {
      // ignore storage errors
    }

    // Immediate Haversine baseline so UI updates instantaneously
    const straightKm = haversineKm(lat, lng, v.lat, v.lng);
    const estKm = Math.max(0.2, straightKm * 1.28);
    const estMin = Math.max(4, Math.round((estKm / 24) * 60));

    state.route = {
      distanceKm: estKm,
      durationMin: estMin,
      source: "estimate"
    };
    updateCoordinateUI();
    drawOriginAndRouteOnMap(lat, lng, null);

    // Fetch reverse geocode & OSRM road route in parallel
    const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${lng},${lat};${v.lng},${v.lat}?overview=full&geometries=geojson`;

    const [geoArea, osrmData] = await Promise.all([
      knownAreaName ? Promise.resolve(knownAreaName) : reverseGeocode(lat, lng),
      fetchWithTimeout(osrmUrl, {}, 6500).catch(() => null)
    ]);

    if (geoArea) {
      state.origin.areaName = geoArea;
    } else if (!knownAreaName) {
      state.origin.areaName = fallbackLabel || `Tọa độ (${lat.toFixed(3)}, ${lng.toFixed(3)})`;
    }

    if (osrmData && osrmData.routes && osrmData.routes[0]) {
      const r = osrmData.routes[0];
      state.route = {
        distanceKm: r.distance / 1000,
        durationMin: Math.max(3, Math.round(r.duration / 60)),
        source: "osrm"
      };
      drawOriginAndRouteOnMap(lat, lng, r.geometry?.coordinates);
    }

    updateCoordinateUI();
  }

  function requestBrowserLocation(scrollToRoute = false) {
    const statusEl = $("gpsStatusMsg");
    if (!navigator.geolocation) {
      statusEl.textContent =
        "Trình duyệt không hỗ trợ định vị GPS. Hãy chọn khu vực hoặc chạm vào bản đồ bên cạnh.";
      showToast("Trình duyệt không hỗ trợ GPS");
      return;
    }

    if (!window.isSecureContext && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") {
      statusEl.textContent =
        "Định vị GPS yêu cầu HTTPS hoặc localhost. Hãy chạm trực tiếp vào bản đồ hoặc chọn khu vực bên dưới.";
      showToast("Cần HTTPS để bật GPS tự động — hãy chọn khu vực trên bản đồ");
      if (scrollToRoute) $("toa-do").scrollIntoView({ behavior: "smooth" });
      return;
    }

    statusEl.textContent = "Đang lấy tọa độ GPS hiện tại của bạn...";
    $("heroLocateBtnText").textContent = "Đang định vị...";

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        statusEl.textContent = `Đã nhận tọa độ GPS: ${formatCoord(latitude, longitude)}`;
        await setOriginCoordinate(latitude, longitude, null, "Vị trí hiện tại của bạn");
        showToast("Đã cập nhật khoảng cách & lộ trình từ tọa độ của bạn!");
        if (scrollToRoute) {
          $("toa-do").scrollIntoView({ behavior: "smooth" });
        }
      },
      (err) => {
        let msg = "Không lấy được GPS. Hãy nhập địa chỉ hoặc chọn khu vực Hà Nội bên dưới.";
        if (err.code === 1) {
          msg = "Bạn đã từ chối quyền vị trí. Bạn vẫn có thể chọn khu vực hoặc chạm vào bản đồ nhé!";
        } else if (err.code === 3) {
          msg = "Hết thời gian chờ GPS. Hãy chọn nhanh điểm xuất phát bên dưới.";
        }
        statusEl.textContent = msg;
        $("heroLocateBtnText").textContent = "Kiểm tra tọa độ & Tìm đường từ chỗ bạn";
        showToast("Hãy chọn khu vực hoặc chạm bản đồ để đặt tọa độ");
        if (scrollToRoute) {
          $("toa-do").scrollIntoView({ behavior: "smooth" });
        }
      },
      { enableHighAccuracy: true, timeout: 9000, maximumAge: 60000 }
    );
  }

  function setupCollapsibleSection({ btnId, panelId, closedLabel, openLabel, navHref, onExpand }) {
    const toggleBtn = $(btnId);
    const panel = $(panelId);
    if (!toggleBtn || !panel) return;

    const setExpanded = (expanded) => {
      panel.classList.toggle("hidden", !expanded);
      toggleBtn.setAttribute("aria-expanded", expanded ? "true" : "false");
      toggleBtn.textContent = expanded ? openLabel : closedLabel;
      if (expanded && typeof onExpand === "function") {
        onExpand();
      }
    };

    toggleBtn.addEventListener("click", () => {
      setExpanded(panel.classList.contains("hidden"));
    });

    if (navHref) {
      document.querySelectorAll(`a[href="${navHref}"]`).forEach((link) => {
        link.addEventListener("click", () => setExpanded(true));
      });
    }
  }

  function setupSectionToggles() {
    setupCollapsibleSection({
      btnId: "toggleScheduleBtn",
      panelId: "timelineList",
      closedLabel: "Xem lịch trình chi tiết ▾",
      openLabel: "Thu gọn lịch trình ▴",
      navHref: "#lich-trinh"
    });

    setupCollapsibleSection({
      btnId: "toggleRouteSectionBtn",
      panelId: "routeWorkspacePanel",
      closedLabel: "Mở bản đồ & chỉ đường ▾",
      openLabel: "Thu gọn bản đồ ▴",
      navHref: "#toa-do",
      onExpand: () => {
        if (!state.map) return;
        setTimeout(() => {
          state.map.invalidateSize();
          if (state.origin) {
            const v = baseConfig.venue;
            const bounds = L.latLngBounds([v.lat, v.lng], [state.origin.lat, state.origin.lng]);
            state.map.fitBounds(bounds, { padding: [45, 45], maxZoom: 14 });
          }
        }, 60);
      }
    });
  }

  function setupLocationControls() {
    setupSectionToggles();
    $("heroLocateBtn").addEventListener("click", () => requestBrowserLocation(true));
    $("detectGpsBtn").addEventListener("click", () => requestBrowserLocation(false));

    $("resetMapViewBtn").addEventListener("click", () => {
      if (!state.map) return;
      if (state.origin) {
        const v = baseConfig.venue;
        const bounds = L.latLngBounds([
          [state.origin.lat, state.origin.lng],
          [v.lat, v.lng]
        ]);
        state.map.fitBounds(bounds, { padding: [45, 45], maxZoom: 14 });
      } else {
        state.map.setView([baseConfig.venue.lat, baseConfig.venue.lng], 13);
      }
    });

    // Forward address search via Nominatim
    const searchForm = $("locationSearchForm");
    const searchInput = $("locationSearchInput");
    const resultsList = $("searchResultsList");

    searchForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const query = searchInput.value.trim();
      if (!query) return;

      resultsList.innerHTML = '<li><button type="button" disabled>Đang tìm địa điểm...</button></li>';
      resultsList.classList.remove("hidden");

      try {
        const searchQ = query.toLowerCase().includes("hà nội") ? query : `${query}, Hà Nội`;
        const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
          searchQ
        )}&countrycodes=vn&limit=5&accept-language=vi`;
        const results = await fetchWithTimeout(url, {}, 6500);

        if (!results || results.length === 0) {
          resultsList.innerHTML =
            '<li><button type="button" disabled>Không tìm thấy địa điểm phù hợp. Thử nhập tên quận/phố rõ hơn.</button></li>';
          return;
        }

        resultsList.innerHTML = results
          .map(
            (item, i) => `
            <li>
              <button type="button" data-search-idx="${i}">
                ${escapeHtml(item.display_name)}
              </button>
            </li>
          `
          )
          .join("");

        resultsList.onclick = (evt) => {
          const btn = evt.target.closest("[data-search-idx]");
          if (!btn) return;
          const chosen = results[Number(btn.dataset.searchIdx)];
          if (!chosen) return;
          resultsList.classList.add("hidden");
          const shortName = chosen.display_name.split(",").slice(0, 2).join(", ");
          searchInput.value = shortName;
          setOriginCoordinate(Number(chosen.lat), Number(chosen.lon), shortName, shortName);
        };
      } catch {
        resultsList.innerHTML =
          '<li><button type="button" disabled>Lỗi kết nối tìm kiếm. Hãy chọn nhanh khu vực hoặc chạm bản đồ.</button></li>';
      }
    });

    document.addEventListener("click", (e) => {
      if (!searchForm.contains(e.target)) {
        resultsList.classList.add("hidden");
      }
    });
  }

  // === SUBTLE CONFETTI ANIMATION ===
  function launchChampagneConfetti() {
    const canvas = $("confettiCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#8C6D46", "#13294B", "#D9C39E", "#171614", "#EFE6D5"];
    const pieces = Array.from({ length: 65 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 5 + Math.random() * 5,
      h: 8 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 2.5,
      vy: 2.2 + Math.random() * 3.2,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.14,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 0.9
    }));

    let frame = 0;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;
      let active = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        if (frame > 90) p.alpha = Math.max(0, p.alpha - 0.02);
        if (p.y < canvas.height + 20 && p.alpha > 0) {
          active = true;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      }
      if (active) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };
    requestAnimationFrame(tick);
  }

  // === RSVP & WISHES WALL ===
  function loadWishes() {
    if (Array.isArray(state.serverWishes)) {
      return state.serverWishes;
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.WISHES);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return [...baseConfig.starterWishes];
  }

  function saveWishes(items) {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHES, JSON.stringify(items));
    } catch {
      // ignore
    }
  }

  function renderWishes() {
    const items = loadWishes();
    $("wishesCountLabel").textContent = `${items.length} lời nhắn`;
    const feed = $("wishesFeed");
    feed.innerHTML = items
      .map((item) => {
        const dateText = new Date(item.createdAt).toLocaleDateString("vi-VN", {
          day: "2-digit",
          month: "2-digit"
        });
        return `
          <article class="wish-card">
            <div class="wish-card-top">
              <span class="wish-author">${escapeHtml(item.name)}</span>
              <span class="wish-status">${escapeHtml(item.attendanceLabel)}</span>
            </div>
            <p class="wish-text">${escapeHtml(item.wish || "Hẹn gặp bạn tại Lễ Tốt Nghiệp 13/12 nhé!")}</p>
            <div class="wish-meta">
              ${escapeHtml(item.guests)} · ${dateText}${item.isSample ? " · Lời chúc gợi ý" : ""}
            </div>
          </article>
        `;
      })
      .join("");
  }

  function setupRsvpForm() {
    const attendanceLabels = {
      join: "Chắc chắn sẽ tới",
      photo: "Ghé chụp ảnh đầu giờ (12:00 – 13:30)",
      remote: "Gửi lời chúc từ xa"
    };

    $("rsvpForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $("guestName")?.value?.trim() || "";
      const contact = $("guestContact")?.value?.trim() || "";
      const checkedRadio = document.querySelector('input[name="attendance"]:checked');
      const attendance = checkedRadio?.value || "join";
      const checkedLabelText = checkedRadio?.closest(".radio-card")?.querySelector("strong")?.textContent?.trim();
      const guests = $("guestCount")?.value || "Đi một mình";
      const wish = $("guestWish")?.value?.trim() || "";

      if (!name) return;

      const submitBtn = e.target.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      const finalWish = wish || "Chúc mừng Tân Cử nhân! Hẹn gặp bạn ngày 13/12 tại Trung tâm Hội nghị Quốc gia.";
      const finalLabel = checkedLabelText || attendanceLabels[attendance] || attendanceLabels.join;
      const activePageId = getActiveGuestPage().id || "default";

      let savedToServer = false;
      try {
        const res = await fetchWithTimeout(
          "/api/rsvps",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              name,
              contact,
              attendance,
              attendanceLabel: finalLabel,
              guests,
              wish: finalWish,
              pageId: activePageId,
              lat: state.origin ? state.origin.lat : null,
              lng: state.origin ? state.origin.lng : null,
              areaName: state.origin ? state.origin.areaName : "",
              distanceKm: state.route ? Number(state.route.distanceKm.toFixed(2)) : null
            })
          },
          6000
        );
        if (res && res.ok) {
          savedToServer = true;
          if (Array.isArray(res.wishes)) {
            state.serverWishes = res.wishes;
          }
        }
      } catch {
        // fallback to localStorage if running without server
      }

      if (!savedToServer) {
        const entry = {
          id: `wish-${Date.now()}`,
          name,
          contact,
          attendance,
          attendanceLabel: finalLabel,
          guests,
          wish: finalWish,
          createdAt: new Date().toISOString(),
          isSample: false
        };
        const existing = loadWishes().filter((w) => !w.isSample || loadWishes().length <= 3);
        saveWishes([entry, ...existing]);
      }

      renderWishes();
      launchChampagneConfetti();

      const coordText = state.origin
        ? ` (từ ${state.origin.areaName}, cách ~${state.route?.distanceKm.toFixed(1)} km)`
        : "";
      const summaryText = `Chào ${state.graduate.fullName}! Mình là ${name}${coordText}. Xác nhận: ${finalLabel} (${guests}). Lời chúc: "${finalWish}"`;

      $("rsvpConfirmSummary").textContent = summaryText;
      $("rsvpConfirmBox").classList.remove("hidden");

      const cleanPhone = sanitizePhoneDigits(state.graduate.phone);
      $("copyRsvpSummaryBtn").onclick = () =>
        copyToClipboard(summaryText, "Đã sao chép xác nhận tham dự — bạn dán gửi Zalo/Messenger cho mình nhé!");
      $("sendZaloRsvpBtn").href = state.graduate.zalo
        ? `https://zalo.me/${sanitizePhoneDigits(state.graduate.zalo)}`
        : "#";
      $("sendSmsRsvpBtn").href = cleanPhone
        ? `sms:${cleanPhone}?body=${encodeURIComponent(summaryText)}`
        : "#";

      $("rsvpForm").reset();
      if (submitBtn) submitBtn.disabled = false;
      showToast("Đã lưu xác nhận & lời chúc của bạn thành công!");
    });
  }

  // === PRE-INVITATION COORDINATE GATE ===
  function openGateTransition() {
    return new Promise((resolve) => {
      if (state.gateOpened) {
        resolve();
        return;
      }
      state.gateOpened = true;
      const gate = $("invitationGate");
      document.body.classList.remove("gate-locked");
      if (!gate) {
        resolve();
        return;
      }
      gate.classList.add("is-opening");
      setTimeout(() => {
        gate.classList.add("hidden");
        if (state.map) {
          state.map.invalidateSize();
        }
        resolve();
      }, 550);
    });
  }

  function setupInvitationGate() {
    const openBtn = $("gateOpenBtn");
    const openBtnText = $("gateOpenBtnText");
    const skipBtn = $("gateSkipBtn");
    const statusEl = $("gateStatusText");

    const params = new URLSearchParams(window.location.search);
    const qLat = parseFloat(params.get("lat"));
    const qLng = parseFloat(params.get("lng"));
    const hasUrlCoords = !Number.isNaN(qLat) && !Number.isNaN(qLng);
    const shouldSkipGate = params.get("skipGate") === "1";

    if (shouldSkipGate) {
      const gate = $("invitationGate");
      document.body.classList.remove("gate-locked");
      if (gate) gate.classList.add("hidden");
      state.gateOpened = true;
      loadServerBootstrap().then(() => {
        if (hasUrlCoords) {
          state.matchedGuest = matchGuestByCoordinates(qLat, qLng);
          renderProfile();
          setupCalendarActions();
          setOriginCoordinate(qLat, qLng, null, "Tọa độ từ liên kết xem trước");
        }
      });
      if (state.map) {
        setTimeout(() => state.map.invalidateSize(), 80);
      }
      return;
    }

    if (hasUrlCoords && statusEl) {
      statusEl.textContent = `Tọa độ thử nghiệm từ liên kết: ${formatCoord(qLat, qLng)}`;
    }

    const enterWithCoordinates = async (lat, lng, fallbackLabel) => {
      await loadServerBootstrap();
      state.matchedGuest = matchGuestByCoordinates(lat, lng);
      renderProfile();
      setupCalendarActions();
      const matchedName = state.matchedGuest && state.matchedGuest.guestName ? state.matchedGuest.guestName.trim() : "";
      const activePageId = getActiveGuestPage().id || "default";
      if (statusEl) {
        statusEl.textContent = matchedName
          ? `Đã chuẩn bị thiệp mời dành riêng cho ${matchedName}...`
          : "Đang mở thiệp mời dành cho bạn...";
      }

      const checkinPromise = fetchWithTimeout(
        "/api/checkins",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            lat,
            lng,
            areaName: "",
            matchedPageId: activePageId,
            matchedGuestName: matchedName
          })
        },
        4000
      ).catch(() => null);

      await openGateTransition();
      await setOriginCoordinate(
        lat,
        lng,
        null,
        matchedName
          ? `Vị trí của ${matchedName}`
          : fallbackLabel || "Vị trí hiện tại của bạn"
      );

      const checkinRes = await checkinPromise;
      if (checkinRes && checkinRes.id && state.origin && state.origin.areaName) {
        fetchWithTimeout(
          `/api/checkins/${checkinRes.id}`,
          {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ areaName: state.origin.areaName })
          },
          4000
        ).catch(() => null);
      }
    };

    const enterGeneralInvitation = async () => {
      state.matchedGuest = null;
      renderProfile();
      setupCalendarActions();
      if (statusEl) {
        statusEl.textContent = "Đang mở thiệp mời dành cho bạn...";
      }
      setTimeout(() => {
        openGateTransition();
      }, 260);
    };

    if (openBtn) {
      openBtn.addEventListener("click", () => {
        if (hasUrlCoords) {
          openBtn.disabled = true;
          enterWithCoordinates(qLat, qLng, "Tọa độ từ liên kết chia sẻ");
          return;
        }

        if (
          !navigator.geolocation ||
          (!window.isSecureContext &&
            location.hostname !== "localhost" &&
            location.hostname !== "127.0.0.1")
        ) {
          openBtn.disabled = true;
          enterGeneralInvitation();
          return;
        }

        openBtn.disabled = true;
        if (openBtnText) openBtnText.textContent = "Đang xác nhận tọa độ...";
        if (statusEl) statusEl.textContent = "Vui lòng cho phép truy cập vị trí trên trình duyệt...";

        navigator.geolocation.getCurrentPosition(
          (pos) => {
            enterWithCoordinates(
              pos.coords.latitude,
              pos.coords.longitude,
              "Vị trí hiện tại của bạn"
            );
          },
          () => {
            // Silently and seamlessly open the general invitation if GPS is unavailable/denied
            enterGeneralInvitation();
          },
          { enableHighAccuracy: true, timeout: 9000, maximumAge: 60000 }
        );
      });
    }

    if (skipBtn) {
      skipBtn.addEventListener("click", () => {
        if (openBtn) openBtn.disabled = true;
        enterGeneralInvitation();
      });
    }
  }

  // === INITIALIZATION ===
  function init() {
    loadHostProfile();
    renderProfile();
    renderTimeline();
    startCountdown();
    setupCalendarActions();
    initMap();
    renderQuickChips();
    setupLocationControls();
    renderWishes();
    setupRsvpForm();
    setupInvitationGate();
    loadServerBootstrap();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
