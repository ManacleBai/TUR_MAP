const trip = {
  rangeLabel: "2026/4/25 - 2026/4/30",
  staySummary: "熊本 → 阿蘇周邊 → 宮崎 → 鹿兒島市",
  routeSummary:
    "前半段用租車完成熊本、阿蘇周邊、宮崎與鹿兒島的跨城移動，4/28 晚上還車，4/29 起改用市區交通，讓最後兩天更輕鬆。",
  heroTags: ["熊本入住", "阿蘇周邊住宿", "宮崎住宿", "鹿兒島市連住", "4/28 前還車", "不排阿蘇火山口"],
  constraints: [
    { label: "住宿固定", text: "4/25 住熊本、4/26 住阿蘇周邊、4/27 住宮崎、4/28-29 住鹿兒島市。" },
    { label: "避開阿蘇火山", text: "雖然住在阿蘇周邊，但改玩南阿蘇鐵道、草原騎馬與高千穗划舟，不安排阿蘇火山口。" },
    { label: "景點整合", text: "把黑豬肉、宮崎雞、砂蒸、騎馬、獨木舟、神話系景點、海洋館與阿蘇小火車都塞進去。" },
  ],
  days: [
    {
      id: "2026-04-25",
      dayLabel: "Day 1",
      dateLabel: "4/25 抵達日",
      title: "熊本暖身日",
      stay: "熊本市",
      route: "熊本機場 → 熊本市區",
      transportMode: "DRIVING",
      driveSummary: "開車約 50 分",
      summary: "中午抵達後先入住熊本市區，第一天只保留低強度活動，把體力留給後面長距離移動。",
      image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1400&q=80",
      imageCaption: "第一晚只住熊本，節奏放慢。",
      stops: [
        { time: "12:30", title: "抵達熊本機場與取車", detail: "假設熊本進、鹿兒島出，第一天直接進熊本市區。", meta: ["通勤 40 分", "自駕開始"] },
        { time: "15:00", title: "熊本城周邊散步", detail: "不塞太多景點，當作調整作息與自駕暖身。", meta: ["停留 1.5 小時", "市區散步"] },
        { time: "18:00", title: "市區晚餐與休息", detail: "隔天正式往阿蘇方向移動。", meta: ["熊本住宿", "早睡"] },
      ],
      mapStops: [
        { name: "熊本機場", coordinates: { lat: 32.8373, lng: 130.8550 } },
        { name: "熊本城", coordinates: { lat: 32.8062, lng: 130.7056 } },
        { name: "熊本市區住宿", coordinates: { lat: 32.8031, lng: 130.7079 } },
      ],
    },
    {
      id: "2026-04-26",
      dayLabel: "Day 2",
      dateLabel: "4/26",
      title: "阿蘇小火車、騎馬與高千穗划舟",
      stay: "阿蘇周邊",
      route: "熊本 → 南阿蘇鐵道 → 草原騎馬 → 高千穗峽划舟 → 阿蘇周邊住宿",
      transportMode: "DRIVING",
      driveSummary: "開車約 3 小時 40 分",
      summary: "這天把你指定的南阿蘇鐵道小火車、阿蘇草原騎馬和高千穗峽划舟全部集中同一天，會比較硬，但條件上最直接。",
      image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=80",
      imageCaption: "4/26 變成整段山區活動日，但三個指定活動會一次完成。",
      stops: [
        { time: "09:00", title: "熊本出發前往南阿蘇", detail: "早上先往南阿蘇鐵道移動。", meta: ["通勤 1 小時 20 分", "自駕"] },
        { time: "11:00", title: "南阿蘇鐵道小火車", detail: "把你指定的阿蘇小火車放在這天。", meta: ["停留 1.5 小時", "鐵道景觀"] },
        { time: "13:30", title: "阿蘇草原騎馬", detail: "用草原騎馬代替火山景點。", meta: ["停留 1.5 小時", "活動"] },
        { time: "16:30", title: "高千穗峽划舟", detail: "把划舟也集中到這一天，整體會是從阿蘇一路跑到高千穗的強行程。", meta: ["停留 1.5 小時", "水上活動"] },
        { time: "20:00", title: "入住阿蘇周邊旅館", detail: "晚一點回到阿蘇周邊住宿，這天會比較累。", meta: ["阿蘇住宿", "高強度"] },
      ],
      mapStops: [
        { name: "熊本市區住宿", coordinates: { lat: 32.8031, lng: 130.7079 } },
        { name: "高森站", coordinates: { lat: 32.8206, lng: 131.1242 } },
        { name: "阿蘇草原騎馬", coordinates: { lat: 32.9186, lng: 131.0810 } },
        { name: "高千穗峽", coordinates: { lat: 32.7067, lng: 131.3002 } },
        { name: "阿蘇周邊住宿", coordinates: { lat: 32.9519, lng: 131.0381 } },
      ],
    },
    {
      id: "2026-04-27",
      dayLabel: "Day 3",
      dateLabel: "4/27",
      title: "天岩戶神社與宮崎雞",
      stay: "宮崎市",
      route: "阿蘇周邊 → 天岩戶神社 → 青島神社海岸 → 宮崎市",
      transportMode: "DRIVING",
      driveSummary: "開車約 3 小時 20 分",
      summary: "因為划舟已經移到 4/26，這天改成比較順的神話景點和宮崎海岸線，晚上回市區吃宮崎雞。",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
      imageCaption: "4/27 改成神話景點與海岸節奏，整天會比前一天輕鬆一些。",
      stops: [
        { time: "09:00", title: "阿蘇周邊出發", detail: "這天改成順向往宮崎移動，不再塞划舟。", meta: ["通勤 1 小時 40 分", "自駕"] },
        { time: "11:00", title: "天岩戶神社", detail: "把神話系景點主軸留在這一天。", meta: ["停留 1.5 小時", "神話系"] },
        { time: "15:30", title: "青島神社與鬼之洗衣板海岸", detail: "補一個宮崎代表性的海岸景觀，讓行程更完整。", meta: ["停留 1.5 小時", "海岸景點"] },
        { time: "18:30", title: "宮崎雞晚餐", detail: "晚上回宮崎市吃宮崎雞，符合 4/27 住宮崎。", meta: ["宮崎雞", "宮崎住宿"] },
      ],
      mapStops: [
        { name: "阿蘇周邊住宿", coordinates: { lat: 32.9519, lng: 131.0381 } },
        { name: "天岩戶神社", coordinates: { lat: 32.7225, lng: 131.2731 } },
        { name: "青島神社", coordinates: { lat: 31.8036, lng: 131.4717 } },
        { name: "宮崎市住宿", coordinates: { lat: 31.9111, lng: 131.4238 } },
      ],
    },
    {
      id: "2026-04-28",
      dayLabel: "Day 4",
      dateLabel: "4/28",
      title: "霧島神話之里與砂蒸日",
      stay: "鹿兒島市",
      route: "宮崎 → 霧島神話之里公園 → 指宿砂蒸 → 鹿兒島市還車",
      transportMode: "DRIVING",
      driveSummary: "開車約 4 小時 40 分",
      summary: "因為車子只租到 4/28，把最需要車的神話之里和指宿砂蒸集中在這天做完。",
      image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1400&q=80",
      imageCaption: "最長移動日，但能把砂蒸和還車一次處理掉。",
      stops: [
        { time: "08:00", title: "宮崎出發前往霧島", detail: "先往鹿兒島方向推進。", meta: ["通勤 2 小時", "自駕"] },
        { time: "11:00", title: "霧島神話之里公園", detail: "補完整體神話主題。", meta: ["停留 1.5 小時", "神話系景點"] },
        { time: "15:30", title: "指宿砂蒸溫泉", detail: "把砂蒸放在還車前最有彈性。", meta: ["停留 2 小時", "砂蒸"] },
        { time: "20:00", title: "鹿兒島市入住與還車", detail: "晚上切換成市區模式。", meta: ["鹿兒島住宿", "結束租車"] },
      ],
      mapStops: [
        { name: "宮崎市住宿", coordinates: { lat: 31.9111, lng: 131.4238 } },
        { name: "霧島神話之里公園", coordinates: { lat: 31.8562, lng: 130.8624 } },
        { name: "指宿砂蒸會館", coordinates: { lat: 31.1983, lng: 130.6101 } },
        { name: "鹿兒島市住宿", coordinates: { lat: 31.5966, lng: 130.5571 } },
      ],
    },
    {
      id: "2026-04-29",
      dayLabel: "Day 5",
      dateLabel: "4/29",
      title: "櫻島晨景、黑豬肉與海洋館",
      stay: "鹿兒島市",
      route: "鹿兒島港 → 櫻島 → 黑豬肉午餐 → 海洋館",
      transportMode: "TRANSIT",
      driveSummary: "市區交通與渡輪為主",
      summary: "這天不再開車，把早上看火山、黑豬肉與海洋館集中成最舒服的一天。",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80",
      imageCaption: "火山景改看櫻島，不碰阿蘇火山。",
      stops: [
        { time: "08:00", title: "搭渡輪看櫻島火山晨景", detail: "把你要的早上看火山放在櫻島。", meta: ["渡輪", "火山晨景"] },
        { time: "12:00", title: "天文館黑豬肉午餐", detail: "中午回市區吃黑豬肉。", meta: ["黑豬肉", "午餐"] },
        { time: "14:30", title: "鹿兒島水族館", detail: "海洋館安排在午餐後，港區動線最順。", meta: ["停留 2 小時", "海洋館"] },
        { time: "18:00", title: "鹿兒島市晚餐自由活動", detail: "最後一晚保留一些空白。", meta: ["鹿兒島住宿", "低壓收尾"] },
      ],
      mapStops: [
        { name: "鹿兒島市住宿", coordinates: { lat: 31.5966, lng: 130.5571 } },
        { name: "櫻島渡輪碼頭", coordinates: { lat: 31.5962, lng: 130.5615 } },
        { name: "櫻島遊客中心", coordinates: { lat: 31.5853, lng: 130.6577 } },
        { name: "天文館黑豬肉", coordinates: { lat: 31.5924, lng: 130.5580 } },
        { name: "鹿兒島水族館", coordinates: { lat: 31.5984, lng: 130.5618 } },
      ],
    },
    {
      id: "2026-04-30",
      dayLabel: "Day 6",
      dateLabel: "4/30 返程日",
      title: "鹿兒島機場返程",
      stay: "離境",
      route: "鹿兒島市 → 鹿兒島機場",
      transportMode: "TRANSIT",
      driveSummary: "機場巴士約 55 分",
      summary: "最後一天不塞景點，直接留給退房、機場巴士和出境。",
      image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1400&q=80",
      imageCaption: "上午直接離開鹿兒島市，預留充足機場緩衝。",
      stops: [
        { time: "08:30", title: "退房與前往巴士站", detail: "先把交通處理乾淨。", meta: ["市區移動", "留緩衝"] },
        { time: "09:00", title: "巴士前往鹿兒島機場", detail: "不需要再租車，直接搭機場巴士。", meta: ["通勤 55 分", "大眾運輸"] },
        { time: "12:00", title: "鹿兒島機場出境返程", detail: "行程到這裡結束。", meta: ["返程", "中午航班"] },
      ],
      mapStops: [
        { name: "鹿兒島市住宿", coordinates: { lat: 31.5966, lng: 130.5571 } },
        { name: "鹿兒島機場", coordinates: { lat: 31.8031, lng: 130.7191 } },
      ],
    },
  ],
};

