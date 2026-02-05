/* ===== Accessories Page Logic (Add + Edit + Delete Modals + Photo Upload + Functional Calendar) ===== */

/* ========= CONFIG ========= */
const CATEGORY = "accessories";

/* ========= DROPDOWN MENU ========= */
const catMenuBtn = document.getElementById("catMenuBtn");
const catMenu = document.getElementById("catMenu");
const addItemBtn = document.getElementById("addItemBtn");
const editItemBtn = document.getElementById("editItemBtn");
const deleteItemBtn = document.getElementById("deleteItemBtn"); // ✅ add this button in dropdown HTML

function closeMenu(){ catMenu?.classList.add("hidden"); }
function toggleMenu(){ catMenu?.classList.toggle("hidden"); }

catMenuBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleMenu();
});
document.addEventListener("click", closeMenu);
catMenu?.addEventListener("click", (e) => e.stopPropagation());

/* ========= PAGE DOM REFS ========= */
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

const calTitle = document.getElementById("calTitle");
const calDays  = document.getElementById("calDays");

/* ========= ADD MODAL REFS ========= */
const addItemModal = document.getElementById("addItemModal");
const addItemForm = document.getElementById("addItemForm");
const addItemError = document.getElementById("addItemError");
const closeAddItemModal = document.getElementById("closeAddItemModal");
const cancelAddItem = document.getElementById("cancelAddItem");

const photoInput = document.getElementById("photoInput");
const photoPreview = document.getElementById("photoPreview");
const photoPreviewImg = document.getElementById("photoPreviewImg");
const removePhotoBtn = document.getElementById("removePhotoBtn");

/* ========= EDIT MODAL REFS (must exist in HTML) =========
IDs expected in HTML:
- editItemModal, editItemForm, editItemError, closeEditItemModal, cancelEditItem
- editPhotoInput, editPhotoPreview, editPhotoPreviewImg, removeEditPhotoBtn
- editUnitNo, editBrand, editName, editSub, editType, editStatus, editPurchased, editPricePerDay
- editDeleteBtn  (optional if you want delete inside edit modal too)
*/
const editItemModal = document.getElementById("editItemModal");
const editItemForm = document.getElementById("editItemForm");
const editItemError = document.getElementById("editItemError");
const closeEditItemModal = document.getElementById("closeEditItemModal");
const cancelEditItem = document.getElementById("cancelEditItem");

const editPhotoInput = document.getElementById("editPhotoInput");
const editPhotoPreview = document.getElementById("editPhotoPreview");
const editPhotoPreviewImg = document.getElementById("editPhotoPreviewImg");
const removeEditPhotoBtn = document.getElementById("removeEditPhotoBtn");

const editUnitNo = document.getElementById("editUnitNo");
const editBrand = document.getElementById("editBrand");
const editName = document.getElementById("editName");
const editSub = document.getElementById("editSub");
const editType = document.getElementById("editType");
const editStatus = document.getElementById("editStatus");
const editPurchased = document.getElementById("editPurchased");
const editPricePerDay = document.getElementById("editPricePerDay");

/* ========= DELETE MODAL REFS (must exist in HTML) =========
IDs expected in HTML:
- deleteItemModal, deleteItemSelect, deleteItemError
- closeDeleteItemModal, cancelDeleteItem, confirmDeleteItem
*/
const deleteItemModal = document.getElementById("deleteItemModal");
const deleteItemSelect = document.getElementById("deleteItemSelect");
const deleteItemError = document.getElementById("deleteItemError");
const closeDeleteItemModal = document.getElementById("closeDeleteItemModal");
const cancelDeleteItem = document.getElementById("cancelDeleteItem");
const confirmDeleteItem = document.getElementById("confirmDeleteItem");

