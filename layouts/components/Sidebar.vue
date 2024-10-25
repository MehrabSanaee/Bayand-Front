<template>
  <div class="card border sidebar border-1 border-right-0 border-top-0 border-bottom-0 border- rounded-0 " style="min-height: 700px;top: 0;">
    <div class="card-body d-flex align-items-center justify-content-center flex-column">
      <template v-if="$windowSize?.widthCheck(['sm','md','lg','xl'])">
        <h5 class="mb-5">پروفایل</h5>
      </template>

      <template v-if="$windowSize?.widthCheck(['xs'])">
        <ul class="list-group p-0 mb-4 w-100">
          <li
              class="list-group-item fw-bold border-0 rounded-0 py-3 px-0"
              style="cursor: pointer;">
            <nuxt-link @click="changeMenu" class="btn d-block w-100 text-end" :class="[{'btn-link': route.path !== '/account/install'},{'btn-primary': route.path === '/account/install'}]" to="/support">
              <i :class="[{ 'text-white': route.path === '/support' },{ 'text-primary': route.path !== '/support' }]" class="material-icons font-size-12 align-middle">circle</i>
              <span :class="[{ 'text-white': route.path === '/support' },{ 'text-primary': route.path !== '/support' }]" class="me-1 font-size-14">پشتیبانی</span>
            </nuxt-link>
          </li>
          <li
              class="list-group-item fw-bold border-0 rounded-0 py-3 px-0"
              style="cursor: pointer;">
            <nuxt-link @click="changeMenu" class="btn d-block w-100 text-end" :class="[{'btn-link': route.path !== '/account/install'},{'btn-prima  ry': route.path === '/account/install'}]" to="/contact">
              <i :class="[{ 'text-white': route.path === '/contact' },{ 'text-primary': route.path !== '/contact' }]" class="material-icons font-size-12 align-middle">circle</i>
              <span :class="[{ 'text-white': route.path === '/contact' },{ 'text-primary': route.path !== '/contact' }]" class="me-1 font-size-14">ارتباط با ما</span>
            </nuxt-link>
          </li>
        </ul>
      </template>

      <ul class="list-group p-0 w-100">
        <li
            v-for="(item,index) in meta.navItems" :key="index"
            class="list-group-item fw-bold border-0 rounded-0 py-3 px-0"
            style="cursor: pointer;" >
          <nuxt-link @click="changeMenu" class="btn d-block w-100 text-end" :class="[{'btn-link': route.path !== item.path},{'btn-primary': route.path === item.path}]" :to="item.path">
            <font-icon :name="item.icon" type="regular" size="30" :color="route.path === item.path ? '#FFF' : '#837AD6'" class="align-middle" />
            <span :class="[{ 'text-white': route.path === item.path },{ 'text-primary': route.path !== item.path }]"
                  class="me-1 font-size-14">{{ item.title }}</span>
          </nuxt-link>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>

const { $windowSize } = useNuxtApp();

const route = useRoute();

const meta = reactive({
  navItems: [
    {
      path: '/account',
      title: 'خانه',
      icon: 'home'
    },
    {
      path: '/account/request',
      title: 'درخواست وام',
      icon: 'money-bill-plus'
    },
    {
      path: '/account/loan',
      title: 'وام های من',
      icon: 'money-bills'
    },
    {
      path: '/account/install',
      title: 'قسط های من',
      icon: 'money-bill-minus'
    },
    {
      path: '/account/wallet',
      title: 'اعتبار',
      icon: 'briefcase-money'
    },
    {
      path: '/account/store',
      title: 'فروشگاه ها',
      icon: 'store'
    },
    {
      path: '/account/transaction',
      title: 'تراکنش های من',
      icon: 'coin-card-transfer'
    },
    {
      path: '/account/ticket',
      title: 'پشتیبانی',
      icon: 'chats-dots'
    },
  ]
});

const props = defineProps({
  menu: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:menu'])

const changeMenu = () => {
  emit('update:menu',!props.menu)
}

const auth = useAuthStore();
const router = useRouter();

const logoutAccount = () => {
  auth.logout();

  router.push('/');
}

</script>

<style scoped>

</style>
