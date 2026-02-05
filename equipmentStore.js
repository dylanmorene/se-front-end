const STORE_KEY = "stillhouse-equipment-db";

function loadDB(){
  const raw = localStorage.getItem(STORE_KEY);
  if(raw) return JSON.parse(raw);

  const empty = {
    tripods: [],
    accessories: [],
    cameras: [],
    lenses: [],
    printer: []
  };

  localStorage.setItem(STORE_KEY, JSON.stringify(empty));
  return empty;
}

function saveDB(db){
  localStorage.setItem(STORE_KEY, JSON.stringify(db));
}

export function getCategoryItems(category){
  const db = loadDB();
  return db[category] || [];
}

export function addItem(category, item){
  const db = loadDB();
  db[category].push(item);
  saveDB(db);
}

export function updateItem(category, id, patch){
  const db = loadDB();

  const index = db[category].findIndex(i => i.id === id);
  if(index === -1) return;

  db[category][index] = {
    ...db[category][index],
    ...patch
  };

  saveDB(db);
}

export function deleteItem(category, id){
  const db = loadDB();
  db[category] = db[category].filter(i => i.id !== id);
  saveDB(db);
}