/* ========= STATE ========= */
let items = getCategoryItems(CATEGORY);
if (!items.length) {
  InventoryDB[CATEGORY] = [
    {
      id: "kimp-kp-lav",
      icon: "icons/a1.png",
      name: "KIMP KP Lavalier",
      sub: "Wireless lapel",
      status: "Available",
      info: {
        unitNo: "A-3001",
        brand: "KIMP",
        model: "KP Lavalier",
        type: "Wireless Microphone",
        purchased: "June, 2024",
        completed: "8",
        daysRented: "19",
        price: "₱150 / day",
      },
      history: [
        { days:"02", code:"#AC01011", date:"Mar 4 - Mar 5", status:"Completed", start:"2026-03-04", end:"2026-03-05" },
        { days:"01", code:"#AC01002", date:"Feb 20 - Feb 20", status:"Cancelled", start:"2026-02-20", end:"2026-02-20" },
      ]
    },
    {
      id: "dji-mic-mini",
      icon: "icons/a2.png",
      name: "DJI Mic Mini",
      sub: "Wireless microphone",
      status: "Available",
      info: {
        unitNo: "A-3002",
        brand: "DJI",
        model: "Mic Mini",
        type: "Wireless Microphone",
        purchased: "August, 2024",
        completed: "5",
        daysRented: "12",
        price: "₱200 / day",
      },
      history: [
        { days:"03", code:"#AC01018", date:"Mar 12 - Mar 14", status:"Completed", start:"2026-03-12", end:"2026-03-14" },
      ]
    },
    {
      id: "smallrig-crab-arm",
      icon: "icons/a3.png",
      name: "SmallRig",
      sub: "With cold shoe mount",
      status: "Maintenance",
      info: {
        unitNo: "A-3003",
        brand: "SmallRig",
        model: "Clamp + Magic Arm",
        type: "Clamp / Mount",
        purchased: "July, 2024",
        completed: "3",
        daysRented: "7",
        price: "₱120 / day",
      },
      history: [
        { days:"02", code:"#AC01027", date:"Mar 18 - Mar 19", status:"Cancelled", start:"2026-03-18", end:"2026-03-19" },
      ]
    },
    {
      id: "smallrig-phone-holder",
      icon: "icons/a4.png",
      name: "SmallRig Metal",
      sub: "With cold shoe mount",
      status: "Available",
      info: {
        unitNo: "A-3004",
        brand: "SmallRig",
        model: "Metal Phone Holder",
        type: "Phone Mount",
        purchased: "May, 2024",
        completed: "4",
        daysRented: "9",
        price: "₱80 / day",
      },
      history: [
        { days:"01", code:"#AC01033", date:"Mar 22 - Mar 22", status:"Completed", start:"2026-03-22", end:"2026-03-22" },
      ]
    },
    {
      id: "instax-wide-films",
      icon: "icons/a5.png",
      name: "Instax Wide Films",
      sub: "10 sheets",
      status: "Unavailable",
      info: {
        unitNo: "A-3005",
        brand: "Fujifilm",
        model: "Instax Wide (10)",
        type: "Film Pack",
        purchased: "September, 2024",
        completed: "2",
        daysRented: "3",
        price: "₱50 / pack",
      },
      history: [
        { days:"01", code:"#AC01040", date:"Mar 27 - Mar 27", status:"Completed", start:"2026-03-27", end:"2026-03-27" },
      ]
    },
  ];
  saveDB();
  items = getCategoryItems(CATEGORY);
}

let activeId = items[0]?.id || null;
let selectedDate = null;

let photoDataUrl = "";      // add modal photo
let editPhotoDataUrl = "";  // edit modal photo
let lastFocusedEl = null;

/* ========= HELPERS ========= */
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
function parsePricePerDay(priceStr){
  // "₱150 / day" -> 150
  const num = String(priceStr || "").replace(/[^0-9]/g, "");
  return num ? Number(num) : 0;
}
function getActiveItem(){
  return items.find(x => x.id === activeId) || null;
}
function refreshFromDB(){
  items = getCategoryItems(CATEGORY);
  if (!items.length) activeId = null;
  if (activeId && !items.some(x => x.id === activeId)) activeId = items[0]?.id || null;
}

/* ========= PHOTO (ADD) ========= */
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
    showPhoto(result);
  };
  reader.readAsDataURL(file);
});
removePhotoBtn?.addEventListener("click", resetPhoto);

/* ========= PHOTO (EDIT) ========= */
function resetEditPhoto(){
  editPhotoDataUrl = "";
  if (editPhotoInput) editPhotoInput.value = "";
  if (editPhotoPreviewImg) {
    editPhotoPreviewImg.src = "";
    editPhotoPreviewImg.style.display = "none";
  }
  const placeholder = editPhotoPreview?.querySelector(".photo-placeholder");
  if (placeholder) placeholder.style.display = "block";
}
function showEditPhoto(dataUrl){
  editPhotoDataUrl = dataUrl;
  if (editPhotoPreviewImg) {
    editPhotoPreviewImg.src = dataUrl;
    editPhotoPreviewImg.style.display = "block";
  }
  const placeholder = editPhotoPreview?.querySelector(".photo-placeholder");
  if (placeholder) placeholder.style.display = "none";
}
editPhotoInput?.addEventListener("change", () => {
  editItemError.textContent = "";
  const file = editPhotoInput.files?.[0];
  if (!file) return;

  const maxBytes = 1.5 * 1024 * 1024;
  if (file.size > maxBytes) {
    editItemError.textContent = "Photo is too large. Please use an image under 1.5MB.";
    resetEditPhoto();
    return;
  }
  if (!file.type.startsWith("image/")) {
    editItemError.textContent = "Please upload a valid image file (PNG/JPG).";
    resetEditPhoto();
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    const result = reader.result?.toString() || "";
    if (!result.startsWith("data:image/")) {
      editItemError.textContent = "Invalid image file.";
      resetEditPhoto();
      return;
    }
    showEditPhoto(result);
  };
  reader.readAsDataURL(file);
});
removeEditPhotoBtn?.addEventListener("click", resetEditPhoto);

