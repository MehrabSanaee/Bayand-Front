<template>
  <step1 v-if="meta.step === 1" :data="data" :meta="meta" @changeStep="changeStep"/>
  <step2 v-if="meta.step === 2" :data="data" :meta="meta" @changeStep="changeStep"/>
  <step3 v-if="meta.step === 3" :data="data" :meta="meta" @changeStep="changeStep"/>
  <step4 v-if="meta.step === 4" :data="data" :meta="meta" @changeStep="changeStep"/>
  <step5 v-if="meta.step === 5" :data="data" :meta="meta" @changeStep="changeStep"/>
</template>

<script setup>
import Step1 from "~/pages/account/request/create/includes/steps/step1.vue";
import Step2 from "~/pages/account/request/create/includes/steps/step2.vue";
import Step3 from "~/pages/account/request/create/includes/steps/step3.vue";
import Step4 from "~/pages/account/request/create/includes/steps/step4.vue";
import Step5 from "~/pages/account/request/create/includes/steps/step5.vue";
defineProps({
  data: Object,
});

const { $helper } = useNuxtApp();
const router = useRouter();
const meta = reactive({
  step: 1,
  images: []
})
const changeStep = (step) => {
  meta.step = step;
}



</script>
