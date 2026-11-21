<template>
  <div class="h-accordion">
    <slot />
  </div>
</template>

<script setup>
import {ref, provide} from 'vue';

const props = defineProps({
  name: {
    type: String,
    required: false,
    default: ''
  },
});

const activeIndex = ref(null); // وضعیت آیتم فعال

function toggle(index) {
  activeIndex.value = activeIndex.value === index ? null : index;
}

// ارائه وضعیت و متدها به زیرمجموعه‌ها
provide('accordion', {
  activeIndex,
  toggle,
});
</script>

<style scoped>
.h-accordion {
  width: 100%;
  margin: 0 auto;
  overflow: hidden;
}
</style>
