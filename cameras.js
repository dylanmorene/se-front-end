/* ===== Cameras Page Logic (Add + Edit auto-fill + Delete select any + Photo + Calendar) ===== */

const CATEGORY = "cameras";
const LABEL_SINGULAR = "Camera";

/* ===== Dropdown menu ===== */
const catMenuBtn = document.getElementById("catMenuBtn");
const catMenu = document.getElementById("catMenu");
const addItemBtn = document.getElementById("addItemBtn");
const editItemBtn = document.getElementById("editItemBtn");
const deleteMenuBtn = document.getElementById("deleteMenuBtn");

function closeMenu(){ catMenu.classList.add("hidden"); }
function toggleMenu(){ catMenu.classList.toggle("hidden"); }

catMenuBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleMenu();
});
document.addEventListener("click", closeMenu);
catMenu?.addEventListener("click", (e) => e.stopPropagation());

/* ===== Add/Edit Modal refs ===== */
const addItemModal = document.getElementById("addItemModal");
const addItemTitle = document.getElementById("addItemTitle");
const addItemForm = document.getElementById("addItemForm");
const addItemError = document.getElementById("addItemError");
const closeAddItemModal = document.getElementById("closeAddItemModal");
const cancelAddItem = document.getElementById("cancelAddItem");
const saveItemBtn = document.getElementById("saveItemBtn");

// Photo refs
const photoInput = document.getElementById("photoInput");
const photoPreview = document.getElementById("photoPreview");
const photoPreviewImg = document.getElementById("photoPreviewImg");
const removePhotoBtn = document.getElementById("removePhotoBtn");

/* ===== Delete Modal refs ===== */
const deleteModal = document.getElementById("deleteModal");
const deleteSelect = document.getElementById("deleteSelect");
const deleteError = document.getElementById("deleteError");
const closeDeleteModal = document.getElementById("closeDeleteModal");
const cancelDelete = document.getElementById("cancelDelete");
const confirmDelete = document.getElementById("confirmDelete");

/* ===== Right panel DOM refs ===== */
const itemList = document.getElementById("itemList");
const unitNo = document.getElementById("unitNo");
const brand = document.getElementById("brand");
const model = document.getElementById("model");
const type = document.getElementById("type");
const statusPill = document.getElementById("statusPill");

const purchased = document.getElementById("purchased");
const completed = document.getElementById("completed");
const daysRented = document.getElementById("daysRented");
const price = document.getElementById("price");

const historyRows = document.getElementById("historyRows");

/* ===== state ===== */
let items = getCategoryItems(CATEGORY);
let activeId = items[0]?.id || null;
let selectedDate = null;

// modal mode
let modalMode = "add"; // "add" | "edit"
let editingId = null;

// photo state
let photoDataUrl = "";
let photoRemoved = false;
let editOriginalIcon = "icons/80d.png";
let lastFocusedEl = null;

