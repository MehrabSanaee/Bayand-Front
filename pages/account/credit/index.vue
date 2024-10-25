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
import mobile from '~/pages/account/credit/includes/mobile.vue'
import desktop from '~/pages/account/credit/includes/desktop.vue'


const { $windowSize } = useNuxtApp();

const layoutTitle = useState('layoutTitle');

layoutTitle.value = 'اعتبار سازمانی';

const data = reactive({
  loaded: false,
});

</script>
