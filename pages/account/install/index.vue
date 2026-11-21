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
import mobile from '~/pages/account/install/includes/mobile.vue'
import desktop from '~/pages/account/install/includes/desktop.vue'

// Set the page title using useHead
useHead({
  title: 'قسط های من'
});

definePageMeta({
  middleware: ['auth']
})

const { $windowSize } = useNuxtApp();

const layoutTitle = useState('layoutTitle');

layoutTitle.value = 'قسط های من';
const config = useRuntimeConfig();        //Use nuxt.config for get base URL
const auth = useAuthStore();

const { data } = await useFetch('/loan/userInstallments', { baseURL: config.public.apiBaseUrl , headers: { 'Authorization': 'Bearer ' + auth.getToken() } });

const { $api } = useNuxtApp();

</script>