const dom = {
  heroTags: document.querySelector("#heroTags"),
  tripRangeLabel: document.querySelector("#tripRangeLabel"),
  staySummaryLabel: document.querySelector("#staySummaryLabel"),
  routeSummaryText: document.querySelector("#routeSummaryText"),
  constraintList: document.querySelector("#constraintList"),
  routeFlow: document.querySelector("#routeFlow"),
  dayList: document.querySelector("#dayList"),
  googleMapsApiKey: document.querySelector("#googleMapsApiKey"),
  connectGoogleMapsButton: document.querySelector("#connectGoogleMapsButton"),
  drawRouteButton: document.querySelector("#drawRouteButton"),
  mapStatusPill: document.querySelector("#mapStatusPill"),
  mapStatusText: document.querySelector("#mapStatusText"),
  mapCanvas: document.querySelector("#mapCanvas"),
  routeLegList: document.querySelector("#routeLegList"),
  travelModeSelect: document.querySelector("#travelModeSelect"),
  mapDaySelect: document.querySelector("#mapDaySelect"),
};

const state = { selectedMapDayId: trip.days[0].id };
const mapState = { isReady: false, map: null, markers: [], directionsService: null, directionsRenderer: null };
let googleMapsLoaderPromise = null;

function escapeHtml(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function renderHero() {
  dom.tripRangeLabel.textContent = trip.rangeLabel;
  dom.staySummaryLabel.textContent = trip.staySummary;
  dom.routeSummaryText.textContent = trip.routeSummary;
  dom.heroTags.innerHTML = trip.heroTags.map((tag) => `<span class="hero-tag">${escapeHtml(tag)}</span>`).join("");
}

function renderConstraints() {
  dom.constraintList.innerHTML = trip.constraints.map((item) => `<article class="constraint-card"><p>${escapeHtml(item.text)}</p><span>${escapeHtml(item.label)}</span></article>`).join("");
}

function renderRouteFlow() {
  dom.routeFlow.innerHTML = trip.days.map((day) => `<article class="route-node"><div class="route-node-day">${escapeHtml(day.dateLabel)}</div><div><h3>${escapeHtml(day.route)}</h3><p>住宿：${escapeHtml(day.stay)} · ${escapeHtml(day.driveSummary)} · ${escapeHtml(day.transportMode === "DRIVING" ? "自駕日" : "市區交通日")}</p></div></article>`).join("");
}

function renderDays() {
  dom.dayList.innerHTML = trip.days.map((day) => {
    const timeline = day.stops.map((stop) => `<article class="timeline-item"><div class="timeline-time">${escapeHtml(stop.time)}</div><div class="timeline-content"><h4>${escapeHtml(stop.title)}</h4><p>${escapeHtml(stop.detail)}</p><div class="timeline-detail">${stop.meta.map((meta) => `<span class="timeline-meta">${escapeHtml(meta)}</span>`).join("")}</div></div></article>`).join("");
    return `<article class="day-card"><div><div class="day-header"><div><p class="panel-kicker">${escapeHtml(day.dayLabel)}</p><h3>${escapeHtml(day.title)}</h3><p class="day-summary">${escapeHtml(day.summary)}</p></div><div class="day-meta"><span class="timeline-meta">${escapeHtml(day.dateLabel)}</span><span class="timeline-meta">${escapeHtml(day.stay)}</span><span class="timeline-meta">${escapeHtml(day.driveSummary)}</span></div></div><div class="timeline">${timeline}</div></div><div class="day-visual" style="background-image:url('${day.image}');"><div class="day-visual-body"><span class="route-stop-badge">${escapeHtml(day.route)}</span><p>${escapeHtml(day.imageCaption)}</p></div></div></article>`;
  }).join("");
}

function renderMapControls() {
  dom.mapDaySelect.innerHTML = trip.days.map((day) => `<option value="${day.id}">${escapeHtml(day.dateLabel)} · ${escapeHtml(day.title)}</option>`).join("");
  dom.mapDaySelect.value = state.selectedMapDayId;
  syncTravelModeToDay();
}

function syncTravelModeToDay() {
  const day = trip.days.find((item) => item.id === state.selectedMapDayId);
  if (day) dom.travelModeSelect.value = day.transportMode;
}

function loadStoredGoogleMapsKey() {
  const storedKey = window.localStorage.getItem("travelPlannerGoogleMapsApiKey") || "";
  dom.googleMapsApiKey.value = storedKey;
}

function setMapStatus(message, tone = "idle") {
  const toneLabels = { idle: "尚未連線", loading: "載入中", ready: "已連線", error: "連線失敗" };
  dom.mapStatusText.textContent = message;
  dom.mapStatusPill.textContent = toneLabels[tone] || toneLabels.idle;
}

async function ensureGoogleMapsLoaded(apiKey) {
  if (window.google?.maps?.importLibrary) return;
  if (!googleMapsLoaderPromise) {
    googleMapsLoaderPromise = new Promise((resolve, reject) => {
      const callbackName = "__travelPlannerGoogleMapsReady";
      const script = document.createElement("script");
      const params = new URLSearchParams({ key: apiKey, v: "weekly", loading: "async", callback: callbackName, language: "zh-TW", region: "JP" });
      window[callbackName] = () => { delete window[callbackName]; resolve(); };
      script.src = `https://maps.googleapis.com/maps/api/js?${params.toString()}`;
      script.async = true;
      script.onerror = () => { delete window[callbackName]; googleMapsLoaderPromise = null; reject(new Error("Google Maps JavaScript API 載入失敗")); };
      document.head.appendChild(script);
    });
  }
  return googleMapsLoaderPromise;
}

async function connectGoogleMaps() {
  const apiKey = dom.googleMapsApiKey.value.trim();
  if (!apiKey) { setMapStatus("請先輸入 Google Maps API Key。", "error"); return; }
  setMapStatus("正在載入 Google 地圖...", "loading");
  try {
    await ensureGoogleMapsLoaded(apiKey);
    await google.maps.importLibrary("maps");
    await google.maps.importLibrary("routes");
    window.localStorage.setItem("travelPlannerGoogleMapsApiKey", apiKey);
    initializeMap();
    await drawSelectedDayRoute();
    setMapStatus("Google 地圖已連線，現在顯示當日路線。", "ready");
  } catch (error) {
    console.error(error);
    setMapStatus("Google 地圖初始化失敗，請確認 API Key 與啟用的 API。", "error");
  }
}

function initializeMap() {
  if (!mapState.map) {
    dom.mapCanvas.innerHTML = "";
    mapState.map = new google.maps.Map(dom.mapCanvas, { center: { lat: 31.8, lng: 130.9 }, zoom: 7, mapTypeControl: false, streetViewControl: false, fullscreenControl: true });
    mapState.directionsService = new google.maps.DirectionsService();
    mapState.directionsRenderer = new google.maps.DirectionsRenderer({ map: mapState.map, suppressMarkers: true, polylineOptions: { strokeColor: "#1f6d73", strokeWeight: 5, strokeOpacity: 0.92 } });
  }
  mapState.isReady = true;
}

function clearMapMarkers() {
  mapState.markers.forEach((marker) => marker.setMap(null));
  mapState.markers = [];
}

function addMarker(stop, index) {
  const marker = new google.maps.Marker({ map: mapState.map, position: stop.coordinates, title: stop.name, label: `${index + 1}` });
  mapState.markers.push(marker);
}

async function drawSelectedDayRoute() {
  if (!mapState.isReady) { setMapStatus("先連接 Google 地圖，才能畫路線。", "idle"); return; }
  const day = trip.days.find((item) => item.id === state.selectedMapDayId);
  if (!day) return;
  setMapStatus(`正在繪製 ${day.dateLabel} 的路線...`, "loading");
  clearMapMarkers();
  day.mapStops.forEach((stop, index) => addMarker(stop, index));
  try {
    const response = await mapState.directionsService.route({
      origin: day.mapStops[0].coordinates,
      destination: day.mapStops[day.mapStops.length - 1].coordinates,
      waypoints: day.mapStops.slice(1, -1).map((stop) => ({ location: stop.coordinates, stopover: true })),
      travelMode: google.maps.TravelMode[dom.travelModeSelect.value] || google.maps.TravelMode.DRIVING,
    });
    mapState.directionsRenderer.setDirections(response);
    renderRouteLegs(response.routes[0]?.legs || []);
    setMapStatus(`${day.dateLabel} 路線已更新。`, "ready");
  } catch (error) {
    console.error(error);
    dom.routeLegList.innerHTML = '<div class="empty-state">Google Maps 暫時無法算出這一天的路線，請稍後再試。</div>';
    setMapStatus("Google Maps 路線計算失敗。", "error");
  }
}

function renderRouteLegs(legs) {
  if (!legs.length) {
    dom.routeLegList.innerHTML = '<div class="empty-state">這一天還沒有 Google Maps 分段資料。</div>';
    return;
  }
  dom.routeLegList.innerHTML = legs.map((leg, index) => `<article class="route-leg-item"><strong>第 ${index + 1} 段</strong><span>${escapeHtml(leg.start_address)} → ${escapeHtml(leg.end_address)}</span><span>${escapeHtml(leg.distance?.text || "-")} · ${escapeHtml(leg.duration?.text || "-")}</span></article>`).join("");
}

function setupEvents() {
  dom.mapDaySelect.addEventListener("change", () => {
    state.selectedMapDayId = dom.mapDaySelect.value;
    syncTravelModeToDay();
    if (mapState.isReady) drawSelectedDayRoute();
  });
  dom.connectGoogleMapsButton.addEventListener("click", connectGoogleMaps);
  dom.drawRouteButton.addEventListener("click", drawSelectedDayRoute);
}

function render() {
  renderHero();
  renderConstraints();
  renderRouteFlow();
  renderDays();
  renderMapControls();
}

loadStoredGoogleMapsKey();
setupEvents();
render();
