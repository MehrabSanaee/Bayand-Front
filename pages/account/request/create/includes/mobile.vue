<template>
  <step1 v-if="meta.step === 1 && meta.step >= currentStep" :data="data" :meta="meta" @changeStep="changeStep"/>
  <step2 v-if="meta.step === 2 && meta.step >= currentStep" :data="data" :meta="meta" @changeStep="changeStep"/>
  <step3 v-if="meta.step === 3 && meta.step >= currentStep" :data="data" :meta="meta" @changeStep="changeStep"/>
  <step4 v-if="meta.step === 4 && meta.step >= currentStep" :data="data" :meta="meta" @changeStep="changeStep"/>
  <step5 v-if="meta.step === 5 && meta.step >= currentStep" :data="data" :meta="meta" @changeStep="changeStep"/>
  <step6 v-if="meta.step === 6 && meta.step >= currentStep" :data="data" :meta="meta" @changeStep="changeStep"/>
</template>

<script setup>
import Step1 from "~/pages/account/request/create/includes/steps/step1.vue";
import Step2 from "~/pages/account/request/create/includes/steps/step2.vue";
import Step3 from "~/pages/account/request/create/includes/steps/step3.vue";
import Step4 from "~/pages/account/request/create/includes/steps/step4.vue";
import Step6 from "~/pages/account/request/create/includes/steps/step6.vue";
import Step5 from "~/pages/account/request/create/includes/steps/step5.vue";


defineProps({
  data: Object,
});

const meta = reactive({
  step: 1,
  images: []
})
useHead({
  title: 'درخواست وام'
});
const {$helper} = useNuxtApp();
const router = useRouter();

const currentStep = ref(1);
const config = useRuntimeConfig();
const auth = useAuthStore();

const changeStep = (step) => {
  if (step >= currentStep.value) {
    meta.step = step;
  } else {
    console.warn('دسترسی به این مرحله امکان پذیر نیست.');
  }
}

onMounted(() => {
  if (router.currentRoute.value.query.step) {
    const step = parseInt(router.currentRoute.value.query.step);
    if (!isNaN(step) && step >= 1 && step <= 6) {
      currentStep.value = step;
      meta.step = step;
    }
  }
})

</script>
