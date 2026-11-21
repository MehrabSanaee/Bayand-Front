<template>
  <div style="cursor: pointer;">
    <div class="row">
      <!-- Label Column -->
      <div v-if="label !== ''" class="col-12 mb-2 px-2 font-size-14">
        <label :for="randomText">{{ label }}</label>
      </div>

      <!-- Input Field Column -->
      <div class="col-12 px-3">
        <div class="card border border-light rounded shadow-sm">
          <div class="card-body" style="padding: 0.27rem .75rem;">
            <div class="row">
              <!-- Input Field -->
              <div class="d-flex align-items-center justify-content-start col-10 ps-0">
                <input
                    v-model="inputValue"
                    :class="[{'pe-2 ps-3': dir === 'rtl'}, {'px-1': dir === 'ltr'}]"
                    :dir="dir"
                    :placeholder="placeholder"
                    :type="!show ? 'password' : 'text'"
                    class="form-control rounded-right font-size-17 border-0"
                    @input="selectValue"
                />
              </div>
              <div class="col-2 d-flex align-items-center justify-content-center p-0" @click="toggleShow">
                <i :class="show ? 'fa fa-eye-slash' : 'fa fa-eye'" class="fa align-middle font-size-20"/>
              </div>
              <!-- Toggle Visibility Icon -->
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref, watch} from 'vue'

// Props
const props = defineProps({
  modelValue: {type: String, default: ''}, // Use modelValue for v-model
  label: {
    type: String,
    default: ''
  },
  dir: {
    type: String,
    default: 'rtl'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  size: {
    type: String,
    default: 'lg'
  },
  placeholder: {
    type: String,
    default: ''
  },
})

// Emits
const emit = defineEmits(['update:modelValue'])

// Local state
const randomText = 'password-input-' + Math.random().toString(36).substring(2, 15)
const show = ref(false)
const inputValue = ref(props.modelValue)

// Watch the value prop and update the local inputValue
watch(
    () => props.modelValue,
    (newValue) => {
      inputValue.value = newValue
    }
)

// Toggle password visibility
const toggleShow = () => {
  show.value = !show.value
}

// Emit value when input changes
const selectValue = (event) => {
  emit('update:modelValue', event.target.value)
}
</script>
