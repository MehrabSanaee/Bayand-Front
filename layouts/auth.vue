<template>
  <div>
    <!-- Conditional Rendering Based on Screen Size -->
    <template v-if="$windowSize?.widthCheck(['sm','md','lg','xl'])">
      <div class="d-flex">
        <div style="width: 70%;">
          <slot />
        </div>
        <div style="width: 30%;">
          <div class="w-100 position-relative vh-100 " style="background: url('/images/auth-bg.png');background-size: cover">
            <img src="/images/shapes/hand.png" class="position-absolute" style="width: 120%;top: 30%;left: 0" alt="">
            <a referrerpolicy='origin' target='_blank' href='https://trustseal.enamad.ir/?id=683671&Code=lNKFZu9wpZTnKFmQoUP87UlJnvg8NUTF' style="position: absolute; bottom: 0;">
              <img referrerpolicy='origin' src='https://trustseal.enamad.ir/logo.aspx?id=683671&Code=lNKFZu9wpZTnKFmQoUP87UlJnvg8NUTF' alt='' style='cursor:pointer' code='lNKFZu9wpZTnKFmQoUP87UlJnvg8NUTF'>
            </a>

          </div>
        </div>
      </div>

    </template>

    <!-- Conditionally render for extra small screens -->
    <template v-if="$windowSize?.widthCheck(['xs'])">
      <div class="w-100 vh-100 " style="background: url('/images/auth-bg-mobile.png');background-size: cover">
        <slot />
      </div>
    </template>
  </div>
</template>

<script setup>
// Nuxt 3 Composition API
const { $windowSize } = useNuxtApp();


</script>

<style scoped>

</style>
