<template>
  <!-- Custom Range Slider -->
  <input
      type="range"
      :min="min"
      :max="max"
      :step="step"
      :value="modelValue"
      class="slider"
      @input="updateValue($event.target.value)"
      :style="sliderBackground"
  />
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

// Props for v-model
const props = defineProps({
  modelValue: {
    type: Number,
    default: 50,
  },
  min: {
    type: Number,
    default: 0,
  },
  max: {
    type: Number,
    default: 100,
  },
  step: {
    type: Number,
    default: 1,
  },
});

const emit = defineEmits(['update:modelValue']);

// Update the slider value and emit the change to the parent component
const updateValue = (value) => {
  emit('update:modelValue', Number(value));
};

// Computed property to dynamically update the background of the slider
const sliderBackground = computed(() => {
  return {
    background: `linear-gradient(to left, #3b2ddb ${props.modelValue / props.max * 100}%, #e9ecef ${props.modelValue / props.max * 100}%)`,
  };
});

</script>

<style scoped>
.slider {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: 8px;
  background: #e9ecef;
  outline: none;
  opacity: 1;
  transition: opacity 0.15s ease-in-out;
  border-radius: 20px;
}

.slider:hover {
  opacity: 1;
}

/* Custom thumb (handle) */
.slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 16px;
  height: 16px;
  background: #FFF;
  border-radius: 50%;
  padding: 5px;
  cursor: pointer;
  border: 7px solid #3b2ddb;
}

.slider::-moz-range-thumb {
  width: 16px;
  height: 16px;
  background: #3b2ddb;
  border-radius: 50%;
  cursor: pointer;
  border: 2px solid #fff;
}

.slider-track {
  position: relative;
  height: 8px;
  background-color: #3b2ddb;
}

</style>
