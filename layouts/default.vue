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
<!--              <GlobalLoader />-->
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
<!--              <GlobalLoader />-->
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
import {useAuthStore} from '~/stores/auth'; // Pinia auth store
const auth = useAuthStore();
const layoutTitle = useState('layoutTitle');
const { $windowSize } = useNuxtApp();
const router = useRouter();
const timer = ref(null);
const timeout = 30 * 60 * 1000 // 30 Minute
const setTimer = () => {
  timer.value = setTimeout(logout, timeout)
}

const resetTimer = () => {
  if (timer.value) {
    clearTimeout(timer.value)
  }
  setTimer()
}

const logout = () => {
  auth.logout();
  router.push('/auth/login');
}

onMounted(() => {
  window.addEventListener('mousemove', resetTimer)
  window.addEventListener('keydown', resetTimer)
  window.addEventListener('scroll', resetTimer) // افزودن اسکرول
  window.addEventListener('touchstart', resetTimer) // برای موبایل
  setTimer()
})

// پاک کردن ایونت لیستنرها
onBeforeUnmount(() => {
  window.removeEventListener('mousemove', resetTimer)
  window.removeEventListener('keydown', resetTimer)
  window.removeEventListener('scroll', resetTimer)
  window.removeEventListener('touchstart', resetTimer)
  if (timer.value) {
    clearTimeout(timer.value)
  }
})

</script>

<style scoped>
.wrapper {
  margin: 30px 0;
}

.wrapper-mobile {
  margin: 100px 0 0 0;
}
</style>

