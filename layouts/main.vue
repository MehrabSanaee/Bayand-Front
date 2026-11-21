<template>
  <div>
    <main-header :title="layoutTitle" />
    <template v-if="$windowSize?.widthCheck(['sm','md','lg','xl'])">
      <slot />
    </template>
    <template v-if="$windowSize?.widthCheck(['xs'])">
      <div class="container">
        <div class="row">
          <div class="col-sm-12">
            <div class="wrapper-mobile">
              <slot />
            </div>
          </div>
        </div>
      </div>
    </template>
    <main-footer/>
  </div>
</template>


<script setup>
import MainHeader from '~/layouts/components/MainHeader.vue'
import Sidebar from '~/layouts/components/Sidebar'
import MainFooter from '~/layouts/components/MainFooter.vue'

const layoutTitle = useState('layoutTitle');

const { $windowSize } = useNuxtApp();

const router = useRouter();

</script>

<style scoped>
.wrapper {
  margin: 30px 0;
}

.wrapper-mobile {
  margin: 100px 0 0 0;
}
</style>

