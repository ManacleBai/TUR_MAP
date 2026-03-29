const destinationCatalog = [
  {
    id: "sakurajima",
    name: "櫻島火山展望台",
    type: "景點",
    region: "鹿兒島",
    keywords: ["火山", "櫻島", "鹿兒島", "展望", "早上"],
    note: "適合安排在早上，天氣好時視野最清楚。",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
    duration: 90,
    driveFromPrevious: 35,
  },
  {
    id: "black-pork",
    name: "黑豬肉午餐",
    type: "美食",
    region: "鹿兒島",
    keywords: ["黑豬肉", "午餐", "鹿兒島", "美食"],
    note: "在天文館商圈附近安排最順，適合中午停留。",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
    duration: 70,
    driveFromPrevious: 15,
  },
  {
    id: "sunamushi",
    name: "指宿砂蒸溫泉",
    type: "體驗",
    region: "鹿兒島",
    keywords: ["砂蒸", "溫泉", "放鬆", "鹿兒島"],
    note: "下午安排最舒服，適合搭配海岸散步。",
    image:
      "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=80",
    duration: 120,
    driveFromPrevious: 70,
  },
  {
    id: "miyazaki-chicken",
    name: "宮崎雞炭烤晚餐",
    type: "美食",
    region: "宮崎",
    keywords: ["宮崎雞", "晚餐", "宮崎", "美食"],
    note: "適合排在宮崎市區入住前，交通方便。",
    image:
      "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=900&q=80",
    duration: 75,
    driveFromPrevious: 20,
  },
  {
    id: "aoshima",
    name: "青島神話海岸",
    type: "景點",
    region: "宮崎",
    keywords: ["神話", "海岸", "宮崎", "神社", "海景"],
    note: "神社、鬼之洗衣板和海景可以一起走。",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    duration: 110,
    driveFromPrevious: 35,
  },
  {
    id: "umagase",
    name: "都井岬騎馬體驗",
    type: "體驗",
    region: "宮崎",
    keywords: ["騎馬", "海岬", "宮崎", "戶外"],
    note: "較適合半日安排，沿海公路很有旅行感。",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80",
    duration: 150,
    driveFromPrevious: 80,
  },
  {
    id: "canoe",
    name: "球磨川獨木舟",
    type: "體驗",
    region: "人吉",
    keywords: ["獨木舟", "人吉", "球磨川", "戶外"],
    note: "建議安排在上午，河面和光線都更穩定。",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
    duration: 130,
    driveFromPrevious: 25,
  },
  {
    id: "aquarium",
    name: "海洋館慢遊",
    type: "景點",
    region: "鹿兒島",
    keywords: ["海洋館", "親子", "室內", "鹿兒島"],
    note: "如果遇到下雨，這是很穩定的備案。",
    image:
      "https://images.unsplash.com/photo-1520637836862-4d197d17c55a?auto=format&fit=crop&w=900&q=80",
    duration: 100,
    driveFromPrevious: 18,
  },
  {
    id: "airport",
    name: "鹿兒島機場進出",
    type: "交通",
    region: "鹿兒島",
    keywords: ["機場", "鹿兒島", "航班", "抵達", "返程"],
    note: "進出點固定，可作為首尾日的交通節點。",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80",
    duration: 60,
    driveFromPrevious: 0,
  },
  {
    id: "hitoyoshi-stay",
    name: "人吉溫泉住宿",
    type: "住宿",
    region: "人吉",
    keywords: ["人吉", "住宿", "溫泉", "飯店"],
    note: "作為中繼點很適合，能串鹿兒島與宮崎。",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    duration: 720,
    driveFromPrevious: 95,
  },
];

const dayThemes = [
  "抵達暖身",
  "火山與城市",
  "海岸與溫泉",
  "宮崎公路旅行",
  "戶外體驗",
  "返程收束",
];

const defaultPrompt =
  "要去日本的鹿兒島 打算自駕 幫我安排行程 想做一點類似環島的動作 鹿兒島 宮崎 等等 早上看火山 吃黑豬肉 吃宮崎雞 沙蒸 騎馬 獨木舟 神話的理公園 海洋館 4/25 中午到日本機場 4/30 中午就坐飛機回去了 可以住在人吉 我們不看阿蘇火山";

