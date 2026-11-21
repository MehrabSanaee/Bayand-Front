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
import mobile from '~/pages/account/ticket/index/includes/mobile.vue'
import desktop from '~/pages/account/ticket/index/includes/desktop.vue'

definePageMeta({
  middleware: ['auth']
})
// Set the page title using useHead
useHead({
  title: 'پشتیبانی'
});
const layoutTitle = useState('layoutTitle');

layoutTitle.value = 'پشتیبانی';

/*definePageMeta({
  middleware: ['auth']
})*/

const { $windowSize } = useNuxtApp();

const data = reactive({
  loaded: false,
  items: [
    {
      title: 'درخواست وام',
      code: '123456',
      date: '1403/02/02',
      status: {
        id: 1,
        title: 'پاسخ داده شده',
        slug: 'wait'
      }
    },
    {
      title: 'درخواست وام',
      code: '123456',
      date: '1403/02/02',
      status: {
        id: 2,
        title: 'در حال بررسی',
        slug: 'pending'
      }
    },
    {
      title: 'درخواست وام',
      code: '123456',
      date: '1403/02/02',
      status: {
        id: 3,
        title: 'بسته شده',
        slug: 'done'
      }
    },
    {
      title: 'درخواست وام',
      code: '123456',
      date: '1403/02/02',
      status: {
        id: 3,
        title: 'بسته شده',
        slug: 'done'
      }
    },
    {
      title: 'درخواست وام',
      code: '123456',
      date: '1403/02/02',
      status: {
        id: 3,
        title: 'بسته شده',
        slug: 'done'
      }
    },
  ],
});

const { $api } = useNuxtApp();

</script>
