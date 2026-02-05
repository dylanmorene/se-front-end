// crud.js
function makeId(name){
  return (name || "item")
    .trim().toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") + "-" + Date.now();
}

function getCategoryItems(category){
  return InventoryDB[category] || [];
}

function addItem(category, item){
  const list = getCategoryItems(category);
  item.id = item.id || makeId(item.name);
  list.unshift(item);
  InventoryDB[category] = list;
  saveDB();
  return item;
}

function updateItem(category, id, patch){
  const list = getCategoryItems(category);
  const it = list.find(x => x.id === id);
  if(!it) return null;

  Object.assign(it, patch);

  // merge info/history safely
  if(patch.info) it.info = { ...(it.info || {}), ...(patch.info || {}) };
  if(patch.history) it.history = patch.history;

  saveDB();
  return it;
}

function deleteItem(category, id){
  const list = getCategoryItems(category);
  const idx = list.findIndex(x => x.id === id);
  if(idx === -1) return false;
  list.splice(idx, 1);
  saveDB();
  return true;
}
