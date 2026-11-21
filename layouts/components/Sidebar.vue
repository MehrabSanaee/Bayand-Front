<template>
  <div class="card border sidebar border-1 border-right-0 border-top-0 border-bottom-0 border- rounded-0 " style="min-height: 100%;top: 0;">
    <div class="card-body d-flex align-items-center flex-column py-3">
      <template v-if="$windowSize?.widthCheck(['xs'])">
        <ul class="list-group p-0 mb-4 w-100">
          <li
              class="list-group-item fw-bold border-0 rounded-0 py-3 px-0"
              style="cursor: pointer;">
            <nuxt-link @click="changeMenu" class="btn d-block w-100 text-end" :class="[{'btn-link': route.path !== '/support'},{'btn-primary': route.path === '/support'}]" to="/support">
              <i :class="[{ 'text-white': route.path === '/support' },{ 'text-primary': route.path !== '/support' }]" class="material-icons font-size-12 align-middle">circle</i>
              <span :class="[{ 'text-white': route.path === '/support' },{ 'text-primary': route.path !== '/support' }]" class="me-1 font-size-14">پشتیبانی</span>
            </nuxt-link>
          </li>
          <li
              class="list-group-item fw-bold border-0 rounded-0 py-3 px-0"
              style="cursor: pointer;">
            <nuxt-link @click="changeMenu" class="btn d-block w-100 text-end" :class="[{'btn-link': route.path !== '/contact'},{'btn-prima  ry': route.path === '/contact'}]" to="/contact">
              <i :class="[{ 'text-white': route.path === '/contact' },{ 'text-primary': route.path !== '/contact' }]" class="material-icons font-size-12 align-middle">circle</i>
              <span :class="[{ 'text-white': route.path === '/contact' },{ 'text-primary': route.path !== '/contact' }]" class="me-1 font-size-14">ارتباط با ما</span>
            </nuxt-link>
          </li>
        </ul>
      </template>

      <ul class="list-group p-0 w-100">
        <li
            v-for="(item,index) in meta.navItems" :key="index"
            class="list-group-item fw-bold border-0 rounded-0 py-1 px-0"
            style="cursor: pointer;" >
          <nuxt-link @click="changeMenu" class="btn d-block w-100 text-end" :class="[{'btn-link': !item.routes.includes(route.path)},{'btn-primary': item.routes.includes(route.path)}]" :to="item.path">
            <font-icon :name="item.icon" type="regular" size="30" :color="item.routes.includes(route.path) ? '#FFF' : '#837AD6'" class="align-middle" />
            <span :class="[{ 'text-white': item.routes.includes(route.path) },{ 'text-primary': !item.routes.includes(route.path) }]"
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
      icon: 'home',
      routes: ['/account']
    },
    {
      path: '/account/request',
      title: 'درخواست وام',
      icon: 'money-bill-plus',
      routes: ['/account/request','/account/request/create', '/account/request/balon']
    },
   
    {
      path: '/account/install',
      title: 'قسط های من',
      icon: 'money-bill-minus',
      routes: ['/account/install']
    },
    {
      path: '/account/wallet',
      title: 'اعتبار',
      icon: 'briefcase-money',
      routes: ['/account/wallet']
    },
    {
      path: '/account/CPG',
      title: 'فاکتور ها',
      icon: 'money-bills',
      routes: ['/account/CPG']
    },
    {
      path: '/account/store',
      title: 'فروشگاه ها',
      icon: 'store',
      routes: ['/account/store']
    },
    // {
    //   path: '/account/transaction',
    //   title: 'تراکنش های من',
    //   icon: 'coin-card-transfer',
    //   routes: ['/account/transaction']
    // },
    {
      path: '/account/ticket',
      title: 'پشتیبانی',
      icon: 'chats-dots',
      routes: ['/account/ticket']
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
  router.push('/auth/login');
}

</script>

<style scoped>

</style>
