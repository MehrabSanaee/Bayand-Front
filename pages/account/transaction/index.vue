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

// Set the page title using useHead
useHead({
  title: 'لند تک'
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
    {
      code: 'X123',
      name: 'مهربانی بانک ملت',
      price: 10000000,
      date: '1403/02/02',
      ref: '123456789123456',
      description: 'هزینه اعتبارسنجی',
      type: {
        id: 1,
        title: 'واریز',
        slug: 'send'
      },
      status: {
        id: 1,
        title: 'موفق',
        slug: 'success'
      },
    },
    {
      code: 'X123',
      name: 'مهربانی بانک ملت',
      price: 10000000,
      date: '1403/02/02',
      ref: '123456789123456',
      description: 'هزینه اعتبارسنجی',
      type: {
        id: 1,
        title: 'واریز',
        slug: 'send'
      },
      status: {
        id: 1,
        title: 'موفق',
        slug: 'success'
      },
    },
    {
      code: 'X123',
      name: 'مهربانی بانک ملت',
      price: 10000000,
      date: '1403/02/02',
      ref: '123456789123456',
      description: 'هزینه اعتبارسنجی',
      type: {
        id: 1,
        title: 'واریز',
        slug: 'send'
      },
      status: {
        id: 1,
        title: 'موفق',
        slug: 'success'
      },
    },
    {
      code: 'X123',
      name: 'مهربانی بانک ملت',
      price: 10000000,
      date: '1403/02/02',
      ref: '123456789123456',
      description: 'هزینه اعتبارسنجی',
      type: {
        id: 1,
        title: 'واریز',
        slug: 'send'
      },
      status: {
        id: 1,
        title: 'موفق',
        slug: 'success'
      },
    },
    {
      code: 'X123',
      name: 'مهربانی بانک ملت',
      price: 10000000,
      date: '1403/02/02',
      ref: '123456789123456',
      description: 'هزینه اعتبارسنجی',
      type: {
        id: 1,
        title: 'واریز',
        slug: 'send'
      },
      status: {
        id: 1,
        title: 'موفق',
        slug: 'success'
      },
    },
    {
      code: 'X123',
      name: 'مهربانی بانک ملت',
      price: 10000000,
      date: '1403/02/02',
      ref: '123456789123456',
      description: 'هزینه اعتبارسنجی',
      type: {
        id: 1,
        title: 'واریز',
        slug: 'send'
      },
      status: {
        id: 1,
        title: 'موفق',
        slug: 'success'
      },
    },
    {
      code: 'X123',
      name: 'مهربانی بانک ملت',
      price: 10000000,
      date: '1403/02/02',
      ref: '123456789123456',
      description: 'هزینه اعتبارسنجی',
      type: {
        id: 1,
        title: 'واریز',
        slug: 'send'
      },
      status: {
        id: 1,
        title: 'موفق',
        slug: 'success'
      },
    },
    {
      code: 'X123',
      name: 'مهربانی بانک ملت',
      price: 10000000,
      date: '1403/02/02',
      ref: '123456789123456',
      description: 'هزینه اعتبارسنجی',
      type: {
        id: 1,
        title: 'دریافت',
        slug: 'receive'
      },
      status: {
        id: 1,
        title: 'ناموفق',
        slug: 'error'
      },
    },
    {
      code: 'X123',
      name: 'مهربانی بانک ملت',
      price: 10000000,
      date: '1403/02/02',
      ref: '123456789123456',
      description: 'هزینه اعتبارسنجی',
      type: {
        id: 1,
        title: 'واریز',
        slug: 'send'
      },
      status: {
        id: 1,
        title: 'موفق',
        slug: 'success'
      },
    },
    {
      code: 'X123',
      name: 'مهربانی بانک ملت',
      price: 10000000,
      date: '1403/02/02',
      ref: '123456789123456',
      description: 'هزینه اعتبارسنجی',
      type: {
        id: 1,
        title: 'واریز',
        slug: 'send'
      },
      status: {
        id: 1,
        title: 'موفق',
        slug: 'success'
      },
    },
    {
      code: 'X123',
      name: 'مهربانی بانک ملت',
      price: 10000000,
      date: '1403/02/02',
      ref: '123456789123456',
      description: 'هزینه اعتبارسنجی',
      type: {
        id: 1,
        title: 'واریز',
        slug: 'send'
      },
      status: {
        id: 1,
        title: 'موفق',
        slug: 'success'
      },
    },
    {
      code: 'X123',
      name: 'مهربانی بانک ملت',
      price: 10000000,
      date: '1403/02/02',
      ref: '123456789123456',
      description: 'هزینه اعتبارسنجی',
      type: {
        id: 1,
        title: 'واریز',
        slug: 'send'
      },
      status: {
        id: 1,
        title: 'موفق',
        slug: 'success'
      },
    },
    {
      code: 'X123',
      name: 'مهربانی بانک ملت',
      price: 10000000,
      date: '1403/02/02',
      ref: '123456789123456',
      description: 'هزینه اعتبارسنجی',
      type: {
        id: 1,
        title: 'واریز',
        slug: 'send'
      },
      status: {
        id: 1,
        title: 'موفق',
        slug: 'success'
      },
    },
  ],
});

const { $api } = useNuxtApp();

</script>