const dom = {
  daysBoard: document.querySelector("#daysBoard"),
  dailyPreviewGrid: document.querySelector("#dailyPreviewGrid"),
  keywordInput: document.querySelector("#keywordInput"),
  suggestionResults: document.querySelector("#suggestionResults"),
  suggestionDaySelect: document.querySelector("#suggestionDaySelect"),
  suggestionTemplate: document.querySelector("#suggestionTemplate"),
  tripPrompt: document.querySelector("#tripPrompt"),
  promptInsights: document.querySelector("#promptInsights"),
  tripRangeLabel: document.querySelector("#tripRangeLabel"),
  tripDayCount: document.querySelector("#tripDayCount"),
  tripStopCount: document.querySelector("#tripStopCount"),
  routeHeadline: document.querySelector("#routeHeadline"),
  routeSubline: document.querySelector("#routeSubline"),
  generatePlanButton: document.querySelector("#generatePlanButton"),
  resetPlanButton: document.querySelector("#resetPlanButton"),
  searchSuggestionsButton: document.querySelector("#searchSuggestionsButton"),
  loadSampleTrip: document.querySelector("#loadSampleTrip"),
};

let dragState = null;

const state = {
  trip: buildTripFromPrompt(defaultPrompt),
};

function buildTripFromPrompt(promptText) {
  const plan = interpretPrompt(promptText);
  const start = new Date(`${plan.startDate}T00:00:00`);
  const days = [];

  for (let index = 0; index < plan.dayCount; index += 1) {
    const currentDate = new Date(start);
    currentDate.setDate(start.getDate() + index);
    days.push({
      id: `day-${index + 1}`,
      title: `Day ${index + 1}`,
      dateLabel: formatDate(currentDate),
      theme: dayThemes[index] || "自由安排",
      baseRegion: plan.route[index] || plan.route[plan.route.length - 1] || "鹿兒島",
      stops: [],
    });
  }

  const planStops = [
    [
      stopFromCatalog("airport", "12:30"),
      customStop("鹿兒島市區取車", "交通", "14:00", 45, 30, "抵達後先取車，進市區休息。"),
      customStop("天文館散步", "景點", "16:00", 90, 20, "用輕鬆步調暖身，先感受城市氛圍。"),
    ],
    [
      stopFromCatalog("sakurajima", "08:00"),
      stopFromCatalog("black-pork", "12:00"),
      stopFromCatalog("aquarium", "14:20"),
    ],
    [
      stopFromCatalog("sunamushi", "09:00"),
      customStop("海邊咖啡與日落", "美食", "17:00", 80, 45, "保留一段慢節奏，適合休息拍照。"),
    ],
    [
      stopFromCatalog("aoshima", "09:30"),
      stopFromCatalog("miyazaki-chicken", "18:00"),
    ],
    [
      stopFromCatalog("umagase", "08:40"),
      stopFromCatalog("canoe", "14:30"),
      stopFromCatalog("hitoyoshi-stay", "18:30"),
    ],
    [
      customStop("人吉早餐與退房", "美食", "08:30", 60, 0, "慢慢收行李，準備回程。"),
      stopFromCatalog("airport", "10:30"),
    ],
  ];

  days.forEach((day, dayIndex) => {
    const assignedStops = planStops[dayIndex] || [];
    day.stops = assignedStops
      .filter((stop) => !plan.exclusions.some((keyword) => stop.name.includes(keyword)))
      .map((stop, stopIndex) => ({
        ...stop,
        id: `${day.id}-stop-${stopIndex + 1}-${stop.id}`,
      }));
  });

  return {
    prompt: promptText,
    title: `${plan.destinations.join("・")}自駕旅程`,
    rangeLabel: `${plan.arrivalLabel} - ${plan.departureLabel}`,
    dayCount: days.length,
    route: plan.route,
    notes: plan.insights,
    days,
  };
}

