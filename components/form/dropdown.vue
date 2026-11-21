<template>
  <div ref="element" :class="{'check-disable': disabled}" class="position-relative" style="cursor: pointer;" @click="showMenu">
    <div class="row">
      <div class="col-12 px-3">
        <div :class="[{'rounded-top border-bottom-0': showData}, {'rounded': !showData}]" class="card border border-light shadow-sm">
          <!-- Icon Template -->
          <div class="card-body" :style="sizeComputed">
            <div class="row">
              <div class="col-10 d-flex align-items-center justify-content-start p-0">
                  <span class="font-size-16 mt-1" :class="[{'text-dark fw-bold': modelValue !== ''},{'text-light': modelValue === ''}]">
                    {{ model }}
                  </span>
              </div>
              <div class="col-2 d-flex align-items-center justify-content-center p-0">
                <font-icon :name=" showData ? 'angle-up' : 'angle-down'" class="align-middle" size="15" type="regular" color="#7F848D" />
              </div>
            </div>
          </div>
        </div>

        <!-- Dropdown Menu -->
        <transition name="fade">
          <div v-show="showData" class="card border border-top-0 rounded-bottom position-absolute shadow-sm select-menu border-light max-h-200-px" style="overflow-y: scroll; z-index: 100; width: 98.4%;">
            <div class="card-body p-0">
              <ul class="list-group p-0">
                <li class="list-group-item border-0 border-bottom" @click="selectValue('')">
                  {{ label }} را انتخاب کنید
                </li>
                <template v-if="props.items.length > 0">
                  <li v-for="(item, index) in props.items" :key="index" :class="[{'border-bottom': index !== (props.items.length - 1)}, {'active': item.value == modelValue}]" class="list-group-item border-0" @click="selectValue(item.value)">
                    {{ item.title }}
                  </li>
                </template>
              </ul>
            </div>
          </div>
        </transition>
      </div>
    </div>
  </div>
</template>


<script setup>
import {ref, computed, nextTick, onBeforeUnmount, onMounted} from 'vue';

// Define Props
const props = defineProps({
  modelValue: {
    required: false,
  },
  items: {
    type: Array,
    default: () => [],
  },
  searchInput: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  label: {
    type: String,
    default: '',
  },
  size: {
    type: String,
    default: 'md'
  },
  show: {
    type: Boolean,
    default: false,
  },
});

const sizeComputed = computed(() => {
  let output = '';
  switch (props.size) {
    case 'sm':
      output = 'padding: 0.5rem 1.5rem 0.5rem 1rem;';
      break;
    case 'md':
      output = 'padding: 0.8rem 1.5rem 0.8rem 1rem;';
      break;
    case 'lg':
      output = 'padding: 1.2rem 1.5rem 1.2rem 1rem;';
      break;
  }

  return output;
})



// Define Emits
const emit = defineEmits(['update:modelValue']);

// Reactive state
const element = ref(null);  // Ref for the dropdown element
const showData = ref(props.show);

// Computed property to handle the model binding
const model = computed(() => {
  const item = props.items.find((item) => item.value == props.modelValue);
  return props.modelValue !== '' && props.items.length > 0 && typeof item !== 'undefined'
      ? item.title
      : props.label + ' را انتخاب کنید. ';
});

// Method to handle showing the menu
const showMenu = () => {
  showData.value = !showData.value;
};

// Method to handle selecting a value
const selectValue = (item) => {
  emit('update:modelValue', item.toString());
  showData.value = true;
};

// Function to handle clicks outside the dropdown
const clickOutside = (event) => {
  if (element.value && !element.value.contains(event.target)) {
    showData.value = false;  // Close the dropdown
  }
};

// Add event listener for outside clicks when component is mounted
nextTick(() => {
  document.addEventListener('click', clickOutside);
});

// Remove the event listener when component is unmounted
onBeforeUnmount(() => {
  document.removeEventListener('click', clickOutside);
});
</script>



<style scoped>
.check-disable {
  pointer-events: none;
}

.check-disable .card {
  background: rgba(200, 200, 200, 0.3);
}

.max-h-200-px {
  max-height: 200px;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.2s;
}

.fade-enter, .fade-leave-to /* .fade-leave-active in <2.1.8 */ {
  opacity: 0;
}
</style>