/* ========= MODAL HELPERS ========= */
function openModal(modalEl){
  if (!modalEl) return;
  lastFocusedEl = document.activeElement;
  modalEl.classList.remove("hidden");
  modalEl.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeModal(modalEl){
  if (!modalEl) return;
  modalEl.classList.add("hidden");
  modalEl.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  lastFocusedEl?.focus?.();
}
function bindOverlayClose(modalEl, closeFn){
  modalEl?.addEventListener("click", (e) => {
    if (e.target?.dataset?.close === "true") closeFn();
  });
}

/* ========= OPEN/CLOSE ADD MODAL ========= */
function openAddModal(){
  addItemError.textContent = "";
  addItemForm?.reset();
  resetPhoto();
  openModal(addItemModal);
  addItemModal?.querySelector("input, select")?.focus();
}
function closeAddModal(){ closeModal(addItemModal); }

closeAddItemModal?.addEventListener("click", closeAddModal);
cancelAddItem?.addEventListener("click", closeAddModal);
bindOverlayClose(addItemModal, closeAddModal);

/* ========= OPEN/CLOSE EDIT MODAL (auto-fill) ========= */
function fillEditFormFromItem(it){
  if (!it) return;

  editItemError.textContent = "";

  // auto-fill inputs
  if (editUnitNo) editUnitNo.value = it.info?.unitNo || "";
  if (editBrand) editBrand.value = it.info?.brand || "";
  if (editName) editName.value = it.name || "";
  if (editSub) editSub.value = it.sub || "";
  if (editType) editType.value = it.info?.type || "";
  if (editStatus) editStatus.value = it.status || "";
  if (editPurchased) editPurchased.value = it.info?.purchased || "";
  if (editPricePerDay) editPricePerDay.value = parsePricePerDay(it.info?.price);

  // photo
  resetEditPhoto();
  const icon = it.icon || "";
  if (icon.startsWith("data:image/")) {
    showEditPhoto(icon);
  } else if (icon) {
    // if using file path icons, show as preview too
    showEditPhoto(icon);
  }
}

function openEditModal(){
  const it = getActiveItem();
  if (!it) return;

  fillEditFormFromItem(it);
  openModal(editItemModal);
  editItemModal?.querySelector("input, select")?.focus();
}
function closeEditModal(){ closeModal(editItemModal); }

closeEditItemModal?.addEventListener("click", closeEditModal);
cancelEditItem?.addEventListener("click", closeEditModal);
bindOverlayClose(editItemModal, closeEditModal);

/* ========= OPEN/CLOSE DELETE MODAL ========= */
function populateDeleteSelect(){
  if (!deleteItemSelect) return;
  deleteItemSelect.innerHTML = `<option value="">Select item</option>`;
  items.forEach(it => {
    const opt = document.createElement("option");
    opt.value = it.id;
    opt.textContent = `${it.name} (${it.info?.unitNo || "No Unit"})`;
    if (it.id === activeId) opt.selected = true;
    deleteItemSelect.appendChild(opt);
  });
}

function openDeleteModal(){
  deleteItemError.textContent = "";
  populateDeleteSelect();
  openModal(deleteItemModal);
  deleteItemSelect?.focus();
}
function closeDeleteModal(){ closeModal(deleteItemModal); }

closeDeleteItemModal?.addEventListener("click", closeDeleteModal);
cancelDeleteItem?.addEventListener("click", closeDeleteModal);
bindOverlayClose(deleteItemModal, closeDeleteModal);

/* ========= GLOBAL ESC CLOSE ========= */
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (addItemModal && !addItemModal.classList.contains("hidden")) closeAddModal();
  if (editItemModal && !editItemModal.classList.contains("hidden")) closeEditModal();
  if (deleteItemModal && !deleteItemModal.classList.contains("hidden")) closeDeleteModal();
});