function interpretPrompt(promptText) {
  const normalized = promptText.replace(/\s+/g, " ").trim();
  const hasMiyazaki = /宮崎/.test(normalized);
  const hasHitoyoshi = /人吉/.test(normalized);
  const hasLoopTrip = /環島|類似環島/.test(normalized);
  const exclusions = [];
  const parsedDates = extractDatesFromPrompt(normalized);

  if (/阿蘇/.test(normalized)) {
    exclusions.push("阿蘇");
  }

  const route = ["鹿兒島", "鹿兒島", "指宿", hasMiyazaki ? "宮崎" : "鹿兒島", hasHitoyoshi ? "人吉" : "鹿兒島", "鹿兒島機場"];
  const insights = [
    "辨識到自駕需求，路線以連續移動和停留效率為主。",
    hasLoopTrip ? "加入環狀移動感，避免重複折返。" : "保留相對順向的城際移動節奏。",
    hasMiyazaki ? "已把宮崎納入主軸，安排海岸與美食。" : "目前以鹿兒島周邊為核心。",
    hasHitoyoshi ? "中途入住人吉，降低跨城移動疲勞。" : "未指定中途住宿城市，預設連續住鹿兒島。",
  ];

  return {
    startDate: parsedDates.startDate,
    arrivalLabel: `${parsedDates.startMonthDay} 中午抵達`,
    departureLabel: `${parsedDates.endMonthDay} 中午返程`,
    dayCount: parsedDates.dayCount,
    destinations: hasMiyazaki ? ["鹿兒島", "宮崎", hasHitoyoshi ? "人吉" : "鹿兒島"] : ["鹿兒島"],
    route,
    exclusions,
    insights,
  };
}

function extractDatesFromPrompt(promptText) {
  const matches = [...promptText.matchAll(/(\d{1,2})\/(\d{1,2})/g)];
  const year = new Date().getFullYear();

  if (matches.length >= 2) {
    const [, startMonth, startDay] = matches[0];
    const [, endMonth, endDay] = matches[matches.length - 1];
    const startDate = new Date(`${year}-${padNumber(startMonth)}-${padNumber(startDay)}T00:00:00`);
    const endDate = new Date(`${year}-${padNumber(endMonth)}-${padNumber(endDay)}T00:00:00`);
    const diffDays = Math.round((endDate - startDate) / 86400000) + 1;

    return {
      startDate: `${year}-${padNumber(startMonth)}-${padNumber(startDay)}`,
      startMonthDay: `${Number(startMonth)}/${Number(startDay)}`,
      endMonthDay: `${Number(endMonth)}/${Number(endDay)}`,
      dayCount: Math.max(1, diffDays),
    };
  }

  return {
    startDate: `${year}-04-25`,
    startMonthDay: "4/25",
    endMonthDay: "4/30",
    dayCount: 6,
  };
}

function stopFromCatalog(id, time) {
  const item = destinationCatalog.find((entry) => entry.id === id);
  return {
    ...item,
    time,
  };
}

function customStop(name, type, time, duration, driveFromPrevious, note) {
  return {
    id: slugify(name),
    name,
    type,
    region: "自訂",
    keywords: [],
    note,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    duration,
    driveFromPrevious,
    time,
  };
}

function slugify(text) {
  return text.toLowerCase().replace(/\s+/g, "-");
}

function padNumber(value) {
  return String(value).padStart(2, "0");
}

function formatDate(date) {
  return `${date.getMonth() + 1}/${date.getDate()} ${["日", "一", "二", "三", "四", "五", "六"][date.getDay()]}`;
}

function formatMinutes(minutes) {
  const safeMinutes = Math.max(0, Math.round(minutes));
  const hours = Math.floor(safeMinutes / 60);
  const remain = safeMinutes % 60;

  if (!hours) {
    return `${remain} 分`;
  }

  if (!remain) {
    return `${hours} 小時`;
  }

  return `${hours} 小時 ${remain} 分`;
}

function render() {
  renderTripSummary();
  renderInsights();
  renderPreviews();
  renderDays();
}

function renderTripSummary() {
  const trip = state.trip;
  const allStops = trip.days.flatMap((day) => day.stops);
  const routeHeadline = trip.route.slice(0, 4).join(" → ");
  const totalDriveMinutes = trip.days.reduce((sum, day) => {
    return sum + day.stops.reduce((daySum, stop) => daySum + (stop.driveFromPrevious || 0), 0);
  }, 0);

  dom.tripRangeLabel.textContent = trip.rangeLabel;
  dom.tripDayCount.textContent = `${trip.dayCount} 天`;
  dom.tripStopCount.textContent = `${allStops.length} 個`;
  dom.routeHeadline.textContent = routeHeadline;
  dom.routeSubline.textContent = `目前共有 ${allStops.length} 個停靠點，總移動時間約 ${formatMinutes(totalDriveMinutes)}。`;
  renderDaySelect();
}

function renderInsights() {
  dom.promptInsights.innerHTML = "";
  state.trip.notes.forEach((insight) => {
    const item = document.createElement("li");
    item.textContent = insight;
    dom.promptInsights.appendChild(item);
  });
}

