<template>
  <div class="d-none">
    <!-- Render mobile view if the screen is 'xs' -->
    <mobile v-if="$windowSize?.widthCheck(['xs'])" :data="data" />

    <!-- Render desktop view if the screen is 'sm', 'md', or 'lg' -->
    <desktop v-if="$windowSize?.widthCheck(['sm','md','lg','xl'])" :data="data" />
  </div>
</template>

<script setup>
// Importing your components
import mobile from '~/pages/index/includes/mobile.vue'
import desktop from '~/pages/index/includes/desktop.vue'

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();

// console.log(window.location)
// window.location.href = window.location.origin + '/account'

// Set the page title using useHead
useHead({
  title: 'بایند'
});

definePageMeta({
  middleware: ['auth']
});

const { $windowSize } = useNuxtApp();

const data = reactive({
  loaded: false,
});

const { $api } = useNuxtApp();

// Redirect to account page if authenticated
onMounted(() => {
  if (auth.isAuthenticated) {
    router.push('/account');
  }
});
</script>
