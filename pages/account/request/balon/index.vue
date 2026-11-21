<template>
  <div class="padding-10">
    <!-- Render mobile view if the screen is 'xs' -->
    <mobile v-if="$windowSize?.widthCheck(['xs'])" :data="data" />

    <!-- Render desktop view if the screen is 'sm', 'md', or 'lg' -->
    <desktop v-if="$windowSize?.widthCheck(['sm','md','lg','xl'])" :data="data" />
  </div>
</template>

<script setup>
// Importing your components
import mobile from '~/pages/account/request/balon/includes/mobile.vue'
import desktop from '~/pages/account/request/balon/includes/desktop.vue'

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
  const { data: responseData } = await useFetch('/balon/currentStep', { 
        baseURL: config.public.apiBaseUrl, 
        headers: { 'Authorization': 'Bearer ' + auth.getToken() } 
      });      

      
      if (responseData.value.current_step !== 'new') {
        const currentStep = responseData.value.current_step;
        // Redirect to the appropriate step
        router.push({
          query: { ...router.currentRoute.value.query, step: currentStep }
        });
      }
}

onBeforeMount(() => {
  fetchCurrentStep();
});

</script>
<style scoped>
  @media (max-width: 570px) {
    .padding-10 {
      padding: 10px;
    }
  }
</style>