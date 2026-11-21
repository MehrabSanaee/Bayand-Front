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
import mobile from '~/pages/account/transaction/includes/mobile.vue'
import desktop from '~/pages/account/transaction/includes/desktop.vue'

definePageMeta({
  middleware: ['auth']
})
// Set the page title using useHead
useHead({
  title: 'تراکنش های من'
});

/*definePageMeta({
  middleware: ['auth']
})*/

const layoutTitle = useState('layoutTitle');

layoutTitle.value = 'تراکنش های من';

const { $windowSize } = useNuxtApp();

const data = reactive({
  loaded: false,
  items: [

  ],
});

const { $api } = useNuxtApp();

</script>
