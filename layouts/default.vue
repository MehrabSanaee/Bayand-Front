<template>
  <div>
    <app-header :title="layoutTitle" />
    <template v-if="$windowSize?.widthCheck(['sm','md','lg','xl'])">
      <div class="container-fluid">
        <div class="row">
          <div class="col-xl-2 col-sm-3">
            <sidebar />
          </div>
          <div class="col-xl-10 col-sm-9">
            <div class="wrapper">
              <slot />
            </div>
          </div>
        </div>
      </div>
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
    <app-footer/>
  </div>
</template>


<script setup>
import AppHeader from '~/layouts/components/AppHeader'
import Sidebar from '~/layouts/components/Sidebar'
import AppFooter from '~/layouts/components/AppFooter'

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