/* ===== seed once (only if empty) ===== */
if (!items.length) {
  InventoryDB[CATEGORY] = [
    {
      id: "canon-80d",
      icon: "icons/80d.png",
      name: "80d",
      sub: "Canon camera",
      status: "Available",
      info: {
        unitNo: "00823",
        brand: "Canon",
        model: "80d",
        type: "DSLR",
        purchased: "June, 2024",
        completed: "20",
        daysRented: "52",
        price: "₱500 / day",
      },
      history: [
        { days:"04", code:"#CR01018", date:"Oct 1 - Oct 18", status:"Completed", start:"2025-10-01", end:"2025-10-18" },
        { days:"03", code:"#CR01007", date:"Oct 1 - Oct 3",  status:"Cancelled", start:"2025-10-01", end:"2025-10-03" },
        { days:"05", code:"#CR00932", date:"Sept 1 - Sept 2", status:"Completed", start:"2025-09-01", end:"2025-09-02" },
      ]
    },
    {
      id: "canon-m50",
      icon: "icons/m50.png",
      name: "M50 Mark II",
      sub: "Canon camera",
      status: "Unavailable",
      info: {
        unitNo: "00611",
        brand: "Canon",
        model: "M50 Mark II",
        type: "Mirrorless",
        purchased: "March, 2024",
        completed: "12",
        daysRented: "31",
        price: "₱450 / day",
      },
      history: [
        { days:"02", code:"#CR01055", date:"Oct 12 - Oct 13", status:"Cancelled", start:"2025-10-12", end:"2025-10-13" },
        { days:"06", code:"#CR01044", date:"Oct 5 - Oct 10",  status:"Completed", start:"2025-10-05", end:"2025-10-10" },
      ]
    },
    {
      id: "osmo-pocket2",
      icon: "icons/osmo.png",
      name: "Osmo Pocket 2",
      sub: "DJI pocket",
      status: "Available",
      info: {
        unitNo: "00901",
        brand: "DJI",
        model: "Osmo Pocket 2",
        type: "Pocket Cam",
        purchased: "July, 2024",
        completed: "8",
        daysRented: "19",
        price: "₱300 / day",
      },
      history: [
        { days:"03", code:"#CR01021", date:"Oct 4 - Oct 6", status:"Completed", start:"2025-10-04", end:"2025-10-06" },
      ]
    },
    {
      id: "instax-link",
      icon: "icons/instax.png",
      name: "Instax Link",
      sub: "Fuji printer",
      status: "Unavailable",
      info: {
        unitNo: "00420",
        brand: "Fujifilm",
        model: "Instax Link",
        type: "Printer",
        purchased: "Jan, 2024",
        completed: "5",
        daysRented: "10",
        price: "₱200 / day",
      },
      history: [
        { days:"01", code:"#CR01002", date:"Oct 2 - Oct 2", status:"Cancelled", start:"2025-10-02", end:"2025-10-02" },
      ]
    },
    {
      id: "mini-se-fly",
      icon: "icons/mini2.png",
      name: "Mini 2 SE Fly",
      sub: "DJI drone",
      status: "Maintenance",
      info: {
        unitNo: "00777",
        brand: "DJI",
        model: "Mini 2 SE Fly",
        type: "Drone",
        purchased: "Aug, 2024",
        completed: "3",
        daysRented: "7",
        price: "₱700 / day",
      },
      history: [
        { days:"02", code:"#CR01011", date:"Oct 8 - Oct 9", status:"Completed", start:"2025-10-08", end:"2025-10-09" },
      ]
    }
  ];

  saveDB();
  items = getCategoryItems(CATEGORY);
  activeId = items[0]?.id || null;
}

/* ===== helpers ===== */
function badgeClass(status){
  const s = (status || "").toLowerCase();
  if (s.includes("unavail")) return "bad";
  if (s.includes("avail")) return "good";
  return "warn";
}
function statusClass(status){
  const s = (status || "").toLowerCase();
  if (s.includes("unavail")) return "bad";
  if (s.includes("avail")) return "";
  return "warn";
}
function makeId(str){
  return (str || "item")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") + "-" + Date.now();
}
function parsePriceNumber(priceText){
  const m = (priceText || "").match(/([\d,]+)/);
  if (!m) return "";
  return m[1].replace(/,/g, "");
}
function refreshFromDB(){
  items = getCategoryItems(CATEGORY);
}

/* ===== Photo helpers ===== */
function resetPhoto(){
  photoDataUrl = "";
  if (photoInput) photoInput.value = "";
  if (photoPreviewImg) {
    photoPreviewImg.src = "";
    photoPreviewImg.style.display = "none";
  }
  const placeholder = photoPreview?.querySelector(".photo-placeholder");
  if (placeholder) placeholder.style.display = "block";
}
function showPhoto(dataUrl){
  photoDataUrl = dataUrl;
  if (photoPreviewImg) {
    photoPreviewImg.src = dataUrl;
    photoPreviewImg.style.display = "block";
  }
  const placeholder = photoPreview?.querySelector(".photo-placeholder");
  if (placeholder) placeholder.style.display = "none";
}

photoInput?.addEventListener("change", () => {
  addItemError.textContent = "";
  const file = photoInput.files?.[0];
  if (!file) return;

  const maxBytes = 1.5 * 1024 * 1024;
  if (file.size > maxBytes) {
    addItemError.textContent = "Photo is too large. Please use an image under 1.5MB.";
    resetPhoto();
    return;
  }
  if (!file.type.startsWith("image/")) {
    addItemError.textContent = "Please upload a valid image file (PNG/JPG).";
    resetPhoto();
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    const result = reader.result?.toString() || "";
    if (!result.startsWith("data:image/")) {
      addItemError.textContent = "Invalid image file.";
      resetPhoto();
      return;
    }
    photoRemoved = false;
    showPhoto(result);
  };
  reader.readAsDataURL(file);
});

