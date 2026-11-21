<template>
  <div>
    <mobile v-if="$windowSize?.widthCheck(['xs'])"/>

    <desktop v-if="$windowSize?.widthCheck(['sm','md','lg','xl'])"/>
  </div>
</template>


<script setup>
import mobile from '~/pages/auth/register/includes/mobile.vue'
import desktop from '~/pages/auth/register/includes/desktop.vue'

definePageMeta({
  layout: 'auth',
  middleware: ['guest']
});

const { $windowSize } = useNuxtApp();

</script>
