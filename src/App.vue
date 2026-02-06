<template>
  <div class="app">
    <!-- Left: sidebar -->
    <Sidebar />

    <!-- Right: main content + modal -->
    <main class="content">
      <Dashboard />
    </main>

    <EquipmentModal
      v-if="modalUnit"
      :unitData="modalUnit"
      @close="modalUnit = null"
      @assign="assignFromModal"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Sidebar from './components/Sidebar.vue'
import Dashboard from './components/Dashboard.vue' 
import EquipmentModal from './components/EquipmentModal.vue'

const modalUnit = ref(null)

// global helper so Dashboard can open modal
window.__openUnitModal = (unit) => {
  modalUnit.value = unit
}

function assignFromModal(unitData) {
  unitData.status = 'Unavailable'
  modalUnit.value = { ...unitData }
  alert(`Assigned ${unitData.unit} (demo). Status updated to Unavailable.`)
}
</script>