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
import mobile from '~/pages/account/loan/includes/mobile.vue'
import desktop from '~/pages/account/loan/includes/desktop.vue'

// Set the page title using useHead
useHead({
  title: 'لند تک'
});

const layoutTitle = useState('layoutTitle');
layoutTitle.value = 'وام های من';

/*definePageMeta({
  middleware: ['auth']
})*/
const config = useRuntimeConfig();        //Use nuxt.config for get base URL
const { $windowSize } = useNuxtApp();
const { $api } = useNuxtApp();
const { data } = await useFetch('/loan/userLoans', { baseURL: config.public.apiBaseUrl });


</script>
