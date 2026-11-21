<template>
  <div style="cursor: pointer;">
    <div class="row">
      <div v-if="label !== ''" class="col-12 mb-2 px-2 font-size-14">
        <label :for="randomText">{{ label }}</label>
      </div>
      <div class="col-12 px-3">
        <div class="card border border-light rounded shadow-sm">
          <div class="card-body" style="padding: .3rem .75rem;">
            <div class="row">
              <!-- Input Field Column -->
              <div class="col-12 d-flex align-items-center justify-content-start">
                <input
                    :id="randomText"
                    v-model="internalValue"
                    :class="[{
                    'form-control-lg': size === 'lg',
                    'form-control-sm': size === 'sm',
                    'pe-2 ps-3': dir === 'rtl',
                    'px-1': dir === 'ltr',
                    'text-dark fw-bold': internalValue !== ''
                  }]"
                    :dir="dir"
                    :maxlength="maxlength"
                    :disabled="disabled"
                    :placeholder="placeholder"
                    class="form-control font-size-16 border-0 rounded"
                    :type="type"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref, watch} from 'vue';

const props = defineProps({
  label: {type: String, default: ''},
  type: {type: String, default: 'text'},
  dir: {type: String, default: 'rtl'},
  disabled: {type: Boolean, default: false},
  size: {type: String, default: 'lg'},
  placeholder: {type: String, default: ''},
  maxlength: {type: String,default: '2000'},
  modelValue: {type: String, default: ''}, // Use modelValue for v-model
});

// Define the emits
const emit = defineEmits(['update:modelValue']);

// Define internal value (local state), initialized to the value of modelValue
const internalValue = ref(props.modelValue);

// Watch for changes in modelValue prop and update internal value
watch(() => props.modelValue, (newValue) => {
  internalValue.value = newValue;
});

// Emit the value when internalValue changes (this will update the parent)
watch(internalValue, (newValue) => {
  emit('update:modelValue', newValue);
});

// Focus method
const randomText = 'input' + Math.ceil(Math.random() * 1000);
const focusInput = () => {
  document.getElementById(randomText)?.focus();
};
</script>

<style scoped>
.font-size-14 {
  font-size: 14px;
}

.font-size-16 {
  font-size: 16px;
}
</style>