function renderPreviews() {
  dom.dailyPreviewGrid.innerHTML = "";

  state.trip.days.forEach((day) => {
    const coverStop = day.stops[0] || {};
    const card = document.createElement("article");
    card.className = "preview-card";
    card.style.background = `center / cover no-repeat url("${coverStop.image || destinationCatalog[0].image}")`;
    card.innerHTML = `
      <div class="preview-card-body">
        <span class="route-badge">${day.dateLabel}</span>
        <h3>${day.theme}</h3>
        <p>${buildDayPreviewText(day)}</p>
      </div>
    `;
    dom.dailyPreviewGrid.appendChild(card);
  });
}

function buildDayPreviewText(day) {
  if (!day.stops.length) {
    return "這一天還沒安排停靠點，可以從右邊關鍵字推薦直接加入。";
  }

  const stopNames = day.stops.slice(0, 3).map((stop) => stop.name).join("、");
  return `${day.baseRegion}主軸，重點包含 ${stopNames}。`;
}

function renderDays() {
  dom.daysBoard.innerHTML = "";

  state.trip.days.forEach((day) => {
    const card = document.createElement("article");
    card.className = "day-card";
    card.innerHTML = `
      <div class="day-header">
        <div>
          <span class="route-badge">${day.dateLabel}</span>
          <h3>${day.title}</h3>
          <p>${day.theme}</p>
        </div>
        <div class="day-stats">
          <div>${day.baseRegion}</div>
          <div>${formatMinutes(totalDriveForDay(day))} 移動</div>
        </div>
      </div>
    `;

    const stopList = document.createElement("div");
    stopList.className = "stop-list";
    stopList.dataset.dayId = day.id;
    setupDropZone(stopList, day.id);

    if (!day.stops.length) {
      const emptyState = document.createElement("div");
      emptyState.className = "empty-state";
      emptyState.textContent = "把推薦卡片加進來，或在底下手動新增。";
      stopList.appendChild(emptyState);
    } else {
      day.stops.forEach((stop) => {
        stopList.appendChild(createStopCard(day.id, stop));
      });
    }

    const form = document.createElement("form");
    form.className = "add-form";
    form.innerHTML = `
      <input name="stopName" type="text" placeholder="新增自訂景點或餐廳">
      <button class="add-submit" type="submit">加入這一天</button>
    `;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const input = form.elements.stopName;
      const value = input.value.trim();

      if (!value) {
        return;
      }

      addStopToDay(day.id, customStop(value, "自訂", "15:00", 90, 20, "由使用者手動新增。"));
      input.value = "";
    });

    card.appendChild(stopList);
    card.appendChild(form);
    dom.daysBoard.appendChild(card);
  });
}

function createStopCard(dayId, stop) {
  const card = document.createElement("article");
  card.className = "stop-card";
  card.draggable = true;
  card.dataset.dayId = dayId;
  card.dataset.stopId = stop.id;
  card.innerHTML = `
    <div class="stop-topline">
      <span class="stop-time">${stop.time || "彈性安排"}</span>
      <span class="route-badge">${stop.region || "旅程"}</span>
    </div>
    <h4>${stop.name}</h4>
    <p>${stop.note || "可自由調整順序與停留時間。"}</p>
    <div class="stop-footer">
      <div class="stop-tags">
        <span class="stop-tag">${stop.type} · 停留 ${formatMinutes(stop.duration || 0)}</span>
        <span class="stop-tag">移動 ${formatMinutes(stop.driveFromPrevious || 0)}</span>
      </div>
      <button class="remove-button" type="button">移除</button>
    </div>
  `;

  card.addEventListener("dragstart", () => {
    dragState = { sourceDayId: dayId, stopId: stop.id };
    card.classList.add("dragging");
  });

  card.addEventListener("dragend", () => {
    dragState = null;
    card.classList.remove("dragging");
    document.querySelectorAll(".stop-list").forEach((list) => list.classList.remove("drag-over"));
  });

  card.querySelector(".remove-button").addEventListener("click", () => {
    removeStop(dayId, stop.id);
  });

  return card;
}

