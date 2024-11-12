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
import mobile from '~/pages/account/wallet/includes/mobile.vue'
import desktop from '~/pages/account/wallet/includes/desktop.vue'

// Set the page title using useHead
useHead({
  title: 'لند تک'
});

/*definePageMeta({
  middleware: ['auth']
})*/

const { $windowSize } = useNuxtApp();

const data = reactive({
  loaded: false,
  items: [],
});

const config = useRuntimeConfig();
onMounted(async () => {
  try {
    const response = await useFetch('/loan/getUserCredit', { baseURL: config.public.apiBaseUrl });
    console.log(response);
    // data.items = response;
    // data.loaded = true;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
});

</script>
