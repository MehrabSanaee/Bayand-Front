<template>
  <div class="accordion accordion-flush" :id="name">
    <slot/>
  </div>
</template>


<script setup>
const props = defineProps({
  name: {
    type: String,
    required: true
  }
});
</script>