function setupDropZone(element, targetDayId) {
  element.addEventListener("dragover", (event) => {
    event.preventDefault();
    element.classList.add("drag-over");
  });

  element.addEventListener("dragleave", () => {
    element.classList.remove("drag-over");
  });

  element.addEventListener("drop", (event) => {
    event.preventDefault();
    element.classList.remove("drag-over");

    if (!dragState) {
      return;
    }

    moveStop(dragState.sourceDayId, targetDayId, dragState.stopId);
  });
}

function moveStop(sourceDayId, targetDayId, stopId) {
  const sourceDay = state.trip.days.find((day) => day.id === sourceDayId);
  const targetDay = state.trip.days.find((day) => day.id === targetDayId);

  if (!sourceDay || !targetDay) {
    return;
  }

  const stopIndex = sourceDay.stops.findIndex((stop) => stop.id === stopId);

  if (stopIndex === -1) {
    return;
  }

  const [stop] = sourceDay.stops.splice(stopIndex, 1);
  targetDay.stops.push(stop);
  render();
}

function removeStop(dayId, stopId) {
  const day = state.trip.days.find((entry) => entry.id === dayId);

  if (!day) {
    return;
  }

  day.stops = day.stops.filter((stop) => stop.id !== stopId);
  render();
}

function addStopToDay(dayId, stop) {
  const day = state.trip.days.find((entry) => entry.id === dayId);

  if (!day) {
    return;
  }

  day.stops.push({
    ...stop,
    id: `${dayId}-${Date.now()}`,
  });
  render();
}

function totalDriveForDay(day) {
  return day.stops.reduce((sum, stop) => sum + (stop.driveFromPrevious || 0), 0);
}

function searchSuggestions() {
  const keyword = dom.keywordInput.value.trim().toLowerCase();
  const filtered = destinationCatalog.filter((item) => {
    if (!keyword) {
      return true;
    }

    return [item.name, item.region, item.type, ...item.keywords]
      .join(" ")
      .toLowerCase()
      .includes(keyword);
  });

  renderSuggestions(filtered);
}

function renderSuggestions(items) {
  dom.suggestionResults.innerHTML = "";

  if (!items.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "找不到相符景點，試試看別的關鍵字。";
    dom.suggestionResults.appendChild(empty);
    return;
  }

  items.forEach((item) => {
    const node = dom.suggestionTemplate.content.firstElementChild.cloneNode(true);
    node.querySelector(".suggestion-type").textContent = `${item.type} · ${item.region}`;
    node.querySelector(".suggestion-name").textContent = item.name;
    node.querySelector(".suggestion-meta").textContent = `${item.note} 停留約 ${formatMinutes(item.duration)}。`;
    node.addEventListener("click", () => {
      const targetDayId = dom.suggestionDaySelect.value || state.trip.days[0].id;
      addStopToDay(targetDayId, stopFromCatalog(item.id, "13:00"));
    });
    dom.suggestionResults.appendChild(node);
  });
}

function renderDaySelect() {
  const selectedValue = dom.suggestionDaySelect.value;
  dom.suggestionDaySelect.innerHTML = "";

  state.trip.days.forEach((day) => {
    const option = document.createElement("option");
    option.value = day.id;
    option.textContent = `${day.title} · ${day.dateLabel}`;
    dom.suggestionDaySelect.appendChild(option);
  });

  if (selectedValue && state.trip.days.some((day) => day.id === selectedValue)) {
    dom.suggestionDaySelect.value = selectedValue;
  }
}

function generateFromPrompt() {
  const promptText = dom.tripPrompt.value.trim() || defaultPrompt;
  state.trip = buildTripFromPrompt(promptText);
  render();
}

function setupEvents() {
  dom.searchSuggestionsButton.addEventListener("click", searchSuggestions);
  dom.keywordInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      searchSuggestions();
    }
  });

  dom.generatePlanButton.addEventListener("click", generateFromPrompt);

  dom.resetPlanButton.addEventListener("click", () => {
    dom.tripPrompt.value = defaultPrompt;
    state.trip = buildTripFromPrompt(defaultPrompt);
    render();
  });

  dom.loadSampleTrip.addEventListener("click", () => {
    state.trip = buildTripFromPrompt(defaultPrompt);
    render();
    document.querySelector("#planner-board").scrollIntoView({ behavior: "smooth" });
  });

  document.querySelectorAll("[data-scroll-target]").forEach((button) => {
    button.addEventListener("click", () => {
      const target = document.getElementById(button.dataset.scrollTarget);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

setupEvents();
render();
renderSuggestions(destinationCatalog.slice(0, 6));
