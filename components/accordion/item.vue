<template>
  <div class="accordion-item border border-1 rounded my-2" :class="[{'border-primary': show},{'border-light': !show}]">
    <h2 :id="'accordion-item-heading-'+randomText" class="accordion-header">
      <button
          :aria-controls="'#accordion-item-'+randomText"
          :data-bs-target="'#accordion-item-'+randomText" aria-expanded="false" class="accordion-button fw-bold font-size-18 d-flex align-items-center justify-content-between bg-light" :class="[{'rounded-top-2': show},{'rounded-2': !show}]" data-bs-toggle="collapse"
          type="button"
          @click="toggleCollapses('accordion-item-'+randomText)"
      >
        <span>
          {{ title }}
          </span>
        <font-icon color="#3022BB" :name=" show ? 'angle-up-circle' : 'angle-down-circle' " size="25" type="filled"/>
      </button>
    </h2>
    <div :id="'accordion-item-'+randomText" :aria-labelledby="'accordion-item-heading-'+randomText"
         :class="{'show': show}" :data-bs-parent="'#' + accordion"
         class="accordion-collapse collapse">
      <div class="accordion-body">
        <slot/>
      </div>
    </div>
  </div>
</template>

<script setup>
import {ref} from 'vue';

const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
  faq: {
    type: Boolean,
    default: false,
  },
  title: {
    type: String,
    required: true,
  },
  text: {
    type: String,
    default: 'Default Text',
  },
  accordion: {
    type: String,
    default: "accordion"
  }
});

const show = ref(props.visible);
const randomText = ref(Math.ceil(Math.random() * 1000) + '' + Math.ceil(Math.random() * 1000));

function toggleCollapses(id) {
  // Emit the toggle event to collapse/expand other items
  show.value = !show.value;
}
</script>

