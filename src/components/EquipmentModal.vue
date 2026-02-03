<template>
  <div class="modal-overlay" @click="$emit('close')">
    <div class="modal card" @click.stop>
      <div style="display:flex; justify-content:space-between; align-items:center">
        <h3>Equipment Information</h3>
        <div class="close" @click="$emit('close')">X</div>
      </div>

      <div style="display:grid; grid-template-columns:120px 1fr 1fr 1fr 120px; gap:12px; align-items:center; margin-top:12px">
        <div style="color:#777">Unit No.</div>
        <div style="color:#777">Brand</div>
        <div style="color:#777">Model</div>
        <div style="color:#777">Type</div>
        <div style="color:#777">Status</div>

        <div style="display:flex;align-items:center">
          <div class="unit-pill">{{ unitData.unit }}</div>
        </div>
        <div style="font-weight:700">{{ unitData.brand }}</div>
        <div style="font-weight:700">{{ unitData.model }}</div>
        <div>{{ unitData.type }}</div>
        <div>
          <div :style="statusStyle">{{ unitData.status }}</div>
        </div>
      </div>

      <div style="display:flex; justify-content:center; margin-top:18px">
        <button class="btn assign" @click="onAssign">Assign Rental</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
const props = defineProps({
  unitData: { type: Object, required: true }
});
const emit = defineEmits(['close','assign']);

const statusStyle = computed(() => {
  return {
    display: 'inline-block',
    padding: '6px 10px',
    borderRadius: '8px',
    border: '1px solid rgba(0,0,0,0.06)',
    background: props.unitData.status === 'Available' ? 'rgba(70,200,120,0.12)' : '#fff0f0',
    color: props.unitData.status === 'Available' ? '#2b8b3a' : '#cc3740'
  };
});

function onAssign() {
  emit('assign', props.unitData);
}
</script>