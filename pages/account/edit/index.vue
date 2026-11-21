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
import mobile from '~/pages/account/edit/includes/mobile.vue'
import desktop from '~/pages/account/edit/includes/desktop.vue'

// Set the page title using useHead
useHead({
  title: 'حساب کاربری'
});

definePageMeta({
  middleware: ['auth']
})

const layoutTitle = useState('layoutTitle');

layoutTitle.value = 'حساب کاربری';

const { $windowSize } = useNuxtApp();

const data = reactive({
  loaded: false,
  data: {}
});
const config = useRuntimeConfig();        //Use nuxt.config for get base URL
const auth = useAuthStore();
const response = await useFetch('/profile/userData', {
  baseURL: config.public.apiBaseUrl,
  headers: {
    Authorization: `Bearer ${auth.getToken()}`
  }
});
data.data = response.data;

</script>
