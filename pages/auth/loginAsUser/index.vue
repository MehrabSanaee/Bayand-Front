<template>
  <div>
    <desktop v-if="$windowSize?.widthCheck(['sm','md','lg','xl'])"/>
  </div>
</template>


<script setup>
import desktop from '~/pages/auth/loginAsUser/includes/desktop.vue'

definePageMeta({
  layout: 'auth',
  middleware: ['guest']
});

const {$windowSize} = useNuxtApp();
useHead({
  title: 'ورود'
});
</script>