/* ========= DROPDOWN ACTIONS ========= */
addItemBtn?.addEventListener("click", () => {
  closeMenu();
  openAddModal();
});
editItemBtn?.addEventListener("click", () => {
  closeMenu();
  openEditModal();
});
deleteItemBtn?.addEventListener("click", () => {
  closeMenu();
  openDeleteModal();
});

/* ========= ADD SUBMIT ========= */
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

  const newItem = {
    id: makeId(name),
    icon: photoDataUrl || "icons/a1.png",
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

  renderAll();
  closeAddModal();
});

/* ========= EDIT SUBMIT ========= */
editItemForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  editItemError.textContent = "";

  const it = getActiveItem();
  if (!it) return;

  const unit = (editUnitNo?.value || "").trim();
  const b = (editBrand?.value || "").trim();
  const name = (editName?.value || "").trim();
  const sub = (editSub?.value || "").trim();
  const t = (editType?.value || "").trim();
  const st = (editStatus?.value || "").trim();
  const purchasedText = (editPurchased?.value || "").trim();
  const pricePerDay = (editPricePerDay?.value || "").toString().trim();

  if(!unit || !b || !name || !sub || !t || !st || !purchasedText || pricePerDay === ""){
    editItemError.textContent = "Please fill in all required fields.";
    return;
  }
  if(Number(pricePerDay) < 0){
    editItemError.textContent = "Rental price must be 0 or higher.";
    return;
  }

  // Update the item in DB
  const idx = InventoryDB[CATEGORY].findIndex(x => x.id === it.id);
  if (idx === -1) {
    editItemError.textContent = "Item not found in database.";
    return;
  }

  const updated = {
    ...InventoryDB[CATEGORY][idx],
    icon: editPhotoDataUrl || InventoryDB[CATEGORY][idx].icon, // keep old if not changed
    name,
    sub,
    status: st,
    info: {
      ...InventoryDB[CATEGORY][idx].info,
      unitNo: unit,
      brand: b,
      model: name,
      type: t,
      purchased: purchasedText,
      price: `₱${Number(pricePerDay).toLocaleString("en-PH")} / day`,
    }
  };

  InventoryDB[CATEGORY][idx] = updated;
  saveDB();

  refreshFromDB();
  // if name changed, id stays same (good)
  selectedDate = null;

  renderAll();
  closeEditModal();
});

/* ========= DELETE CONFIRM ========= */
confirmDeleteItem?.addEventListener("click", () => {
  deleteItemError.textContent = "";
  const id = deleteItemSelect?.value || "";
  if (!id) {
    deleteItemError.textContent = "Please select an item to delete.";
    return;
  }

  const ok = confirm("Delete this item permanently?");
  if (!ok) return;

  InventoryDB[CATEGORY] = InventoryDB[CATEGORY].filter(x => x.id !== id);
  saveDB();

  refreshFromDB();
  if (!activeId) {
    renderAll();
    closeDeleteModal();
    return;
  }

  if (activeId === id) activeId = items[0]?.id || null;
  selectedDate = null;

  renderAll();
  closeDeleteModal();
});

/* ========= RENDER ========= */
function renderList(){
  if (!itemList) return;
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
      renderAll();
    });

    itemList.appendChild(row);
  });
}

function renderInfo(){
  const it = getActiveItem();
  if(!it) return;

  unitNo.textContent = it.info?.unitNo || "";
  brand.textContent = it.info?.brand || "";
  model.textContent = it.info?.model || "";
  type.textContent = it.info?.type || "";

  statusPill.textContent = it.status || "";
  statusPill.className = "status-pill " + statusClass(it.status);

  purchased.textContent = it.info?.purchased || "";
  completed.textContent = it.info?.completed || "0";
  daysRented.textContent = it.info?.daysRented || "0";
  price.textContent = it.info?.price || "";
}

function renderHistory(filterISO=null){
  const it = getActiveItem();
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

/* ========= CALENDAR ========= */
let calYear  = new Date().getFullYear();
let calMonth = new Date().getMonth();

function pad2(n){ return String(n).padStart(2,"0"); }
function toISO(y,m,d){ return `${y}-${pad2(m+1)}-${pad2(d)}`; }

function dayHasOrder(dateISO){
  const it = getActiveItem();
  if(!it) return false;
  return (it.history || []).some(h => h.start && h.end && dateISO >= h.start && dateISO <= h.end);
}

function buildCalendar(){
  if (!calTitle || !calDays) return;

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

/* ========= RENDER ALL ========= */
function renderAll(){
  renderList();
  renderInfo();
  renderHistory(selectedDate);
  buildCalendar();
}

/* ========= INIT ========= */
renderAll();
