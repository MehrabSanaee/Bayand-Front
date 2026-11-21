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
import mobile from '~/pages/account/request/create/includes/mobile.vue'
import desktop from '~/pages/account/request/create/includes/desktop.vue'

// Set the page title using useHead
useHead({
  title: 'لند تک'
});

/*definePageMeta({
  middleware: ['auth']
})*/

const { $windowSize } = useNuxtApp();
const router = useRouter();
const config = useRuntimeConfig();
const auth = useAuthStore();

const data = reactive({
  loaded: false,
  form: {
    range: 50
  }
});

const { $api } = useNuxtApp();

const fetchCurrentStep = async () => {
  try {
    if (router.currentRoute.value.query.complete === 'true') {
      const response = await useFetch('/loan/loanRequest/currentStep', { 
        baseURL: config.public.apiBaseUrl, 
        headers: { 'Authorization': 'Bearer ' + auth.getToken() } 
      });
      
      if (response.data.value.current_step !== 'new') {
        const currentStep = response.data.value.current_step;
        // Redirect to the appropriate step
        router.push({
          query: { ...router.currentRoute.value.query, step: currentStep }
        });
      }
    }
  } catch (error) {
    console.error('خطا در دریافت اطلاعات:', error);
  }
}

onBeforeMount(() => {
  fetchCurrentStep();
});

</script>