removePhotoBtn?.addEventListener("click", () => {
  photoRemoved = true;
  resetPhoto();
});

/* ===== Add/Edit modal open/close ===== */
function openAddEditModalBase(){
  lastFocusedEl = document.activeElement;
  addItemError.textContent = "";

  addItemModal.classList.remove("hidden");
  addItemModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  addItemModal.querySelector("input, select")?.focus();
}
function closeAddEditModal(){
  addItemModal.classList.add("hidden");
  addItemModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  lastFocusedEl?.focus();
}
closeAddItemModal?.addEventListener("click", closeAddEditModal);
cancelAddItem?.addEventListener("click", closeAddEditModal);
addItemModal?.addEventListener("click", (e) => {
  if (e.target?.dataset?.close === "true") closeAddEditModal();
});

/* ===== Delete modal open/close ===== */
function openDeleteModal(){
  lastFocusedEl = document.activeElement;
  deleteError.textContent = "";
  populateDeleteSelect();

  deleteModal.classList.remove("hidden");
  deleteModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  deleteSelect?.focus();
}
function closeDeleteModalFn(){
  deleteModal.classList.add("hidden");
  deleteModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  lastFocusedEl?.focus();
}
closeDeleteModal?.addEventListener("click", closeDeleteModalFn);
cancelDelete?.addEventListener("click", closeDeleteModalFn);
deleteModal?.addEventListener("click", (e) => {
  if (e.target?.dataset?.close === "true") closeDeleteModalFn();
});

/* close on ESC */
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!addItemModal.classList.contains("hidden")) closeAddEditModal();
    if (!deleteModal.classList.contains("hidden")) closeDeleteModalFn();
  }
});

/* ===== Dropdown actions ===== */
addItemBtn?.addEventListener("click", () => {
  closeMenu();

  modalMode = "add";
  editingId = null;
  editOriginalIcon = "icons/80d.png";
  photoRemoved = false;

  addItemTitle.textContent = `Add New ${LABEL_SINGULAR}`;
  saveItemBtn.textContent = "Save Item";

  addItemForm.reset();
  resetPhoto();

  openAddEditModalBase();
});

editItemBtn?.addEventListener("click", () => {
  closeMenu();
  if (!activeId) return;

  const it = items.find(x => x.id === activeId);
  if (!it) return;

  modalMode = "edit";
  editingId = it.id;
  editOriginalIcon = it.icon || "icons/80d.png";
  photoRemoved = false;

  addItemTitle.textContent = `Edit ${LABEL_SINGULAR}`;
  saveItemBtn.textContent = "Save Changes";

  // ✅ AUTO-FILL
  addItemForm.unitNo.value = it.info.unitNo || "";
  addItemForm.brand.value = it.info.brand || "";
  addItemForm.name.value = it.name || "";
  addItemForm.sub.value = it.sub || "";
  addItemForm.type.value = it.info.type || "";
  addItemForm.status.value = it.status || "";
  addItemForm.purchased.value = it.info.purchased || "";
  addItemForm.pricePerDay.value = parsePriceNumber(it.info.price) || "";

  resetPhoto();
  if ((it.icon || "").startsWith("data:image/")) showPhoto(it.icon);

  openAddEditModalBase();
});

deleteMenuBtn?.addEventListener("click", () => {
  closeMenu();
  openDeleteModal();
});

