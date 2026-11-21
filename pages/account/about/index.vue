<template>
  <div>
    <!-- Render mobile view if the screen is 'xs' -->
    <mobile v-if="$windowSize?.widthCheck(['xs'])" :data="data" />

    <!-- Render desktop view if the screen is 'sm', 'md', or 'lg' -->
    <desktop v-if="$windowSize?.widthCheck(['sm','md','lg','xl'])" :data="data" />
  </div>
</template>

<script setup>
// Importing your components
import mobile from '~/pages/account/about/includes/mobile.vue'
import desktop from '~/pages/account/about/includes/desktop.vue'

// Set the page title using useHead
useHead({
  title: 'بایند'
});


definePageMeta({
  middleware: ['auth']
})

const layoutTitle = useState('layoutTitle');

layoutTitle.value = 'درباره ما';

const { $windowSize } = useNuxtApp();

const data = reactive({
  loaded: false,
});

</script>
