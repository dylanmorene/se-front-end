// db.js
// Single source of truth for ALL categories and items

const InventoryDB = {
  cameras: [
    // { id, name, sub, status, icon, info:{...}, history:[...] }
  ],
  lenses: [],
  tripods: [],
  printer: [],
  accessories: []
};

// Load saved data if exists
(function hydrate(){
  const saved = localStorage.getItem("stillhouse_inventory_db");
  if(saved){
    try{
      const parsed = JSON.parse(saved);
      Object.assign(InventoryDB, parsed);
    }catch(e){}
  }
})();

function saveDB(){
  localStorage.setItem("stillhouse_inventory_db", JSON.stringify(InventoryDB));
}