/* ===== Add/Edit submit ===== */
addItemForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  addItemError.textContent = "";

  const data = new FormData(addItemForm);

  const unit = (data.get("unitNo") || "").toString().trim();
  const b = (data.get("brand") || "").toString().trim();
  const name = (data.get("name") || "").toString().trim();
  const sub = (data.get("sub") || "").toString().trim();
  const t = (data.get("type") || "").toString().trim();
  const st = (data.get("status") || "").toString().trim();
  const purchasedText = (data.get("purchased") || "").toString().trim();
  const pricePerDay = (data.get("pricePerDay") || "").toString().trim();

  if(!unit || !b || !name || !sub || !t || !st || !purchasedText || pricePerDay === ""){
    addItemError.textContent = "Please fill in all required fields.";
    return;
  }
  if(Number(pricePerDay) < 0){
    addItemError.textContent = "Rental price must be 0 or higher.";
    return;
  }

  // icon rules
  let finalIcon = "icons/80d.png";
  if (modalMode === "add") {
    finalIcon = photoDataUrl || "icons/80d.png";
  } else {
    if (photoDataUrl) finalIcon = photoDataUrl;
    else if (photoRemoved) finalIcon = "icons/80d.png";
    else finalIcon = editOriginalIcon || "icons/80d.png";
  }

  if (modalMode === "add") {
    const newItem = {
      id: makeId(name),
      icon: finalIcon,
      name,
      sub,
      status: st,
      info: {
        unitNo: unit,
        brand: b,
        model: name,
        type: t,
        purchased: purchasedText,
        completed: "0",
        daysRented: "0",
        price: `₱${Number(pricePerDay).toLocaleString("en-PH")} / day`,
      },
      history: []
    };

    InventoryDB[CATEGORY].unshift(newItem);
    saveDB();

    refreshFromDB();
    activeId = newItem.id;
    selectedDate = null;

    renderList();
    renderInfo();
    renderHistory(null);
    buildCalendar();

    closeAddEditModal();
    return;
  }

  // EDIT update
  const idx = InventoryDB[CATEGORY].findIndex(x => x.id === editingId);
  if (idx === -1) {
    addItemError.textContent = "Item not found. Please refresh.";
    return;
  }

  const old = InventoryDB[CATEGORY][idx];

  InventoryDB[CATEGORY][idx] = {
    ...old,
    icon: finalIcon,
    name,
    sub,
    status: st,
    info: {
      ...old.info,
      unitNo: unit,
      brand: b,
      model: name,
      type: t,
      purchased: purchasedText,
      completed: old.info?.completed ?? "0",
      daysRented: old.info?.daysRented ?? "0",
      price: `₱${Number(pricePerDay).toLocaleString("en-PH")} / day`,
    },
    history: Array.isArray(old.history) ? old.history : []
  };

  saveDB();
  refreshFromDB();

  activeId = editingId;
  selectedDate = null;

  renderList();
  renderInfo();
  renderHistory(null);
  buildCalendar();

  closeAddEditModal();
});

/* ===== Delete modal logic ===== */
function populateDeleteSelect(){
  refreshFromDB();
  deleteSelect.innerHTML = "";

  if (!items.length) {
    const opt = document.createElement("option");
    opt.value = "";
    opt.textContent = "No items available";
    deleteSelect.appendChild(opt);
    deleteSelect.disabled = true;
    return;
  }

  deleteSelect.disabled = false;

  items.forEach(it => {
    const opt = document.createElement("option");
    opt.value = it.id;
    opt.textContent = `${it.name} (${it.info?.unitNo || "No Unit"})`;
    deleteSelect.appendChild(opt);
  });

  if (activeId) deleteSelect.value = activeId;
}

confirmDelete?.addEventListener("click", () => {
  deleteError.textContent = "";

  const id = deleteSelect.value;
  if (!id) {
    deleteError.textContent = "Please select an item.";
    return;
  }

  const it = items.find(x => x.id === id);
  if (!it) {
    deleteError.textContent = "Item not found.";
    return;
  }

  const ok = confirm(`Delete "${it.name}"? This cannot be undone.`);
  if (!ok) return;

  InventoryDB[CATEGORY] = InventoryDB[CATEGORY].filter(x => x.id !== id);
  saveDB();

  refreshFromDB();

  if (activeId === id) activeId = items[0]?.id || null;

  selectedDate = null;
  renderList();
  renderInfo();
  renderHistory(null);
  buildCalendar();

  closeDeleteModalFn();
});

/* ===== render left list ===== */
function renderList(){
  itemList.innerHTML = "";

  items.forEach(it => {
    const row = document.createElement("div");
    row.className = "item-row" + (it.id === activeId ? " active" : "");

    row.innerHTML = `
      <div class="item-left">
        <div class="thumb"><img src="${it.icon}" alt=""></div>
        <div class="it-text">
          <p class="it-name">${it.name}</p>
          <p class="it-sub">${it.sub}</p>
        </div>
      </div>
      <div class="badge ${badgeClass(it.status)}">${it.status}</div>
    `;

    row.addEventListener("click", () => {
      activeId = it.id;
      selectedDate = null;
      renderList();
      renderInfo();
      renderHistory(null);
      buildCalendar();
    });

    itemList.appendChild(row);
  });
}

