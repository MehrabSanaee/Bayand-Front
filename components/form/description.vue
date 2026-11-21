<template>
  <div style="cursor: pointer;">
    <div class="row">
      <!-- Label -->
      <div v-if="label !== ''" class="col-12 mb-2 px-2 font-size-14">
        <label :for="randomText">{{ label }}</label>
      </div>

      <div class="col-12 px-3">
        <div class="card border border-light rounded shadow-sm">
          <div class="card-body" style="padding: .1rem .75rem;">
            <div class="row">
              <!-- Textarea -->
              <div class="col-12 d-flex align-items-center justify-content-start">
                <textarea
                    autocomplete="off"
                    :id="randomText"
                    v-model="model"
                    :class="[
                    { 'form-control-lg': size === 'lg' },
                    { 'form-control-sm': size === 'sm' },
                    { 'pe-2 ps-3': dir === 'rtl' },
                    { 'px-1': dir === 'ltr' }
                  ]"
                    :dir="dir"
                    :disabled="disabled"
                    :placeholder="placeholder"
                    class="form-control font-size-14 border-0 rounded"
                    :rows="row"
                ></textarea>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';

// Define props
const props = defineProps({
  value: {
    required: true,
  },
  label: {
    type: String,
    default: ''
  },
  dir: {
    type: String,
    default: 'rtl'
  },
  row: {
    type: String,
    default: '3'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  size: {
    default: 'lg'
  },
  placeholder: String,
  icon: {
    type: Boolean,
    default: true
  }
});

// Reactive data
const randomText = 'input' + Math.random().toString(36).substr(2, 9);

// Computed model for two-way binding
const model = computed({
  get() {
    return props.value;
  },
  set(value) {
    emit('update:modelValue', value);
  },
});
</script>
