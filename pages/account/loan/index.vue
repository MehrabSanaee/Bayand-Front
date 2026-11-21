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
import mobile from '~/pages/account/loan/includes/mobile.vue'
import desktop from '~/pages/account/loan/includes/desktop.vue'

// Set the page title using useHead
useHead({
  title: 'لند تک'
});

definePageMeta({
  middleware: ['auth']
})

const layoutTitle = useState('layoutTitle');

layoutTitle.value = 'وام های من';

const { $windowSize } = useNuxtApp();

const data = reactive({
  loaded: false,
  items: [
    {
      name: 'مهربانی بانک ملت',
      number: 1,
      per: 11000000,
      date: '1403/02/02',
      penalty: {
        type: 1,
        value: 1000000
      },
      price: 10000000,
      status: {
        id: 1,
        title: 'پرداخت شده',
        slug: 'complete'
      }
    },
    {
      name: 'مهربانی بانک ملت',
      number: 2,
      per: 10000000,
      date: '1403/02/02',
      penalty: {
        type: '',
        value: '-'
      },
      price: 10000000,
      status: {
        id: 2,
        title: 'در انتظار پرداخت',
        slug: 'pending'
      }
    },
    {
      name: 'مهربانی بانک ملت',
      number: 3,
      per: 10000000,
      date: '1403/02/02',
      penalty: {
        type: 0,
        value: 1000000
      },
      price: 11000000,
      status: {
        id: 3,
        title: 'پرداخت نشده',
        slug: 'error'
      }
    },
    {
      name: 'مهربانی بانک ملت',
      number: 4,
      per: 10000000,
      date: '1403/02/02',
      penalty: {
        type: 0,
        value: 1000000
      },
      price: 11000000,
      status: {
        id: 3,
        title: 'پرداخت نشده',
        slug: 'error'
      }
    },
    {
      name: 'مهربانی بانک ملت',
      number: 5,
      per: 10000000,
      date: '1403/02/02',
      penalty: {
        type: 0,
        value: 1000000
      },
      price: 11000000,
      status: {
        id: 3,
        title: 'پرداخت نشده',
        slug: 'error'
      }
    },
  ],
});

const { $api } = useNuxtApp();

</script>