function renderInfo(){
  const it = items.find(x => x.id === activeId);
  if(!it){
    unitNo.textContent = "";
    brand.textContent = "";
    model.textContent = "";
    type.textContent = "";
    statusPill.textContent = "";
    purchased.textContent = "";
    completed.textContent = "";
    daysRented.textContent = "";
    price.textContent = "";
    historyRows.innerHTML = "";
    return;
  }

  unitNo.textContent = it.info.unitNo;
  brand.textContent = it.info.brand;
  model.textContent = it.info.model;
  type.textContent = it.info.type;

  statusPill.textContent = it.status;
  statusPill.className = "status-pill " + statusClass(it.status);

  purchased.textContent = it.info.purchased;
  completed.textContent = it.info.completed;
  daysRented.textContent = it.info.daysRented;
  price.textContent = it.info.price;
}

/* ===== rental history + filter ===== */
function renderHistory(filterISO=null){
  const it = items.find(x => x.id === activeId);
  if(!it) return;

  historyRows.innerHTML = "";

  const rows = (it.history || []).filter(h => {
    if(!filterISO) return true;
    if(!h.start || !h.end) return false;
    return filterISO >= h.start && filterISO <= h.end;
  });

  if(!rows.length){
    historyRows.innerHTML = `
      <div style="padding:10px; font-size:11px; color:#888">
        No rentals for this day.
      </div>
    `;
    return;
  }

  rows.forEach(h => {
    const tr = document.createElement("div");
    tr.className = "tr";

    const pill = (h.status || "").toLowerCase().includes("cancel")
      ? `<div class="small-pill red">${h.status}</div>`
      : `<div class="small-pill blue">${h.status}</div>`;

    tr.innerHTML = `
      <div class="rh-days">${h.days}</div>
      <div>
        <div class="detail-top">${h.code}</div>
        <div class="detail-sub">${h.date}</div>
      </div>
      ${pill}
    `;
    historyRows.appendChild(tr);
  });
}

/* ===== Calendar ===== */
const calTitle = document.getElementById("calTitle");
const calDays  = document.getElementById("calDays");

// start on October 2025 like your screenshot
let calYear  = 2025;
let calMonth = 9; // Oct (0-based)

function pad2(n){ return String(n).padStart(2,"0"); }
function toISO(y,m,d){ return `${y}-${pad2(m+1)}-${pad2(d)}`; }

function dayHasOrder(dateISO){
  const it = items.find(x => x.id === activeId);
  if(!it) return false;
  return (it.history || []).some(h => h.start && h.end && dateISO >= h.start && dateISO <= h.end);
}

function buildCalendar(){
  const names = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  calTitle.textContent = `${names[calMonth]} ${calYear}`;
  calDays.innerHTML = "";

  const first = new Date(calYear, calMonth, 1);
  const start = first.getDay();
  const count = new Date(calYear, calMonth + 1, 0).getDate();

  const today = new Date();
  const todayISO = toISO(today.getFullYear(), today.getMonth(), today.getDate());

  const prevCount = new Date(calYear, calMonth, 0).getDate();

  for(let i=0;i<start;i++){
    const d = document.createElement("div");
    d.className = "cal-day muted";
    d.textContent = String(prevCount - start + 1 + i);
    calDays.appendChild(d);
  }

  for(let d=1; d<=count; d++){
    const iso = toISO(calYear, calMonth, d);

    const el = document.createElement("div");
    el.className = "cal-day";
    el.textContent = String(d);

    if(iso === todayISO) el.classList.add("today");
    if(dayHasOrder(iso)) el.classList.add("has-order");
    if(selectedDate === iso) el.classList.add("selected");

    el.addEventListener("click", () => {
      selectedDate = iso;
      buildCalendar();
      renderHistory(iso);
    });

    calDays.appendChild(el);
  }

  const total = start + count;
  const remain = (7 - (total % 7)) % 7;
  for(let i=1; i<=remain; i++){
    const d = document.createElement("div");
    d.className = "cal-day muted";
    d.textContent = String(i);
    calDays.appendChild(d);
  }
}

document.getElementById("prevMonth")?.addEventListener("click", () => {
  calMonth--; if(calMonth < 0){ calMonth = 11; calYear--; }
  selectedDate = null;
  buildCalendar();
  renderHistory(null);
});

document.getElementById("nextMonth")?.addEventListener("click", () => {
  calMonth++; if(calMonth > 11){ calMonth = 0; calYear++; }
  selectedDate = null;
  buildCalendar();
  renderHistory(null);
});

/* init */
renderList();
renderInfo();
renderHistory(null);
buildCalendar();
